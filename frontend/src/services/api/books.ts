import type { Book } from "../../types/book";
import type { PagedResponse } from "../../types/paged";
import apiClient from "./client";

export interface BookQueryParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
  categoryId?: number;
  sortBy?: string;
  minPrice?: number;
  maxPrice?: number;
  sortOrder?: "asc" | "desc";
}

export async function getBooks(params: BookQueryParams = {}) {
  const response = await apiClient.get<PagedResponse<Book>>("/api/books", {
    params,
  });
  return response.data;
}

// for detailed book view
export async function getBook(id: number) {
  const response = await apiClient.get<Book>(`/api/books/${id}`);
  return response.data;
}
