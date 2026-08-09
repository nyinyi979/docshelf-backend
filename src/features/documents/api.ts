import { apiFetch } from "@/lib/api/client";
import type { ApiResponse, PaginatedResponse } from "@/lib/api/types";
import type { ApiDocument, DocumentQuery, FileAccess } from "./types";
export const listDocuments = (query: DocumentQuery) =>
  apiFetch<PaginatedResponse<ApiDocument>>({ endpoint: "documents", query });
export const getDocument = (id: string) =>
  apiFetch<ApiResponse<ApiDocument>>({ endpoint: `documents/${id}` });
export const getDocumentAccessUrl = (id: string, versionId?: string) =>
  apiFetch<ApiResponse<FileAccess>>({
    endpoint: `documents/${id}/access-url`,
    query: versionId ? { versionId } : undefined,
  });
export const updateDocument = (body: Partial<ApiDocument> & { id: string }) =>
  apiFetch<ApiResponse<ApiDocument>>({
    endpoint: "documents",
    method: "PUT",
    body,
  });
export const deleteDocument = (id: string) =>
  apiFetch<ApiResponse<ApiDocument[]>>({
    endpoint: `documents/${id}`,
    method: "DELETE",
  });
export const bulkDeleteDocuments = (ids: string[]) =>
  apiFetch<ApiResponse<ApiDocument[]>>({
    endpoint: "documents/bulk-delete",
    method: "POST",
    body: { ids },
  });
export const uploadTemporaryFile = async (file: File) => {
  const body = new FormData();
  body.append("image", file);
  return apiFetch<ApiResponse<{ url: string; filename: string }>>({
    endpoint: "files",
    method: "POST",
    body,
  });
};
export const makeFilePermanent = (url: string) =>
  apiFetch<ApiResponse<{ url: string }>>({
    endpoint: "files/upload",
    method: "POST",
    body: { url },
  });
export const createDocument = (body: Record<string, unknown>) =>
  apiFetch<ApiResponse<ApiDocument>>({
    endpoint: "documents",
    method: "POST",
    body,
  });
