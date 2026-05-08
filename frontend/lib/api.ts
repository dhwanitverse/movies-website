export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:5000/api/v1";

type RequestOptions = RequestInit & {
  profileId?: string | null;
};

async function request(path: string, options: RequestOptions = {}) {
  const headers = new Headers(options.headers ?? {});
  headers.set("Content-Type", "application/json");
  if (options.profileId) {
    headers.set("x-profile-id", options.profileId);
  }

  const doFetch = async () =>
    fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      credentials: "include",
      cache: "no-store",
    });

  let res = await doFetch();

  if (res.status === 401 && path !== "/auth/refresh") {
    const refresh = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      cache: "no-store",
    });
    if (refresh.ok) {
      res = await doFetch();
    }
  }

  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      // ignore json parse issue
    }
    throw new Error(message);
  }

  const parsed = await res.json();
  if (parsed && typeof parsed === "object" && "data" in parsed) {
    return parsed.data;
  }
  return parsed;
}

export const api = {
  get: (path: string, profileId?: string | null) => request(path, { method: "GET", profileId }),
  post: (path: string, body?: unknown, profileId?: string | null) =>
    request(path, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
      profileId,
    }),
  patch: (path: string, body?: unknown, profileId?: string | null) =>
    request(path, {
      method: "PATCH",
      body: body ? JSON.stringify(body) : undefined,
      profileId,
    }),
  put: (path: string, body?: unknown, profileId?: string | null) =>
    request(path, {
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
      profileId,
    }),
  delete: (path: string, profileId?: string | null) =>
    request(path, {
      method: "DELETE",
      profileId,
    }),
};

