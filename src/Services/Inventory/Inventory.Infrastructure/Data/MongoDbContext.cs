using Inventory.Domain.Entities;
using Microsoft.Extensions.Configuration;
using MongoDB.Driver;

namespace Inventory.Infrastructure.Data;

public class MongoDbContext
{
    private readonly IMongoDatabase _database;

    public MongoDbContext(IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("MongoDb") ?? "mongodb://localhost:27017";
        var databaseName = configuration["MongoDb:DatabaseName"] ?? "DanLogistics_Inventory";
        
        var client = new MongoClient(connectionString);
        _database = client.GetDatabase(databaseName);
    }

    public IMongoCollection<Product> Products => _database.GetCollection<Product>("products");
    public IMongoCollection<Stock> Stocks => _database.GetCollection<Stock>("stocks");
    public IMongoCollection<Warehouse> Warehouses => _database.GetCollection<Warehouse>("warehouses");
}

