import { apiFetch } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import type { LoginRequest, RegisterRequest, SessionUser } from "./types";

export const login = (body: LoginRequest) =>
  apiFetch<{ token: string; user: SessionUser }>({
    endpoint: "auth/login",
    method: "POST",
    body,
  });
export const register = (body: RegisterRequest) =>
  apiFetch<ApiResponse<SessionUser>>({
    endpoint: "auth/register",
    method: "POST",
    body,
  });
export const getMe = () =>
  apiFetch<ApiResponse<SessionUser>>({ endpoint: "auth/me" });
