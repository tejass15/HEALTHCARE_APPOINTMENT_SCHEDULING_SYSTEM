package com.healthcare.dto;

public class AdminDoctorDTO {

    private String fullName;

    private String email;

    private String phone;

    private Integer age;

    private String gender;

    private String address;

    private String specialization;

    private String experience;

    private String qualification;

    private String hospitalName;

    private Double consultationFee;

    // GETTERS & SETTERS

    public String getFullName() {
        return fullName;
    }

    public void setFullName(
            String fullName) {

        this.fullName = fullName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(
            String email) {

        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(
            String phone) {

        this.phone = phone;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(
            Integer age) {

        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(
            String gender) {

        this.gender = gender;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(
            String address) {

        this.address = address;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(
            String specialization) {

        this.specialization = specialization;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(
            String experience) {

        this.experience = experience;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(
            String qualification) {

        this.qualification = qualification;
    }

    public String getHospitalName() {
        return hospitalName;
    }

    public void setHospitalName(
            String hospitalName) {

        this.hospitalName = hospitalName;
    }

    public Double getConsultationFee() {
        return consultationFee;
    }

    public void setConsultationFee(
            Double consultationFee) {

        this.consultationFee =
                consultationFee;
    }
}