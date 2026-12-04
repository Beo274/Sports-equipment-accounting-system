import ApiError from "@/types/apiError";
import { API_CONFIG } from "./config";

export async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new ApiError(
      response.status,
      message || `HTTP error: ${response.status}`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export interface StatusMapping {
  [key: string]: {
    [key: number]: string;
  };
}
