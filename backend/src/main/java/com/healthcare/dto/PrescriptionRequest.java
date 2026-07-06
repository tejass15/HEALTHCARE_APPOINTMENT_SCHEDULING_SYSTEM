package com.healthcare.dto;

public class PrescriptionRequest {

    private Long appointmentId;

    private String medicines;

    private String dosage;

    private String notes;

    // GETTERS & SETTERS

    public Long getAppointmentId() {
        return appointmentId;
    }

    public void setAppointmentId(
            Long appointmentId) {

        this.appointmentId =
                appointmentId;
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