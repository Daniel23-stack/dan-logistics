namespace Shared.Contracts.Events;

public record ShipmentCreatedEvent(
    Guid ShipmentId,
    Guid OrderId,
    string TrackingNumber,
    string Carrier,
    DateTime EstimatedDelivery,
    DateTime CreatedAt
);

