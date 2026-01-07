using MediatR;
using Shared.Common.Behaviors;
using Tracking.Application.DTOs;
using Tracking.Domain.Entities;

namespace Tracking.API.Features.AddTrackingUpdate;

public record AddTrackingUpdateCommand(
    string TrackingNumber,
    TrackingStatus Status,
    string Location,
    double? Latitude,
    double? Longitude,
    string Description,
    string? Carrier,
    string? Facility
) : IRequest<Result<TrackingHistoryDto>>;

