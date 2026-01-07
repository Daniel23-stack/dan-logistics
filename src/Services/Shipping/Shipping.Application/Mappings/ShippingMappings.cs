using Shipping.Application.DTOs;
using Shipping.Domain.Entities;

namespace Shipping.Application.Mappings;

public static class ShippingMappings
{
    public static ShipmentDto ToDto(this Shipment shipment)
    {
        return new ShipmentDto(
            shipment.Id,
            shipment.OrderId,
            shipment.TrackingNumber,
            shipment.Carrier,
            shipment.Status,
            shipment.OriginAddress.ToDto(),
            shipment.DestinationAddress.ToDto(),
            shipment.Weight,
            shipment.WeightUnit,
            new DimensionsDto(
                shipment.Dimensions.Length,
                shipment.Dimensions.Width,
                shipment.Dimensions.Height,
                shipment.Dimensions.Unit
            ),
            shipment.ShippingCost,
            shipment.PickupDate,
            shipment.EstimatedDelivery,
            shipment.ActualDelivery,
            shipment.Notes,
            shipment.CreatedAt
        );
    }

    public static AddressDto ToDto(this ShippingAddress address)
    {
        return new AddressDto(
            address.Name,
            address.Street,
            address.City,
            address.State,
            address.ZipCode,
            address.Country,
            address.Phone
        );
    }

    public static Shipment ToEntity(this CreateShipmentDto dto)
    {
        return new Shipment
        {
            Id = Guid.NewGuid(),
            OrderId = dto.OrderId,
            TrackingNumber = GenerateTrackingNumber(),
            Carrier = dto.Carrier,
            Status = ShipmentStatus.Pending,
            OriginAddress = dto.OriginAddress.ToEntity(),
            DestinationAddress = dto.DestinationAddress.ToEntity(),
            Weight = dto.Weight,
            WeightUnit = dto.WeightUnit,
            Dimensions = dto.Dimensions != null ? new ShipmentDimensions
            {
                Length = dto.Dimensions.Length,
                Width = dto.Dimensions.Width,
                Height = dto.Dimensions.Height,
                Unit = dto.Dimensions.Unit
            } : new ShipmentDimensions(),
            PickupDate = dto.PickupDate,
            Notes = dto.Notes,
            CreatedAt = DateTime.UtcNow
        };
    }

    public static ShippingAddress ToEntity(this AddressDto dto)
    {
        return new ShippingAddress
        {
            Name = dto.Name,
            Street = dto.Street,
            City = dto.City,
            State = dto.State,
            ZipCode = dto.ZipCode,
            Country = dto.Country,
            Phone = dto.Phone
        };
    }

    private static string GenerateTrackingNumber()
    {
        return $"DL{DateTime.UtcNow:yyyyMMdd}{Guid.NewGuid().ToString()[..8].ToUpper()}";
    }
}

