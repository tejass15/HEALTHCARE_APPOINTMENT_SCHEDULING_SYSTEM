package com.healthcare.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import com.healthcare.entity.DoctorAvailability;
import com.healthcare.entity.User;

public interface DoctorAvailabilityRepository
        extends JpaRepository<DoctorAvailability, Long> {

    // GET ALL AVAILABILITY BY DOCTOR
    List<DoctorAvailability> findByDoctorId(
            Long doctorId);
    
    @Transactional
    void deleteByDoctor(User doctor);
}