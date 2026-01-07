using MediatR;
using Orders.Application.DTOs;
using Shared.Contracts.DTOs;

namespace Orders.API.Features.GetOrders;

public record GetOrdersQuery(int Page = 1, int PageSize = 10) : IRequest<PaginatedList<OrderDto>>;

