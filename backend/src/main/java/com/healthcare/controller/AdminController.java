package com.healthcare.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.dto.AdminDoctorDTO;
import com.healthcare.dto.DashboardResponse;
import com.healthcare.entity.Appointment;
import com.healthcare.entity.User;
import com.healthcare.service.AdminService;

import com.healthcare.dto.DoctorCredentialsResponse;
@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

    private final AdminService
            adminService;

    public AdminController(
            AdminService adminService) {

        this.adminService =
                adminService;
    }

    // =========================
    // ADD DOCTOR
    // =========================

 // ADD DOCTOR
    @PostMapping("/doctor")
    public ResponseEntity<DoctorCredentialsResponse>
    addDoctor(
            @RequestBody
            AdminDoctorDTO request) {

        return ResponseEntity.ok(
                adminService.addDoctor(request));
    }

    // =========================
    // GET DOCTORS
    // =========================

    @GetMapping("/doctors")
    public ResponseEntity<List<User>>
    getDoctors() {

        return ResponseEntity.ok(
                adminService
                        .getAllDoctors());
    }

    // =========================
    // GET PATIENTS
    // =========================

    @GetMapping("/patients")
    public ResponseEntity<List<User>>
    getPatients() {

        return ResponseEntity.ok(
                adminService
                        .getAllPatients());
    }

    // =========================
    // DELETE DOCTOR
    // =========================

    @DeleteMapping("/doctor/{id}")
    public ResponseEntity<String>
    deleteDoctor(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                adminService
                        .deleteDoctor(id));
    }

    // =========================
    // ACTIVATE
    // =========================

    @PutMapping("/doctor/activate/{id}")
    public ResponseEntity<String>
    activateDoctor(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                adminService
                        .activateDoctor(id));
    }

    // =========================
    // DEACTIVATE
    // =========================

    @PutMapping("/doctor/deactivate/{id}")
    public ResponseEntity<String>
    deactivateDoctor(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                adminService
                        .deactivateDoctor(id));
    }

    // =========================
    // APPOINTMENTS
    // =========================

    @GetMapping("/appointments")
    public ResponseEntity<List<Appointment>>
    appointments() {

        return ResponseEntity.ok(
                adminService
                        .getAllAppointments());
    }

    // =========================
    // DASHBOARD
    // =========================

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse>
    dashboard() {

        return ResponseEntity.ok(
                adminService
                        .getDashboardStats());
    }
    
 // GET ADMIN PROFILE
    @GetMapping("/profile/{id}")
    public ResponseEntity<User> getAdminProfile(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                adminService.getAdminProfile(id));
    }

    // UPDATE ADMIN PROFILE
    @PutMapping("/profile/{id}")
    public ResponseEntity<User> updateAdminProfile(
            @PathVariable Long id,
            @RequestBody User user) {

        return ResponseEntity.ok(
                adminService.updateAdminProfile(id, user));
    }
    
    @PutMapping("/patients/{id}/status")
    public ResponseEntity<?> togglePatientStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, Boolean> payload) {
        try {
            Boolean isActive = payload.get("active");
            if (isActive == null) {
                return ResponseEntity.badRequest().body("Missing structural status tracking key 'active'");
            }
            
            adminService.updatePatientStatus(id, isActive);
            return ResponseEntity.ok().body("Patient configuration state updated securely.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error changing context status: " + e.getMessage());
        }
    }

    // ==========================================
    // 🛠️ FIX DELETE: Clear rows safely
    // ==========================================
    @DeleteMapping("/patients/{id}")
    public ResponseEntity<String>
    deletePatient(
            @PathVariable Long id) {

        adminService.deletePatient(id);

        return ResponseEntity.ok(
                "Patient Deleted Successfully");
    }
}