import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { auth } from "./auth";

/**
 * Server function to fetch the current session with fresh data.
 * Always bypasses cookie cache to ensure auth state is current.
 * This prevents auth-related bugs and ensures consistent behavior.
 */
export const getSessionServerFn = createServerFn({
  method: "GET",
}).handler(async () => {
  const { headers } = getRequest();

  const session = await auth.api.getSession({
    headers,
    query: {
      disableCookieCache: true,
    },
  });

  return session;
});
