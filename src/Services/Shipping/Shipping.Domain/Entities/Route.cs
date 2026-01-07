namespace Shipping.Domain.Entities;

public class Route
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public Guid OriginWarehouseId { get; set; }
    public Guid DestinationWarehouseId { get; set; }
    public List<RouteStop> Stops { get; set; } = new();
    public decimal Distance { get; set; }
    public string DistanceUnit { get; set; } = "km";
    public TimeSpan EstimatedDuration { get; set; }
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class RouteStop
{
    public int Order { get; set; }
    public string Location { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public TimeSpan? EstimatedArrival { get; set; }
}

