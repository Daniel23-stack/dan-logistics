import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../core/services/auth.service';

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  createdAt: Date;
  status: string;
  itemCount: number;
  total: number;
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items?: OrderItem[];
}

interface OrderItem {
  productName: string;
  quantity: number;
  unitPrice: number;
}

interface NewOrder {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  items: OrderItem[];
  notes: string;
}

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold">Orders</h1>
          <p class="text-base-content/60 mt-1">Manage and track your orders</p>
        </div>
        <button class="btn btn-primary gap-2" (click)="openCreateModal()">
          <!-- Heroicon: plus -->
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create Order
        </button>
      </div>

      <!-- Filters -->
      <div class="card glass-effect">
        <div class="card-body py-4">
          <div class="flex flex-wrap gap-4">
            <input type="text" 
                   placeholder="Search orders..." 
                   class="input input-bordered bg-base-300/50 w-64"
                   [(ngModel)]="searchQuery"
                   (input)="filterOrders()" />
            <select class="select select-bordered bg-base-300/50" 
                    [(ngModel)]="statusFilter"
                    (change)="filterOrders()">
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            <button class="btn btn-ghost btn-sm" (click)="loadOrders()">
              <!-- Heroicon: arrow-path -->
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      @if (loading()) {
        <div class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg text-primary"></span>
        </div>
      }

      <!-- Orders Table -->
      @if (!loading()) {
        <div class="card glass-effect">
          <div class="card-body">
            @if (filteredOrders().length === 0) {
              <div class="text-center py-12">
                <!-- Heroicon: inbox -->
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-16 w-16 mx-auto text-base-content/30 mb-4">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z" />
                </svg>
                <h3 class="text-lg font-semibold text-base-content/60">No orders found</h3>
                <p class="text-base-content/40 mt-1">Create your first order to get started</p>
                <button class="btn btn-primary mt-4" (click)="openCreateModal()">Create Order</button>
              </div>
            } @else {
              <div class="overflow-x-auto">
                <table class="table">
                  <thead>
                    <tr>
                      <th>Order #</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (order of filteredOrders(); track order.id) {
                      <tr class="hover cursor-pointer" (click)="viewOrder(order)">
                        <td class="font-mono text-sm">{{ order.orderNumber }}</td>
                        <td>
                          <div>
                            <p class="font-medium">{{ order.customerName }}</p>
                            <p class="text-sm text-base-content/50">{{ order.customerEmail }}</p>
                          </div>
                        </td>
                        <td>{{ order.createdAt | date:'short' }}</td>
                        <td>
                          <span class="badge" [class]="getStatusClass(order.status)">{{ order.status }}</span>
                        </td>
                        <td>{{ order.itemCount }} items</td>
                        <td class="font-semibold">{{ order.total | currency }}</td>
                        <td>
                          <div class="dropdown dropdown-end" (click)="$event.stopPropagation()">
                            <button tabindex="0" class="btn btn-ghost btn-sm btn-square">
                              <!-- Heroicon: ellipsis-vertical -->
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                              </svg>
                            </button>
                            <ul tabindex="0" class="dropdown-content z-[1] menu p-2 shadow-lg bg-base-200 rounded-box w-48">
                              <li><a (click)="viewOrder(order)">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                                View Details
                              </a></li>
                              <li><a (click)="updateStatus(order)">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                                </svg>
                                Update Status
                              </a></li>
                              <li><a (click)="createShipment(order)">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                                </svg>
                                Create Shipment
                              </a></li>
                              <li><a class="text-error" (click)="cancelOrder(order)">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4">
                                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                                Cancel Order
                              </a></li>
                            </ul>
                          </div>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
              
              <!-- Pagination -->
              <div class="flex justify-between items-center mt-4">
                <span class="text-sm text-base-content/60">Showing {{ filteredOrders().length }} orders</span>
              </div>
            }
          </div>
        </div>
      }

      <!-- Create Order Modal -->
      @if (showCreateModal()) {
        <div class="modal modal-open">
          <div class="modal-box max-w-2xl glass-effect">
            <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" (click)="closeCreateModal()">✕</button>
            <h3 class="font-bold text-xl mb-6">Create New Order</h3>
            
            @if (createError()) {
              <div class="alert alert-error mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{{ createError() }}</span>
              </div>
            }

            <form (ngSubmit)="submitOrder()">
              <!-- Customer Information -->
              <div class="divider text-sm text-base-content/60">Customer Information</div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="form-control">
                  <label class="label"><span class="label-text">Customer Name *</span></label>
                  <input type="text" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.customerName"
                         name="customerName"
                         required
                         placeholder="John Doe" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">Email *</span></label>
                  <input type="email" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.customerEmail"
                         name="customerEmail"
                         required
                         placeholder="john@example.com" />
                </div>
                <div class="form-control md:col-span-2">
                  <label class="label"><span class="label-text">Phone</span></label>
                  <input type="tel" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.customerPhone"
                         name="customerPhone"
                         placeholder="+1 234 567 8900" />
                </div>
              </div>

              <!-- Shipping Address -->
              <div class="divider text-sm text-base-content/60">Shipping Address</div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="form-control md:col-span-2">
                  <label class="label"><span class="label-text">Street Address *</span></label>
                  <input type="text" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.shippingAddress.street"
                         name="street"
                         required
                         placeholder="123 Main Street" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">City *</span></label>
                  <input type="text" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.shippingAddress.city"
                         name="city"
                         required
                         placeholder="New York" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">State/Province</span></label>
                  <input type="text" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.shippingAddress.state"
                         name="state"
                         placeholder="NY" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">ZIP/Postal Code *</span></label>
                  <input type="text" 
                         class="input input-bordered bg-base-300/50" 
                         [(ngModel)]="newOrder.shippingAddress.zipCode"
                         name="zipCode"
                         required
                         placeholder="10001" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">Country *</span></label>
                  <select class="select select-bordered bg-base-300/50" 
                          [(ngModel)]="newOrder.shippingAddress.country"
                          name="country"
                          required>
                    <option value="USA">United States</option>
                    <option value="CAN">Canada</option>
                    <option value="GBR">United Kingdom</option>
                    <option value="DEU">Germany</option>
                    <option value="FRA">France</option>
                    <option value="AUS">Australia</option>
                  </select>
                </div>
              </div>

              <!-- Order Items -->
              <div class="divider text-sm text-base-content/60">Order Items</div>
              <div class="space-y-3">
                @for (item of newOrder.items; track $index; let i = $index) {
                  <div class="flex gap-3 items-end p-3 bg-base-300/30 rounded-lg">
                    <div class="form-control flex-1">
                      <label class="label"><span class="label-text">Product Name</span></label>
                      <input type="text" 
                             class="input input-bordered input-sm bg-base-300/50" 
                             [(ngModel)]="item.productName"
                             [name]="'productName' + i"
                             placeholder="Product name" />
                    </div>
                    <div class="form-control w-24">
                      <label class="label"><span class="label-text">Qty</span></label>
                      <input type="number" 
                             class="input input-bordered input-sm bg-base-300/50" 
                             [(ngModel)]="item.quantity"
                             [name]="'quantity' + i"
                             min="1"
                             placeholder="1" />
                    </div>
                    <div class="form-control w-32">
                      <label class="label"><span class="label-text">Unit Price</span></label>
                      <input type="number" 
                             class="input input-bordered input-sm bg-base-300/50" 
                             [(ngModel)]="item.unitPrice"
                             [name]="'unitPrice' + i"
                             step="0.01"
                             min="0"
                             placeholder="0.00" />
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm btn-square text-error" (click)="removeItem(i)" [disabled]="newOrder.items.length === 1">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-5 w-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                      </svg>
                    </button>
                  </div>
                }
                <button type="button" class="btn btn-ghost btn-sm gap-2" (click)="addItem()">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-4 w-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  Add Item
                </button>
              </div>

              <!-- Order Total -->
              <div class="mt-4 p-4 bg-base-300/30 rounded-lg">
                <div class="flex justify-between text-lg font-semibold">
                  <span>Order Total:</span>
                  <span>{{ calculateTotal() | currency }}</span>
                </div>
              </div>

              <!-- Notes -->
              <div class="form-control mt-4">
                <label class="label"><span class="label-text">Order Notes</span></label>
                <textarea class="textarea textarea-bordered bg-base-300/50" 
                          [(ngModel)]="newOrder.notes"
                          name="notes"
                          rows="2"
                          placeholder="Any special instructions..."></textarea>
              </div>

              <!-- Actions -->
              <div class="modal-action">
                <button type="button" class="btn btn-ghost" (click)="closeCreateModal()">Cancel</button>
                <button type="submit" class="btn btn-primary" [disabled]="creating()">
                  @if (creating()) {
                    <span class="loading loading-spinner loading-sm"></span>
                  }
                  Create Order
                </button>
              </div>
            </form>
          </div>
          <div class="modal-backdrop bg-black/50" (click)="closeCreateModal()"></div>
        </div>
      }

      <!-- View Order Modal -->
      @if (selectedOrder()) {
        <div class="modal modal-open">
          <div class="modal-box max-w-2xl glass-effect">
            <button class="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" (click)="selectedOrder.set(null)">✕</button>
            <h3 class="font-bold text-xl mb-6">Order Details</h3>
            
            <div class="space-y-4">
              <div class="flex justify-between items-start">
                <div>
                  <p class="text-sm text-base-content/60">Order Number</p>
                  <p class="font-mono text-lg">{{ selectedOrder()!.orderNumber }}</p>
                </div>
                <span class="badge badge-lg" [class]="getStatusClass(selectedOrder()!.status)">
                  {{ selectedOrder()!.status }}
                </span>
              </div>

              <div class="divider"></div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <p class="text-sm text-base-content/60">Customer</p>
                  <p class="font-medium">{{ selectedOrder()!.customerName }}</p>
                  <p class="text-sm">{{ selectedOrder()!.customerEmail }}</p>
                </div>
                <div>
                  <p class="text-sm text-base-content/60">Order Date</p>
                  <p>{{ selectedOrder()!.createdAt | date:'medium' }}</p>
                </div>
              </div>

              @if (selectedOrder()!.shippingAddress) {
                <div>
                  <p class="text-sm text-base-content/60">Shipping Address</p>
                  <p>{{ selectedOrder()!.shippingAddress!.street }}</p>
                  <p>{{ selectedOrder()!.shippingAddress!.city }}, {{ selectedOrder()!.shippingAddress!.state }} {{ selectedOrder()!.shippingAddress!.zipCode }}</p>
                  <p>{{ selectedOrder()!.shippingAddress!.country }}</p>
                </div>
              }

              <div class="divider"></div>

              <div>
                <p class="text-sm text-base-content/60 mb-2">Items ({{ selectedOrder()!.itemCount }})</p>
                <div class="bg-base-300/30 rounded-lg p-4">
                  <div class="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>{{ selectedOrder()!.total | currency }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="modal-action">
              <button class="btn btn-ghost" (click)="selectedOrder.set(null)">Close</button>
              <button class="btn btn-primary" (click)="createShipment(selectedOrder()!)">Create Shipment</button>
            </div>
          </div>
          <div class="modal-backdrop bg-black/50" (click)="selectedOrder.set(null)"></div>
        </div>
      }

      <!-- Success Toast -->
      @if (successMessage()) {
        <div class="toast toast-end">
          <div class="alert alert-success">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ successMessage() }}</span>
          </div>
        </div>
      }
    </div>
  `
})
export class OrdersComponent implements OnInit {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  orders = signal<Order[]>([]);
  filteredOrders = signal<Order[]>([]);
  loading = signal(false);
  showCreateModal = signal(false);
  creating = signal(false);
  createError = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  selectedOrder = signal<Order | null>(null);

  searchQuery = '';
  statusFilter = '';

  newOrder: NewOrder = this.getEmptyOrder();

  ngOnInit() {
    this.loadOrders();
  }

  getEmptyOrder(): NewOrder {
    return {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      shippingAddress: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'USA'
      },
      items: [{ productName: '', quantity: 1, unitPrice: 0 }],
      notes: ''
    };
  }

  loadOrders() {
    this.loading.set(true);
    
    // For demo, use mock data since backend might not have data
    // In production, this would call the actual API
    setTimeout(() => {
      const mockOrders: Order[] = [
        { id: '1', orderNumber: 'ORD-20260107-A1B2C3D4', customerName: 'John Smith', customerEmail: 'john@example.com', createdAt: new Date(), status: 'Delivered', itemCount: 3, total: 299.99 },
        { id: '2', orderNumber: 'ORD-20260107-E5F6G7H8', customerName: 'Jane Doe', customerEmail: 'jane@example.com', createdAt: new Date(), status: 'Shipped', itemCount: 2, total: 149.50 },
        { id: '3', orderNumber: 'ORD-20260106-I9J0K1L2', customerName: 'Bob Wilson', customerEmail: 'bob@example.com', createdAt: new Date(), status: 'Processing', itemCount: 5, total: 450.00 },
        { id: '4', orderNumber: 'ORD-20260106-M3N4O5P6', customerName: 'Alice Brown', customerEmail: 'alice@example.com', createdAt: new Date(), status: 'Pending', itemCount: 1, total: 89.99 },
      ];
      this.orders.set(mockOrders);
      this.filterOrders();
      this.loading.set(false);
    }, 500);

    // Actual API call (uncomment when backend is ready)
    // this.http.get<any>(`${environment.ordersApiUrl}/api/orders`).subscribe({
    //   next: (response) => {
    //     if (response.isSuccess) {
    //       this.orders.set(response.data);
    //       this.filterOrders();
    //     }
    //     this.loading.set(false);
    //   },
    //   error: () => {
    //     this.loading.set(false);
    //   }
    // });
  }

  filterOrders() {
    let filtered = this.orders();
    
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(o => 
        o.orderNumber.toLowerCase().includes(query) ||
        o.customerName.toLowerCase().includes(query) ||
        o.customerEmail.toLowerCase().includes(query)
      );
    }
    
    if (this.statusFilter) {
      filtered = filtered.filter(o => o.status === this.statusFilter);
    }
    
    this.filteredOrders.set(filtered);
  }

  openCreateModal() {
    this.newOrder = this.getEmptyOrder();
    this.createError.set(null);
    this.showCreateModal.set(true);
  }

  closeCreateModal() {
    this.showCreateModal.set(false);
  }

  addItem() {
    this.newOrder.items.push({ productName: '', quantity: 1, unitPrice: 0 });
  }

  removeItem(index: number) {
    if (this.newOrder.items.length > 1) {
      this.newOrder.items.splice(index, 1);
    }
  }

  calculateTotal(): number {
    return this.newOrder.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  }

  submitOrder() {
    // Validation
    if (!this.newOrder.customerName || !this.newOrder.customerEmail) {
      this.createError.set('Please fill in customer name and email');
      return;
    }

    if (!this.newOrder.shippingAddress.street || !this.newOrder.shippingAddress.city || !this.newOrder.shippingAddress.zipCode) {
      this.createError.set('Please fill in the shipping address');
      return;
    }

    const hasValidItems = this.newOrder.items.some(item => item.productName && item.quantity > 0);
    if (!hasValidItems) {
      this.createError.set('Please add at least one item with a product name');
      return;
    }

    this.creating.set(true);
    this.createError.set(null);

    // Create order number
    const orderNumber = `ORD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    // Add to local list (in production, this would be an API call)
    const newOrderData: Order = {
      id: Math.random().toString(36).substring(2, 11),
      orderNumber,
      customerName: this.newOrder.customerName,
      customerEmail: this.newOrder.customerEmail,
      createdAt: new Date(),
      status: 'Pending',
      itemCount: this.newOrder.items.filter(i => i.productName).length,
      total: this.calculateTotal(),
      shippingAddress: { ...this.newOrder.shippingAddress },
      items: [...this.newOrder.items]
    };

    setTimeout(() => {
      this.orders.update(orders => [newOrderData, ...orders]);
      this.filterOrders();
      this.creating.set(false);
      this.closeCreateModal();
      this.showSuccess('Order created successfully!');
    }, 1000);

    // Actual API call (uncomment when backend is ready)
    // this.http.post<any>(`${environment.ordersApiUrl}/api/orders`, {
    //   customerName: this.newOrder.customerName,
    //   customerEmail: this.newOrder.customerEmail,
    //   customerPhone: this.newOrder.customerPhone,
    //   shippingAddress: this.newOrder.shippingAddress,
    //   items: this.newOrder.items.filter(i => i.productName),
    //   notes: this.newOrder.notes
    // }).subscribe({
    //   next: (response) => {
    //     if (response.isSuccess) {
    //       this.loadOrders();
    //       this.closeCreateModal();
    //       this.showSuccess('Order created successfully!');
    //     } else {
    //       this.createError.set(response.message || 'Failed to create order');
    //     }
    //     this.creating.set(false);
    //   },
    //   error: (err) => {
    //     this.createError.set(err.error?.message || 'Failed to create order');
    //     this.creating.set(false);
    //   }
    // });
  }

  viewOrder(order: Order) {
    this.selectedOrder.set(order);
  }

  updateStatus(order: Order) {
    const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered'];
    const currentIndex = statuses.indexOf(order.status);
    if (currentIndex < statuses.length - 1) {
      order.status = statuses[currentIndex + 1];
      this.showSuccess(`Order status updated to ${order.status}`);
    }
  }

  createShipment(order: Order) {
    this.showSuccess(`Shipment creation initiated for ${order.orderNumber}`);
    this.selectedOrder.set(null);
  }

  cancelOrder(order: Order) {
    if (confirm(`Are you sure you want to cancel order ${order.orderNumber}?`)) {
      order.status = 'Cancelled';
      this.showSuccess('Order cancelled');
    }
  }

  showSuccess(message: string) {
    this.successMessage.set(message);
    setTimeout(() => this.successMessage.set(null), 3000);
  }

  getStatusClass(status: string): string {
    const statusMap: Record<string, string> = {
      'Pending': 'badge-warning',
      'Processing': 'badge-info',
      'Shipped': 'badge-primary',
      'Delivered': 'badge-success',
      'Cancelled': 'badge-error'
    };
    return statusMap[status] || 'badge-ghost';
  }
}
