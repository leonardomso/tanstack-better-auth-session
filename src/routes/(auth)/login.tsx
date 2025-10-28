import { createFileRoute, redirect } from "@tanstack/react-router";
import * as z from "zod";
import { authClient } from "@/lib/auth-client";

const searchParamsSchema = z.object({
  redirect: z.string().optional(),
  redirectTo: z.string().optional(),
});

export const Route = createFileRoute("/(auth)/login")({
  validateSearch: searchParamsSchema,
  beforeLoad: ({ context, search }) => {
    if (context.session?.user) {
      const redirectTo = search.redirect || search.redirectTo || "/app";
      throw redirect({ to: redirectTo });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const handleSignInWithGoogle = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/app",
      });
    } catch (error) {
      throw new Error("Failed to sign in with Google", { cause: error });
    }
  };

  return (
    <div>
      <button onClick={handleSignInWithGoogle} type="submit">
        Sign in with Google
      </button>
    </div>
  );
}
