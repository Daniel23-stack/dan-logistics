import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold">Inventory</h1>
          <p class="text-base-content/60 mt-1">Manage products and stock levels</p>
        </div>
        <button class="btn btn-primary gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </button>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Total Products</div>
          <div class="stat-value text-primary">1,284</div>
        </div>
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Low Stock</div>
          <div class="stat-value text-warning">23</div>
        </div>
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Out of Stock</div>
          <div class="stat-value text-error">5</div>
        </div>
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Categories</div>
          <div class="stat-value">12</div>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="card glass-effect">
        <div class="card-body">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-semibold">Products</h2>
            <div class="flex gap-2">
              <input type="text" placeholder="Search products..." class="input input-bordered input-sm bg-base-300/50 w-64" />
              <select class="select select-bordered select-sm bg-base-300/50">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Clothing</option>
                <option>Home & Garden</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            @for (product of products; track product.id) {
              <div class="card bg-base-200/50 hover:bg-base-200/70 transition-all cursor-pointer">
                <div class="card-body p-4">
                  <div class="flex items-start justify-between">
                    <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <span class="badge" [class]="getStockClass(product.stock)">
                      {{ product.stock > 0 ? product.stock + ' in stock' : 'Out of stock' }}
                    </span>
                  </div>
                  <h3 class="font-medium mt-3">{{ product.name }}</h3>
                  <p class="text-sm text-base-content/50">SKU: {{ product.sku }}</p>
                  <div class="flex justify-between items-center mt-2">
                    <span class="text-lg font-bold">{{ product.price | currency }}</span>
                    <span class="text-xs text-base-content/50">{{ product.category }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class InventoryComponent {
  products = [
    { id: '1', name: 'Wireless Headphones', sku: 'WH-001', price: 79.99, stock: 150, category: 'Electronics' },
    { id: '2', name: 'Smart Watch Pro', sku: 'SW-002', price: 299.99, stock: 45, category: 'Electronics' },
    { id: '3', name: 'Bluetooth Speaker', sku: 'BS-003', price: 49.99, stock: 8, category: 'Electronics' },
    { id: '4', name: 'USB-C Cable', sku: 'UC-004', price: 12.99, stock: 500, category: 'Accessories' },
    { id: '5', name: 'Laptop Stand', sku: 'LS-005', price: 39.99, stock: 0, category: 'Accessories' },
    { id: '6', name: 'Mechanical Keyboard', sku: 'MK-006', price: 149.99, stock: 25, category: 'Electronics' },
    { id: '7', name: 'Gaming Mouse', sku: 'GM-007', price: 59.99, stock: 75, category: 'Electronics' },
    { id: '8', name: 'Monitor Arm', sku: 'MA-008', price: 89.99, stock: 12, category: 'Accessories' },
  ];

  getStockClass(stock: number): string {
    if (stock === 0) return 'badge-error';
    if (stock <= 10) return 'badge-warning';
    return 'badge-success';
  }
}

