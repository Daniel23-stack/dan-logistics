using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Notifications.Application.Mappings;
using Notifications.Domain.Interfaces;
using Shared.Contracts.DTOs;

namespace Notifications.API.Features.GetNotifications;

public static class GetNotificationsEndpoint
{
    public static void MapGetNotificationsEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/notifications", [Authorize] async (int? page, int? pageSize, ClaimsPrincipal user, INotificationRepository repository) =>
        {
            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !Guid.TryParse(userIdClaim, out var userId))
            {
                return Results.Unauthorized();
            }

            var notifications = await repository.GetByUserIdAsync(userId, page ?? 1, pageSize ?? 20);
            var notificationDtos = notifications.Select(n => n.ToDto()).ToList();

            return Results.Ok(ApiResponse<object>.SuccessResponse(notificationDtos));
        })
        .WithName("GetNotifications")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);

        app.MapGet("/api/notifications/unread", [Authorize] async (ClaimsPrincipal user, INotificationRepository repository) =>
        {
            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !Guid.TryParse(userIdClaim, out var userId))
            {
                return Results.Unauthorized();
            }

            var notifications = await repository.GetUnreadByUserIdAsync(userId);
            var notificationDtos = notifications.Select(n => n.ToDto()).ToList();

            return Results.Ok(ApiResponse<object>.SuccessResponse(notificationDtos));
        })
        .WithName("GetUnreadNotifications")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);

        app.MapGet("/api/notifications/unread/count", [Authorize] async (ClaimsPrincipal user, INotificationRepository repository) =>
        {
            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !Guid.TryParse(userIdClaim, out var userId))
            {
                return Results.Unauthorized();
            }

            var count = await repository.GetUnreadCountAsync(userId);

            return Results.Ok(ApiResponse<object>.SuccessResponse(new { count }));
        })
        .WithName("GetUnreadNotificationCount")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);

        app.MapPost("/api/notifications/{id:guid}/read", [Authorize] async (Guid id, INotificationRepository repository) =>
        {
            var result = await repository.MarkAsReadAsync(id);
            if (!result)
            {
                return Results.NotFound(ApiResponse.Failure("Notification not found"));
            }

            return Results.Ok(ApiResponse.Success("Notification marked as read"));
        })
        .WithName("MarkNotificationAsRead")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status404NotFound);

        app.MapPost("/api/notifications/read-all", [Authorize] async (ClaimsPrincipal user, INotificationRepository repository) =>
        {
            var userIdClaim = user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userIdClaim) || !Guid.TryParse(userIdClaim, out var userId))
            {
                return Results.Unauthorized();
            }

            await repository.MarkAllAsReadAsync(userId);

            return Results.Ok(ApiResponse.Success("All notifications marked as read"));
        })
        .WithName("MarkAllNotificationsAsRead")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);
    }
}

