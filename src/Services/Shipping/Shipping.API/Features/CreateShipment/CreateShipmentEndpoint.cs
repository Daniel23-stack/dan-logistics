using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Shipping.API.Features.CreateShipment;

public static class CreateShipmentEndpoint
{
    public static void MapCreateShipmentEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/shipments", [Authorize] async (CreateShipmentCommand command, IMediator mediator) =>
        {
            var result = await mediator.Send(command);

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Created($"/api/shipments/{result.Value!.Id}",
                ApiResponse<object>.SuccessResponse(result.Value!, "Shipment created successfully"));
        })
        .WithName("CreateShipment")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest);
    }
}

