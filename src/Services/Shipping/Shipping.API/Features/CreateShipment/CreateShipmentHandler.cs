using MediatR;
using Shared.Common.Behaviors;
using Shared.Contracts.Events;
using Shared.Contracts.Interfaces;
using Shipping.Application.DTOs;
using Shipping.Application.Mappings;
using Shipping.Domain.Interfaces;

namespace Shipping.API.Features.CreateShipment;

public class CreateShipmentHandler : IRequestHandler<CreateShipmentCommand, Result<ShipmentDto>>
{
    private readonly IShipmentRepository _shipmentRepository;
    private readonly IEventBus _eventBus;
    private readonly ILogger<CreateShipmentHandler> _logger;

    public CreateShipmentHandler(
        IShipmentRepository shipmentRepository,
        IEventBus eventBus,
        ILogger<CreateShipmentHandler> logger)
    {
        _shipmentRepository = shipmentRepository;
        _eventBus = eventBus;
        _logger = logger;
    }

    public async Task<Result<ShipmentDto>> Handle(CreateShipmentCommand request, CancellationToken cancellationToken)
    {
        // Check if shipment already exists for this order
        var existingShipment = await _shipmentRepository.GetByOrderIdAsync(request.OrderId, cancellationToken);
        if (existingShipment != null)
        {
            return Result.Failure<ShipmentDto>("Shipment already exists for this order");
        }

        var createDto = new CreateShipmentDto(
            request.OrderId,
            request.Carrier,
            request.OriginAddress,
            request.DestinationAddress,
            request.Weight,
            request.WeightUnit,
            request.Dimensions,
            request.PickupDate,
            request.Notes
        );

        var shipment = createDto.ToEntity();
        
        // Calculate estimated delivery (mock: 3-5 business days)
        shipment.EstimatedDelivery = DateTime.UtcNow.AddDays(new Random().Next(3, 6));
        
        // Calculate shipping cost (mock calculation)
        shipment.ShippingCost = CalculateShippingCost(request.Weight, request.Carrier);

        await _shipmentRepository.AddAsync(shipment, cancellationToken);

        _logger.LogInformation("Shipment created: {ShipmentId}, Tracking: {TrackingNumber}", 
            shipment.Id, shipment.TrackingNumber);

        // Publish event
        await _eventBus.PublishAsync(new ShipmentCreatedEvent(
            shipment.Id,
            shipment.OrderId,
            shipment.TrackingNumber,
            shipment.Carrier,
            shipment.EstimatedDelivery ?? DateTime.UtcNow.AddDays(5),
            shipment.CreatedAt
        ), cancellationToken);

        return Result.Success(shipment.ToDto());
    }

    private static decimal CalculateShippingCost(decimal weight, string carrier)
    {
        // Mock shipping cost calculation
        var baseRate = carrier.ToLower() switch
        {
            "fedex" => 12.99m,
            "ups" => 11.99m,
            "dhl" => 14.99m,
            "usps" => 8.99m,
            _ => 10.00m
        };

        return baseRate + (weight * 0.5m);
    }
}

