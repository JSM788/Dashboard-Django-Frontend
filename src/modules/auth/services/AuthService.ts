// src/modules/auth/services/AuthService.ts

import type { LoginCredentials, TokenResponse } from "@/types/auth";
import { api, API_ROUTES } from "../../../config/api"; // Import API_ROUTES

export const login = async (credentials: LoginCredentials): Promise<TokenResponse> => {
  try {
    const response = await api.post<TokenResponse>(API_ROUTES.login, credentials); // Use API_ROUTES.login
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.detail || 'Login failed');
  }
};
