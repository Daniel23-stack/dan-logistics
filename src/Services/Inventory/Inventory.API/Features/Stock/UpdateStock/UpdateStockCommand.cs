using Inventory.Application.DTOs;
using MediatR;
using Shared.Common.Behaviors;

namespace Inventory.API.Features.Stock.UpdateStock;

public record UpdateStockCommand(
    Guid ProductId,
    Guid WarehouseId,
    int Quantity,
    int? ReorderLevel,
    int? ReorderQuantity
) : IRequest<Result<StockDto>>;

