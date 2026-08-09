import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { allTags, listTags } from "./api";
import type { TagQuery } from "./types";

export const tagKeys = {
  all: ["tags"] as const,
  lists: () => [...tagKeys.all, "list"] as const,
  list: (query: TagQuery) => [...tagKeys.lists(), query] as const,
  options: () => [...tagKeys.all, "options"] as const,
};

export const tagListQueryOptions = (query: TagQuery) =>
  queryOptions({
    queryKey: tagKeys.list(query),
    queryFn: () => listTags(query),
    placeholderData: keepPreviousData,
  });

export const tagOptionsQueryOptions = () =>
  queryOptions({
    queryKey: tagKeys.options(),
    queryFn: allTags,
    staleTime: 5 * 60_000,
  });
