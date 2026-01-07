using System.Text;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using Orders.API.Features.CreateOrder;
using Orders.API.Features.GetOrder;
using Orders.API.Features.GetOrders;
using Orders.API.Features.UpdateOrderStatus;
using Orders.API.Hubs;
using Orders.Infrastructure;
using Orders.Infrastructure.Data;
using Serilog;
using Serilog.Sinks.Elasticsearch;
using Shared.Common.Extensions;
using Shared.Common.Services;
using Shared.Contracts.Interfaces;

var builder = WebApplication.CreateBuilder(args);

// Configure Serilog
Log.Logger = new LoggerConfiguration()
    .ReadFrom.Configuration(builder.Configuration)
    .Enrich.FromLogContext()
    .Enrich.WithProperty("Application", "DanLogistics.Orders.API")
    .WriteTo.Console()
    .WriteTo.Elasticsearch(new ElasticsearchSinkOptions(new Uri(builder.Configuration["ElasticSearch:Uri"] ?? "http://localhost:9200"))
    {
        AutoRegisterTemplate = true,
        IndexFormat = $"danlogistics-orders-{DateTime.UtcNow:yyyy-MM}",
        NumberOfReplicas = 1,
        NumberOfShards = 2
    })
    .CreateLogger();

builder.Host.UseSerilog();

// Add services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    { 
        Title = "DanLogistics Orders API", 
        Version = "v1",
        Description = @"
## Orders API for DanLogistics Platform

This API allows you to manage orders in the DanLogistics system.

### Authentication
This API supports two authentication methods:
1. **JWT Bearer Token** - For user-based authentication
2. **API Key** - For third-party integrations (use `X-API-Key` header)

### Rate Limiting
- **100 requests per minute** for authenticated users
- **30 requests per minute** for API key access
- Rate limit headers are included in all responses

### Scopes (API Key)
- `orders:read` - Read order information
- `orders:write` - Create and update orders
",
        Contact = new OpenApiContact
        {
            Name = "DanLogistics Support",
            Email = "api-support@danlogistics.com",
            Url = new Uri("https://developers.danlogistics.com")
        },
        License = new OpenApiLicense
        {
            Name = "Commercial License",
            Url = new Uri("https://danlogistics.com/api-terms")
        }
    });

    // JWT Bearer authentication
    c.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        Description = "JWT Authorization header using the Bearer scheme. Enter 'Bearer' [space] and then your token.",
        Name = "Authorization",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "Bearer",
        BearerFormat = "JWT"
    });

    // API Key authentication
    c.AddSecurityDefinition("ApiKey", new OpenApiSecurityScheme
    {
        Description = "API Key for third-party access. Enter your API key in the X-API-Key header.",
        Name = "X-API-Key",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.ApiKey,
        Scheme = "ApiKey"
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        },
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "ApiKey"
                }
            },
            Array.Empty<string>()
        }
    });
});

// Configure JWT + API Key Authentication
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"] ?? "DanLogisticsSecretKey123456789012345678901234567890"))
    };

    // Configure SignalR authentication
    options.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            var accessToken = context.Request.Query["access_token"];
            var path = context.HttpContext.Request.Path;
            if (!string.IsNullOrEmpty(accessToken) && path.StartsWithSegments("/ordersHub"))
            {
                context.Token = accessToken;
            }
            return Task.CompletedTask;
        }
    };
})
.AddApiKeyAuthentication();  // Add API Key authentication

builder.Services.AddAuthorization(options =>
{
    // Policy for orders read access
    options.AddPolicy("OrdersRead", policy =>
    {
        policy.RequireAssertion(context =>
            context.User.Identity?.IsAuthenticated == true &&
            (context.User.HasClaim("scope", "orders:read") || 
             context.User.HasClaim(c => c.Type == System.Security.Claims.ClaimTypes.NameIdentifier)));
    });

    // Policy for orders write access
    options.AddPolicy("OrdersWrite", policy =>
    {
        policy.RequireAssertion(context =>
            context.User.Identity?.IsAuthenticated == true &&
            (context.User.HasClaim("scope", "orders:write") || 
             context.User.HasClaim(c => c.Type == System.Security.Claims.ClaimTypes.NameIdentifier)));
    });
});

// Add Rate Limiting
builder.Services.AddApiRateLimiting(options =>
{
    options.MaxRequests = 100;
    options.Window = TimeSpan.FromMinutes(1);
});

// Add SignalR
builder.Services.AddSignalR();

// Add MediatR
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<Program>());

// Add FluentValidation
builder.Services.AddValidatorsFromAssemblyContaining<Program>();

// Add Infrastructure
builder.Services.AddOrdersInfrastructure(builder.Configuration);

// Add Event Bus
builder.Services.AddSingleton<IEventBus, InMemoryEventBus>();

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader()
              .WithExposedHeaders("X-RateLimit-Limit", "X-RateLimit-Remaining", "X-RateLimit-Reset");
    });
});

// Add health checks
builder.Services.AddHealthChecks();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "DanLogistics Orders API v1");
        c.DocumentTitle = "DanLogistics Orders API";
        c.DefaultModelsExpandDepth(-1);
    });
}

app.UseCors("AllowAll");

// Apply rate limiting
app.UseApiRateLimiting();

app.UseAuthentication();
app.UseAuthorization();

// Map SignalR hub
app.MapHub<OrdersHub>("/ordersHub");

// Map endpoints
app.MapCreateOrderEndpoint();
app.MapGetOrderEndpoint();
app.MapGetOrdersEndpoint();
app.MapUpdateOrderStatusEndpoint();

app.UseHealthChecks("/health");

// API info endpoint
app.MapGet("/api", () => Results.Ok(new 
{ 
    Service = "DanLogistics Orders API", 
    Version = "1.0.0",
    Status = "Running", 
    Timestamp = DateTime.UtcNow,
    Documentation = "/swagger",
    RateLimits = new { RequestsPerMinute = 100 }
}))
.WithName("ApiInfo")
.WithOpenApi()
.WithTags("Info");

// Apply migrations
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<OrdersDbContext>();
    db.Database.EnsureCreated();
}

Log.Information("DanLogistics Orders API starting on port 5002...");

app.Run();
