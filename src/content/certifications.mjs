// Add certificate records here; detail routes and Pages export paths use this list.
// Set featured: true to show on homepage. Use featuredOrder to control display order (lower = first).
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
    featured: true,
    featuredOrder: 1,
  },
  {
    slug: "introduction-to-generative-ai",
    name: "Introduction to Generative AI",
    issuer: "Google Skills",
    date: "7 December 2026",
    description:
      "Google Skills course covering the fundamentals of generative AI, including large language models, prompt engineering and responsible AI practices.",
    image: "/certificates/generative-ai.png",
    featured: true,
    featuredOrder: 2,
  },
  {
    slug: "introduction-to-large-language-models",
    name: "Introduction to Large Language Models",
    issuer: "Google Skills",
    date: "8 December 2026",
    description:
      "An introductory course exploring how large language models work, their applications, and how they can be used in generative AI.",
    image: "/certificates/large-language-models.png",
    // Not featured on homepage — appears on All Certifications page only
  },
  {
    slug: "confluent-apache-kafka-fundamentals",
    name: "Apache Kafka Fundamentals Accreditation",
    issuer: "Confluent",
    date: "8 December 2026",
    expiryDate: "7 December 2028",
    description:
      "Confluent's Apache Kafka Fundamentals Accreditation, validating foundational knowledge of Apache Kafka concepts, architecture, and core components including topics, partitions, producers, consumers, and the Kafka protocol.",
    image: "/certificates/apache-kafka-fundamentals.png",
    verificationUrl: "https://certificates.confluent.io/dcfda484-3fbe-4a92-adfd-a17691a92e93",
    featured: true,
    featuredOrder: 3,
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
