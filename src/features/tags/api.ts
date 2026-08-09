import { apiFetch } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/lib/api/types";
import type { Tag, TagQuery } from "./types";

export const listTags = (query: TagQuery) =>
  apiFetch<PaginatedResponse<Tag>>({ endpoint: "tags", query });
export const allTags = () =>
  apiFetch<ApiResponse<Tag[]>>({ endpoint: "tags/all" });
export const createTag = (body: { name: string; slug: string }) =>
  apiFetch<ApiResponse<Tag>>({ endpoint: "tags", method: "POST", body });
export const updateTag = (body: { id: string; name: string; slug: string }) =>
  apiFetch<ApiResponse<Tag>>({ endpoint: "tags", method: "PUT", body });
export const deleteTag = (id: string) =>
  apiFetch<ApiResponse<Tag>>({ endpoint: `tags/${id}`, method: "DELETE" });
