using MediatR;
using Microsoft.AspNetCore.Authorization;
using Notifications.Application.DTOs;
using Shared.Contracts.DTOs;

namespace Notifications.API.Features.SendNotification;

public static class SendNotificationEndpoint
{
    public static void MapSendNotificationEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/notifications", [Authorize] async (SendNotificationDto dto, IMediator mediator) =>
        {
            var result = await mediator.Send(new SendNotificationCommand(
                dto.UserId,
                dto.Type,
                dto.Channel,
                dto.Title,
                dto.Message,
                dto.Data
            ));

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(result.Value!, "Notification sent successfully"));
        })
        .WithName("SendNotification")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status400BadRequest);
    }
}

