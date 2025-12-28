export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error: string | null;
  timestamp: string;
}

export interface HelloResponse {
  message: string;
  timestamp: string;
}
