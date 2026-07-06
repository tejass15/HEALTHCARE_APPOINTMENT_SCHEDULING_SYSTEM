package com.healthcare.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.dto.PrescriptionRequest;
import com.healthcare.entity.Prescription;
import com.healthcare.service.PrescriptionService;

@RestController
@RequestMapping("/api/prescriptions")
@CrossOrigin("*")
public class PrescriptionController {

    private final PrescriptionService
            prescriptionService;

    public PrescriptionController(
            PrescriptionService prescriptionService) {

        this.prescriptionService =
                prescriptionService;
    }

    // ADD PRESCRIPTION
    @PostMapping
    public ResponseEntity<Prescription>
    addPrescription(
            @RequestBody
            PrescriptionRequest request) {

        return ResponseEntity.ok(
                prescriptionService
                        .addPrescription(request));
    }

    // GET PATIENT PRESCRIPTIONS
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Prescription>>
    getPatientPrescriptions(
            @PathVariable Long patientId) {

        return ResponseEntity.ok(
                prescriptionService
                        .getPatientPrescriptions(
                                patientId));
    }

    // GET BY APPOINTMENT
    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<Prescription>
    getPrescriptionByAppointment(
            @PathVariable Long appointmentId) {

        return ResponseEntity.ok(
                prescriptionService
                        .getPrescriptionByAppointment(
                                appointmentId));
    }
}