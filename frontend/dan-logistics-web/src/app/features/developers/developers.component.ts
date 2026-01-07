import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-developers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-8">
      <!-- Hero Section -->
      <div class="hero bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl">
        <div class="hero-content text-center py-12">
          <div class="max-w-2xl">
            <h1 class="text-4xl font-bold mb-4">DanLogistics API</h1>
            <p class="text-lg text-base-content/70 mb-6">
              Build powerful logistics integrations with our comprehensive REST API. 
              Track shipments, manage orders, and automate your logistics workflows.
            </p>
            <div class="flex gap-4 justify-center">
              <a href="http://localhost:5002/swagger" target="_blank" class="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                API Documentation
              </a>
              <button class="btn btn-outline" (click)="scrollToApiKeys()">Get API Key</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Start Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="card glass-effect">
          <div class="card-body">
            <div class="text-primary text-4xl mb-4">1</div>
            <h3 class="card-title">Get Your API Key</h3>
            <p class="text-base-content/70">Sign up for a developer account and generate your API credentials.</p>
          </div>
        </div>
        <div class="card glass-effect">
          <div class="card-body">
            <div class="text-primary text-4xl mb-4">2</div>
            <h3 class="card-title">Make Your First Request</h3>
            <p class="text-base-content/70">Use your API key to authenticate and start making requests.</p>
          </div>
        </div>
        <div class="card glass-effect">
          <div class="card-body">
            <div class="text-primary text-4xl mb-4">3</div>
            <h3 class="card-title">Build Your Integration</h3>
            <p class="text-base-content/70">Explore our endpoints and build powerful logistics solutions.</p>
          </div>
        </div>
      </div>

      <!-- API Keys Section -->
      <div id="api-keys" class="card glass-effect">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
            API Keys
          </h2>
          
          <div class="alert alert-info mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>For demo purposes, use the test API keys below. In production, generate your own keys.</span>
          </div>

          <div class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>API Key</th>
                  <th>Scopes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (key of apiKeys; track key.name) {
                  <tr class="hover">
                    <td>
                      <div class="font-semibold">{{ key.name }}</div>
                      <div class="text-xs text-base-content/60">{{ key.description }}</div>
                    </td>
                    <td>
                      <div class="flex items-center gap-2">
                        <code class="bg-base-300 px-2 py-1 rounded text-xs font-mono">
                          {{ showKey(key.id) ? key.key : '••••••••••••••••••••' }}
                        </code>
                        <button class="btn btn-ghost btn-xs" (click)="toggleKeyVisibility(key.id)">
                          @if (showKey(key.id)) {
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                            </svg>
                          } @else {
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          }
                        </button>
                        <button class="btn btn-ghost btn-xs" (click)="copyToClipboard(key.key)">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                    <td>
                      <div class="flex flex-wrap gap-1">
                        @for (scope of key.scopes; track scope) {
                          <span class="badge badge-sm badge-outline">{{ scope }}</span>
                        }
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-success badge-sm">Active</span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Code Examples -->
      <div class="card glass-effect">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Code Examples
          </h2>

          <!-- Language Tabs -->
          <div class="tabs tabs-boxed mb-4 w-fit">
            <button class="tab" [class.tab-active]="selectedLanguage() === 'curl'" (click)="selectedLanguage.set('curl')">cURL</button>
            <button class="tab" [class.tab-active]="selectedLanguage() === 'javascript'" (click)="selectedLanguage.set('javascript')">JavaScript</button>
            <button class="tab" [class.tab-active]="selectedLanguage() === 'python'" (click)="selectedLanguage.set('python')">Python</button>
            <button class="tab" [class.tab-active]="selectedLanguage() === 'csharp'" (click)="selectedLanguage.set('csharp')">C#</button>
          </div>

          <!-- Code Blocks -->
          <div class="mockup-code bg-base-300 text-base-content">
            @if (selectedLanguage() === 'curl') {
              <pre><code class="text-sm">
# Get all orders
curl -X GET "http://localhost:5002/api/orders" \\
  -H "X-API-Key: dk_live_demo_abc123xyz789" \\
  -H "Content-Type: application/json"

# Create a new order
curl -X POST "http://localhost:5002/api/orders" \\
  -H "X-API-Key: dk_live_demo_abc123xyz789" \\
  -H "Content-Type: application/json" \\
  -d '{{ '{' }}
    "customerId": "cust_123",
    "items": [
      {{ '{' }}"productId": "prod_456", "quantity": 2{{ '}' }}
    ],
    "shippingAddress": {{ '{' }}
      "street": "123 Main St",
      "city": "New York",
      "country": "USA"
    {{ '}' }}
  {{ '}' }}'

# Track a shipment
curl -X GET "http://localhost:5005/api/tracking/TRK-123456" \\
  -H "X-API-Key: dk_live_demo_abc123xyz789"
              </code></pre>
            }
            @if (selectedLanguage() === 'javascript') {
              <pre><code class="text-sm">
// Using fetch API
const API_KEY = 'dk_live_demo_abc123xyz789';
const BASE_URL = 'http://localhost:5002';

// Get all orders
async function getOrders() {{ '{' }}
  const response = await fetch(\`\${{ '{' }}BASE_URL{{ '}' }}/api/orders\`, {{ '{' }}
    headers: {{ '{' }}
      'X-API-Key': API_KEY,
      'Content-Type': 'application/json'
    {{ '}' }}
  {{ '}' }});
  return response.json();
{{ '}' }}

// Create a new order
async function createOrder(orderData) {{ '{' }}
  const response = await fetch(\`\${{ '{' }}BASE_URL{{ '}' }}/api/orders\`, {{ '{' }}
    method: 'POST',
    headers: {{ '{' }}
      'X-API-Key': API_KEY,
      'Content-Type': 'application/json'
    {{ '}' }},
    body: JSON.stringify(orderData)
  {{ '}' }});
  return response.json();
{{ '}' }}

// Example usage
const orders = await getOrders();
console.log(orders);
              </code></pre>
            }
            @if (selectedLanguage() === 'python') {
              <pre><code class="text-sm">
import requests

API_KEY = 'dk_live_demo_abc123xyz789'
BASE_URL = 'http://localhost:5002'

headers = {{ '{' }}
    'X-API-Key': API_KEY,
    'Content-Type': 'application/json'
{{ '}' }}

# Get all orders
def get_orders():
    response = requests.get(f'{{ '{' }}BASE_URL{{ '}' }}/api/orders', headers=headers)
    return response.json()

# Create a new order
def create_order(order_data):
    response = requests.post(
        f'{{ '{' }}BASE_URL{{ '}' }}/api/orders',
        headers=headers,
        json=order_data
    )
    return response.json()

# Example usage
orders = get_orders()
print(orders)

new_order = create_order({{ '{' }}
    'customerId': 'cust_123',
    'items': [{{ '{' }}'productId': 'prod_456', 'quantity': 2{{ '}' }}]
{{ '}' }})
              </code></pre>
            }
            @if (selectedLanguage() === 'csharp') {
              <pre><code class="text-sm">
using System.Net.Http;
using System.Net.Http.Json;

public class DanLogisticsClient
{{ '{' }}
    private readonly HttpClient _httpClient;
    private const string ApiKey = "dk_live_demo_abc123xyz789";
    private const string BaseUrl = "http://localhost:5002";

    public DanLogisticsClient()
    {{ '{' }}
        _httpClient = new HttpClient();
        _httpClient.DefaultRequestHeaders.Add("X-API-Key", ApiKey);
    {{ '}' }}

    public async Task&lt;List&lt;Order&gt;&gt; GetOrdersAsync()
    {{ '{' }}
        var response = await _httpClient.GetFromJsonAsync&lt;ApiResponse&lt;List&lt;Order&gt;&gt;&gt;(
            $"{{ '{' }}BaseUrl{{ '}' }}/api/orders"
        );
        return response?.Data ?? new List&lt;Order&gt;();
    {{ '}' }}

    public async Task&lt;Order&gt; CreateOrderAsync(CreateOrderRequest request)
    {{ '{' }}
        var response = await _httpClient.PostAsJsonAsync(
            $"{{ '{' }}BaseUrl{{ '}' }}/api/orders", request
        );
        var result = await response.Content.ReadFromJsonAsync&lt;ApiResponse&lt;Order&gt;&gt;();
        return result?.Data;
    {{ '}' }}
{{ '}' }}
              </code></pre>
            }
          </div>
        </div>
      </div>

      <!-- API Endpoints Overview -->
      <div class="card glass-effect">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            Available Endpoints
          </h2>

          <div class="space-y-4">
            @for (endpoint of endpoints; track endpoint.path) {
              <div class="collapse collapse-arrow bg-base-200">
                <input type="checkbox" />
                <div class="collapse-title flex items-center gap-4">
                  <span class="badge font-mono" 
                        [class.badge-success]="endpoint.method === 'GET'"
                        [class.badge-primary]="endpoint.method === 'POST'"
                        [class.badge-warning]="endpoint.method === 'PUT'"
                        [class.badge-error]="endpoint.method === 'DELETE'">
                    {{ endpoint.method }}
                  </span>
                  <code class="font-mono text-sm">{{ endpoint.path }}</code>
                  <span class="text-base-content/60 text-sm ml-auto">{{ endpoint.description }}</span>
                </div>
                <div class="collapse-content">
                  <div class="pt-4">
                    <p class="text-sm text-base-content/70 mb-2">{{ endpoint.details }}</p>
                    <div class="flex gap-2">
                      @for (scope of endpoint.scopes; track scope) {
                        <span class="badge badge-outline badge-sm">{{ scope }}</span>
                      }
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Rate Limits -->
      <div class="card glass-effect">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Rate Limits
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="stat bg-base-200 rounded-xl">
              <div class="stat-title">Standard Tier</div>
              <div class="stat-value text-primary">100</div>
              <div class="stat-desc">requests per minute</div>
            </div>
            <div class="stat bg-base-200 rounded-xl">
              <div class="stat-title">Partner Tier</div>
              <div class="stat-value text-secondary">500</div>
              <div class="stat-desc">requests per minute</div>
            </div>
            <div class="stat bg-base-200 rounded-xl">
              <div class="stat-title">Enterprise Tier</div>
              <div class="stat-value text-accent">Unlimited</div>
              <div class="stat-desc">custom limits</div>
            </div>
          </div>

          <div class="alert mt-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <h3 class="font-bold">Rate Limit Headers</h3>
              <p class="text-sm">
                All API responses include rate limit headers:
                <code class="bg-base-300 px-1 rounded">X-RateLimit-Limit</code>,
                <code class="bg-base-300 px-1 rounded">X-RateLimit-Remaining</code>,
                <code class="bg-base-300 px-1 rounded">X-RateLimit-Reset</code>
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Webhooks Section -->
      <div class="card glass-effect">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Webhooks (Coming Soon)
          </h2>
          <p class="text-base-content/70">
            Subscribe to real-time events for orders, shipments, and tracking updates. 
            Configure webhook endpoints to receive notifications when events occur in your account.
          </p>
          <div class="flex flex-wrap gap-2 mt-4">
            <span class="badge badge-outline">order.created</span>
            <span class="badge badge-outline">order.updated</span>
            <span class="badge badge-outline">shipment.created</span>
            <span class="badge badge-outline">shipment.delivered</span>
            <span class="badge badge-outline">tracking.updated</span>
          </div>
        </div>
      </div>

      <!-- Support Section -->
      <div class="card glass-effect bg-gradient-to-r from-primary/10 to-secondary/10">
        <div class="card-body text-center">
          <h2 class="text-2xl font-bold mb-4">Need Help?</h2>
          <p class="text-base-content/70 mb-6">
            Our developer support team is here to help you build great integrations.
          </p>
          <div class="flex gap-4 justify-center">
            <a href="mailto:api-support&#64;danlogistics.com" class="btn btn-primary">
              Contact Support
            </a>
            <a href="http://localhost:5002/swagger" target="_blank" class="btn btn-outline">
              View Full API Docs
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DevelopersComponent {
  selectedLanguage = signal<'curl' | 'javascript' | 'python' | 'csharp'>('curl');
  visibleKeys = signal<Set<string>>(new Set());

  apiKeys = [
    {
      id: 'demo',
      name: 'Demo Application',
      description: 'Full access for testing',
      key: 'dk_live_demo_abc123xyz789',
      scopes: ['orders:read', 'orders:write', 'tracking:read', 'inventory:read']
    },
    {
      id: 'partner',
      name: 'Partner Integration',
      description: 'Extended access for partners',
      key: 'dk_live_partner_def456uvw012',
      scopes: ['orders:read', 'orders:write', 'shipping:read', 'shipping:write', 'tracking:read', 'tracking:write']
    },
    {
      id: 'sandbox',
      name: 'Sandbox Testing',
      description: 'Read-only sandbox access',
      key: 'dk_test_sandbox_ghi789rst345',
      scopes: ['orders:read', 'tracking:read']
    }
  ];

  endpoints = [
    { method: 'GET', path: '/api/orders', description: 'List all orders', details: 'Retrieve a paginated list of all orders for your account.', scopes: ['orders:read'] },
    { method: 'POST', path: '/api/orders', description: 'Create order', details: 'Create a new order with shipping details and items.', scopes: ['orders:write'] },
    { method: 'GET', path: '/api/orders/{id}', description: 'Get order details', details: 'Retrieve detailed information about a specific order.', scopes: ['orders:read'] },
    { method: 'PUT', path: '/api/orders/{id}/status', description: 'Update order status', details: 'Update the status of an existing order.', scopes: ['orders:write'] },
    { method: 'GET', path: '/api/tracking/{trackingNumber}', description: 'Track shipment', details: 'Get real-time tracking information for a shipment.', scopes: ['tracking:read'] },
    { method: 'GET', path: '/api/products', description: 'List products', details: 'Retrieve available products from inventory.', scopes: ['inventory:read'] },
    { method: 'GET', path: '/api/shipments', description: 'List shipments', details: 'Get all shipments for your account.', scopes: ['shipping:read'] },
    { method: 'POST', path: '/api/shipments', description: 'Create shipment', details: 'Create a new shipment for an order.', scopes: ['shipping:write'] },
  ];

  scrollToApiKeys() {
    document.getElementById('api-keys')?.scrollIntoView({ behavior: 'smooth' });
  }

  toggleKeyVisibility(keyId: string) {
    const current = this.visibleKeys();
    const newSet = new Set(current);
    if (newSet.has(keyId)) {
      newSet.delete(keyId);
    } else {
      newSet.add(keyId);
    }
    this.visibleKeys.set(newSet);
  }

  showKey(keyId: string): boolean {
    return this.visibleKeys().has(keyId);
  }

  async copyToClipboard(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      // Could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }
}

