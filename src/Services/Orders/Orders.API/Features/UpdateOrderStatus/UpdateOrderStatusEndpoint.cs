using MediatR;
using Microsoft.AspNetCore.Authorization;
using Orders.Application.DTOs;
using Shared.Contracts.DTOs;

namespace Orders.API.Features.UpdateOrderStatus;

public static class UpdateOrderStatusEndpoint
{
    public static void MapUpdateOrderStatusEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPut("/api/orders/{id:guid}/status", [Authorize] async (Guid id, UpdateOrderStatusDto dto, IMediator mediator) =>
        {
            var result = await mediator.Send(new UpdateOrderStatusCommand(id, dto.Status, dto.Notes));

            if (result.IsFailure)
            {
                return Results.NotFound(ApiResponse.Failure(result.Error));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(result.Value!, "Order status updated successfully"));
        })
        .WithName("UpdateOrderStatus")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status404NotFound)
        .Produces(StatusCodes.Status401Unauthorized);
    }
}

