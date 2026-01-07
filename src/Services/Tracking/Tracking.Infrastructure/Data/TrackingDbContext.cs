using Microsoft.Extensions.Configuration;
using MongoDB.Driver;
using Tracking.Domain.Entities;

namespace Tracking.Infrastructure.Data;

public class TrackingDbContext
{
    private readonly IMongoDatabase _database;

    public TrackingDbContext(IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("MongoDb") ?? "mongodb://localhost:27017";
        var databaseName = configuration["MongoDb:DatabaseName"] ?? "DanLogistics_Tracking";
        
        var client = new MongoClient(connectionString);
        _database = client.GetDatabase(databaseName);
    }

    public IMongoCollection<TrackingHistory> TrackingHistories => _database.GetCollection<TrackingHistory>("tracking_histories");
    public IMongoCollection<TrackingRecord> TrackingRecords => _database.GetCollection<TrackingRecord>("tracking_records");
}

