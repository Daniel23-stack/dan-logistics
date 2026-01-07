import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shipping',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold">Shipping</h1>
          <p class="text-base-content/60 mt-1">Manage shipments and deliveries</p>
        </div>
        <button class="btn btn-primary gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Create Shipment
        </button>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Pending</div>
          <div class="stat-value text-warning">24</div>
        </div>
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">In Transit</div>
          <div class="stat-value text-info">156</div>
        </div>
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Out for Delivery</div>
          <div class="stat-value text-primary">43</div>
        </div>
        <div class="stat glass-effect rounded-lg">
          <div class="stat-title">Delivered Today</div>
          <div class="stat-value text-success">87</div>
        </div>
      </div>

      <!-- Shipments Table -->
      <div class="card glass-effect">
        <div class="card-body">
          <div class="overflow-x-auto">
            <table class="table">
              <thead>
                <tr>
                  <th>Tracking #</th>
                  <th>Order #</th>
                  <th>Carrier</th>
                  <th>Origin</th>
                  <th>Destination</th>
                  <th>Status</th>
                  <th>Est. Delivery</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (shipment of shipments; track shipment.id) {
                  <tr class="hover">
                    <td class="font-mono text-primary">{{ shipment.trackingNumber }}</td>
                    <td class="font-mono text-sm">{{ shipment.orderNumber }}</td>
                    <td>
                      <span class="badge badge-ghost">{{ shipment.carrier }}</span>
                    </td>
                    <td>{{ shipment.origin }}</td>
                    <td>{{ shipment.destination }}</td>
                    <td>
                      <span class="badge" [class]="getStatusClass(shipment.status)">{{ shipment.status }}</span>
                    </td>
                    <td>{{ shipment.estimatedDelivery | date:'MMM d' }}</td>
                    <td>
                      <button class="btn btn-ghost btn-sm">Track</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ShippingComponent {
  shipments = [
    { id: '1', trackingNumber: 'DL20260107A1B2C3D4', orderNumber: 'ORD-20260107-A1B2C3D4', carrier: 'FedEx', origin: 'Los Angeles, CA', destination: 'New York, NY', status: 'In Transit', estimatedDelivery: new Date('2026-01-10') },
    { id: '2', trackingNumber: 'DL20260107E5F6G7H8', orderNumber: 'ORD-20260107-E5F6G7H8', carrier: 'UPS', origin: 'Chicago, IL', destination: 'Miami, FL', status: 'Out for Delivery', estimatedDelivery: new Date('2026-01-07') },
    { id: '3', trackingNumber: 'DL20260106I9J0K1L2', orderNumber: 'ORD-20260106-I9J0K1L2', carrier: 'DHL', origin: 'Seattle, WA', destination: 'Denver, CO', status: 'Pending', estimatedDelivery: new Date('2026-01-12') },
    { id: '4', trackingNumber: 'DL20260106M3N4O5P6', orderNumber: 'ORD-20260106-M3N4O5P6', carrier: 'USPS', origin: 'Boston, MA', destination: 'Phoenix, AZ', status: 'Delivered', estimatedDelivery: new Date('2026-01-06') },
  ];

  getStatusClass(status: string): string {
    const statusMap: Record<string, string> = {
      'Pending': 'badge-warning',
      'In Transit': 'badge-info',
      'Out for Delivery': 'badge-primary',
      'Delivered': 'badge-success',
      'Failed': 'badge-error'
    };
    return statusMap[status] || 'badge-ghost';
  }
}

