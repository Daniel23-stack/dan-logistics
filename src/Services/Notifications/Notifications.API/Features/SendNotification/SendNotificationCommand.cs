using MediatR;
using Notifications.Application.DTOs;
using Notifications.Domain.Entities;
using Shared.Common.Behaviors;

namespace Notifications.API.Features.SendNotification;

public record SendNotificationCommand(
    Guid UserId,
    NotificationType Type,
    NotificationChannel Channel,
    string Title,
    string Message,
    string? Data
) : IRequest<Result<NotificationDto>>;

