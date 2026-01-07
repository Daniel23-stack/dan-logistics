import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center p-4">
      <div class="card w-full max-w-md glass-effect shadow-glow">
        <div class="card-body">
          <!-- Logo -->
          <div class="text-center mb-6">
            <h1 class="text-3xl font-bold text-gradient">DanLogistics</h1>
            <p class="text-base-content/60 mt-2">Sign in to your account</p>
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

          <!-- Login Form -->
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="form-control mb-4">
              <label class="label">
                <span class="label-text">Email</span>
              </label>
              <input type="email" 
                     formControlName="email"
                     placeholder="you@example.com" 
                     class="input input-bordered bg-base-300/50 focus:border-primary"
                     [class.input-error]="loginForm.get('email')?.touched && loginForm.get('email')?.invalid" />
              @if (loginForm.get('email')?.touched && loginForm.get('email')?.errors?.['email']) {
                <label class="label">
                  <span class="label-text-alt text-error">Please enter a valid email</span>
                </label>
              }
            </div>

            <div class="form-control mb-6">
              <label class="label">
                <span class="label-text">Password</span>
              </label>
              <input type="password" 
                     formControlName="password"
                     placeholder="••••••••" 
                     class="input input-bordered bg-base-300/50 focus:border-primary"
                     [class.input-error]="loginForm.get('password')?.touched && loginForm.get('password')?.invalid" />
            </div>

            <button type="submit" 
                    class="btn btn-primary w-full"
                    [disabled]="loading() || loginForm.invalid">
              @if (loading()) {
                <span class="loading loading-spinner loading-sm"></span>
              }
              Sign In
            </button>
          </form>

          <!-- Register Link -->
          <div class="divider">OR</div>
          <p class="text-center text-sm">
            Don't have an account? 
            <a routerLink="/register" class="link link-primary">Create one</a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.loading.set(true);
    this.error.set(null);

    const { email, password } = this.loginForm.value;

    this.authService.login({ email: email!, password: password! }).subscribe({
      next: (response) => {
        this.loading.set(false);
        if (response.isSuccess) {
          this.router.navigate(['/dashboard']);
        } else {
          this.error.set(response.message || 'Login failed');
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'An error occurred');
      }
    });
  }
}

