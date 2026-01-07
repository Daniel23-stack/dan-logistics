using MediatR;
using Orders.Application.DTOs;
using Orders.Application.Mappings;
using Orders.Domain.Interfaces;
using Shared.Common.Behaviors;

namespace Orders.API.Features.GetOrder;

public class GetOrderHandler : IRequestHandler<GetOrderQuery, Result<OrderDto>>
{
    private readonly IOrderRepository _orderRepository;
    private readonly ILogger<GetOrderHandler> _logger;

    public GetOrderHandler(IOrderRepository orderRepository, ILogger<GetOrderHandler> logger)
    {
        _orderRepository = orderRepository;
        _logger = logger;
    }

    public async Task<Result<OrderDto>> Handle(GetOrderQuery request, CancellationToken cancellationToken)
    {
        var order = await _orderRepository.GetByIdAsync(request.OrderId, cancellationToken);

        if (order == null)
        {
            _logger.LogWarning("Order not found: {OrderId}", request.OrderId);
            return Result.Failure<OrderDto>("Order not found");
        }

        return Result.Success(order.ToDto());
    }
}

