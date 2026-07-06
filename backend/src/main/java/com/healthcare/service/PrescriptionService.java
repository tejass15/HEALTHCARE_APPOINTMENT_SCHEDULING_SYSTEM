package com.healthcare.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.healthcare.dto.PrescriptionRequest;
import com.healthcare.entity.Appointment;
import com.healthcare.entity.Prescription;
import com.healthcare.repository.AppointmentRepository;
import com.healthcare.repository.PrescriptionRepository;

@Service
public class PrescriptionService {

    private final PrescriptionRepository
            prescriptionRepository;

    private final AppointmentRepository
            appointmentRepository;
    
    private final NotificationService
    notificationService;
    
    public PrescriptionService(
            PrescriptionRepository prescriptionRepository,
            AppointmentRepository appointmentRepository,
            NotificationService notificationService) {

        this.prescriptionRepository =
                prescriptionRepository;

        this.appointmentRepository =
                appointmentRepository;

        this.notificationService =
                notificationService;
    }

    // ADD PRESCRIPTION
    public Prescription addPrescription(
            PrescriptionRequest request) {

        Appointment appointment =
                appointmentRepository.findById(
                        request.getAppointmentId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Appointment Not Found"));

//        notificationService.createNotification(
//                appointment.getPatient(),
//                "Doctor added your prescription.");
        
        Prescription prescription =
                new Prescription();

        prescription.setAppointment(
                appointment);

        prescription.setMedicines(
                request.getMedicines());

        prescription.setDosage(
                request.getDosage());

        prescription.setNotes(
                request.getNotes());

        return prescriptionRepository
                .save(prescription);
    }

    // GET PATIENT PRESCRIPTIONS
    public List<Prescription>
    getPatientPrescriptions(
            Long patientId) {

        return prescriptionRepository
                .findByAppointmentPatientId(
                        patientId);
    }

    // GET BY APPOINTMENT
    public Prescription
    getPrescriptionByAppointment(
            Long appointmentId) {

        return prescriptionRepository
                .findByAppointmentId(
                        appointmentId);
    }
}