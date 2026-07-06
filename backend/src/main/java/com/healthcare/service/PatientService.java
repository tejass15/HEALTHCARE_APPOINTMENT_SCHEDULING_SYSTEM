package com.healthcare.service;

import org.springframework.stereotype.Service;

import com.healthcare.dto.PatientProfileDTO;
import com.healthcare.entity.User;
import com.healthcare.repository.UserRepository;

@Service
public class PatientService {

    private final UserRepository userRepository;

    public PatientService(
            UserRepository userRepository) {

        this.userRepository =
                userRepository;
    }

    // GET PATIENT BY ID
    public User getPatientById(
            Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Patient Not Found"));
    }

    // UPDATE PATIENT PROFILE
    public User updatePatientProfile(
            Long id,
            PatientProfileDTO dto) {

        User patient =
                userRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Patient Not Found"));

        patient.setFullName(
                dto.getFullName());

        patient.setEmail(
                dto.getEmail());

        patient.setPhone(
                dto.getPhone());

        patient.setAge(
                dto.getAge());

        patient.setGender(
                dto.getGender());

        patient.setAddress(
                dto.getAddress());

        return userRepository.save(patient);
    }
}