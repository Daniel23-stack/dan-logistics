using Orders.Application.DTOs;
using Orders.Domain.Entities;

namespace Orders.Application.Mappings;

public static class OrderMappings
{
    public static OrderDto ToDto(this Order order)
    {
        return new OrderDto(
            order.Id,
            order.OrderNumber,
            order.CustomerId,
            order.CustomerEmail,
            order.CustomerName,
            order.Status,
            order.TotalAmount,
            order.ShippingAddress,
            order.ShippingCity,
            order.ShippingState,
            order.ShippingZipCode,
            order.ShippingCountry,
            order.Notes,
            order.CreatedAt,
            order.ShippedAt,
            order.DeliveredAt,
            order.Items.Select(i => i.ToDto()).ToList()
        );
    }

    public static OrderItemDto ToDto(this OrderItem item)
    {
        return new OrderItemDto(
            item.Id,
            item.ProductId,
            item.ProductName,
            item.Sku,
            item.Quantity,
            item.UnitPrice,
            item.TotalPrice
        );
    }

    public static Order ToEntity(this CreateOrderDto dto)
    {
        var order = new Order
        {
            Id = Guid.NewGuid(),
            OrderNumber = GenerateOrderNumber(),
            CustomerId = dto.CustomerId,
            CustomerEmail = dto.CustomerEmail,
            CustomerName = dto.CustomerName,
            Status = OrderStatus.Pending,
            ShippingAddress = dto.ShippingAddress,
            ShippingCity = dto.ShippingCity,
            ShippingState = dto.ShippingState,
            ShippingZipCode = dto.ShippingZipCode,
            ShippingCountry = dto.ShippingCountry,
            Notes = dto.Notes,
            CreatedAt = DateTime.UtcNow
        };

        foreach (var itemDto in dto.Items)
        {
            order.Items.Add(new OrderItem
            {
                Id = Guid.NewGuid(),
                OrderId = order.Id,
                ProductId = itemDto.ProductId,
                ProductName = itemDto.ProductName,
                Sku = itemDto.Sku,
                Quantity = itemDto.Quantity,
                UnitPrice = itemDto.UnitPrice
            });
        }

        order.TotalAmount = order.Items.Sum(i => i.TotalPrice);

        return order;
    }

    private static string GenerateOrderNumber()
    {
        return $"ORD-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString()[..8].ToUpper()}";
    }
}

