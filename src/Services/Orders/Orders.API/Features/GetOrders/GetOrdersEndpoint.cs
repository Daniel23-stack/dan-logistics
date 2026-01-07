using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Orders.API.Features.GetOrders;

public static class GetOrdersEndpoint
{
    public static void MapGetOrdersEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/orders", [Authorize] async (int? page, int? pageSize, IMediator mediator) =>
        {
            var result = await mediator.Send(new GetOrdersQuery(page ?? 1, pageSize ?? 10));
            return Results.Ok(ApiResponse<object>.SuccessResponse(result));
        })
        .WithName("GetOrders")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status401Unauthorized);
    }
}

