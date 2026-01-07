namespace Tracking.Domain.Entities;

public class TrackingRecord
{
    public Guid Id { get; set; }
    public string TrackingNumber { get; set; } = string.Empty;
    public Guid ShipmentId { get; set; }
    public TrackingStatus Status { get; set; } = TrackingStatus.Created;
    public string Location { get; set; } = string.Empty;
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }
    public string Description { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    public string? Carrier { get; set; }
    public string? Facility { get; set; }
}

public enum TrackingStatus
{
    Created = 0,
    LabelCreated = 1,
    PickedUp = 2,
    InTransit = 3,
    ArrivedAtFacility = 4,
    DepartedFacility = 5,
    OutForDelivery = 6,
    Delivered = 7,
    DeliveryAttempted = 8,
    Exception = 9,
    Returned = 10
}

