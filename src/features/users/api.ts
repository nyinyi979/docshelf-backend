import { apiFetch } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/lib/api/types";
import type { User, UserQuery } from "./types";

export const listUsers = (query: UserQuery) =>
  apiFetch<PaginatedResponse<User>>({ endpoint: "users", query });
export const updateUser = (body: Partial<User> & { id: string }) =>
  apiFetch<ApiResponse<User>>({ endpoint: "users", method: "PUT", body });
export const deleteUser = (id: string) =>
  apiFetch<ApiResponse<User>>({ endpoint: `users/${id}`, method: "DELETE" });
