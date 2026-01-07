using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Orders.API.Features.GetOrder;

public static class GetOrderEndpoint
{
    public static void MapGetOrderEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/orders/{id:guid}", [Authorize] async (Guid id, IMediator mediator) =>
        {
            var result = await mediator.Send(new GetOrderQuery(id));

            if (result.IsFailure)
            {
                return Results.NotFound(ApiResponse.Failure(result.Error));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(result.Value!));
        })
        .WithName("GetOrder")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status404NotFound)
        .Produces(StatusCodes.Status401Unauthorized);
    }
}

