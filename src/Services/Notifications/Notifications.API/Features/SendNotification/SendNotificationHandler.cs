using MediatR;
using Microsoft.AspNetCore.SignalR;
using Notifications.API.Hubs;
using Notifications.Application.DTOs;
using Notifications.Application.Mappings;
using Notifications.Domain.Entities;
using Notifications.Domain.Interfaces;
using Shared.Common.Behaviors;

namespace Notifications.API.Features.SendNotification;

public class SendNotificationHandler : IRequestHandler<SendNotificationCommand, Result<NotificationDto>>
{
    private readonly INotificationRepository _notificationRepository;
    private readonly IHubContext<NotificationsHub> _hubContext;
    private readonly ILogger<SendNotificationHandler> _logger;

    public SendNotificationHandler(
        INotificationRepository notificationRepository,
        IHubContext<NotificationsHub> hubContext,
        ILogger<SendNotificationHandler> logger)
    {
        _notificationRepository = notificationRepository;
        _hubContext = hubContext;
        _logger = logger;
    }

    public async Task<Result<NotificationDto>> Handle(SendNotificationCommand request, CancellationToken cancellationToken)
    {
        var notification = new Notification
        {
            Id = Guid.NewGuid(),
            UserId = request.UserId,
            Type = request.Type,
            Channel = request.Channel,
            Title = request.Title,
            Message = request.Message,
            Data = request.Data,
            CreatedAt = DateTime.UtcNow
        };

        // Handle different channels
        switch (request.Channel)
        {
            case NotificationChannel.InApp:
                // Send via SignalR
                await _hubContext.Clients.Group($"user-{request.UserId}")
                    .SendAsync("NotificationReceived", notification.ToDto(), cancellationToken);
                notification.IsSent = true;
                notification.SentAt = DateTime.UtcNow;
                break;

            case NotificationChannel.Email:
                // Mock email sending
                _logger.LogInformation("Sending email notification to user {UserId}: {Title}", request.UserId, request.Title);
                notification.IsSent = true;
                notification.SentAt = DateTime.UtcNow;
                break;

            case NotificationChannel.Sms:
                // Mock SMS sending
                _logger.LogInformation("Sending SMS notification to user {UserId}: {Title}", request.UserId, request.Title);
                notification.IsSent = true;
                notification.SentAt = DateTime.UtcNow;
                break;

            case NotificationChannel.Push:
                // Mock push notification
                _logger.LogInformation("Sending push notification to user {UserId}: {Title}", request.UserId, request.Title);
                notification.IsSent = true;
                notification.SentAt = DateTime.UtcNow;
                break;
        }

        await _notificationRepository.AddAsync(notification, cancellationToken);

        _logger.LogInformation("Notification sent: {NotificationId}, User: {UserId}, Type: {Type}",
            notification.Id, request.UserId, request.Type);

        return Result.Success(notification.ToDto());
    }
}

