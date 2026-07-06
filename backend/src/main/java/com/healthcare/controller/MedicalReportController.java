package com.healthcare.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.entity.MedicalReport;
import com.healthcare.service.MedicalReportService;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin("*")
public class MedicalReportController {

    private final MedicalReportService
            medicalReportService;

    public MedicalReportController(
            MedicalReportService medicalReportService) {

        this.medicalReportService =
                medicalReportService;
    }

    // SAVE REPORT
    @PostMapping
    public ResponseEntity<MedicalReport>
    saveReport(
            @RequestBody MedicalReport report) {

        return ResponseEntity.ok(
                medicalReportService
                        .saveReport(report));
    }

    // GET PATIENT REPORTS
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalReport>>
    getPatientReports(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                medicalReportService
                        .getPatientReports(
                                patientId));
    }

    // GET SINGLE REPORT
    @GetMapping("/{id}")
    public ResponseEntity<MedicalReport>
    getReport(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                medicalReportService
                        .getReport(id));
    }
    
    // GET ALL REPORTS BY DOCTOR
    @GetMapping("/doctor/{doctorId}")
    public List<MedicalReport> getByDoctor(@PathVariable Long doctorId) {

        System.out.println("Doctor ID received: " + doctorId);

        return medicalReportService.getByDoctor(doctorId);
    }

    // UPDATE REPORT
    @PutMapping("/{id}")
    public MedicalReport update(@PathVariable Long id,
                                @RequestBody MedicalReport report) {
        return medicalReportService.updateReport(id, report);
    }

    // RESEND REPORT
    @PostMapping("/resend/{id}")
    public String resend(@PathVariable Long id) {
        return medicalReportService.resendReport(id);
    }
}