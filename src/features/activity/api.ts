import { apiFetch } from "@/lib/api/client";
import type { PaginatedResponse } from "@/lib/api/types";
import type { Activity, ActivityQuery } from "./types";

export const listActivity = (query: ActivityQuery) =>
  apiFetch<PaginatedResponse<Activity>>({ endpoint: "activity", query });
