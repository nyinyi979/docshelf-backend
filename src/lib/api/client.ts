import { clearSession, getToken } from "@/lib/auth";
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
const apiBase = () => {
  const value = import.meta.env.VITE_FETCH_URL || "http://127.0.0.1:7000";
  const url = new URL(value);
  if (url.pathname === "/") url.pathname = "/api/";
  else if (!url.pathname.endsWith("/")) url.pathname += "/";
  return url.toString();
};
export async function apiFetch<T>({
  endpoint,
  query,
  body,
  ...init
}: Omit<RequestInit, "body"> & {
  endpoint: string;
  query?: object;
  body?: unknown;
}): Promise<T> {
  const url = new URL(endpoint.replace(/^\//, ""), apiBase());
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "")
      url.searchParams.set(key, String(value));
  });
  const headers = new Headers(init.headers);
  const token = getToken();
  if (token) headers.set("x-access-token", token);
  const isForm = body instanceof FormData;
  if (body !== undefined && !isForm)
    headers.set("Content-Type", "application/json");
  const response = await fetch(url, {
    ...init,
    headers,
    body: isForm ? body : body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 401) {
    clearSession();
    window.dispatchEvent(new Event("docshelf:unauthorized"));
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok)
    throw new ApiError(
      payload?.message ?? `Request failed (${response.status})`,
      response.status,
    );
  return payload as T;
}
