using Notifications.Domain.Entities;

namespace Notifications.Application.DTOs;

public record NotificationDto(
    Guid Id,
    Guid UserId,
    NotificationType Type,
    NotificationChannel Channel,
    string Title,
    string Message,
    string? Data,
    bool IsRead,
    bool IsSent,
    DateTime? SentAt,
    DateTime? ReadAt,
    DateTime CreatedAt
);

public record SendNotificationDto(
    Guid UserId,
    NotificationType Type,
    NotificationChannel Channel,
    string Title,
    string Message,
    string? Data
);

