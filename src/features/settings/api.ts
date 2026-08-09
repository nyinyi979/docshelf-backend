import { apiFetch } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import type { RuntimeSettings, Settings } from "./types";

export const getSettings = () =>
  apiFetch<ApiResponse<Settings>>({ endpoint: "settings" });
export const getRuntimeSettings = () =>
  apiFetch<ApiResponse<RuntimeSettings>>({ endpoint: "settings/runtime" });
export const updateSettings = (body: Settings) =>
  apiFetch<ApiResponse<Settings>>({
    endpoint: "settings",
    method: "PUT",
    body,
  });
