using MediatR;
using Orders.Application.DTOs;
using Orders.Application.Mappings;
using Orders.Domain.Entities;
using Orders.Domain.Interfaces;
using Shared.Common.Behaviors;
using Shared.Contracts.Events;
using Shared.Contracts.Interfaces;

namespace Orders.API.Features.UpdateOrderStatus;

public class UpdateOrderStatusHandler : IRequestHandler<UpdateOrderStatusCommand, Result<OrderDto>>
{
    private readonly IOrderRepository _orderRepository;
    private readonly IEventBus _eventBus;
    private readonly ILogger<UpdateOrderStatusHandler> _logger;

    public UpdateOrderStatusHandler(
        IOrderRepository orderRepository,
        IEventBus eventBus,
        ILogger<UpdateOrderStatusHandler> logger)
    {
        _orderRepository = orderRepository;
        _eventBus = eventBus;
        _logger = logger;
    }

    public async Task<Result<OrderDto>> Handle(UpdateOrderStatusCommand request, CancellationToken cancellationToken)
    {
        var order = await _orderRepository.GetByIdAsync(request.OrderId, cancellationToken);

        if (order == null)
        {
            _logger.LogWarning("Order not found for status update: {OrderId}", request.OrderId);
            return Result.Failure<OrderDto>("Order not found");
        }

        var oldStatus = order.Status;
        order.Status = request.Status;
        
        if (!string.IsNullOrEmpty(request.Notes))
        {
            order.Notes = request.Notes;
        }

        // Update timestamps based on status
        if (request.Status == OrderStatus.Shipped)
        {
            order.ShippedAt = DateTime.UtcNow;
        }
        else if (request.Status == OrderStatus.Delivered)
        {
            order.DeliveredAt = DateTime.UtcNow;
        }

        await _orderRepository.UpdateAsync(order, cancellationToken);

        _logger.LogInformation("Order status updated: {OrderId}, {OldStatus} -> {NewStatus}", 
            order.Id, oldStatus, request.Status);

        // Publish event
        await _eventBus.PublishAsync(new OrderStatusChangedEvent(
            order.Id,
            oldStatus.ToString(),
            request.Status.ToString(),
            DateTime.UtcNow
        ), cancellationToken);

        return Result.Success(order.ToDto());
    }
}

