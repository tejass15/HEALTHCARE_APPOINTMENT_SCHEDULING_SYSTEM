package com.healthcare.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.healthcare.dto.PatientDTO;
import com.healthcare.entity.Role;
import com.healthcare.entity.User;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.UserRepository;

@Service
public class DoctorService {
	 private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    // CONSTRUCTOR
    public DoctorService(
            UserRepository userRepository,
            AppointmentRepository appointmentRepository) {

        this.userRepository =
                userRepository;
        
        this.appointmentRepository = appointmentRepository;
    }

    // =========================
    // PATIENT SIDE
    // ONLY ACTIVE DOCTORS
    // =========================

    public List<User> getAllDoctors() {

        return userRepository
                .findByRoleAndActiveTrue(
                        Role.DOCTOR);
    }

    // =========================
    // GET ACTIVE DOCTOR BY ID
    // =========================

    public User getDoctorById(Long id) {

        User doctor =
                userRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Doctor Not Found"));

        if(!doctor.isActive()) {

            throw new RuntimeException(
                    "Doctor Account Deactivated");
        }

        return doctor;
    }

    // =========================
    // SEARCH ACTIVE DOCTORS
    // =========================

    public List<User>
    searchDoctorBySpecialization(
            String specialization) {

        return userRepository
                .findByRoleAndActiveTrueAndSpecializationContainingIgnoreCase(
                        Role.DOCTOR,
                        specialization);
    }

    // =========================
    // SEARCH ACTIVE DOCTOR NAME
    // =========================

    public List<User>
    searchDoctorByName(
            String name) {

        return userRepository
                .findByRoleAndActiveTrueAndFullNameContainingIgnoreCase(
                        Role.DOCTOR,
                        name);
    }
    
    public List<PatientDTO> getPatientsByDoctor(Long doctorId) {

        List<User> patients =
                appointmentRepository.findPatientsByDoctorId(doctorId);

        return patients.stream()
                .map(p -> new PatientDTO(p.getId(), p.getFullName()))
                .collect(Collectors.toList());
    }
}