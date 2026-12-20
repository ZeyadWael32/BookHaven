import type { Category } from "../../types/category";
import type { PagedResponse } from "../../types/paged";
import apiClient from "./client";

export async function getCategories() {
  const response = await apiClient.get<PagedResponse<Category>>(
    "/api/categories",
    {
      params: { pageSize: 100 },
    },
  );
  return response.data;
}
