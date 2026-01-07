using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using System.Net;

namespace Shared.Common.RateLimiting;

public class RateLimitingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly IMemoryCache _cache;
    private readonly ILogger<RateLimitingMiddleware> _logger;
    private readonly RateLimitOptions _options;

    public RateLimitingMiddleware(
        RequestDelegate next,
        IMemoryCache cache,
        ILogger<RateLimitingMiddleware> logger,
        RateLimitOptions options)
    {
        _next = next;
        _cache = cache;
        _logger = logger;
        _options = options;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var clientId = GetClientIdentifier(context);
        var cacheKey = $"rate_limit_{clientId}";

        var clientStats = _cache.GetOrCreate(cacheKey, entry =>
        {
            entry.AbsoluteExpirationRelativeToNow = _options.Window;
            return new ClientRateLimitStats
            {
                WindowStart = DateTime.UtcNow,
                RequestCount = 0
            };
        });

        if (clientStats == null)
        {
            clientStats = new ClientRateLimitStats
            {
                WindowStart = DateTime.UtcNow,
                RequestCount = 0
            };
        }

        // Reset if window has expired
        if (DateTime.UtcNow - clientStats.WindowStart > _options.Window)
        {
            clientStats.WindowStart = DateTime.UtcNow;
            clientStats.RequestCount = 0;
        }

        clientStats.RequestCount++;

        // Add rate limit headers
        var remaining = Math.Max(0, _options.MaxRequests - clientStats.RequestCount);
        var resetTime = clientStats.WindowStart.Add(_options.Window);
        
        context.Response.Headers["X-RateLimit-Limit"] = _options.MaxRequests.ToString();
        context.Response.Headers["X-RateLimit-Remaining"] = remaining.ToString();
        context.Response.Headers["X-RateLimit-Reset"] = new DateTimeOffset(resetTime).ToUnixTimeSeconds().ToString();

        if (clientStats.RequestCount > _options.MaxRequests)
        {
            _logger.LogWarning("Rate limit exceeded for client {ClientId}", clientId);
            
            context.Response.StatusCode = (int)HttpStatusCode.TooManyRequests;
            context.Response.Headers["Retry-After"] = ((int)(resetTime - DateTime.UtcNow).TotalSeconds).ToString();
            
            await context.Response.WriteAsJsonAsync(new
            {
                error = "Rate limit exceeded",
                message = $"You have exceeded the rate limit of {_options.MaxRequests} requests per {_options.Window.TotalMinutes} minute(s).",
                retryAfter = (int)(resetTime - DateTime.UtcNow).TotalSeconds
            });
            
            return;
        }

        _cache.Set(cacheKey, clientStats, _options.Window);

        await _next(context);
    }

    private string GetClientIdentifier(HttpContext context)
    {
        // First, try to get API key client ID
        var clientId = context.User?.FindFirst("ClientId")?.Value;
        if (!string.IsNullOrEmpty(clientId))
        {
            return $"api_{clientId}";
        }

        // Then try authenticated user ID
        var userId = context.User?.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        if (!string.IsNullOrEmpty(userId))
        {
            return $"user_{userId}";
        }

        // Fall back to IP address
        var ipAddress = context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        return $"ip_{ipAddress}";
    }
}

public class ClientRateLimitStats
{
    public DateTime WindowStart { get; set; }
    public int RequestCount { get; set; }
}

public class RateLimitOptions
{
    public int MaxRequests { get; set; } = 100;
    public TimeSpan Window { get; set; } = TimeSpan.FromMinutes(1);
}

