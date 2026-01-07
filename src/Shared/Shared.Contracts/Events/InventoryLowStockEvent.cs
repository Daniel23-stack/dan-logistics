namespace Shared.Contracts.Events;

public record InventoryLowStockEvent(
    Guid ProductId,
    string ProductName,
    string Sku,
    int CurrentStock,
    int ReorderLevel,
    Guid WarehouseId,
    DateTime DetectedAt
);

