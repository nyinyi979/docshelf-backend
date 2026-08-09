import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { listUsers } from "./api";
import type { UserQuery } from "./types";

export const userKeys = {
  all: ["users"] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: (query: UserQuery) => [...userKeys.lists(), query] as const,
};

export const userListQueryOptions = (query: UserQuery) =>
  queryOptions({
    queryKey: userKeys.list(query),
    queryFn: () => listUsers(query),
    placeholderData: keepPreviousData,
  });
