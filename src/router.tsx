import { Link, createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <p className="text-meta text-amber">404 · Lost reel</p>
      <h1 className="text-h1 mt-4 text-cream">This frame was never shot.</h1>
      <Link to="/" className="text-meta link-line mt-8 text-sand hover:text-cream">
        Back to the screening room →
      </Link>
    </section>
  );
}

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: false,
    defaultPreload: "intent",
  });

  return router;
}

export const createRouter = getRouter;

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
