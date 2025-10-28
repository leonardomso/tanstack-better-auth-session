import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/app")({
  beforeLoad: ({ context, location }) => {
    const session = context.session;

    if (!session) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }

    return {
      session,
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <p>layout!</p>
      <Outlet />
    </div>
  );
}
