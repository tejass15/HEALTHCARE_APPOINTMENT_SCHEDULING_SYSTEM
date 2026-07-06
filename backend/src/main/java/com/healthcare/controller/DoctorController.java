package com.healthcare.controller;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.dto.PatientDTO;
import com.healthcare.entity.User;
import com.healthcare.repository.UserRepository;
import com.healthcare.service.DoctorService;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin("*")
public class DoctorController {

    private final DoctorService doctorService;
    private final UserRepository userRepository; // FIX: Switch from DoctorRepository to UserRepository

    // CONSTRUCTOR
    public DoctorController(DoctorService doctorService, UserRepository userRepository) {
        this.doctorService = doctorService;
        this.userRepository = userRepository;
    }

    // GET ALL DOCTORS (Returns doctors from the 'users' table)
    @GetMapping
    public ResponseEntity<List<User>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    // SEARCH BY NAME
    @GetMapping("/search")
    public ResponseEntity<List<User>> searchDoctorByName(@RequestParam String name) {
        return ResponseEntity.ok(doctorService.searchDoctorByName(name));
    }

    // SEARCH BY SPECIALIZATION
    @GetMapping("/specialization")
    public ResponseEntity<List<User>> searchBySpecialization(@RequestParam String specialization) {
        return ResponseEntity.ok(doctorService.searchDoctorBySpecialization(specialization));
    }

    // GET DOCTOR BY ID (FIX: Now returns User entity cleanly)
    @GetMapping("/{id}")
    public ResponseEntity<User> getDoctorById(@PathVariable Long id) {
        return ResponseEntity.ok(doctorService.getDoctorById(id));
    }

    // UPDATE DOCTOR PROFILE (FIX: Completely remmapped to update the 'users' table row)
    @PutMapping("/update/{id}")
    public ResponseEntity<User> updateDoctor(
            @PathVariable Long id,
            @RequestBody User updatedDoctor) {

        // Find the doctor directly in your central 'users' table
        User doctor = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor Account Not Found"));

        // Update core identity/contact fields
        doctor.setFullName(updatedDoctor.getFullName());
        doctor.setPhone(updatedDoctor.getPhone());
        doctor.setAge(updatedDoctor.getAge());
        doctor.setGender(updatedDoctor.getGender());
        doctor.setAddress(updatedDoctor.getAddress());

        // Update specialized medical fields stored directly on the user row
        doctor.setSpecialization(updatedDoctor.getSpecialization());
        doctor.setExperience(updatedDoctor.getExperience());
        doctor.setQualification(updatedDoctor.getQualification());
        doctor.setHospitalName(updatedDoctor.getHospitalName());
        doctor.setConsultationFee(updatedDoctor.getConsultationFee());

        // Save back into the unified database table
        User savedDoctor = userRepository.save(doctor);

        return ResponseEntity.ok(savedDoctor);
    }
    
    @GetMapping("/patients/{doctorId}")
    public List<PatientDTO> getPatients(@PathVariable Long doctorId) {
        System.out.println("Doctor ID received: " + doctorId);
        return doctorService.getPatientsByDoctor(doctorId);
    }
}