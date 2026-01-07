using Inventory.Application.DTOs;
using Inventory.Domain.Entities;

namespace Inventory.Application.Mappings;

public static class InventoryMappings
{
    public static ProductDto ToDto(this Product product)
    {
        return new ProductDto(
            product.Id,
            product.Name,
            product.Description,
            product.Sku,
            product.Category,
            product.Price,
            product.Weight,
            product.WeightUnit,
            new DimensionsDto(
                product.Dimensions.Length,
                product.Dimensions.Width,
                product.Dimensions.Height,
                product.Dimensions.Unit
            ),
            product.IsActive,
            product.CreatedAt,
            product.Attributes
        );
    }

    public static Product ToEntity(this CreateProductDto dto)
    {
        return new Product
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Description = dto.Description,
            Sku = dto.Sku,
            Category = dto.Category,
            Price = dto.Price,
            Weight = dto.Weight,
            WeightUnit = dto.WeightUnit,
            Dimensions = dto.Dimensions != null ? new ProductDimensions
            {
                Length = dto.Dimensions.Length,
                Width = dto.Dimensions.Width,
                Height = dto.Dimensions.Height,
                Unit = dto.Dimensions.Unit
            } : new ProductDimensions(),
            Attributes = dto.Attributes ?? new Dictionary<string, string>(),
            CreatedAt = DateTime.UtcNow
        };
    }

    public static StockDto ToDto(this Stock stock)
    {
        return new StockDto(
            stock.Id,
            stock.ProductId,
            stock.WarehouseId,
            stock.Quantity,
            stock.ReservedQuantity,
            stock.AvailableQuantity,
            stock.ReorderLevel,
            stock.ReorderQuantity,
            stock.IsLowStock,
            stock.LastRestocked
        );
    }

    public static WarehouseDto ToDto(this Warehouse warehouse)
    {
        return new WarehouseDto(
            warehouse.Id,
            warehouse.Name,
            warehouse.Code,
            warehouse.Address,
            warehouse.City,
            warehouse.State,
            warehouse.ZipCode,
            warehouse.Country,
            warehouse.ContactEmail,
            warehouse.ContactPhone,
            warehouse.IsActive,
            warehouse.Capacity,
            warehouse.CreatedAt
        );
    }

    public static Warehouse ToEntity(this CreateWarehouseDto dto)
    {
        return new Warehouse
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Code = dto.Code,
            Address = dto.Address,
            City = dto.City,
            State = dto.State,
            ZipCode = dto.ZipCode,
            Country = dto.Country,
            ContactEmail = dto.ContactEmail,
            ContactPhone = dto.ContactPhone,
            Capacity = dto.Capacity,
            CreatedAt = DateTime.UtcNow
        };
    }
}

