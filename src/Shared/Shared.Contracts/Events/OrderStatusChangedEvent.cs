namespace Shared.Contracts.Events;

public record OrderStatusChangedEvent(
    Guid OrderId,
    string OldStatus,
    string NewStatus,
    DateTime ChangedAt
);

