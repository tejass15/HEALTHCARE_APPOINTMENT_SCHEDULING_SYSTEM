package com.healthcare.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.dto.AuthResponse;
import com.healthcare.dto.LoginRequest;
import com.healthcare.dto.RegisterRequest;
import com.healthcare.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    public AuthController(
            AuthService authService) {

        this.authService = authService;
    }

    // =========================
    // REGISTER PATIENT
    // =========================

    @PostMapping("/register/patient")
    public ResponseEntity<String>
    registerPatient(
            @RequestBody
            RegisterRequest request) {

        return ResponseEntity.ok(
                authService
                        .registerPatient(
                                request));
    }

    // =========================
    // REGISTER DOCTOR
    // =========================

    @PostMapping("/register/doctor")
    public ResponseEntity<String>
    registerDoctor(
            @RequestBody
            RegisterRequest request) {

        return ResponseEntity.ok(
                authService
                        .registerDoctor(
                                request));
    }

    // =========================
    // REGISTER ADMIN
    // =========================

    @PostMapping("/register/admin")
    public ResponseEntity<String>
    registerAdmin(
            @RequestBody
            RegisterRequest request) {

        return ResponseEntity.ok(
                authService
                        .registerAdmin(
                                request));
    }

    // =========================
    // LOGIN
    // =========================

    @PostMapping("/login")
    public ResponseEntity<AuthResponse>
    login(
            @RequestBody
            LoginRequest request) {

        return ResponseEntity.ok(
                authService
                        .login(request));
    }

    // =========================
    // CREATE DEFAULT ADMIN
    // =========================

    @GetMapping("/create-admin")
    public String createAdmin() {

        RegisterRequest request =
                new RegisterRequest();

        request.setFullName("Admin");

        request.setEmail(
                "admin05@gmail.com");

        request.setPassword(
                "admin123");

        request.setPhone(
                "9999999999");

        request.setAge(30);

        request.setGender("Male");

        request.setAddress(
                "Admin Office");

        return authService
                .registerAdmin(
                        request);
    }
}