import type { PaginationQuery } from "@/lib/api/types";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  documentCount: number;
  createdAt: string;
}

export interface CategoryQuery extends PaginationQuery {
  query?: string;
}
