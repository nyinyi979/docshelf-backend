import { queryOptions } from "@tanstack/react-query";
import { getMe } from "./api";

export const authKeys = {
  all: ["auth"] as const,
  session: () => [...authKeys.all, "session"] as const,
};

export const sessionQueryOptions = () =>
  queryOptions({
    queryKey: authKeys.session(),
    queryFn: getMe,
    staleTime: 60_000,
  });
