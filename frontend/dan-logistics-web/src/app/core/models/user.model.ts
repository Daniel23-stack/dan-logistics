export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  lastLoginAt?: Date;
}

export enum UserRole {
  Customer = 'Customer',
  Operator = 'Operator',
  Manager = 'Manager',
  Admin = 'Admin'
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  user: User;
}

export interface ApiResponse<T> {
  isSuccess: boolean;
  success?: boolean; // alias for isSuccess
  data?: T;
  message?: string;
  errors: string[];
}

