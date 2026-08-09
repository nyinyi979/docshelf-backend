import { apiFetch } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import type { Dashboard } from "./types";

export const getDashboard = () =>
  apiFetch<ApiResponse<Dashboard>>({ endpoint: "dashboard" });
