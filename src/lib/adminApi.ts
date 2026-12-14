const TOKEN_KEY = "himswad-admin-token";

export const adminApiBase = "/dev/himswad-api/api";

export function adminToken(): string | null {
  return window.localStorage.getItem(TOKEN_KEY);
}

export function saveAdminToken(token: string): void {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  window.localStorage.removeItem(TOKEN_KEY);
}

export class AdminApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AdminApiError";
  }
}

export async function adminFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");
  if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const token = adminToken();
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${adminApiBase}${path}`, { ...options, headers });

  if (response.status === 401) {
    clearAdminToken();
    if (!window.location.pathname.endsWith("/admin/login")) {
      window.location.assign(`${import.meta.env.BASE_URL}admin/login`);
    }
    throw new AdminApiError("Please sign in again.");
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const errors = body.errors as Record<string, string[]> | undefined;
    const first = errors ? Object.values(errors)[0]?.[0] : undefined;
    throw new AdminApiError(first || body.message || "Request failed.");
  }

  return body as T;
}
