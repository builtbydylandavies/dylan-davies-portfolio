import { createFileRoute } from "@tanstack/react-router";
import { Shell, SubPageHero, Skills } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Dylan Davies" },
      {
        name: "description",
        content: "Technical skills across programming, AI and cybersecurity.",
      },
      { property: "og:title", content: "Skills — Dylan Davies" },
      {
        property: "og:description",
        content: "Technical skills across programming, AI and cybersecurity.",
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
      <SubPageHero
        title="Skills"
        text="Technical skills across programming, AI and cybersecurity."
      />
      <Skills bare />
    </Shell>
  );
}
