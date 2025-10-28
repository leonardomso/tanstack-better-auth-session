import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/")({
  loader: ({ context }) => {
    if (!context.session) {
      throw new Error("Session unexpectedly null");
    }

    return {
      session: context.session,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { session } = Route.useLoaderData();

  return (
    <div>
      <p>hello authenticated user</p>
      <p>email: {session.user.email}</p>
      <p>name: {session.user.name}</p>
    </div>
  );
}
