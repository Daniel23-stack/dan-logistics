using Notifications.Application.DTOs;
using Notifications.Domain.Entities;

namespace Notifications.Application.Mappings;

public static class NotificationMappings
{
    public static NotificationDto ToDto(this Notification notification)
    {
        return new NotificationDto(
            notification.Id,
            notification.UserId,
            notification.Type,
            notification.Channel,
            notification.Title,
            notification.Message,
            notification.Data,
            notification.IsRead,
            notification.IsSent,
            notification.SentAt,
            notification.ReadAt,
            notification.CreatedAt
        );
    }

    public static Notification ToEntity(this SendNotificationDto dto)
    {
        return new Notification
        {
            Id = Guid.NewGuid(),
            UserId = dto.UserId,
            Type = dto.Type,
            Channel = dto.Channel,
            Title = dto.Title,
            Message = dto.Message,
            Data = dto.Data,
            CreatedAt = DateTime.UtcNow
        };
    }
}

