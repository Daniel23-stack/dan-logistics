namespace Inventory.Application.DTOs;

public record ProductDto(
    Guid Id,
    string Name,
    string Description,
    string Sku,
    string Category,
    decimal Price,
    decimal Weight,
    string WeightUnit,
    DimensionsDto Dimensions,
    bool IsActive,
    DateTime CreatedAt,
    Dictionary<string, string> Attributes
);

public record DimensionsDto(
    decimal Length,
    decimal Width,
    decimal Height,
    string Unit
);

public record CreateProductDto(
    string Name,
    string Description,
    string Sku,
    string Category,
    decimal Price,
    decimal Weight,
    string WeightUnit,
    DimensionsDto? Dimensions,
    Dictionary<string, string>? Attributes
);

public record UpdateProductDto(
    string? Name,
    string? Description,
    string? Category,
    decimal? Price,
    decimal? Weight,
    bool? IsActive,
    Dictionary<string, string>? Attributes
);

public record StockDto(
    Guid Id,
    Guid ProductId,
    Guid WarehouseId,
    int Quantity,
    int ReservedQuantity,
    int AvailableQuantity,
    int ReorderLevel,
    int ReorderQuantity,
    bool IsLowStock,
    DateTime LastRestocked
);

public record UpdateStockDto(
    int Quantity,
    int? ReorderLevel,
    int? ReorderQuantity
);

public record ReserveStockDto(
    Guid ProductId,
    Guid WarehouseId,
    int Quantity
);

public record WarehouseDto(
    Guid Id,
    string Name,
    string Code,
    string Address,
    string City,
    string State,
    string ZipCode,
    string Country,
    string ContactEmail,
    string ContactPhone,
    bool IsActive,
    int Capacity,
    DateTime CreatedAt
);

public record CreateWarehouseDto(
    string Name,
    string Code,
    string Address,
    string City,
    string State,
    string ZipCode,
    string Country,
    string ContactEmail,
    string ContactPhone,
    int Capacity
);

