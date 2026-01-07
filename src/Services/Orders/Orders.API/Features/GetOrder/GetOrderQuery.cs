using MediatR;
using Orders.Application.DTOs;
using Shared.Common.Behaviors;

namespace Orders.API.Features.GetOrder;

public record GetOrderQuery(Guid OrderId) : IRequest<Result<OrderDto>>;

