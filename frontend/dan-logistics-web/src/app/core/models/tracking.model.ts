export interface TrackingHistory {
  id: string;
  trackingNumber: string;
  currentStatus: TrackingStatus;
  records: TrackingRecord[];
  createdAt: Date;
  updatedAt: Date;
}

export interface TrackingRecord {
  id: string;
  trackingNumber: string;
  status: TrackingStatus;
  location: string;
  latitude?: number;
  longitude?: number;
  description: string;
  timestamp: Date;
  carrier?: string;
  facility?: string;
}

export enum TrackingStatus {
  Created = 'Created',
  LabelCreated = 'LabelCreated',
  PickedUp = 'PickedUp',
  InTransit = 'InTransit',
  ArrivedAtFacility = 'ArrivedAtFacility',
  DepartedFacility = 'DepartedFacility',
  OutForDelivery = 'OutForDelivery',
  Delivered = 'Delivered',
  DeliveryAttempted = 'DeliveryAttempted',
  Exception = 'Exception',
  Returned = 'Returned'
}

