import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    { path: "/", routeId: "/" },
    { path: "/certifications", routeId: "/certifications" },
    { path: "/certificates/ai-foundations", routeId: "/certificates/$slug" },
    { path: "/certificates/introduction-to-generative-ai", routeId: "/certificates/$slug" },
    {
      path: "/certificates/certification-placeholder-1",
      routeId: "/certificates/$slug",
    },
    { path: "/projects", routeId: "/projects" },
    { path: "/skills", routeId: "/skills" },
  ])("matches $path under a GitHub repository address", ({ path, routeId }) => {
    const router = createRouter({
      routeTree,
      basepath: "/portfolio/",
      history: createMemoryHistory({ initialEntries: [`/portfolio${path}`] }),
      context: { queryClient: new QueryClient() },
    });
    expect(router.state.location.pathname).toBe(path);
    const matches = router.matchRoutes(router.state.location.pathname);
    expect(matches.at(-1)?.routeId).toBe(routeId);
    const location =
      routeId === "/certificates/$slug"
        ? router.buildLocation({
            to: routeId,
            params: { slug: path.split("/").at(-1)! },
          })
        : router.buildLocation({ to: path });
    expect(location.publicHref).toBe(`/portfolio${path}`);
  });
});
