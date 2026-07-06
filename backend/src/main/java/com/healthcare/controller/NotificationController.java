package com.healthcare.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.healthcare.entity.Notification;
import com.healthcare.service.NotificationService;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin("*")
public class NotificationController {

    private final NotificationService
            notificationService;

    public NotificationController(
            NotificationService notificationService) {

        this.notificationService =
                notificationService;
    }

    // GET USER NOTIFICATIONS
    @GetMapping("/{userId}")
    public ResponseEntity<List<Notification>>
    getNotifications(
            @PathVariable Long userId) {

        return ResponseEntity.ok(

                notificationService
                        .getNotifications(userId));
    }

    // MARK AS READ
    @PutMapping("/read/{id}")
    public ResponseEntity<String>
    markAsRead(
            @PathVariable Long id) {

        notificationService.markAsRead(id);

        return ResponseEntity.ok(
                "Notification Read");
    }
    
    @GetMapping("/count/{userId}")
    public ResponseEntity<Long> getUnreadCount(@PathVariable Long userId) {

        long count = notificationService.getNotifications(userId)
                .stream()
                .filter(n -> !n.isRead())
                .count();

        return ResponseEntity.ok(count);
    }
}