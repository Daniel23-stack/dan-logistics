using MediatR;
using Orders.Application.DTOs;
using Orders.Application.Mappings;
using Orders.Domain.Interfaces;
using Shared.Common.Behaviors;
using Shared.Contracts.Events;
using Shared.Contracts.Interfaces;

namespace Orders.API.Features.CreateOrder;

public class CreateOrderHandler : IRequestHandler<CreateOrderCommand, Result<OrderDto>>
{
    private readonly IOrderRepository _orderRepository;
    private readonly IEventBus _eventBus;
    private readonly ILogger<CreateOrderHandler> _logger;

    public CreateOrderHandler(
        IOrderRepository orderRepository,
        IEventBus eventBus,
        ILogger<CreateOrderHandler> logger)
    {
        _orderRepository = orderRepository;
        _eventBus = eventBus;
        _logger = logger;
    }

    public async Task<Result<OrderDto>> Handle(CreateOrderCommand request, CancellationToken cancellationToken)
    {
        var createDto = new CreateOrderDto(
            request.CustomerId,
            request.CustomerEmail,
            request.CustomerName,
            request.ShippingAddress,
            request.ShippingCity,
            request.ShippingState,
            request.ShippingZipCode,
            request.ShippingCountry,
            request.Notes,
            request.Items
        );

        var order = createDto.ToEntity();
        
        await _orderRepository.AddAsync(order, cancellationToken);

        _logger.LogInformation("Order created: {OrderId}, OrderNumber: {OrderNumber}", order.Id, order.OrderNumber);

        // Publish event
        await _eventBus.PublishAsync(new OrderCreatedEvent(
            order.Id,
            order.CustomerId,
            order.CustomerEmail,
            order.TotalAmount,
            order.CreatedAt
        ), cancellationToken);

        return Result.Success(order.ToDto());
    }
}

