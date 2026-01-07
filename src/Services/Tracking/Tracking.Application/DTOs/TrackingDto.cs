using Tracking.Domain.Entities;

namespace Tracking.Application.DTOs;

public record TrackingHistoryDto(
    Guid Id,
    string TrackingNumber,
    TrackingStatus CurrentStatus,
    List<TrackingRecordDto> Records,
    DateTime CreatedAt,
    DateTime UpdatedAt
);

public record TrackingRecordDto(
    Guid Id,
    string TrackingNumber,
    TrackingStatus Status,
    string Location,
    double? Latitude,
    double? Longitude,
    string Description,
    DateTime Timestamp,
    string? Carrier,
    string? Facility
);

public record AddTrackingUpdateDto(
    string TrackingNumber,
    TrackingStatus Status,
    string Location,
    double? Latitude,
    double? Longitude,
    string Description,
    string? Carrier,
    string? Facility
);

public record CreateTrackingDto(
    string TrackingNumber,
    Guid ShipmentId,
    string? Carrier
);

