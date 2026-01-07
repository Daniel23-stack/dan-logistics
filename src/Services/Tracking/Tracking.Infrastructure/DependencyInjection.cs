using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Tracking.Domain.Interfaces;
using Tracking.Infrastructure.Data;
using Tracking.Infrastructure.Repositories;

namespace Tracking.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddTrackingInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddSingleton<TrackingDbContext>();
        services.AddScoped<ITrackingRepository, TrackingRepository>();

        return services;
    }
}

