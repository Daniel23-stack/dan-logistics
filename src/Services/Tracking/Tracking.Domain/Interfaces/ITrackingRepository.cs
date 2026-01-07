using Tracking.Domain.Entities;

namespace Tracking.Domain.Interfaces;

public interface ITrackingRepository
{
    Task<TrackingHistory?> GetByTrackingNumberAsync(string trackingNumber, CancellationToken cancellationToken = default);
    Task<TrackingHistory?> GetByShipmentIdAsync(Guid shipmentId, CancellationToken cancellationToken = default);
    Task<IEnumerable<TrackingRecord>> GetRecentUpdatesAsync(string trackingNumber, int count = 10, CancellationToken cancellationToken = default);
    Task<TrackingHistory> CreateAsync(TrackingHistory history, CancellationToken cancellationToken = default);
    Task<TrackingHistory> AddRecordAsync(string trackingNumber, TrackingRecord record, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(string trackingNumber, CancellationToken cancellationToken = default);
}

