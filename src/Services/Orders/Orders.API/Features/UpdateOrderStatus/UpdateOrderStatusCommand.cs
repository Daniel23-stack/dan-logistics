using MediatR;
using Orders.Application.DTOs;
using Orders.Domain.Entities;
using Shared.Common.Behaviors;

namespace Orders.API.Features.UpdateOrderStatus;

public record UpdateOrderStatusCommand(
    Guid OrderId,
    OrderStatus Status,
    string? Notes
) : IRequest<Result<OrderDto>>;

