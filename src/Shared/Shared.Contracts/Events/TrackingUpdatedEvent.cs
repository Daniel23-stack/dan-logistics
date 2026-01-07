namespace Shared.Contracts.Events;

public record TrackingUpdatedEvent(
    Guid TrackingId,
    string TrackingNumber,
    string Status,
    string Location,
    double? Latitude,
    double? Longitude,
    DateTime UpdatedAt
);

