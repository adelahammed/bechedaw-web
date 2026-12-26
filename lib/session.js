import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

const apiUrl = process.env.API_URL ?? "http://localhost:5000";

/**
 * Server-side fetch against the API that forwards the browser's Better Auth
 * cookie. Only usable from Server Components, layouts, and route handlers.
 */
export async function fetchApi(path, init = {}) {
  const headers = new Headers(init.headers);
  headers.set("accept", "application/json");

  const cookieHeader = (await cookies()).toString();
  if (cookieHeader) {
    headers.set("cookie", cookieHeader);
  }

  return fetch(`${apiUrl}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
}

/**
 * Resolves the current session from the API with the forwarded cookie.
 */
export const getServerSession = cache(async () => {
  try {
    const response = await fetchApi("/api/auth/get-session");
    if (!response.ok) {
      return null;
    }

    const body = await response.json().catch(() => null);
    const user = body?.user;

    if (
      !user ||
      typeof user.name !== "string" ||
      typeof user.email !== "string" ||
      typeof user.role !== "string"
    ) {
      return null;
    }

    return {
      id: user.id ?? null,
      name: user.name,
      email: user.email,
      role: user.role,
      sellerStatus: user.sellerStatus ?? null,
      isBanned: Boolean(user.isBanned),
      image: typeof user.image === "string" ? user.image : null,
    };
  } catch {
    return null;
  }
});

/**
 * Server-side route guard. Guests go to /login; signed-in users whose role
 * is not in `allowed` are sent to `fallback` (default `/unauthorized`).
 */
export async function requireRole(allowed, fallback = "/unauthorized") {
  const user = await getServerSession();

  if (!user) {
    redirect("/login");
  }

  if (user.isBanned || !allowed.includes(user.role)) {
    redirect(fallback);
  }

  return user;
}
