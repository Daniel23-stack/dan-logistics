using Inventory.Application.Mappings;
using Inventory.Domain.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;

namespace Inventory.API.Features.Warehouses.GetWarehouses;

public static class GetWarehousesEndpoint
{
    public static void MapGetWarehousesEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/warehouses", [Authorize] async (IWarehouseRepository repository) =>
        {
            var warehouses = await repository.GetAllAsync();
            var warehouseDtos = warehouses.Select(w => w.ToDto()).ToList();
            return Results.Ok(ApiResponse<object>.SuccessResponse(warehouseDtos));
        })
        .WithName("GetWarehouses")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);
    }
}

