// Add certificate records here; detail routes and Pages export paths use this list.
export const certifications = [
  {
    slug: "ai-foundations",
    name: "AI Foundations",
    issuer: "OpenAI Academy",
    date: "5 December 2026",
    expiryDate: "5 June 2027",
    description:
      "OpenAI's AI Foundations course, covering artificial intelligence concepts, practical applications and responsible AI use.",
    image: "/certificates/ai-foundations.png",
    certificateUrl: "https://oaiacademy.credential.net/58293414-7e15-430c-a67a-e1cdb6fb6445",
    verificationUrl: "https://oaiacademy.credential.net/58293414-7e15-430c-a67a-e1cdb6fb6445",
  },
  {
    slug: "introduction-to-generative-ai",
    name: "Introduction to Generative AI",
    issuer: "Google Skills",
    date: "7 December 2026",
    description:
      "Google Skills course covering the fundamentals of generative AI, including large language models, prompt engineering and responsible AI practices.",
    image: "/certificates/generative-ai.png",
  },
  {
    slug: "certification-placeholder-1",
    name: "Certification name",
    issuer: "Issuing organisation",
    date: "Completion date",
    description: "A short description of what this certification covers.",
    placeholder: true,
  },
  {
    slug: "certification-placeholder-2",
    name: "Certification name",
    issuer: "Issuing organisation",
    date: "Completion date",
    description: "A short description of what this certification covers.",
    placeholder: true,
  },
];

export function getCertificationSlug(certification, index) {
  if (certification.slug) return certification.slug;

  const nameSlug = certification.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${nameSlug || "certification"}-${index + 1}`;
}
