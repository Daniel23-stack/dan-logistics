using Microsoft.AspNetCore.Authorization;
using Shared.Contracts.DTOs;
using Shipping.Application.Mappings;
using Shipping.Domain.Interfaces;

namespace Shipping.API.Features.GetShipments;

public static class GetShipmentsEndpoint
{
    public static void MapGetShipmentsEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapGet("/api/shipments", [Authorize] async (int? page, int? pageSize, IShipmentRepository repository) =>
        {
            var shipments = await repository.GetAllAsync(page ?? 1, pageSize ?? 10);
            var totalCount = await repository.GetTotalCountAsync();
            var shipmentDtos = shipments.Select(s => s.ToDto()).ToList();
            
            var result = new PaginatedList<object>(
                shipmentDtos.Cast<object>().ToList(),
                totalCount,
                page ?? 1,
                pageSize ?? 10
            );
            
            return Results.Ok(ApiResponse<object>.SuccessResponse(result));
        })
        .WithName("GetShipments")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK);

        app.MapGet("/api/shipments/{id:guid}", [Authorize] async (Guid id, IShipmentRepository repository) =>
        {
            var shipment = await repository.GetByIdAsync(id);
            if (shipment == null)
            {
                return Results.NotFound(ApiResponse.Failure("Shipment not found"));
            }
            return Results.Ok(ApiResponse<object>.SuccessResponse(shipment.ToDto()));
        })
        .WithName("GetShipment")
        .WithOpenApi()
        .RequireAuthorization()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status404NotFound);

        app.MapGet("/api/shipments/tracking/{trackingNumber}", async (string trackingNumber, IShipmentRepository repository) =>
        {
            var shipment = await repository.GetByTrackingNumberAsync(trackingNumber);
            if (shipment == null)
            {
                return Results.NotFound(ApiResponse.Failure("Shipment not found"));
            }
            return Results.Ok(ApiResponse<object>.SuccessResponse(shipment.ToDto()));
        })
        .WithName("GetShipmentByTracking")
        .WithOpenApi()
        .Produces(StatusCodes.Status200OK)
        .Produces(StatusCodes.Status404NotFound);
    }
}

