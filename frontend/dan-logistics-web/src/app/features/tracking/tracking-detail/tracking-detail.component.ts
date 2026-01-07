import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SignalRService } from '../../../core/services/signalr.service';

@Component({
  selector: 'app-tracking-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-6">
      <div class="flex items-center gap-4">
        <a routerLink="/tracking" class="btn btn-ghost btn-sm btn-circle">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </a>
        <div>
          <h1 class="text-2xl font-bold">Tracking Details</h1>
          <p class="font-mono text-primary">{{ trackingNumber }}</p>
        </div>
      </div>

      <!-- Status Card -->
      <div class="card glass-effect shadow-glow">
        <div class="card-body">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span class="badge badge-lg badge-success gap-2">
                <span class="animate-pulse">●</span>
                In Transit
              </span>
              <h2 class="text-xl font-semibold mt-2">Your package is on the way!</h2>
              <p class="text-base-content/60">Estimated delivery: January 10, 2026</p>
            </div>
            <div class="text-right">
              <p class="text-sm text-base-content/50">Carrier</p>
              <p class="font-semibold">FedEx Ground</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Progress Timeline -->
      <div class="card glass-effect">
        <div class="card-body">
          <h3 class="text-lg font-semibold mb-4">Shipment Progress</h3>
          
          <ul class="timeline timeline-vertical">
            @for (event of trackingEvents; track event.id; let i = $index) {
              <li>
                @if (i > 0) {
                  <hr [class.bg-primary]="event.completed" />
                }
                <div class="timeline-start text-sm text-base-content/50">
                  {{ event.timestamp | date:'MMM d, h:mm a' }}
                </div>
                <div class="timeline-middle">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" 
                       class="w-5 h-5" [class.text-primary]="event.completed" [class.text-base-300]="!event.completed">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clip-rule="evenodd" />
                  </svg>
                </div>
                <div class="timeline-end timeline-box" [class.border-primary]="event.completed && i === 0">
                  <p class="font-medium">{{ event.status }}</p>
                  <p class="text-sm text-base-content/60">{{ event.location }}</p>
                  @if (event.description) {
                    <p class="text-xs text-base-content/50 mt-1">{{ event.description }}</p>
                  }
                </div>
                @if (i < trackingEvents.length - 1) {
                  <hr [class.bg-primary]="trackingEvents[i + 1].completed" />
                }
              </li>
            }
          </ul>
        </div>
      </div>

      <!-- Delivery Address -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="card glass-effect">
          <div class="card-body">
            <h3 class="font-semibold mb-2">Origin</h3>
            <p>DanLogistics Warehouse</p>
            <p class="text-base-content/60">123 Shipping Lane</p>
            <p class="text-base-content/60">Los Angeles, CA 90001</p>
          </div>
        </div>
        <div class="card glass-effect">
          <div class="card-body">
            <h3 class="font-semibold mb-2">Destination</h3>
            <p>John Smith</p>
            <p class="text-base-content/60">456 Main Street</p>
            <p class="text-base-content/60">New York, NY 10001</p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TrackingDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private signalRService = inject(SignalRService);

  trackingNumber = '';
  loading = signal(false);

  trackingEvents = [
    { id: '1', status: 'In Transit', location: 'Memphis, TN - FedEx Hub', timestamp: new Date(), description: 'Package is in transit to destination', completed: true },
    { id: '2', status: 'Departed Facility', location: 'Dallas, TX', timestamp: new Date(Date.now() - 86400000), description: 'Package left the facility', completed: true },
    { id: '3', status: 'Arrived at Facility', location: 'Dallas, TX', timestamp: new Date(Date.now() - 172800000), description: 'Package arrived at sorting facility', completed: true },
    { id: '4', status: 'Picked Up', location: 'Los Angeles, CA', timestamp: new Date(Date.now() - 259200000), description: 'Package picked up by carrier', completed: true },
    { id: '5', status: 'Label Created', location: 'Los Angeles, CA', timestamp: new Date(Date.now() - 345600000), description: 'Shipping label created', completed: true },
  ];

  ngOnInit() {
    this.trackingNumber = this.route.snapshot.params['trackingNumber'];
    
    // Subscribe to real-time updates
    this.signalRService.startTrackingHub().then(() => {
      this.signalRService.subscribeToTracking(this.trackingNumber);
      this.signalRService.onTrackingUpdate((update) => {
        console.log('Tracking update received:', update);
        // Add new event to the top of the list
      });
    });
  }

  ngOnDestroy() {
    this.signalRService.unsubscribeFromTracking(this.trackingNumber);
  }
}

