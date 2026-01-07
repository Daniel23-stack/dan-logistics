using MediatR;
using Orders.Application.DTOs;
using Orders.Application.Mappings;
using Orders.Domain.Interfaces;
using Shared.Contracts.DTOs;

namespace Orders.API.Features.GetOrders;

public class GetOrdersHandler : IRequestHandler<GetOrdersQuery, PaginatedList<OrderDto>>
{
    private readonly IOrderRepository _orderRepository;
    private readonly ILogger<GetOrdersHandler> _logger;

    public GetOrdersHandler(IOrderRepository orderRepository, ILogger<GetOrdersHandler> logger)
    {
        _orderRepository = orderRepository;
        _logger = logger;
    }

    public async Task<PaginatedList<OrderDto>> Handle(GetOrdersQuery request, CancellationToken cancellationToken)
    {
        var orders = await _orderRepository.GetAllAsync(request.Page, request.PageSize, cancellationToken);
        var totalCount = await _orderRepository.GetTotalCountAsync(cancellationToken);

        var orderDtos = orders.Select(o => o.ToDto()).ToList();

        return new PaginatedList<OrderDto>(orderDtos, totalCount, request.Page, request.PageSize);
    }
}

