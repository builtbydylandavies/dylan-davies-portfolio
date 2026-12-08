import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Award, FileText, ShieldCheck } from "lucide-react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { certifications } from "@/content/portfolio";
import { getCertificationSlug } from "@/content/certifications.mjs";
import { Shell, SubPageHero } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/certificates/$slug")({
  head: ({ params }) => {
    const certificate = certifications.find(
      (item, index) => getCertificationSlug(item, index) === params.slug,
    );
    const title = certificate ? `${certificate.name} — Dylan Davies` : "Certificate — Dylan Davies";

    return {
      meta: [
        { title },
        ...(certificate ? [{ name: "description", content: certificate.description }] : []),
        { property: "og:title", content: title },
        ...(certificate ? [{ property: "og:description", content: certificate.description }] : []),
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CertificatePage,
});

function CertificatePage() {
  const { slug } = Route.useParams();
  const certificate = certifications.find(
    (item, index) => getCertificationSlug(item, index) === slug,
  );
  const [failedImageUrl, setFailedImageUrl] = useState<string>();

  if (!certificate) throw notFound();

  const imageUrl = certificate.image
    ? /^(https?:)?\/\//.test(certificate.image)
      ? certificate.image
      : `${import.meta.env.BASE_URL}${certificate.image.replace(/^\/+/, "")}`
    : undefined;
  const imageFailed = imageUrl !== undefined && failedImageUrl === imageUrl;

  return (
    <Shell>
      <SubPageHero
        title="Certificate details"
        text={`${certificate.name} issued by ${certificate.issuer}.`}
        backLink="/#certifications"
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="reveal panel relative flex min-h-72 items-center justify-center overflow-hidden p-6 sm:min-h-96">
          {imageUrl && !imageFailed ? (
            <img
              src={imageUrl}
              alt={`${certificate.name} certificate`}
              className="max-h-[34rem] w-full rounded-lg object-contain"
              onError={() => setFailedImageUrl(imageUrl)}
            />
          ) : (
            <div className="relative flex max-w-sm flex-col items-center text-center">
              <div className="mb-6 grid h-20 w-20 place-items-center rounded-full border border-crimson/40 bg-crimson/10 text-crimson">
                <Award size={34} strokeWidth={1.25} />
              </div>
              <p className="eyebrow mb-3">{certificate.issuer}</p>
              <h2 className="font-display text-3xl">{certificate.name}</h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Certificate artwork has not been provided.
              </p>
            </div>
          )}
        </div>

        <div className="reveal panel p-7 sm:p-9">
          <p className="eyebrow mb-3 flex items-center gap-2">
            <ShieldCheck size={15} className="text-crimson" />
            {certificate.issuer}
            {certificate.placeholder && <span className="placeholder-tag">Placeholder</span>}
          </p>
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">{certificate.name}</h1>
          <p className="mt-5 leading-relaxed text-muted-foreground">{certificate.description}</p>

          <dl className="mt-8 space-y-4 border-t pt-6">
            <div className="flex flex-wrap justify-between gap-2">
              <dt className="eyebrow">Issue date</dt>
              <dd className="font-mono text-sm">{certificate.date}</dd>
            </div>
            {certificate.expiryDate && (
              <div className="flex flex-wrap justify-between gap-2 border-t pt-4">
                <dt className="eyebrow">Expiry date</dt>
                <dd className="font-mono text-sm">{certificate.expiryDate}</dd>
              </div>
            )}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3 border-t pt-6">
            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:-translate-y-0.5 hover:brightness-110"
              >
                <ShieldCheck size={16} />
                Verify certificate
                <ArrowUpRight size={15} />
              </a>
            )}
            {certificate.certificateUrl &&
              certificate.certificateUrl !== certificate.verificationUrl && (
                <a
                  href={certificate.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold glass hover:-translate-y-0.5 hover:border-crimson/60"
                >
                  <FileText size={16} />
                  View certificate
                  <ArrowUpRight size={15} />
                </a>
              )}
          </div>

          <Link
            to="/certifications"
            className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={15} />
            All certifications
          </Link>
        </div>
      </section>
    </Shell>
  );
}
