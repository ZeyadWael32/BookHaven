/// <reference types="vite/client" />

import axios from "axios";
import { keycloak } from "../../auth/keycloak";

export const BASE_URL = import.meta.env.VITE_API_URL;

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// attach bearer token before each request if the user is authenticated
apiClient.interceptors.request.use(async (config) => {
  if (keycloak.authenticated) {
    try {
      await keycloak.updateToken(30); // Refresh token if it's about to expire in 30 seconds
    } catch {
      keycloak.login(); // Redirect to login if session has expired or token refresh fails
    }
    config.headers.Authorization = `Bearer ${keycloak.token}`;
  }
  return config;
});

export default apiClient;
