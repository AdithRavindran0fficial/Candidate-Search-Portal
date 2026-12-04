import api from "./api";
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, ApiResponse } from "../types/auth";

export const login = async (
  credentials: LoginRequest
): Promise<LoginResponse> => {
  const response = await api.post<ApiResponse<LoginResponse>>(
    "/Login",
    credentials
  );

  return response.data.data;
};

export const register = async (credentials: RegisterRequest): Promise<ApiResponse<RegisterResponse>> => {
  const response = await api.post<ApiResponse<RegisterResponse>>("/Register", credentials);
  return response.data;
};
