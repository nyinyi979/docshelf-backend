import type { PaginationQuery } from "@/lib/api/types";

export interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "member";
  active: boolean;
  storageLimitMb: number;
  storageBytes: number;
  documentCount: number;
  bookmarks: number;
  createdAt: string;
  lastActiveAt: string | null;
}

export interface UserQuery extends PaginationQuery {
  query?: string;
  role?: string;
  active?: boolean;
  joinedAfter?: string;
}
