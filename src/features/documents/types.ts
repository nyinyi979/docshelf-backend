import type { PaginationQuery } from "@/lib/api/types";

export interface ApiDocument {
  id: string;
  title: string;
  description: string;
  category: { id: string; name: string };
  tags: Array<{ id: string; name: string }>;
  uploadedBy: { id: string; username: string };
  fileUrl: null;
  fileName: string;
  mimeType: string;
  fileType: "pdf" | "doc" | "xlsx" | "ppt" | "img";
  sizeBytes: number;
  visibility: "public" | "private";
  status: "active" | "processing" | "archived";
  versionCount: number;
  createdAt: string;
  versions: unknown[];
}

export interface DocumentQuery extends PaginationQuery {
  query?: string;
  categoryId?: string;
  fileType?: string;
  visibility?: string;
  status?: string;
  uploadedById?: string;
}

export interface FileAccess {
  url: string;
  expiresAt: string;
}
