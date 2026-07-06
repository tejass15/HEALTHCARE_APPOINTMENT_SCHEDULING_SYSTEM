package com.healthcare.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.healthcare.entity.MedicalReport;
import com.healthcare.entity.User;
import com.healthcare.repository.MedicalReportRepository;
import com.healthcare.repository.UserRepository;

@Service
public class MedicalReportService {

    private final MedicalReportRepository
            medicalReportRepository;

    private final UserRepository
            userRepository;
    
    @Autowired
    private NotificationService notificationService;


    public MedicalReportService(

            MedicalReportRepository medicalReportRepository,

            UserRepository userRepository) {

        this.medicalReportRepository =
                medicalReportRepository;

        this.userRepository =
                userRepository;
    }

    // SAVE REPORT
    public MedicalReport saveReport(
            MedicalReport report) {

        User patient =
                userRepository.findById(
                        report.getPatient().getId())
                        .orElseThrow();

        User doctor =
                userRepository.findById(
                        report.getDoctor().getId())
                        .orElseThrow();

        report.setPatient(patient);

        report.setDoctor(doctor);

        report.setNextVisitDate(
                LocalDate.now());

        return medicalReportRepository
                .save(report);
    }

    // GET PATIENT REPORTS
    public List<MedicalReport>
    getPatientReports(Long patientId) {

        return medicalReportRepository
                .findByPatientId(patientId);
    }

    // GET REPORT
    public MedicalReport
    getReport(Long id) {

        return medicalReportRepository
                .findById(id)
                .orElseThrow();
    }
    
 // GET ALL REPORTS BY DOCTOR
    public List<MedicalReport> getByDoctor(Long doctorId) {
        return medicalReportRepository.findByDoctorId(doctorId);
    }

    // UPDATE REPORT
    public MedicalReport updateReport(Long id, MedicalReport updated) {

        MedicalReport report = medicalReportRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setDisease(updated.getDisease());
        report.setSymptoms(updated.getSymptoms());
        report.setMedicines(updated.getMedicines());
        report.setTests(updated.getTests());
        report.setAdvice(updated.getAdvice());
        report.setNextVisitDate(updated.getNextVisitDate());
        report.setUpdatedAt(LocalDateTime.now());

        return medicalReportRepository.save(report);
    }

    // RESEND REPORT (NOTIFICATION)
    public String resendReport(Long reportId) {

        MedicalReport report = medicalReportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        notificationService.createNotification(
                report.getPatient().getId(),
                "Medical Report Updated",
                "Dr. " + report.getDoctor().getFullName()
                        + " has updated/resend your medical report.", reportId
        );

        return "Report resent successfully";
    }
}