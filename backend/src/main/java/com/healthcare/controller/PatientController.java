package com.healthcare.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.dto.PatientProfileDTO;
import com.healthcare.entity.User;
import com.healthcare.repository.UserRepository;
import com.healthcare.service.PatientService;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin("*")
public class PatientController {

    private final PatientService patientService;
    
    private final UserRepository userRepository;

    public PatientController(
            PatientService patientService,
            UserRepository userRepository) {

        this.patientService =
                patientService;
        
        this.userRepository = userRepository;
    }

    // GET PATIENT BY ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getPatientById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                patientService.getPatientById(id));
    }

    // UPDATE PROFILE
    @PutMapping("/{id}")
    public ResponseEntity<User>
    updatePatientProfile(
            @PathVariable Long id,
            @RequestBody
            PatientProfileDTO dto) {

        return ResponseEntity.ok(
                patientService
                        .updatePatientProfile(
                                id,
                                dto));
    }
}