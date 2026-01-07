import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { AuthService } from './core/services/auth.service';
import { SignalRService } from './core/services/signalr.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  template: `
    <div class="flex min-h-screen">
      @if (showSidebar) {
        <app-sidebar />
      }
      <main class="flex-1 p-6 overflow-auto" [class.max-w-full]="!showSidebar">
        <router-outlet />
      </main>
    </div>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  private authService = inject(AuthService);
  private signalRService = inject(SignalRService);
  private router = inject(Router);

  showSidebar = false;

  ngOnInit() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      const hideSidebarRoutes = ['/login', '/register'];
      this.showSidebar = !hideSidebarRoutes.some(route => event.url.includes(route));
    });

    // Start SignalR connections if authenticated
    if (this.authService.isAuthenticated()) {
      this.signalRService.startNotificationsHub();
    }
  }
}
