import { Component, inject, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { Chart, ChartConfiguration, registerables } from 'chart.js';

// Register Chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold">Dashboard</h1>
          <p class="text-base-content/60 mt-1">
            Welcome back, {{ authService.currentUser()?.firstName }}!
          </p>
        </div>
        <div class="flex gap-2">
          <button class="btn btn-primary gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            New Order
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        @for (stat of stats; track stat.title) {
          <div class="card glass-effect card-gradient hover:shadow-glow transition-all duration-300 cursor-pointer">
            <div class="card-body">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-base-content/60">{{ stat.title }}</p>
                  <p class="text-3xl font-bold mt-1">{{ stat.value }}</p>
                  <p class="text-xs mt-2 flex items-center gap-1" [class]="stat.change >= 0 ? 'text-success' : 'text-error'">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      @if (stat.change >= 0) {
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      } @else {
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      }
                    </svg>
                    {{ stat.change >= 0 ? '+' : '' }}{{ stat.change }}% from last month
                  </p>
                </div>
                <div class="p-3 rounded-xl" [style.background]="stat.bgColor">
                  <span [innerHTML]="stat.icon" class="w-8 h-8 block" [style.color]="stat.iconColor"></span>
                </div>
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Charts Row 1 -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Orders Trend Chart -->
        <div class="card glass-effect lg:col-span-2">
          <div class="card-body">
            <div class="flex justify-between items-center mb-4">
              <h2 class="card-title text-lg">Orders Trend</h2>
              <div class="flex gap-2">
                <button class="btn btn-ghost btn-xs" [class.btn-active]="chartPeriod === '7d'" (click)="updateChartPeriod('7d')">7D</button>
                <button class="btn btn-ghost btn-xs" [class.btn-active]="chartPeriod === '30d'" (click)="updateChartPeriod('30d')">30D</button>
                <button class="btn btn-ghost btn-xs" [class.btn-active]="chartPeriod === '90d'" (click)="updateChartPeriod('90d')">90D</button>
              </div>
            </div>
            <div class="h-72">
              <canvas #ordersChart></canvas>
            </div>
          </div>
        </div>

        <!-- Order Status Distribution -->
        <div class="card glass-effect">
          <div class="card-body">
            <h2 class="card-title text-lg mb-4">Order Status</h2>
            <div class="h-72 flex items-center justify-center">
              <canvas #statusChart></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Row 2 -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Revenue Chart -->
        <div class="card glass-effect">
          <div class="card-body">
            <div class="flex justify-between items-center mb-4">
              <h2 class="card-title text-lg">Revenue Overview</h2>
              <span class="badge badge-success">+23.5%</span>
            </div>
            <div class="h-64">
              <canvas #revenueChart></canvas>
            </div>
          </div>
        </div>

        <!-- Shipments by Region -->
        <div class="card glass-effect">
          <div class="card-body">
            <div class="flex justify-between items-center mb-4">
              <h2 class="card-title text-lg">Shipments by Region</h2>
              <a routerLink="/shipping" class="btn btn-ghost btn-xs">View Details</a>
            </div>
            <div class="h-64">
              <canvas #regionChart></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions & Recent Orders -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Quick Actions -->
        <div class="card glass-effect">
          <div class="card-body">
            <h2 class="card-title text-lg">Quick Actions</h2>
            <div class="grid grid-cols-2 gap-3 mt-4">
              @for (action of quickActions; track action.label) {
                <a [routerLink]="action.route" 
                   class="btn btn-ghost h-auto py-4 flex-col gap-2 hover:bg-primary/10 hover:shadow-glow transition-all duration-300">
                  <span [innerHTML]="action.icon" class="w-6 h-6"></span>
                  <span class="text-xs">{{ action.label }}</span>
                </a>
              }
            </div>
          </div>
        </div>

        <!-- Recent Orders -->
        <div class="card glass-effect lg:col-span-2">
          <div class="card-body">
            <div class="flex justify-between items-center mb-4">
              <h2 class="card-title text-lg">Recent Orders</h2>
              <a routerLink="/orders" class="btn btn-ghost btn-sm">View All</a>
            </div>
            <div class="overflow-x-auto">
              <table class="table table-sm">
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  @for (order of recentOrders; track order.id) {
                    <tr class="hover cursor-pointer transition-colors">
                      <td class="font-mono text-sm">{{ order.orderNumber }}</td>
                      <td>{{ order.customer }}</td>
                      <td>
                        <span class="badge badge-sm" [class]="getStatusClass(order.status)">
                          {{ order.status }}
                        </span>
                      </td>
                      <td class="font-semibold">{{ order.amount | currency }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Performance Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        @for (metric of performanceMetrics; track metric.label) {
          <div class="card glass-effect">
            <div class="card-body">
              <div class="flex items-center gap-4">
                <div class="radial-progress text-primary" 
                     [style]="'--value:' + metric.value + '; --size:5rem; --thickness:6px;'" 
                     role="progressbar">
                  <span class="text-lg font-bold">{{ metric.value }}%</span>
                </div>
                <div>
                  <p class="font-semibold">{{ metric.label }}</p>
                  <p class="text-sm text-base-content/60">{{ metric.description }}</p>
                </div>
              </div>
            </div>
          </div>
        }
      </div>

      <!-- Track Package Section -->
      <div class="card glass-effect card-gradient">
        <div class="card-body">
          <h2 class="card-title text-lg mb-4">Track a Package</h2>
          <div class="flex gap-4">
            <input type="text" 
                   placeholder="Enter tracking number (e.g., TRK-20260107-XXXX)" 
                   class="input input-bordered bg-base-300/50 flex-1 focus:border-primary" />
            <button class="btn btn-primary gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Track
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .radial-progress {
      --size: 5rem;
      --thickness: 6px;
    }
  `]
})
export class DashboardComponent implements AfterViewInit {
  @ViewChild('ordersChart') ordersChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('statusChart') statusChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('revenueChart') revenueChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('regionChart') regionChartRef!: ElementRef<HTMLCanvasElement>;

  authService = inject(AuthService);
  chartPeriod: '7d' | '30d' | '90d' = '7d';

  private ordersChart?: Chart;
  private statusChart?: Chart;
  private revenueChart?: Chart;
  private regionChart?: Chart;

  stats = [
    { title: 'Total Orders', value: '1,284', change: 12.5, icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>', bgColor: 'rgba(14, 165, 233, 0.2)', iconColor: '#0ea5e9' },
    { title: 'Shipments', value: '856', change: 8.2, icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>', bgColor: 'rgba(249, 115, 22, 0.2)', iconColor: '#f97316' },
    { title: 'In Transit', value: '234', change: -3.1, icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>', bgColor: 'rgba(34, 211, 238, 0.2)', iconColor: '#22d3ee' },
    { title: 'Delivered', value: '622', change: 15.3, icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>', bgColor: 'rgba(34, 197, 94, 0.2)', iconColor: '#22c55e' },
  ];

  quickActions = [
    { label: 'New Order', route: '/orders', icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>' },
    { label: 'Inventory', route: '/inventory', icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>' },
    { label: 'Shipments', route: '/shipping', icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>' },
    { label: 'Track', route: '/tracking', icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>' },
  ];

  recentOrders = [
    { id: '1', orderNumber: 'ORD-20260107-A1B2', customer: 'John Smith', status: 'Delivered', amount: 299.99 },
    { id: '2', orderNumber: 'ORD-20260107-E5F6', customer: 'Jane Doe', status: 'Shipped', amount: 149.50 },
    { id: '3', orderNumber: 'ORD-20260106-I9J0', customer: 'Bob Wilson', status: 'Processing', amount: 450.00 },
    { id: '4', orderNumber: 'ORD-20260106-M3N4', customer: 'Alice Brown', status: 'Pending', amount: 89.99 },
    { id: '5', orderNumber: 'ORD-20260105-Q7R8', customer: 'Charlie Davis', status: 'Delivered', amount: 234.50 },
  ];

  performanceMetrics = [
    { label: 'On-Time Delivery', value: 94, description: 'Last 30 days' },
    { label: 'Customer Satisfaction', value: 87, description: 'Based on reviews' },
    { label: 'Order Accuracy', value: 99, description: 'Error-free orders' },
  ];

  ngAfterViewInit() {
    this.initCharts();
  }

  private initCharts() {
    this.createOrdersChart();
    this.createStatusChart();
    this.createRevenueChart();
    this.createRegionChart();
  }

  private createOrdersChart() {
    const ctx = this.ordersChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(14, 165, 233, 0.3)');
    gradient.addColorStop(1, 'rgba(14, 165, 233, 0)');

    this.ordersChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
          {
            label: 'Orders',
            data: [65, 78, 90, 81, 96, 55, 72],
            borderColor: '#0ea5e9',
            backgroundColor: gradient,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#0ea5e9',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
          },
          {
            label: 'Previous Week',
            data: [55, 60, 72, 68, 80, 48, 62],
            borderColor: 'rgba(148, 163, 184, 0.5)',
            backgroundColor: 'transparent',
            borderDash: [5, 5],
            tension: 0.4,
            pointRadius: 0,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          intersect: false,
          mode: 'index',
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: 'rgba(255, 255, 255, 0.7)',
              usePointStyle: true,
              padding: 20,
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: 'rgba(255, 255, 255, 0.8)',
            borderColor: 'rgba(14, 165, 233, 0.3)',
            borderWidth: 1,
            padding: 12,
            displayColors: true,
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.raw} orders`
            }
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.05)',
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.6)',
            }
          },
          y: {
            grid: {
              color: 'rgba(255, 255, 255, 0.05)',
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.6)',
            },
            beginAtZero: true,
          }
        }
      }
    });
  }

  private createStatusChart() {
    const ctx = this.statusChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.statusChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Delivered', 'In Transit', 'Processing', 'Pending'],
        datasets: [{
          data: [622, 234, 189, 95],
          backgroundColor: [
            '#22c55e',
            '#0ea5e9',
            '#f59e0b',
            '#ef4444',
          ],
          borderColor: 'rgba(15, 23, 42, 0.8)',
          borderWidth: 3,
          hoverOffset: 10,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: 'rgba(255, 255, 255, 0.7)',
              usePointStyle: true,
              padding: 15,
              font: {
                size: 11,
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: 'rgba(255, 255, 255, 0.8)',
            padding: 12,
            callbacks: {
              label: (context) => {
                const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
                const percentage = ((context.raw as number / total) * 100).toFixed(1);
                return `${context.label}: ${context.raw} (${percentage}%)`;
              }
            }
          }
        }
      }
    });
  }

  private createRevenueChart() {
    const ctx = this.revenueChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, 'rgba(34, 197, 94, 0.8)');
    gradient.addColorStop(1, 'rgba(34, 197, 94, 0.2)');

    this.revenueChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Revenue ($)',
          data: [45000, 52000, 48000, 61000, 55000, 72000],
          backgroundColor: gradient,
          borderColor: '#22c55e',
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: 'rgba(255, 255, 255, 0.8)',
            padding: 12,
            callbacks: {
              label: (context) => `Revenue: $${(context.raw as number).toLocaleString()}`
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.6)',
            }
          },
          y: {
            grid: {
              color: 'rgba(255, 255, 255, 0.05)',
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.6)',
              callback: (value) => '$' + (value as number / 1000) + 'K'
            },
            beginAtZero: true,
          }
        }
      }
    });
  }

  private createRegionChart() {
    const ctx = this.regionChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.regionChart = new Chart(ctx, {
      type: 'polarArea',
      data: {
        labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East'],
        datasets: [{
          data: [320, 280, 195, 150, 85],
          backgroundColor: [
            'rgba(14, 165, 233, 0.7)',
            'rgba(249, 115, 22, 0.7)',
            'rgba(168, 85, 247, 0.7)',
            'rgba(34, 197, 94, 0.7)',
            'rgba(236, 72, 153, 0.7)',
          ],
          borderColor: 'rgba(15, 23, 42, 0.8)',
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: 'rgba(255, 255, 255, 0.7)',
              usePointStyle: true,
              padding: 10,
              font: {
                size: 10,
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: 'rgba(255, 255, 255, 0.8)',
            padding: 12,
            callbacks: {
              label: (context) => `${context.label}: ${context.raw} shipments`
            }
          }
        },
        scales: {
          r: {
            grid: {
              color: 'rgba(255, 255, 255, 0.1)',
            },
            ticks: {
              display: false,
            }
          }
        }
      }
    });
  }

  updateChartPeriod(period: '7d' | '30d' | '90d') {
    this.chartPeriod = period;
    
    // Update orders chart data based on period
    if (this.ordersChart) {
      let labels: string[];
      let data: number[];
      let prevData: number[];

      switch (period) {
        case '7d':
          labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          data = [65, 78, 90, 81, 96, 55, 72];
          prevData = [55, 60, 72, 68, 80, 48, 62];
          break;
        case '30d':
          labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
          data = [420, 485, 510, 478];
          prevData = [380, 420, 460, 445];
          break;
        case '90d':
          labels = ['Oct', 'Nov', 'Dec'];
          data = [1850, 1920, 2100];
          prevData = [1680, 1750, 1900];
          break;
      }

      this.ordersChart.data.labels = labels;
      this.ordersChart.data.datasets[0].data = data;
      this.ordersChart.data.datasets[1].data = prevData;
      this.ordersChart.update('active');
    }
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
