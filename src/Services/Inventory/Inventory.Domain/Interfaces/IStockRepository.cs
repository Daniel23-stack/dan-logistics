using Inventory.Domain.Entities;

namespace Inventory.Domain.Interfaces;

public interface IStockRepository
{
    Task<Stock?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Stock?> GetByProductAndWarehouseAsync(Guid productId, Guid warehouseId, CancellationToken cancellationToken = default);
    Task<IEnumerable<Stock>> GetByProductAsync(Guid productId, CancellationToken cancellationToken = default);
    Task<IEnumerable<Stock>> GetByWarehouseAsync(Guid warehouseId, CancellationToken cancellationToken = default);
    Task<IEnumerable<Stock>> GetLowStockItemsAsync(CancellationToken cancellationToken = default);
    Task<Stock> AddAsync(Stock stock, CancellationToken cancellationToken = default);
    Task<Stock> UpdateAsync(Stock stock, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}

