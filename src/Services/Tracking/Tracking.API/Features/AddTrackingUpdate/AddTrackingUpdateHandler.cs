using MediatR;
using Microsoft.AspNetCore.SignalR;
using Shared.Common.Behaviors;
using Shared.Contracts.Events;
using Shared.Contracts.Interfaces;
using Tracking.API.Hubs;
using Tracking.Application.DTOs;
using Tracking.Application.Mappings;
using Tracking.Domain.Entities;
using Tracking.Domain.Interfaces;

namespace Tracking.API.Features.AddTrackingUpdate;

public class AddTrackingUpdateHandler : IRequestHandler<AddTrackingUpdateCommand, Result<TrackingHistoryDto>>
{
    private readonly ITrackingRepository _trackingRepository;
    private readonly IHubContext<TrackingHub> _hubContext;
    private readonly IEventBus _eventBus;
    private readonly ILogger<AddTrackingUpdateHandler> _logger;

    public AddTrackingUpdateHandler(
        ITrackingRepository trackingRepository,
        IHubContext<TrackingHub> hubContext,
        IEventBus eventBus,
        ILogger<AddTrackingUpdateHandler> logger)
    {
        _trackingRepository = trackingRepository;
        _hubContext = hubContext;
        _eventBus = eventBus;
        _logger = logger;
    }

    public async Task<Result<TrackingHistoryDto>> Handle(AddTrackingUpdateCommand request, CancellationToken cancellationToken)
    {
        var record = new TrackingRecord
        {
            Id = Guid.NewGuid(),
            TrackingNumber = request.TrackingNumber,
            Status = request.Status,
            Location = request.Location,
            Latitude = request.Latitude,
            Longitude = request.Longitude,
            Description = request.Description,
            Carrier = request.Carrier,
            Facility = request.Facility,
            Timestamp = DateTime.UtcNow
        };

        var history = await _trackingRepository.AddRecordAsync(request.TrackingNumber, record, cancellationToken);

        _logger.LogInformation("Tracking update added: {TrackingNumber}, Status: {Status}, Location: {Location}",
            request.TrackingNumber, request.Status, request.Location);

        // Send real-time update via SignalR
        await _hubContext.Clients.Group($"tracking-{request.TrackingNumber}")
            .SendAsync("TrackingUpdated", record.ToDto(), cancellationToken);

        // Publish event
        await _eventBus.PublishAsync(new TrackingUpdatedEvent(
            record.Id,
            request.TrackingNumber,
            request.Status.ToString(),
            request.Location,
            request.Latitude,
            request.Longitude,
            DateTime.UtcNow
        ), cancellationToken);

        return Result.Success(history.ToDto());
    }
}

