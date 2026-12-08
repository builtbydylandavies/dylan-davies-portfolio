import { createFileRoute } from "@tanstack/react-router";
import { Shell, SubPageHero, Projects } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Dylan Davies" },
      { name: "description", content: "All of Dylan Davies' independent technology projects." },
      { property: "og:title", content: "Projects — Dylan Davies" },
      {
        property: "og:description",
        content: "All of Dylan Davies' independent technology projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <Shell>
      <SubPageHero title="Projects" text="All of Dylan Davies' independent technology projects." />
      <Projects />
    </Shell>
  );
}
