package com.healthcare.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.healthcare.entity.Notification;
import com.healthcare.repository.NotificationRepository;

@Service
public class NotificationService {

    private final NotificationRepository
            notificationRepository;

    public NotificationService(
            NotificationRepository notificationRepository) {

        this.notificationRepository =
                notificationRepository;
    }

    // CREATE NOTIFICATION
    @Transactional
    public void createNotification(Long userId, String title, String message, Long appointmentId) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setAppointmentId(appointmentId); // ✅ Link saved here
        notification.setRead(false);
        notificationRepository.save(notification);
    }

    // GET USER NOTIFICATIONS
    public List<Notification>
    getNotifications(Long userId) {

        return notificationRepository
                .findByUserIdOrderByCreatedAtDesc(
                        userId);
    }

    // MARK AS READ
    public void markAsRead(Long id) {

        Notification notification =
                notificationRepository
                        .findById(id)
                        .orElseThrow();

        notification.setRead(true);

        notificationRepository.save(notification);
    }
}