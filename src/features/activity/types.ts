import type { PaginationQuery } from "@/lib/api/types";

export interface Activity {
  id: string;
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  action: "upload" | "delete" | "share" | "login" | "version";
  description: string;
  detail: string;
  ip: string | null;
  timestamp: string;
  targetId: string | null;
  targetTitle: string | null;
}

export interface ActivityQuery extends PaginationQuery {
  userId?: string;
  action?: string;
  from?: string;
  to?: string;
}
