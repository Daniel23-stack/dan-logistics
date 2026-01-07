using Inventory.Domain.Entities;
using Inventory.Domain.Interfaces;
using Inventory.Infrastructure.Data;
using MongoDB.Driver;

namespace Inventory.Infrastructure.Repositories;

public class StockRepository : IStockRepository
{
    private readonly MongoDbContext _context;

    public StockRepository(MongoDbContext context)
    {
        _context = context;
    }

    public async Task<Stock?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _context.Stocks
            .Find(s => s.Id == id)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<Stock?> GetByProductAndWarehouseAsync(Guid productId, Guid warehouseId, CancellationToken cancellationToken = default)
    {
        return await _context.Stocks
            .Find(s => s.ProductId == productId && s.WarehouseId == warehouseId)
            .FirstOrDefaultAsync(cancellationToken);
    }

    public async Task<IEnumerable<Stock>> GetByProductAsync(Guid productId, CancellationToken cancellationToken = default)
    {
        return await _context.Stocks
            .Find(s => s.ProductId == productId)
            .ToListAsync(cancellationToken);
    }

    public async Task<IEnumerable<Stock>> GetByWarehouseAsync(Guid warehouseId, CancellationToken cancellationToken = default)
    {
        return await _context.Stocks
            .Find(s => s.WarehouseId == warehouseId)
            .ToListAsync(cancellationToken);
    }

    public async Task<IEnumerable<Stock>> GetLowStockItemsAsync(CancellationToken cancellationToken = default)
    {
        // Get all stocks and filter in memory for IsLowStock
        var allStocks = await _context.Stocks.Find(_ => true).ToListAsync(cancellationToken);
        return allStocks.Where(s => s.IsLowStock);
    }

    public async Task<Stock> AddAsync(Stock stock, CancellationToken cancellationToken = default)
    {
        await _context.Stocks.InsertOneAsync(stock, cancellationToken: cancellationToken);
        return stock;
    }

    public async Task<Stock> UpdateAsync(Stock stock, CancellationToken cancellationToken = default)
    {
        stock.UpdatedAt = DateTime.UtcNow;
        await _context.Stocks.ReplaceOneAsync(s => s.Id == stock.Id, stock, cancellationToken: cancellationToken);
        return stock;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var result = await _context.Stocks.DeleteOneAsync(s => s.Id == id, cancellationToken);
        return result.DeletedCount > 0;
    }
}

