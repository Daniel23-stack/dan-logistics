import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tracking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-[80vh] flex flex-col items-center justify-center">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold text-gradient">Track Your Package</h1>
        <p class="text-base-content/60 mt-2">Enter your tracking number to get real-time updates</p>
      </div>

      <div class="card glass-effect w-full max-w-xl shadow-glow">
        <div class="card-body">
          <div class="form-control">
            <label class="label">
              <span class="label-text">Tracking Number</span>
            </label>
            <div class="flex gap-4">
              <input type="text" 
                     [(ngModel)]="trackingNumber"
                     placeholder="Enter tracking number (e.g., DL20260107A1B2C3D4)" 
                     class="input input-bordered bg-base-300/50 flex-1 focus:border-primary" />
              <button (click)="track()" 
                      class="btn btn-primary"
                      [disabled]="!trackingNumber">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Track
              </button>
            </div>
          </div>

          @if (error()) {
            <div class="alert alert-error mt-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{{ error() }}</span>
            </div>
          }
        </div>
      </div>

      <!-- Sample Tracking Numbers -->
      <div class="mt-8 text-center">
        <p class="text-sm text-base-content/50 mb-3">Try a sample tracking number:</p>
        <div class="flex gap-2 flex-wrap justify-center">
          @for (sample of sampleTrackingNumbers; track sample) {
            <button (click)="trackingNumber = sample; track()" 
                    class="btn btn-ghost btn-sm font-mono">
              {{ sample }}
            </button>
          }
        </div>
      </div>
    </div>
  `
})
export class TrackingComponent {
  trackingNumber = '';
  error = signal<string | null>(null);

  sampleTrackingNumbers = [
    'DL20260107A1B2C3D4',
    'DL20260107E5F6G7H8',
    'DL20260106I9J0K1L2'
  ];

  constructor(private router: Router) {}

  track() {
    if (!this.trackingNumber.trim()) {
      this.error.set('Please enter a tracking number');
      return;
    }

    this.error.set(null);
    this.router.navigate(['/tracking', this.trackingNumber.trim()]);
  }
}

