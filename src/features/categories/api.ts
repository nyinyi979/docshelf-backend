import { apiFetch } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/lib/api/types";
import type { Category, CategoryQuery } from "./types";

export const listCategories = (query: CategoryQuery) =>
  apiFetch<PaginatedResponse<Category>>({ endpoint: "categories", query });
export const allCategories = () =>
  apiFetch<ApiResponse<Category[]>>({ endpoint: "categories/all" });
export const createCategory = (
  body: Pick<Category, "name" | "slug" | "description">,
) =>
  apiFetch<ApiResponse<Category>>({
    endpoint: "categories",
    method: "POST",
    body,
  });
export const updateCategory = (body: Partial<Category> & { id: string }) =>
  apiFetch<ApiResponse<Category>>({
    endpoint: "categories",
    method: "PUT",
    body,
  });
export const deleteCategory = (id: string) =>
  apiFetch<ApiResponse<Category>>({
    endpoint: `categories/${id}`,
    method: "DELETE",
  });
