import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: ({ context }) => {
    const session = context.session;
    if (session) {
      throw redirect({ to: "/app" });
    }
    throw redirect({ to: "/login" });
  },
});
