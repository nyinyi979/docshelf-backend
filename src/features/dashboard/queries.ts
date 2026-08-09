import { queryOptions } from "@tanstack/react-query";
import { getDashboard } from "./api";

export const dashboardKeys = {
  all: ["dashboard"] as const,
};

export const dashboardQueryOptions = () =>
  queryOptions({
    queryKey: dashboardKeys.all,
    queryFn: getDashboard,
  });
