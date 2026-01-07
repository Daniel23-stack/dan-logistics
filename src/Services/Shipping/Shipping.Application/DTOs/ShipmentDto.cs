using Shipping.Domain.Entities;

namespace Shipping.Application.DTOs;

public record ShipmentDto(
    Guid Id,
    Guid OrderId,
    string TrackingNumber,
    string Carrier,
    ShipmentStatus Status,
    AddressDto OriginAddress,
    AddressDto DestinationAddress,
    decimal Weight,
    string WeightUnit,
    DimensionsDto Dimensions,
    decimal ShippingCost,
    DateTime? PickupDate,
    DateTime? EstimatedDelivery,
    DateTime? ActualDelivery,
    string? Notes,
    DateTime CreatedAt
);

public record AddressDto(
    string Name,
    string Street,
    string City,
    string State,
    string ZipCode,
    string Country,
    string Phone
);

public record DimensionsDto(
    decimal Length,
    decimal Width,
    decimal Height,
    string Unit
);

public record CreateShipmentDto(
    Guid OrderId,
    string Carrier,
    AddressDto OriginAddress,
    AddressDto DestinationAddress,
    decimal Weight,
    string WeightUnit,
    DimensionsDto? Dimensions,
    DateTime? PickupDate,
    string? Notes
);

public record UpdateShipmentStatusDto(
    ShipmentStatus Status,
    string? Notes
);

