package com.healthcare.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.healthcare.entity.Prescription;

public interface PrescriptionRepository
        extends JpaRepository<Prescription, Long> {

    List<Prescription>
    findByAppointmentPatientId(
            Long patientId);

    Prescription
    findByAppointmentId(
            Long appointmentId);
}