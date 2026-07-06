package com.healthcare.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healthcare.dto.AppointmentRequest;
import com.healthcare.entity.Appointment;
import com.healthcare.entity.AppointmentStatus;
import com.healthcare.entity.User;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.UserRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            UserRepository userRepository,
            NotificationService notificationService) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    @Transactional
    public Appointment bookAppointment(AppointmentRequest request) {
        User patient = userRepository.findById(request.getPatientId())
                .orElseThrow(() -> new RuntimeException("Patient Not Found"));

        User doctor = userRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Doctor Not Found"));

        if (request.getAppointmentDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Past Appointment Not Allowed");
        }

        boolean alreadyBooked = appointmentRepository.existsByDoctorIdAndAppointmentDateAndAppointmentTime(
                doctor.getId(), request.getAppointmentDate(), request.getAppointmentTime()
        );

        if (alreadyBooked) {
            throw new RuntimeException("Doctor Already Booked At This Time");
        }

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setSymptoms(request.getSymptoms());
        appointment.setStatus(AppointmentStatus.PENDING);

        Appointment saved = appointmentRepository.save(appointment);

        // ✅ FIXED: Passing 'saved.getId()' to track the explicit appointment record
        notificationService.createNotification(
                patient.getId(),
                "Appointment Booked",
                "Your appointment with Dr. " + doctor.getFullName() + " is confirmed.",
                saved.getId()
        );

        notificationService.createNotification(
                doctor.getId(),
                "New Appointment",
                "Patient " + patient.getFullName() + " booked appointment.",
                saved.getId()
        );

        return saved;
    }

    @Transactional
    public String cancelAppointment(Long id) {
        Appointment appt = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment Not Found"));
        appt.setStatus(AppointmentStatus.CANCELLED);
        appointmentRepository.save(appt);

        notificationService.createNotification(appt.getPatient().getId(), "Appointment Cancelled", "Your appointment was cancelled.", appt.getId());
        return "Cancelled";
    }

    @Transactional
    public String approveAppointment(Long id) {
        Appointment appt = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment Not Found"));
        appt.setStatus(AppointmentStatus.APPROVED);
        appointmentRepository.save(appt);

        notificationService.createNotification(appt.getPatient().getId(), "Appointment Approved", "Doctor approved your appointment.", appt.getId());
        return "Approved";
    }

    @Transactional
    public String rejectAppointment(Long id) {
        Appointment appt = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment Not Found"));
        appt.setStatus(AppointmentStatus.REJECTED);
        appointmentRepository.save(appt);

        notificationService.createNotification(appt.getPatient().getId(), "Appointment Rejected", "Doctor rejected your appointment.", appt.getId());
        return "Rejected";
    }

    @Transactional
    public String completeAppointment(Long id) {
        Appointment appt = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment Not Found"));
        appt.setStatus(AppointmentStatus.COMPLETED);
        appointmentRepository.save(appt);

        notificationService.createNotification(appt.getPatient().getId(), "Appointment Completed", "Consultation completed successfully.", appt.getId());
        return "Completed";
    }
    
 // Inside com.healthcare.service.AppointmentService.java

    public List<Appointment> getAppointmentsByDoctor(Long doctorId) {
        List<Appointment> appointments = appointmentRepository.findByDoctorId(doctorId);
        
        if (appointments == null || appointments.isEmpty()) {
            return java.util.Collections.emptyList();
        }

        // 🛠️ THE FIX: Sort appointments dynamically so the most recent ones appear at index 0 (Top Position)
        return appointments.stream()
                .sorted((a1, a2) -> {
                    // 1. Compare dates in reverse order (Latest Date First)
                    int dateCompare = a2.getAppointmentDate().compareTo(a1.getAppointmentDate());
                    if (dateCompare != 0) {
                        return dateCompare;
                    }
                    // 2. If dates are equal, compare times in reverse order (Latest Time First)
                    if (a1.getAppointmentTime() != null && a2.getAppointmentTime() != null) {
                        return a2.getAppointmentTime().compareTo(a1.getAppointmentTime());
                    }
                    return 0;
                })
                .collect(java.util.stream.Collectors.toList());
    }
    public List<Appointment> getAppointmentsByPatient(Long patientId) { return appointmentRepository.findByPatientId(patientId); }
    public List<Appointment> getAllAppointments() { return appointmentRepository.findAll(); }
}