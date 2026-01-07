using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;
using Tracking.Application.DTOs;

namespace Tracking.API.Features.AddTrackingUpdate;

public static class AddTrackingUpdateEndpoint
{
    public static void MapAddTrackingUpdateEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/tracking/update", [Authorize] async (AddTrackingUpdateDto dto, IMediator mediator) =>
        {
            var result = await mediator.Send(new AddTrackingUpdateCommand(
                dto.TrackingNumber,
                dto.Status,
                dto.Location,
                dto.Latitude,
                dto.Longitude,
                dto.Description,
                dto.Carrier,
                dto.Facility
            ));

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(result.Value!, "Tracking update added"));
        })
        .WithName("AddTrackingUpdate")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status400BadRequest);
    }
}

