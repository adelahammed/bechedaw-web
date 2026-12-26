import { authClient } from "./auth-client";

async function getBearerToken() {
  try {
    const { data } = await authClient.token();
    return data?.token ?? null;
  } catch {
    return null;
  }
}

export async function apiFetch(path, options = {}) {
  const headers = new Headers(options.headers);
  headers.set("accept", "application/json");
  if (options.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }

  const token = await getBearerToken();
  if (token) {
    headers.set("authorization", `Bearer ${token}`);
  }

  return fetch(path, {
    ...options,
    headers,
    credentials: "include",
  });
}
