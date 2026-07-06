package com.healthcare.service;

import java.util.List;
import java.util.Random;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healthcare.dto.AdminDoctorDTO;
import com.healthcare.dto.DashboardResponse;
import com.healthcare.dto.DoctorCredentialsResponse;
import com.healthcare.entity.Appointment;
import com.healthcare.entity.Role;
import com.healthcare.entity.User;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.DoctorAvailabilityRepository;
import com.healthcare.repository.MedicalReportRepository;
import com.healthcare.repository.NotificationRepository;
import com.healthcare.repository.UserRepository;

@Service
public class AdminService {

    private final UserRepository userRepository;

    private final AppointmentRepository appointmentRepository;

    private final PasswordEncoder passwordEncoder;

    private final DoctorAvailabilityRepository doctorAvailabilityRepository;
    
    
    private final MedicalReportRepository reportRepository;
    
    private final NotificationRepository notificationRepository;
    // CONSTRUCTOR
    public AdminService(

            UserRepository userRepository,

            AppointmentRepository appointmentRepository,

            PasswordEncoder passwordEncoder,

            DoctorAvailabilityRepository doctorAvailabilityRepository,
            MedicalReportRepository reportRepository, 
            NotificationRepository notificationRepository
            ) {
        this.userRepository =
                userRepository;

        this.appointmentRepository =
                appointmentRepository;

        this.passwordEncoder =
                passwordEncoder;

        this.doctorAvailabilityRepository =
                doctorAvailabilityRepository;
        
		this.reportRepository = reportRepository;
		
		this.notificationRepository = notificationRepository;
    }

    // =========================
    // ADD DOCTOR
    // =========================

    public DoctorCredentialsResponse addDoctor(
            AdminDoctorDTO request) {

        // GENERATE EMAIL

        String cleanName =
                request.getFullName()
                        .replaceAll(" ", "")
                        .toLowerCase();

        String email =
                cleanName
                + new Random().nextInt(999)
                + "@healthcare.com";

        // GENERATE PASSWORD

        String password =
                "DOC" +
                new Random().nextInt(9999);

        User doctor = new User();

        doctor.setFullName(
                request.getFullName());

        doctor.setEmail(email);

        doctor.setPassword(
                passwordEncoder.encode(password));

        doctor.setPhone(
                request.getPhone());

        doctor.setAge(
                request.getAge());

        doctor.setGender(
                request.getGender());

        doctor.setAddress(
                request.getAddress());

        doctor.setSpecialization(
                request.getSpecialization());

        doctor.setExperience(
                request.getExperience());

        doctor.setQualification(
                request.getQualification());

        doctor.setHospitalName(
                request.getHospitalName());

        doctor.setConsultationFee(
                request.getConsultationFee());

        doctor.setRole(
                Role.DOCTOR);

        doctor.setActive(true);

        userRepository.save(doctor);

        return new DoctorCredentialsResponse(
                email,
                password);
    }

    // =========================
    // GET ALL ACTIVE DOCTORS
    // =========================

    public List<User> getAllDoctors() {

        return userRepository
                .findByRole(
                        Role.DOCTOR);
    }

    // =========================
    // GET ALL PATIENTS
    // =========================

    public List<User> getAllPatients() {

        return userRepository
                .findByRole(
                        Role.PATIENT);
    }

    // =========================
    // DELETE DOCTOR
    // =========================

    public String deleteDoctor(Long id) {

        User doctor =
                userRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Doctor Not Found"));

        // DELETE DOCTOR AVAILABILITY

        doctorAvailabilityRepository
                .deleteByDoctor(doctor);

        // SOFT DELETE

        doctor.setActive(false);

        userRepository.save(doctor);

        return "Doctor Deleted Successfully";
    }

    // =========================
    // ACTIVATE DOCTOR
    // =========================

    public String activateDoctor(Long id) {

        User doctor =
                userRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Doctor Not Found"));

        doctor.setActive(true);

        userRepository.save(doctor);

        return "Doctor Activated";
    }

    // =========================
    // DEACTIVATE DOCTOR
    // =========================

    public String deactivateDoctor(Long id) {

        User doctor =
                userRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Doctor Not Found"));

        doctor.setActive(false);

        userRepository.save(doctor);

        return "Doctor Deactivated";
    }

    // =========================
    // GET ALL APPOINTMENTS
    // =========================

    public List<Appointment> getAllAppointments() {

        return appointmentRepository.findAll();
    }

 // =========================
 // DASHBOARD
 // =========================

 public DashboardResponse
 getDashboardStats() {

     DashboardResponse response =
             new DashboardResponse();

     // ONLY ACTIVE DOCTORS
     response.setTotalDoctors(

    	        userRepository
    	                .findByRoleAndActiveTrue(
    	                        Role.DOCTOR)
    	                .size());

     // PATIENT COUNT
     response.setTotalPatients(

             userRepository
                     .findByRole(
                             Role.PATIENT)
                     .size());

     // APPOINTMENT COUNT
     response.setTotalAppointments(

             appointmentRepository
                     .findAll()
                     .size());

     return response;
 }
    // =========================
    // GET ADMIN PROFILE
    // =========================

    public User getAdminProfile(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Admin Not Found"));
    }

    // =========================
    // UPDATE ADMIN PROFILE
    // =========================

    public User updateAdminProfile(
            Long id,
            User updatedUser) {

        User admin =
                userRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Admin Not Found"));

        admin.setFullName(
                updatedUser.getFullName());

        admin.setEmail(
                updatedUser.getEmail());

        // UPDATE PASSWORD

        if(updatedUser.getPassword() != null &&
           !updatedUser.getPassword().isEmpty()) {

            admin.setPassword(

                    passwordEncoder.encode(
                            updatedUser.getPassword()));
        }

        return userRepository.save(admin);
    }
    @Transactional // ✅ Prevents TransactionRequiredException 500 error
    public void updatePatientStatus(Long id, boolean isActive) {
        User patient = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient record data matching ID " + id + " not found"));
        
        // Ensure your User.java entity has this standard boolean field getter/setter setter setup
        patient.setActive(isActive); 
        userRepository.save(patient);
    }

    // ==========================================
    // SAFELY PURGE PATIENT REPOSITORY METRICS
    // ==========================================
    @Transactional // ✅ Forces atomic transactional commits or rollbacks
    public void deletePatientPermanently(Long id) {
        User patient = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient record target missing."));

        // ⚠️ CASCADE REMOVAL MANUALLY IF NOT SET IN JPA ENTITY
        // Clear child appointments first so foreign keys don't trigger a 500 database crash
        if (appointmentRepository != null) {
            appointmentRepository.deleteByPatientId(id); 
        }

        userRepository.delete(patient);
    }
    
    // DELETE PATIENT
    public void deletePatient(Long patientId) {

        // DELETE APPOINTMENTS
        appointmentRepository
                .deleteByPatientId(patientId);

        // DELETE REPORTS
        reportRepository
                .deleteByPatientId(patientId);

        // DELETE NOTIFICATIONS
        notificationRepository
                .deleteByUserId(patientId);

        // DELETE USER
        userRepository
                .deleteById(patientId);
    }
}