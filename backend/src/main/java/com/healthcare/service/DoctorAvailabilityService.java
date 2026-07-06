package com.healthcare.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.healthcare.entity.DoctorAvailability;
import com.healthcare.entity.User;
import com.healthcare.repository.DoctorAvailabilityRepository;
import com.healthcare.repository.UserRepository;

@Service
public class DoctorAvailabilityService {

    private final DoctorAvailabilityRepository repository;

    private final UserRepository userRepository;

    public DoctorAvailabilityService(
            DoctorAvailabilityRepository repository,
            UserRepository userRepository) {

        this.repository = repository;
        this.userRepository = userRepository;
    }

    // ADD
    public DoctorAvailability addAvailability(
            Long doctorId,
            DoctorAvailability availability) {

        User doctor =
                userRepository.findById(doctorId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Doctor Not Found"));

        availability.setDoctor(doctor);

        return repository.save(
                availability);
    }

    // GET
    public List<DoctorAvailability>
    getDoctorAvailability(
            Long doctorId) {

        return repository
                .findByDoctorId(doctorId);
    }

    // DELETE
    public void deleteAvailability(
            Long id) {

        repository.deleteById(id);
    }
    
    
}