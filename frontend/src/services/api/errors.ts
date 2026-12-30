import { isAxiosError } from "axios";

export function getErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const data = error.response?.data;
    if (data?.detail) return data.detail;
    if (data?.title) return data.title;
    if (data?.errors) {
      // Validation errors: { Field: ["message"] }
      const first = Object.values(data.errors).flat()[0];
      if (typeof first === "string") return first;
    }
    if (!error.response) return "Can't reach the server. Is the API running?";
  }
  return "Something went wrong. Please try again.";
}
