import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing.component').then(m => m.LandingComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'home',
    loadComponent: () => import('./features/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'orders',
    loadComponent: () => import('./features/orders/orders.component').then(m => m.OrdersComponent),
    canActivate: [authGuard]
  },
  {
    path: 'inventory',
    loadComponent: () => import('./features/inventory/inventory.component').then(m => m.InventoryComponent),
    canActivate: [authGuard]
  },
  {
    path: 'shipping',
    loadComponent: () => import('./features/shipping/shipping.component').then(m => m.ShippingComponent),
    canActivate: [authGuard]
  },
  {
    path: 'tracking',
    loadComponent: () => import('./features/tracking/tracking.component').then(m => m.TrackingComponent)
  },
  {
    path: 'tracking/:trackingNumber',
    loadComponent: () => import('./features/tracking/tracking-detail/tracking-detail.component').then(m => m.TrackingDetailComponent)
  },
  {
    path: 'developers',
    loadComponent: () => import('./features/developers/developers.component').then(m => m.DevelopersComponent)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
