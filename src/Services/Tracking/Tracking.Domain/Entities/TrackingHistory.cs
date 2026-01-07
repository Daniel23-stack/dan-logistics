namespace Tracking.Domain.Entities;

public class TrackingHistory
{
    public Guid Id { get; set; }
    public string TrackingNumber { get; set; } = string.Empty;
    public List<TrackingRecord> Records { get; set; } = new();
    public TrackingStatus CurrentStatus { get; set; } = TrackingStatus.Created;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

