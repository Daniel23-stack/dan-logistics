using MediatR;
using Shared.Common.Behaviors;
using Shipping.Application.DTOs;

namespace Shipping.API.Features.CreateShipment;

public record CreateShipmentCommand(
    Guid OrderId,
    string Carrier,
    AddressDto OriginAddress,
    AddressDto DestinationAddress,
    decimal Weight,
    string WeightUnit,
    DimensionsDto? Dimensions,
    DateTime? PickupDate,
    string? Notes
) : IRequest<Result<ShipmentDto>>;

