import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { lastLoginMethod, multiSession, oneTap } from "better-auth/plugins";
import { reactStartCookies } from "better-auth/react-start";
import { db } from "./db";
import * as schema from "./db/schema";

/**
 * Small auth setup with Tanstack Start and Better Auth.
 * This is a minimal reproduction of an issue where authentication doesn't work as expected with Tanstack Start.
 *
 * If we enable session cache and add reactStartCookies plugin, the session token cookie is not set in the browser.
 * If we remove all plugins session-related like multiSession, lastLoginMethod, oneTap, authentication works as expected (without session cache).
 * If we enable one plugin by one, authentication does not work as expected either (without session cache).
 * If we enable all plugins and session cache, authentication does not work as expected.
 */
export const auth = betterAuth({
  baseURL: process.env.VITE_BASE_URL || "",
  secret: process.env.BETTER_AUTH_SECRET || "",
  trustedOrigins: [process.env.VITE_BASE_URL || ""],
  plugins: [
    // FIXME: Uncomment these plugins to see that authentication doesn't work as expected.
    // We don't get a session token cookie set in the browser if we're using Tanstack Start.
    multiSession(),
    lastLoginMethod(),
    oneTap(),
    reactStartCookies(),
  ],
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      accessType: "offline",
      prompt: "select_account",
    },
  },
  // FIXME: Uncomment this to see that authentication doesn't work as expected.
  // If we enable session cache and add reactStartCookies plugin, the session token cookie is not set in the browser.
  // If
  // session: {
  //   cookieCache: {
  //     enabled: true,
  //     maxAge: 5 * 60, // 5 minutes
  //   },
  // },
});
