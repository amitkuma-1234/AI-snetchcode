/**
 * SnetchCode API Client
 * Centralised fetch wrapper with auth token injection
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || data.error || `HTTP ${res.status}`);
  }
  return data as T;
}

// ── Auth ──
export const authApi = {
  signup: (body: { name: string; email: string; password: string }) =>
    request<{ token: string; user: any }>("/api/auth/signup", {
      method: "POST", body: JSON.stringify(body),
    }),

  login: (body: { email: string; password: string }) =>
    request<{ token: string; user: any }>("/api/auth/login", {
      method: "POST", body: JSON.stringify(body),
    }),

  me: () => request<any>("/api/auth/me"),
};

// ── Problems ──
export const problemsApi = {
  list: (params?: { difficulty?: string; tag?: string; search?: string; limit?: number; offset?: number }) => {
    const qs = new URLSearchParams(params as any).toString();
    return request<{ problems: any[]; total: number }>(`/api/problems?${qs}`);
  },

  get: (id: number) => request<any>(`/api/problems/${id}`),

  hints: (id: number) => request<{ hints: any[] }>(`/api/problems/${id}/hints`),
};

// ── Submissions ──
export const submissionsApi = {
  run: (body: { code: string; language: string; problemId: number }) =>
    request<any>("/api/run", { method: "POST", body: JSON.stringify(body) }),

  submit: (body: { code: string; language: string; problemId: number }) =>
    request<any>("/api/submit", { method: "POST", body: JSON.stringify(body) }),

  list: (problemId?: number) => {
    const qs = problemId ? `?problemId=${problemId}` : "";
    return request<{ submissions: any[] }>(`/api/submissions${qs}`);
  },
};

// ── Users ──
export const usersApi = {
  profile: () => request<any>("/api/users/profile"),
  stats:   () => request<any>("/api/users/stats"),
  leaderboard: () => request<{ leaders: any[] }>("/api/users/leaderboard"),
};

// ── Chat (S.N.E.T.C.H) ──
export const chatApi = {
  send: (message: string, threadId = "default", context?: any) => {
    const token = getToken();
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return fetch("/api/chat", {
      method:  "POST",
      headers,
      body:    JSON.stringify({ message, threadId, context }),
    }).then(r => r.json());
  },

  clear: (threadId = "default") => {
    const token = getToken();
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return fetch("/api/chat/clear", {
      method:  "POST",
      headers,
      body:    JSON.stringify({ threadId }),
    }).then(r => r.json());
  },
};

export default request;
