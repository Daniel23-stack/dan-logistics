using Shared.Contracts.DTOs;
using Tracking.Application.Mappings;
using Tracking.Domain.Interfaces;

namespace Tracking.API.Features.GetTracking;

public static class GetTrackingEndpoint
{
    public static void MapGetTrackingEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/tracking/{trackingNumber}", async (string trackingNumber, ITrackingRepository repository) =>
        {
            var history = await repository.GetByTrackingNumberAsync(trackingNumber);
            
            if (history == null)
            {
                return Results.NotFound(ApiResponse.Failure("Tracking information not found"));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(history.ToDto()));
        })
        .WithName("GetTracking")
        .WithOpenApi()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status404NotFound);
    }
}

