import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { allCategories, listCategories } from "./api";
import type { CategoryQuery } from "./types";

export const categoryKeys = {
  all: ["categories"] as const,
  lists: () => [...categoryKeys.all, "list"] as const,
  list: (query: CategoryQuery) => [...categoryKeys.lists(), query] as const,
  options: () => [...categoryKeys.all, "options"] as const,
};

export const categoryListQueryOptions = (query: CategoryQuery) =>
  queryOptions({
    queryKey: categoryKeys.list(query),
    queryFn: () => listCategories(query),
    placeholderData: keepPreviousData,
  });

export const categoryOptionsQueryOptions = () =>
  queryOptions({
    queryKey: categoryKeys.options(),
    queryFn: allCategories,
    staleTime: 5 * 60_000,
  });
