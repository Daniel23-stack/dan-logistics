using Inventory.Application.DTOs;
using Inventory.Application.Mappings;
using Inventory.Domain.Entities;
using Inventory.Domain.Interfaces;
using MediatR;
using Shared.Common.Behaviors;
using Shared.Contracts.Events;
using Shared.Contracts.Interfaces;

namespace Inventory.API.Features.Stock.UpdateStock;

public class UpdateStockHandler : IRequestHandler<UpdateStockCommand, Result<StockDto>>
{
    private readonly IStockRepository _stockRepository;
    private readonly IProductRepository _productRepository;
    private readonly IEventBus _eventBus;
    private readonly ILogger<UpdateStockHandler> _logger;

    public UpdateStockHandler(
        IStockRepository stockRepository,
        IProductRepository productRepository,
        IEventBus eventBus,
        ILogger<UpdateStockHandler> logger)
    {
        _stockRepository = stockRepository;
        _productRepository = productRepository;
        _eventBus = eventBus;
        _logger = logger;
    }

    public async Task<Result<StockDto>> Handle(UpdateStockCommand request, CancellationToken cancellationToken)
    {
        var stock = await _stockRepository.GetByProductAndWarehouseAsync(
            request.ProductId, request.WarehouseId, cancellationToken);

        if (stock == null)
        {
            // Create new stock entry
            stock = new Domain.Entities.Stock
            {
                Id = Guid.NewGuid(),
                ProductId = request.ProductId,
                WarehouseId = request.WarehouseId,
                Quantity = request.Quantity,
                ReorderLevel = request.ReorderLevel ?? 10,
                ReorderQuantity = request.ReorderQuantity ?? 50,
                LastRestocked = DateTime.UtcNow
            };
            await _stockRepository.AddAsync(stock, cancellationToken);
            _logger.LogInformation("Stock entry created: {StockId}", stock.Id);
        }
        else
        {
            // Update existing stock
            stock.Quantity = request.Quantity;
            if (request.ReorderLevel.HasValue)
                stock.ReorderLevel = request.ReorderLevel.Value;
            if (request.ReorderQuantity.HasValue)
                stock.ReorderQuantity = request.ReorderQuantity.Value;
            stock.LastRestocked = DateTime.UtcNow;

            await _stockRepository.UpdateAsync(stock, cancellationToken);
            _logger.LogInformation("Stock updated: {StockId}, Quantity: {Quantity}", stock.Id, stock.Quantity);
        }

        // Check for low stock and publish event
        if (stock.IsLowStock)
        {
            var product = await _productRepository.GetByIdAsync(request.ProductId, cancellationToken);
            if (product != null)
            {
                await _eventBus.PublishAsync(new InventoryLowStockEvent(
                    product.Id,
                    product.Name,
                    product.Sku,
                    stock.AvailableQuantity,
                    stock.ReorderLevel,
                    request.WarehouseId,
                    DateTime.UtcNow
                ), cancellationToken);

                _logger.LogWarning("Low stock alert: Product {ProductName} ({Sku}), Available: {Available}",
                    product.Name, product.Sku, stock.AvailableQuantity);
            }
        }

        return Result.Success(stock.ToDto());
    }
}

