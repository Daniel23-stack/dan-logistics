using MediatR;
using Orders.Application.DTOs;
using Shared.Common.Behaviors;

namespace Orders.API.Features.CreateOrder;

public record CreateOrderCommand(
    Guid CustomerId,
    string CustomerEmail,
    string CustomerName,
    string ShippingAddress,
    string ShippingCity,
    string ShippingState,
    string ShippingZipCode,
    string ShippingCountry,
    string? Notes,
    List<CreateOrderItemDto> Items
) : IRequest<Result<OrderDto>>;

