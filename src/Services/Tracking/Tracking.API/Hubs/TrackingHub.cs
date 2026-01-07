using Microsoft.AspNetCore.SignalR;

namespace Tracking.API.Hubs;

public class TrackingHub : Hub
{
    private readonly ILogger<TrackingHub> _logger;

    public TrackingHub(ILogger<TrackingHub> logger)
    {
        _logger = logger;
    }

    public override async Task OnConnectedAsync()
    {
        _logger.LogInformation("Client connected to TrackingHub: {ConnectionId}", Context.ConnectionId);
        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        _logger.LogInformation("Client disconnected from TrackingHub: {ConnectionId}", Context.ConnectionId);
        await base.OnDisconnectedAsync(exception);
    }

    public async Task SubscribeToTracking(string trackingNumber)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"tracking-{trackingNumber}");
        _logger.LogInformation("Client {ConnectionId} subscribed to tracking: {TrackingNumber}", 
            Context.ConnectionId, trackingNumber);
    }

    public async Task UnsubscribeFromTracking(string trackingNumber)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, $"tracking-{trackingNumber}");
        _logger.LogInformation("Client {ConnectionId} unsubscribed from tracking: {TrackingNumber}", 
            Context.ConnectionId, trackingNumber);
    }
}

