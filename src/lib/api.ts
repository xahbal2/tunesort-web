// Backend API client — all fetches include credentials for session cookie

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(body.detail || `API error ${res.status}`);
  }

  return res.json();
}

// Auth
export function getGoogleAuthUrl() {
  return apiFetch<{ url: string }>("/auth/google/url");
}

export function googleCallback(code: string) {
  return apiFetch<{ user_email: string; user_name: string }>(
    "/auth/google/callback",
    { method: "POST", body: JSON.stringify({ code }) }
  );
}

export function logout() {
  return apiFetch<{ message: string }>("/auth/google/logout", {
    method: "POST",
  });
}

export function getMe() {
  return apiFetch<{
    authenticated: boolean;
    email: string;
    name: string;
    picture: string;
  }>("/auth/google/me");
}

// Songs
export function fetchLikedSongs(limit?: number) {
  const params = limit ? `?limit=${limit}` : "";
  return apiFetch<import("./types").Song[]>(`/songs/liked${params}`);
}

export function getGroupedSongs(by: "language" | "genre") {
  return apiFetch<import("./types").GroupedResponse>(`/songs/grouped?by=${by}`);
}

// Classify
export function classifySongs() {
  return apiFetch<import("./types").ClassifyResponse>("/classify", {
    method: "POST",
  });
}

// Playlists
export function exportPlaylists(req: import("./types").ExportPlaylistsRequest) {
  return apiFetch<import("./types").ExportPlaylistsResponse>(
    "/playlists/export",
    { method: "POST", body: JSON.stringify(req) }
  );
}
