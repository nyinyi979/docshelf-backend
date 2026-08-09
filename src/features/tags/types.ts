import type { PaginationQuery } from "@/lib/api/types";

export interface Tag {
  id: string;
  name: string;
  slug: string;
  documentCount: number;
}

export interface TagQuery extends PaginationQuery {
  query?: string;
}
