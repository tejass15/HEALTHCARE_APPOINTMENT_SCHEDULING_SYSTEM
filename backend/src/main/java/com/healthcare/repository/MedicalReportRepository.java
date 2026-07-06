package com.healthcare.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.healthcare.entity.MedicalReport;

public interface MedicalReportRepository
        extends JpaRepository<MedicalReport, Long> {

    List<MedicalReport>
    findByPatientId(Long patientId);

    List<MedicalReport>
    findByDoctorId(Long doctorId);
    
    void deleteByPatientId(Long patientId);
}