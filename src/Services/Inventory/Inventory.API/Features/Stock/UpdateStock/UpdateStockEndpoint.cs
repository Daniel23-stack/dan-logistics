using Inventory.Application.DTOs;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Inventory.API.Features.Stock.UpdateStock;

public static class UpdateStockEndpoint
{
    public static void MapUpdateStockEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPut("/api/stock/{productId:guid}/{warehouseId:guid}", [Authorize] async (
            Guid productId,
            Guid warehouseId,
            UpdateStockDto dto,
            IMediator mediator) =>
        {
            var result = await mediator.Send(new UpdateStockCommand(
                productId,
                warehouseId,
                dto.Quantity,
                dto.ReorderLevel,
                dto.ReorderQuantity
            ));

            if (result.IsFailure)
            {
                return Results.BadRequest(ApiResponse.Failure(result.Error));
            }

            return Results.Ok(ApiResponse<object>.SuccessResponse(result.Value!, "Stock updated successfully"));
        })
        .WithName("UpdateStock")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status400BadRequest);
    }
}

