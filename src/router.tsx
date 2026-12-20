import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    // Static hosts serve about/index.html at /about/, so URLs keep the slash.
    trailingSlash: "always",
    rewrite: {
      input: ({ url }) => {
        // Static hosts may expose a directory index by its full filename.
        if (url.pathname.endsWith("/index.html")) {
          url.pathname = url.pathname.slice(0, -11) || "/";
          return url;
        }
      },
    },
  });
}
declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
