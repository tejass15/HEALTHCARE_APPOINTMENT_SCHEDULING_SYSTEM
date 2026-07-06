package com.healthcare.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.healthcare.entity.Role;
import com.healthcare.entity.User;

public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByEmail(
            String email);

    // ADMIN SIDE
    List<User> findByRole(
            Role role);

    // PATIENT SIDE
    List<User> findByRoleAndActiveTrue(
            Role role);

    // SEARCH SPECIALIZATION
    List<User>
    findByRoleAndActiveTrueAndSpecializationContainingIgnoreCase(
            Role role,
            String specialization);

    // SEARCH NAME
    List<User>
    findByRoleAndActiveTrueAndFullNameContainingIgnoreCase(
            Role role,
            String fullName);
}