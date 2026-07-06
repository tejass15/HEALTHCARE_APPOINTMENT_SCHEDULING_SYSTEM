
package com.healthcare.dto;

import jakarta.validation.constraints.*;

public class RegisterRequest {

	 @NotBlank(message = "Full name is required")
	    private String fullName;
	    
	    @Email(message = "Invalid email")
	    @NotBlank(message = "Email is required")
	    private String email;
	    
	    @Size(min = 6,
	            message = "Password must be minimum 6 characters")
	    private String password;
	    
    private String phone;

    private Integer age;

    private String gender;

    private String address;

    private String specialization;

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

    public String getPassword() {
        return password;
    }

    public void setPassword(
            String password) {

        this.password = password;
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

        this.specialization =
                specialization;
    }
}