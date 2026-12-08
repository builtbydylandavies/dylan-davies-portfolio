import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dylan Davies - Exploring technology. Creating what's next." },
      {
        name: "description",
        content:
          "Portfolio of Dylan Davies: certifications, projects, skills and achievements in AI, cybersecurity and software.",
      },
      { property: "og:title", content: "Dylan Davies - Portfolio" },
      {
        property: "og:description",
        content:
          "Certifications, projects, skills and achievements in AI, cybersecurity and software.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});
