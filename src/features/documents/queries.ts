import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { getDocument, listDocuments } from "./api";
import type { DocumentQuery } from "./types";

export const documentKeys = {
  all: ["documents"] as const,
  lists: () => [...documentKeys.all, "list"] as const,
  list: (query: DocumentQuery) => [...documentKeys.lists(), query] as const,
  details: () => [...documentKeys.all, "detail"] as const,
  detail: (id: string) => [...documentKeys.details(), id] as const,
};

export const documentListQueryOptions = (query: DocumentQuery) =>
  queryOptions({
    queryKey: documentKeys.list(query),
    queryFn: () => listDocuments(query),
    placeholderData: keepPreviousData,
  });

export const documentDetailQueryOptions = (id: string) =>
  queryOptions({
    queryKey: documentKeys.detail(id),
    queryFn: () => getDocument(id),
  });
