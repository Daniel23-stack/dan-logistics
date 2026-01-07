using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Orders.API.Features.CreateOrder;

public static class CreateOrderEndpoint
{
    public static void MapCreateOrderEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/orders", [Authorize] async (CreateOrderCommand command, IMediator mediator) =>
        {
            var result = await mediator.Send(command);

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Created($"/api/orders/{result.Value!.Id}", 
                ApiResponse<object>.SuccessResponse(result.Value!, "Order created successfully"));
        })
        .WithName("CreateOrder")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status201Created)
        .Produces(StatusCodes.Status400BadRequest)
        .Produces(StatusCodes.Status401Unauthorized);
    }
}

