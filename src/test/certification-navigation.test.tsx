import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { routeTree } from "@/routeTree.gen";

vi.stubGlobal(
  "IntersectionObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

afterEach(cleanup);

describe("Certification links", () => {
  it("opens each card's internal detail page and preserves external verification", async () => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/certifications"] }),
      context: { queryClient: new QueryClient() },
    });

    await router.load();
    render(<RouterProvider router={router} />);

    // Find the verify link for AI Foundations (OpenAI Academy)
    const verifyLinks = screen.getAllByRole("link", { name: /Verify$/ });
    const aiFoundationsVerifyLink = verifyLinks.find((link) =>
      link.closest("article")?.querySelector("p.eyebrow")?.textContent?.includes("OpenAI Academy")
    ) ?? verifyLinks[0];
    expect(aiFoundationsVerifyLink).toHaveAttribute(
      "href",
      "https://oaiacademy.credential.net/58293414-7e15-430c-a67a-e1cdb6fb6445",
    );
    expect(aiFoundationsVerifyLink).toHaveAttribute("target", "_blank");

    const certificateLinks = screen.getAllByRole("link", { name: "Certificate" });
    expect(certificateLinks[0]).toHaveAttribute("href", "/certificates/ai-foundations");
    fireEvent.click(certificateLinks[0]!);
    await waitFor(() =>
      expect(router.state.location.pathname).toBe("/certificates/ai-foundations"),
    );
    expect(
      await screen.findByRole("heading", { name: "AI Foundations", level: 1 }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/certificates/ai-foundations");
    expect(screen.getAllByText("OpenAI Academy").length).toBeGreaterThan(0);
    expect(screen.getByText("5 December 2026")).toBeInTheDocument();
    expect(screen.getByText("5 June 2027")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "AI Foundations certificate" })).toHaveAttribute(
      "src",
      "/certificates/ai-foundations.png",
    );
    expect(screen.getByRole("link", { name: /Verify certificate/ })).toHaveAttribute(
      "href",
      "https://oaiacademy.credential.net/58293414-7e15-430c-a67a-e1cdb6fb6445",
    );

    fireEvent.click(screen.getByRole("link", { name: "All certifications" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/certifications"));

    // Navigate to full certifications page to test placeholder certificate
    router.navigate({ to: "/certifications" });
    await waitFor(() => expect(router.state.location.pathname).toBe("/certifications"));

    // Click the fifth certificate (first placeholder) — certificates are now:
    // 0: AI Foundations, 1: Generative AI, 2: LLM, 3: Confluent Kafka, 4: Placeholder 1
    fireEvent.click(screen.getAllByRole("link", { name: "Certificate" })[4]!);
    await waitFor(() =>
      expect(router.state.location.pathname).toBe("/certificates/certification-placeholder-1"),
    );

    expect(
      await screen.findByRole("heading", { name: "Certification name", level: 1 }),
    ).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/certificates/certification-placeholder-1");
    expect(screen.getByText("Certificate artwork has not been provided.")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Verify/ })).not.toBeInTheDocument();
  });
});
