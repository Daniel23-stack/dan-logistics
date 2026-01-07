namespace Shared.Common.ApiKeys;

/// <summary>
/// In-memory API key validator for development/demo purposes.
/// In production, replace with database-backed validator.
/// </summary>
public class InMemoryApiKeyValidator : IApiKeyValidator
{
    private static readonly Dictionary<string, ApiKeyInfo> _apiKeys = new()
    {
        // Demo API keys for third-party developers
        ["dk_live_demo_abc123xyz789"] = new ApiKeyInfo
        {
            ApiKeyId = "key_001",
            ClientId = "client_demo",
            ClientName = "Demo Application",
            Scopes = new List<string> { "orders:read", "orders:write", "tracking:read", "inventory:read" },
            ExpiresAt = DateTime.UtcNow.AddYears(1),
            IsActive = true
        },
        ["dk_live_partner_def456uvw012"] = new ApiKeyInfo
        {
            ApiKeyId = "key_002",
            ClientId = "client_partner",
            ClientName = "Partner Integration",
            Scopes = new List<string> { "orders:read", "orders:write", "shipping:read", "shipping:write", "tracking:read", "tracking:write", "inventory:read" },
            ExpiresAt = DateTime.UtcNow.AddYears(1),
            IsActive = true
        },
        ["dk_test_sandbox_ghi789rst345"] = new ApiKeyInfo
        {
            ApiKeyId = "key_003",
            ClientId = "client_sandbox",
            ClientName = "Sandbox Testing",
            Scopes = new List<string> { "orders:read", "tracking:read" },
            ExpiresAt = DateTime.UtcNow.AddYears(1),
            IsActive = true
        }
    };

    public Task<ApiKeyInfo?> ValidateApiKeyAsync(string apiKey)
    {
        if (string.IsNullOrWhiteSpace(apiKey))
        {
            return Task.FromResult<ApiKeyInfo?>(null);
        }

        if (_apiKeys.TryGetValue(apiKey, out var apiKeyInfo))
        {
            if (apiKeyInfo.IsActive && apiKeyInfo.ExpiresAt > DateTime.UtcNow)
            {
                return Task.FromResult<ApiKeyInfo?>(apiKeyInfo);
            }
        }

        return Task.FromResult<ApiKeyInfo?>(null);
    }
}

