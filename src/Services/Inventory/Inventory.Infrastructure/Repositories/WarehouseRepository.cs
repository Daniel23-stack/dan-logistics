using Inventory.Domain.Entities;
using Inventory.Domain.Interfaces;
using Inventory.Infrastructure.Data;
using MongoDB.Driver;

namespace Inventory.Infrastructure.Repositories;

public class WarehouseRepository : IWarehouseRepository
{
    private readonly MongoDbContext _context;

    public WarehouseRepository(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<Warehouse?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _context.Warehouses
            .Find(w => w.Id == id)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<Warehouse?> GetByCodeAsync(string code, CancellationToken cancellationToken = default)
    {
        return await _context.Warehouses
            .Find(w => w.Code == code)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<IEnumerable<Warehouse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _context.Warehouses
            .Find(_ => true)
            .ToListAsync(cancellationToken);
    }

    public async Task<Warehouse> AddAsync(Warehouse warehouse, CancellationToken cancellationToken = default)
    {
        await _context.Warehouses.InsertOneAsync(warehouse, cancellationToken: cancellationToken);
        return warehouse;
    }

    public async Task<Warehouse> UpdateAsync(Warehouse warehouse, CancellationToken cancellationToken = default)
    {
        warehouse.UpdatedAt = DateTime.UtcNow;
        await _context.Warehouses.ReplaceOneAsync(w => w.Id == warehouse.Id, warehouse, cancellationToken: cancellationToken);
        return warehouse;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var result = await _context.Warehouses.DeleteOneAsync(w => w.Id == id, cancellationToken);
        return result.DeletedCount > 0;
    }
}

