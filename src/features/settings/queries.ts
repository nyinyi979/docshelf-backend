import { queryOptions } from "@tanstack/react-query";
import { getRuntimeSettings, getSettings } from "./api";

export const settingKeys = {
  all: ["settings"] as const,
  runtime: () => [...settingKeys.all, "runtime"] as const,
};

export const settingsQueryOptions = () =>
  queryOptions({
    queryKey: settingKeys.all,
    queryFn: getSettings,
  });

export const runtimeSettingsQueryOptions = () =>
  queryOptions({
    queryKey: settingKeys.runtime(),
    queryFn: getRuntimeSettings,
    staleTime: 60_000,
  });
