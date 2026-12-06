export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
  details?: string;
}

export interface HealthStatus {
  status: 'ok' | 'degraded' | 'offline';
  version: string;
  timestamp: string;
}

export interface ConnectionState {
  mode: 'demo' | 'live' | 'offline';
  baseUrl: string;
  lastChecked?: string;
  message: string;
}
