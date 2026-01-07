export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  channel: NotificationChannel;
  title: string;
  message: string;
  data?: string;
  isRead: boolean;
  isSent: boolean;
  sentAt?: Date;
  readAt?: Date;
  createdAt: Date;
}

export enum NotificationType {
  Info = 'Info',
  Success = 'Success',
  Warning = 'Warning',
  Error = 'Error',
  OrderUpdate = 'OrderUpdate',
  ShipmentUpdate = 'ShipmentUpdate',
  TrackingUpdate = 'TrackingUpdate',
  InventoryAlert = 'InventoryAlert'
}

export enum NotificationChannel {
  InApp = 'InApp',
  Email = 'Email',
  Sms = 'Sms',
  Push = 'Push'
}

