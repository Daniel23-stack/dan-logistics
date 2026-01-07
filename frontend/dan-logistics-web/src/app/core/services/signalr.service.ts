import { Injectable, signal } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SignalRService {
  private trackingHubConnection: signalR.HubConnection | null = null;
  private notificationsHubConnection: signalR.HubConnection | null = null;
  private ordersHubConnection: signalR.HubConnection | null = null;

  readonly isConnected = signal(false);

  constructor(private authService: AuthService) {}

  async startTrackingHub(): Promise<void> {
    const token = this.authService.getToken();
    if (!token) return;

    this.trackingHubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${environment.trackingApiUrl}/trackingHub`, {
        accessTokenFactory: () => token
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    try {
      await this.trackingHubConnection.start();
      console.log('Tracking Hub connected');
    } catch (err) {
      console.error('Error connecting to Tracking Hub:', err);
    }
  }

  async startNotificationsHub(): Promise<void> {
    const token = this.authService.getToken();
    if (!token) return;

    this.notificationsHubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${environment.notificationsApiUrl}/notificationsHub`, {
        accessTokenFactory: () => token
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    try {
      await this.notificationsHubConnection.start();
      this.isConnected.set(true);
      console.log('Notifications Hub connected');
    } catch (err) {
      console.error('Error connecting to Notifications Hub:', err);
    }
  }

  async startOrdersHub(): Promise<void> {
    const token = this.authService.getToken();
    if (!token) return;

    this.ordersHubConnection = new signalR.HubConnectionBuilder()
      .withUrl(`${environment.ordersApiUrl}/ordersHub`, {
        accessTokenFactory: () => token
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    try {
      await this.ordersHubConnection.start();
      console.log('Orders Hub connected');
    } catch (err) {
      console.error('Error connecting to Orders Hub:', err);
    }
  }

  subscribeToTracking(trackingNumber: string): void {
    this.trackingHubConnection?.invoke('SubscribeToTracking', trackingNumber);
  }

  unsubscribeFromTracking(trackingNumber: string): void {
    this.trackingHubConnection?.invoke('UnsubscribeFromTracking', trackingNumber);
  }

  onTrackingUpdate(callback: (update: any) => void): void {
    this.trackingHubConnection?.on('TrackingUpdated', callback);
  }

  onNotificationReceived(callback: (notification: any) => void): void {
    this.notificationsHubConnection?.on('NotificationReceived', callback);
  }

  onOrderStatusChanged(callback: (update: any) => void): void {
    this.ordersHubConnection?.on('OrderStatusChanged', callback);
  }

  async stopAll(): Promise<void> {
    await this.trackingHubConnection?.stop();
    await this.notificationsHubConnection?.stop();
    await this.ordersHubConnection?.stop();
    this.isConnected.set(false);
  }
}

