using MongoDB.Driver;
using Tracking.Domain.Entities;
using Tracking.Domain.Interfaces;
using Tracking.Infrastructure.Data;

namespace Tracking.Infrastructure.Repositories;

public class TrackingRepository : ITrackingRepository
{
    private readonly TrackingDbContext _context;

    public TrackingRepository(TrackingDbContext context)
    {
        _context = context;
    }

    public async Task<TrackingHistory?> GetByTrackingNumberAsync(string trackingNumber, CancellationToken cancellationToken = default)
    {
        return await _context.TrackingHistories
            .Find(t => t.TrackingNumber == trackingNumber)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<TrackingHistory?> GetByShipmentIdAsync(Guid shipmentId, CancellationToken cancellationToken = default)
    {
        var record = await _context.TrackingRecords
            .Find(r => r.ShipmentId == shipmentId)
            .FirstOrDefaultAsync(cancellationToken);

        if (record == null) return null;

        return await GetByTrackingNumberAsync(record.TrackingNumber, cancellationToken);
    }

    public async Task<IEnumerable<TrackingRecord>> GetRecentUpdatesAsync(string trackingNumber, int count = 10, CancellationToken cancellationToken = default)
    {
        var history = await GetByTrackingNumberAsync(trackingNumber, cancellationToken);
        if (history == null) return Enumerable.Empty<TrackingRecord>();

        return history.Records
            .OrderByDescending(r => r.Timestamp)
            .Take(count);
    }

    public async Task<TrackingHistory> CreateAsync(TrackingHistory history, CancellationToken cancellationToken = default)
    {
        await _context.TrackingHistories.InsertOneAsync(history, cancellationToken: cancellationToken);
        return history;
    }

    public async Task<TrackingHistory> AddRecordAsync(string trackingNumber, TrackingRecord record, CancellationToken cancellationToken = default)
    {
        var history = await GetByTrackingNumberAsync(trackingNumber, cancellationToken);
        
        if (history == null)
        {
            history = new TrackingHistory
            {
                Id = Guid.NewGuid(),
                TrackingNumber = trackingNumber,
                Records = new List<TrackingRecord> { record },
                CurrentStatus = record.Status,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };
            await _context.TrackingHistories.InsertOneAsync(history, cancellationToken: cancellationToken);
        }
        else
        {
            history.Records.Add(record);
            history.CurrentStatus = record.Status;
            history.UpdatedAt = DateTime.UtcNow;

            await _context.TrackingHistories.ReplaceOneAsync(
                t => t.TrackingNumber == trackingNumber,
                history,
                cancellationToken: cancellationToken);
        }

        // Also store individual record for querying
        await _context.TrackingRecords.InsertOneAsync(record, cancellationToken: cancellationToken);

        return history;
    }

    public async Task<bool> DeleteAsync(string trackingNumber, CancellationToken cancellationToken = default)
    {
        var result = await _context.TrackingHistories.DeleteOneAsync(
            t => t.TrackingNumber == trackingNumber,
            cancellationToken);
        return result.DeletedCount > 0;
    }
}

