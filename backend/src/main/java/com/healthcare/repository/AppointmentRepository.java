package com.healthcare.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.healthcare.entity.Appointment;
import com.healthcare.entity.AppointmentStatus;
import com.healthcare.entity.User;

@Repository
public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {

    // PATIENT APPOINTMENTS
    List<Appointment> findByPatientId(
            Long patientId);

    // DOCTOR APPOINTMENTS
   
    List<Appointment> findByDoctorId(
            Long doctorId);

    // STATUS
    List<Appointment> findByStatus(
            AppointmentStatus status);

    // DOUBLE BOOKING CHECK
    boolean existsByDoctorIdAndAppointmentDateAndAppointmentTime(
            Long doctorId,
            LocalDate appointmentDate,
            LocalTime appointmentTime
    );
    
    
    void deleteByPatientId(Long patientId);
    
    @Query("""
    	    SELECT DISTINCT a.patient
    	    FROM Appointment a
    	    WHERE a.doctor.id = :doctorId
    	""")
    	List<User> findPatientsByDoctorId(@Param("doctorId") Long doctorId);
}