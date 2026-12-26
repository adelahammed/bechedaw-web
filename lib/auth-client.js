import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// The web app proxies /api/* to the API server, so auth calls stay same-origin.
export const authClient = createAuthClient({
  plugins: [jwtClient()],
});
