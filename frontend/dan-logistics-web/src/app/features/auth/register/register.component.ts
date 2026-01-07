import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="card w-full max-w-md glass-effect shadow-glow">
        <div class="card-body">
          <!-- Logo -->
          <div class="text-center mb-6">
            <h1 class="text-3xl font-bold text-gradient">DanLogistics</h1>
            <p class="text-base-content/60 mt-2">Create your account</p>
          </div>

          <!-- Error Alert -->
          @if (error()) {
            <div class="alert alert-error mb-4 animate-slide-in">
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{{ error() }}</span>
            </div>
          }

          <!-- Register Form -->
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
            <div class="grid grid-cols-2 gap-4 mb-4">
              <div class="form-control">
                <label class="label">
                  <span class="label-text">First Name</span>
                </label>
                <input type="text" 
                       formControlName="firstName"
                       placeholder="John" 
                       class="input input-bordered bg-base-300/50" />
              </div>
              <div class="form-control">
                <label class="label">
                  <span class="label-text">Last Name</span>
                </label>
                <input type="text" 
                       formControlName="lastName"
                       placeholder="Doe" 
                       class="input input-bordered bg-base-300/50" />
              </div>
            </div>

            <div class="form-control mb-4">
              <label class="label">
                <span class="label-text">Email</span>
              </label>
              <input type="email" 
                     formControlName="email"
                     placeholder="you@example.com" 
                     class="input input-bordered bg-base-300/50" />
            </div>

            <div class="form-control mb-4">
              <label class="label">
                <span class="label-text">Phone Number</span>
              </label>
              <input type="tel" 
                     formControlName="phoneNumber"
                     placeholder="+1 234 567 8900" 
                     class="input input-bordered bg-base-300/50" />
            </div>

            <div class="form-control mb-6">
              <label class="label">
                <span class="label-text">Password</span>
              </label>
              <input type="password" 
                     formControlName="password"
                     placeholder="••••••••" 
                     class="input input-bordered bg-base-300/50" />
              <label class="label">
                <span class="label-text-alt text-base-content/50">Min 8 chars, uppercase, lowercase, number</span>
              </label>
            </div>

            <button type="submit" 
                    class="btn btn-primary w-full"
                    [disabled]="loading() || registerForm.invalid">
              @if (loading()) {
                <span class="loading loading-spinner loading-sm"></span>
              }
              Create Account
            </button>
          </form>

          <!-- Login Link -->
          <div class="divider">OR</div>
          <p class="text-center text-sm">
            Already have an account? 
            <a routerLink="/login" class="link link-primary">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);

  registerForm = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: [''],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  onSubmit() {
    if (this.registerForm.invalid) return;

    this.loading.set(true);
    this.error.set(null);

    const values = this.registerForm.value;

    this.authService.register({
      email: values.email!,
      password: values.password!,
      firstName: values.firstName!,
      lastName: values.lastName!,
      phoneNumber: values.phoneNumber || ''
    }).subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.isSuccess) {
          this.router.navigate(['/dashboard']);
        } else {
          this.error.set(response.message || 'Registration failed');
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'An error occurred');
      }
    });
  }
}

