package com.healthcare.dto;

public class DashboardResponse {

    private long totalPatients;

    private long totalDoctors;

    private long totalAppointments;

    // GETTERS & SETTERS

    public long getTotalPatients() {
        return totalPatients;
    }

    public void setTotalPatients(
            long totalPatients) {

        this.totalPatients =
                totalPatients;
    }

    public long getTotalDoctors() {
        return totalDoctors;
    }

    public void setTotalDoctors(
            long totalDoctors) {

        this.totalDoctors =
                totalDoctors;
    }

    public long getTotalAppointments() {
        return totalAppointments;
    }

    public void setTotalAppointments(
            long totalAppointments) {

        this.totalAppointments =
                totalAppointments;
    }
}