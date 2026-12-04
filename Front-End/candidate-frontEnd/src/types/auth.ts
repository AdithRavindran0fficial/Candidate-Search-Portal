export interface LoginRequest {
    email: string;
    password: string;
  }

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface RegisterResponse {
  userId: number;
  email: string;
  createdAt: string;
  candidate: unknown | null;
}
  
  export interface LoginResponse {
    userId: number;
    email: string;
    token: string;
    tokenExpires: string;
  }
  
  export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    errors: unknown;
  }
