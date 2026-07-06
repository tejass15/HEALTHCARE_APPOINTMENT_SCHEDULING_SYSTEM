package com.healthcare.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.entity.DoctorAvailability;
import com.healthcare.entity.User;
import com.healthcare.repository.DoctorAvailabilityRepository;
import com.healthcare.service.DoctorAvailabilityService;

@RestController
@RequestMapping("/api/doctor-availability")
@CrossOrigin("*")
public class DoctorAvailabilityController {

    private final DoctorAvailabilityRepository availabilityRepository;
    
    private final DoctorAvailabilityService
    availabilityService;
    
    public DoctorAvailabilityController(
            DoctorAvailabilityRepository availabilityRepository,
            DoctorAvailabilityService availabilityService) {

        this.availabilityRepository = availabilityRepository;
        this.availabilityService =
                availabilityService;
    }

    // GET DOCTOR AVAILABILITY
    @GetMapping("/{doctorId}")
    public List<DoctorAvailability>
    getDoctorAvailability(
            @PathVariable Long doctorId) {

        return availabilityService
                .getDoctorAvailability(
                        doctorId);
    }

    // SAVE AVAILABILITY
    @PostMapping("/{doctorId}")
    public ResponseEntity<DoctorAvailability>
    saveAvailability(
            @PathVariable Long doctorId,
            @RequestBody DoctorAvailability availability) {

        User doctor = new User();

        doctor.setId(doctorId);

        availability.setDoctor(doctor);

        return ResponseEntity.ok(
                availabilityRepository
                        .save(availability));
    }

    // DELETE AVAILABILITY
    @DeleteMapping("/{id}")
    public ResponseEntity<String>
    deleteAvailability(
            @PathVariable Long id) {

        availabilityRepository.deleteById(id);

        return ResponseEntity.ok(
                "Deleted Successfully");
    }
}