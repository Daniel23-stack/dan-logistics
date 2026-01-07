using Microsoft.EntityFrameworkCore;
using Shipping.Domain.Entities;

namespace Shipping.Infrastructure.Data;

public class ShippingDbContext : DbContext
{
    public ShippingDbContext(DbContextOptions<ShippingDbContext> options) : base(options)
    {
    }

    public DbSet<Shipment> Shipments => Set<Shipment>();
    public DbSet<Route> Routes => Set<Route>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Shipment>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.TrackingNumber).IsRequired().HasMaxLength(50);
            entity.HasIndex(e => e.TrackingNumber).IsUnique();
            entity.Property(e => e.Carrier).IsRequired().HasMaxLength(100);
            entity.Property(e => e.Status).HasConversion<string>();
            entity.Property(e => e.Weight).HasPrecision(18, 2);
            entity.Property(e => e.ShippingCost).HasPrecision(18, 2);
            
            entity.OwnsOne(e => e.OriginAddress, address =>
            {
                address.Property(a => a.Name).HasMaxLength(200);
                address.Property(a => a.Street).HasMaxLength(500);
                address.Property(a => a.City).HasMaxLength(100);
                address.Property(a => a.State).HasMaxLength(100);
                address.Property(a => a.ZipCode).HasMaxLength(20);
                address.Property(a => a.Country).HasMaxLength(100);
                address.Property(a => a.Phone).HasMaxLength(20);
            });

            entity.OwnsOne(e => e.DestinationAddress, address =>
            {
                address.Property(a => a.Name).HasMaxLength(200);
                address.Property(a => a.Street).HasMaxLength(500);
                address.Property(a => a.City).HasMaxLength(100);
                address.Property(a => a.State).HasMaxLength(100);
                address.Property(a => a.ZipCode).HasMaxLength(20);
                address.Property(a => a.Country).HasMaxLength(100);
                address.Property(a => a.Phone).HasMaxLength(20);
            });

            entity.OwnsOne(e => e.Dimensions, dim =>
            {
                dim.Property(d => d.Length).HasPrecision(18, 2);
                dim.Property(d => d.Width).HasPrecision(18, 2);
                dim.Property(d => d.Height).HasPrecision(18, 2);
            });
        });

        modelBuilder.Entity<Route>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Distance).HasPrecision(18, 2);
            entity.OwnsMany(e => e.Stops, stop =>
            {
                stop.Property(s => s.Location).HasMaxLength(200);
            });
        });
    }
}

