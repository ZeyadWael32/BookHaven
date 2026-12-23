/// <reference types="vite/client" />

import axios from "axios";
import { keycloak } from "../../auth/keycloak";

export const BASE_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use(async (config) => {
  if (keycloak.authenticated) {
    try {
      await keycloak.updateToken(30); // Refresh token if it's about to expire in 30 seconds
    } catch {
      console.error("Failed to refresh token");
    }
    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }
  return config;
});

export default apiClient;
