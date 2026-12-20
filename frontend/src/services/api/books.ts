import type { Book } from "../../types/book";
import type { PagedResponse } from "../../types/paged";
import apiClient from "./client";

export interface BookQueryParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  categoryId?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export async function getBooks(params: BookQueryParams = {}) {
  const response = await apiClient.get<PagedResponse<Book>>("/api/books", {
    params,
  });
  return response.data;
}
