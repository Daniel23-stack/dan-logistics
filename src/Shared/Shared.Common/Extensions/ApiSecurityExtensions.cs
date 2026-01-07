using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Shared.Common.ApiKeys;
using Shared.Common.RateLimiting;

namespace Shared.Common.Extensions;

public static class ApiSecurityExtensions
{
    public const string ApiKeyScheme = "ApiKey";

    /// <summary>
    /// Adds API key authentication to the service collection
    /// </summary>
    public static AuthenticationBuilder AddApiKeyAuthentication(this AuthenticationBuilder builder)
    {
        builder.Services.AddSingleton<IApiKeyValidator, InMemoryApiKeyValidator>();
        
        return builder.AddScheme<ApiKeyAuthenticationOptions, ApiKeyAuthenticationHandler>(
            ApiKeyScheme, 
            options => { });
    }

    /// <summary>
    /// Adds rate limiting services
    /// </summary>
    public static IServiceCollection AddApiRateLimiting(this IServiceCollection services, Action<RateLimitOptions>? configure = null)
    {
        var options = new RateLimitOptions();
        configure?.Invoke(options);
        
        services.AddSingleton(options);
        services.AddMemoryCache();
        
        return services;
    }

    /// <summary>
    /// Uses rate limiting middleware
    /// </summary>
    public static IApplicationBuilder UseApiRateLimiting(this IApplicationBuilder app)
    {
        return app.UseMiddleware<RateLimitingMiddleware>();
    }
}

