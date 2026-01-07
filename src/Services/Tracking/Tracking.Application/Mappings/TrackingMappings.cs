using Tracking.Application.DTOs;
using Tracking.Domain.Entities;

namespace Tracking.Application.Mappings;

public static class TrackingMappings
{
    public static TrackingHistoryDto ToDto(this TrackingHistory history)
    {
        return new TrackingHistoryDto(
            history.Id,
            history.TrackingNumber,
            history.CurrentStatus,
            history.Records.Select(r => r.ToDto()).ToList(),
            history.CreatedAt,
            history.UpdatedAt
        );
    }

    public static TrackingRecordDto ToDto(this TrackingRecord record)
    {
        return new TrackingRecordDto(
            record.Id,
            record.TrackingNumber,
            record.Status,
            record.Location,
            record.Latitude,
            record.Longitude,
            record.Description,
            record.Timestamp,
            record.Carrier,
            record.Facility
        );
    }

    public static TrackingRecord ToEntity(this AddTrackingUpdateDto dto)
    {
        return new TrackingRecord
        {
            Id = Guid.NewGuid(),
            TrackingNumber = dto.TrackingNumber,
            Status = dto.Status,
            Location = dto.Location,
            Latitude = dto.Latitude,
            Longitude = dto.Longitude,
            Description = dto.Description,
            Carrier = dto.Carrier,
            Facility = dto.Facility,
            Timestamp = DateTime.UtcNow
        };
    }
}

