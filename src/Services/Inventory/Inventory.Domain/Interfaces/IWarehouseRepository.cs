using Inventory.Domain.Entities;

namespace Inventory.Domain.Interfaces;

public interface IWarehouseRepository
{
    Task<Warehouse?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<Warehouse?> GetByCodeAsync(string code, CancellationToken cancellationToken = default);
    Task<IEnumerable<Warehouse>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Warehouse> AddAsync(Warehouse warehouse, CancellationToken cancellationToken = default);
    Task<Warehouse> UpdateAsync(Warehouse warehouse, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}

