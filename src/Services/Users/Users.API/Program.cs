using System.Text;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Serilog;
using Serilog.Sinks.Elasticsearch;
using Users.API.Features.GetProfile;
using Users.API.Features.Login;
using Users.API.Features.Register;
using Users.Infrastructure;
using Users.Infrastructure.Data;

var builder = WebApplication.CreateBuilder(args);

// Configure Serilog
Log.Logger = new LoggerConfiguration()
    .ReadFrom.Configuration(builder.Configuration)
    .Enrich.FromLogContext()
    .Enrich.WithProperty("Application", "DanLogistics.Users.API")
    .WriteTo.Console()
    .WriteTo.Elasticsearch(new ElasticsearchSinkOptions(new Uri(builder.Configuration["ElasticSearch:Uri"] ?? "http://localhost:9200"))
    {
        AutoRegisterTemplate = true,
        IndexFormat = $"danlogistics-users-{DateTime.UtcNow:yyyy-MM}",
        NumberOfReplicas = 1,
        NumberOfShards = 2
    })
    .CreateLogger();

builder.Host.UseSerilog();

// Add services
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "DanLogistics Users API", Version = "v1" });
    c.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.Models.OpenApiSecurityScheme
    {
        Description = "JWT Authorization header using the Bearer scheme",
        Name = "Authorization",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Type = Microsoft.OpenApi.Models.SecuritySchemeType.ApiKey,
        Scheme = "Bearer"
    });
    c.AddSecurityRequirement(new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
    {
        {
            new Microsoft.OpenApi.Models.OpenApiSecurityScheme
            {
                Reference = new Microsoft.OpenApi.Models.OpenApiReference
                {
                    Type = Microsoft.OpenApi.Models.ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

// Configure JWT Authentication
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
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
    });

builder.Services.AddAuthorization();

// Add MediatR
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<Program>());

// Add FluentValidation
builder.Services.AddValidatorsFromAssemblyContaining<Program>();

// Add Infrastructure
builder.Services.AddUsersInfrastructure(builder.Configuration);

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Add health checks
builder.Services.AddHealthChecks();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");
app.UseAuthentication();
app.UseAuthorization();

// Map endpoints
app.MapRegisterEndpoint();
app.MapLoginEndpoint();
app.MapGetProfileEndpoint();

app.UseHealthChecks("/health");

app.MapGet("/api", () => Results.Ok(new { Service = "DanLogistics Users API", Status = "Running", Timestamp = DateTime.UtcNow }))
    .WithName("HealthCheck")
    .WithOpenApi();

// Apply migrations and seed data
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<UsersDbContext>();
    db.Database.EnsureCreated();
    
    // Seed default admin user
    var passwordHasher = scope.ServiceProvider.GetRequiredService<Users.Application.Interfaces.IPasswordHasher>();
    
    if (!db.Users.Any(u => u.Email == "admin@danlogistics.com"))
    {
        var adminUser = new Users.Domain.Entities.User
        {
            Id = Guid.NewGuid(),
            Email = "admin@danlogistics.com",
            PasswordHash = passwordHasher.HashPassword("Admin123!"),
            FirstName = "Admin",
            LastName = "User",
            PhoneNumber = "+1234567890",
            Role = Users.Domain.Entities.UserRole.Admin,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };
        db.Users.Add(adminUser);
        
        Log.Information("Seeding admin user: admin@danlogistics.com");
    }
    
    if (!db.Users.Any(u => u.Email == "user@danlogistics.com"))
    {
        var regularUser = new Users.Domain.Entities.User
        {
            Id = Guid.NewGuid(),
            Email = "user@danlogistics.com",
            PasswordHash = passwordHasher.HashPassword("User123!"),
            FirstName = "Demo",
            LastName = "User",
            PhoneNumber = "+1987654321",
            Role = Users.Domain.Entities.UserRole.Customer,
            IsActive = true,
            CreatedAt = DateTime.UtcNow
        };
        db.Users.Add(regularUser);
        
        Log.Information("Seeding demo user: user@danlogistics.com");
    }
    
    db.SaveChanges();
}

Log.Information("DanLogistics Users API starting on port 5001...");

app.Run();
