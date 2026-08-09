import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { listActivity } from "./api";
import type { ActivityQuery } from "./types";

export const activityKeys = {
  all: ["activity"] as const,
  lists: () => [...activityKeys.all, "list"] as const,
  list: (query: ActivityQuery) => [...activityKeys.lists(), query] as const,
};

export const activityListQueryOptions = (query: ActivityQuery) =>
  queryOptions({
    queryKey: activityKeys.list(query),
    queryFn: () => listActivity(query),
    placeholderData: keepPreviousData,
  });
