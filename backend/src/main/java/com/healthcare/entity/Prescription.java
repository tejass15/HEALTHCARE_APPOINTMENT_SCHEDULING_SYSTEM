package com.healthcare.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "prescriptions")
public class Prescription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // APPOINTMENT
    @OneToOne
    @JoinColumn(name = "appointment_id")
    private Appointment appointment;

    private String medicines;

    private String dosage;

    private String notes;

    // DEFAULT CONSTRUCTOR
    public Prescription() {
    }

    // GETTERS & SETTERS

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Appointment getAppointment() {
        return appointment;
    }

    public void setAppointment(
            Appointment appointment) {

        this.appointment = appointment;
    }

    public String getMedicines() {
        return medicines;
    }

    public void setMedicines(
            String medicines) {

        this.medicines = medicines;
    }

    public String getDosage() {
        return dosage;
    }

    public void setDosage(
            String dosage) {

        this.dosage = dosage;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(
            String notes) {

        this.notes = notes;
    }
}