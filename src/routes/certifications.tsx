import { createFileRoute } from "@tanstack/react-router";
import { Shell, SubPageHero, Certifications } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "Certifications — Dylan Davies" },
      {
        name: "description",
        content: "Every certification Dylan Davies has earned or is working towards.",
      },
      { property: "og:title", content: "Certifications — Dylan Davies" },
      {
        property: "og:description",
        content: "Every certification Dylan Davies has earned or is working towards.",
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
        title="Certifications"
        text="Every certification Dylan Davies has earned or is working towards."
      />
      <Certifications />
    </Shell>
  );
}
