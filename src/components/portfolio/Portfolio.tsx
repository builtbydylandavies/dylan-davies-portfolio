import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Github,
  Linkedin,
  Menu,
  X,
  FileText,
  ShieldCheck,
  FolderGit2,
} from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
  profile,
  contact,
  certifications,
  projects,
  skills,
  achievements,
  type Project,
} from "@/content/portfolio";
import { getCertificationSlug } from "@/content/certifications.mjs";

type NavItem = { id: string; label: string; page?: "/certifications" | "/projects" | "/skills" };
const NAV: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "certifications", label: "Certifications", page: "/certifications" },
  { id: "projects", label: "Projects", page: "/projects" },
  { id: "skills", label: "Skills", page: "/skills" },
  { id: "contact", label: "Contact" },
];
function NavLink({
  item,
  className,
  onClick,
  children,
}: {
  item: NavItem;
  className: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return item.page ? (
    <Link to={item.page} className={className} onClick={onClick}>
      {children}
    </Link>
  ) : (
    <Link to="/" hash={item.id} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

export function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (pathname !== "/") {
        setActive(pathname.slice(1));
        return;
      }
      let cur = "home";
      for (const { id } of NAV) {
        if (id === "certifications" || id === "projects" || id === "skills") continue;
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) cur = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 40) cur = "contact";
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "glass border-b" : "border-b border-transparent"}`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="font-mono text-sm tracking-[0.3em] text-foreground">
          D<span className="text-crimson">/</span>D
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <NavLink
                item={item}
                className={`relative rounded-full px-3.5 py-2 text-sm hover:bg-foreground/5 hover:text-foreground ${active === item.id ? "text-foreground" : "text-muted-foreground"}`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px bg-crimson transition-transform duration-700 origin-left ${active === item.id ? "scale-x-100" : "scale-x-0"}`}
                />
              </NavLink>
            </li>
          ))}
        </ul>
        <button
          className="md:hidden p-2 text-foreground"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <ul className="md:hidden border-t px-6 pb-6 pt-2">
          {NAV.map((item, i) => (
            <li key={item.id}>
              <NavLink
                item={item}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b py-4 text-lg text-foreground"
              >
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export function Section({
  id,
  index,
  title,
  kicker,
  bare = false,
  children,
}: {
  id: string;
  index: string;
  title: string;
  kicker?: string;
  bare?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 ${bare ? "py-14" : "py-24 md:py-32"}`}>
      {!bare && (
        <div className="reveal mb-14 grid gap-6 md:grid-cols-[180px_1fr]">
          <p className="eyebrow pt-3">
            <span className="text-crimson">{index}</span> — {id}
          </p>
          <div>
            <h2 className="font-display text-4xl leading-tight md:text-6xl">{title}</h2>
            {kicker && <p className="mt-4 max-w-xl text-muted-foreground">{kicker}</p>}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current;
    if (!r) return;
    const b = r.getBoundingClientRect();
    r.style.setProperty("--mx", `${((e.clientX - b.left) / b.width) * 100}%`);
    r.style.setProperty("--my", `${((e.clientY - b.top) / b.height) * 100}%`);
  };
  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="hero-aura" />
      </div>
      <div className="absolute inset-0 -z-10 grid-lines opacity-60" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-70 transition-opacity"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx,50%) var(--my,40%), color-mix(in oklab, var(--crimson) 18%, transparent), transparent 60%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-background to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6 pt-24">
        <p className="eyebrow reveal is-visible mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-crimson" /> Personal portfolio · {profile.location}
        </p>
        <h1 className="font-mono text-sm tracking-[0.5em] text-foreground/80 mb-6">DYLAN DAVIES</h1>
        <p className="font-display text-5xl leading-[1.02] sm:text-7xl md:text-8xl max-w-4xl">
          Exploring technology.
          <br />
          <em className="text-gradient">Creating what's next.</em>
        </p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {profile.intro}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 hover:brightness-110"
          >
            View projects{" "}
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <Link
            to="/certifications"
            className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold text-foreground glass hover:-translate-y-0.5 hover:border-crimson/60"
          >
            Certifications
          </Link>
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-muted-foreground hover:text-foreground"
      >
        <span className="eyebrow">Scroll</span>
        <span className="flex h-10 w-6 justify-center rounded-full border pt-2">
          <span className="h-2 w-px bg-crimson animate-scrollcue" />
        </span>
      </a>
    </section>
  );
}

function About() {
  return (
    <Section id="about" index="01" title="About me">
      <div className="grid gap-10 md:grid-cols-[180px_1fr]">
        <div />
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="reveal space-y-5 text-lg leading-relaxed text-foreground/85">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="reveal panel p-6">
            <p className="eyebrow mb-5">Areas of interest</p>
            <ul>
              {profile.interests.map((it, i) => (
                <li key={it} className="flex items-center gap-4 border-t py-3.5 first:border-t-0">
                  <span className="font-mono text-xs text-crimson">0{i + 1}</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Certifications({ preview = false }: { preview?: boolean }) {
  const list = preview
    ? certifications
        .filter((c) => c.featured)
        .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999))
    : [...certifications].sort((a, b) => {
        const aFeatured = a.featured ? 0 : 1;
        const bFeatured = b.featured ? 0 : 1;
        if (aFeatured !== bFeatured) return aFeatured - bFeatured;
        if (a.featured && b.featured) {
          return (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999);
        }
        return 0;
      });
  return (
    <Section
      bare={!preview}
      id="certifications"
      index="02"
      title="Certifications"
      kicker="Credentials earned along the way. Entries marked as placeholders are not yet completed."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <article
            key={getCertificationSlug(c, i)}
            className="reveal panel group flex flex-col p-6 hover:-translate-y-1.5"
          >
            <div className="mb-8 flex items-start justify-between">
              <ShieldCheck className="text-crimson" size={22} strokeWidth={1.5} />
              {c.placeholder && <span className="placeholder-tag">Placeholder</span>}
            </div>
            <p className="eyebrow mb-2">{c.issuer}</p>
            <h3 className="font-display text-2xl">{c.name}</h3>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{c.description}</p>
            <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm">
              <span className="font-mono text-xs text-muted-foreground">{c.date}</span>
              <div className="flex gap-4">
                <Link
                  to="/certificates/$slug"
                  params={{ slug: getCertificationSlug(c, i) }}
                  className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-crimson"
                >
                  <FileText size={14} />
                  Certificate
                </Link>
                {c.verificationUrl && (
                  <a
                    href={c.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-crimson"
                  >
                    <ArrowUpRight size={14} />
                    Verify
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      {preview && <SeeAll to="/certifications" label="All certifications" />}
    </Section>
  );
}

function SeeAll({ to, label }: { to: "/certifications" | "/projects" | "/skills"; label: string }) {
  return (
    <div className="mt-10 flex justify-center">
      <Link
        to={to}
        className="group inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm glass hover:-translate-y-0.5 hover:border-crimson/60"
      >
        {label}{" "}
        <ArrowUpRight
          size={15}
          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </div>
  );
}

function LinkOrMuted({
  href,
  icon,
  children,
}: {
  href?: string | undefined;
  icon: ReactNode;
  children: ReactNode;
}) {
  if (!href)
    return (
      <span
        className="inline-flex items-center gap-1 text-muted-foreground/50"
        title="Link not added yet"
      >
        {icon}
        {children}
      </span>
    );
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-crimson"
    >
      {icon}
      {children}
    </a>
  );
}

export function Projects({ preview = false }: { preview?: boolean }) {
  const list = preview ? projects.slice(0, 2) : projects;
  const [sel, setSel] = useState<Project | null>(null);
  return (
    <Section
      bare={!preview}
      id="projects"
      index="03"
      title="Projects"
      kicker="Independent work, documented honestly. Placeholder slots will be replaced as projects are built."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((p) => (
          <button
            key={p.slug}
            onClick={() => setSel(p)}
            className="reveal panel group overflow-hidden text-left hover:-translate-y-1.5"
          >
            <div className="relative aspect-[16/9] overflow-hidden border-b bg-background">
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="absolute inset-0 grid-lines flex items-center justify-center">
                  <FolderGit2 size={36} strokeWidth={1} className="text-muted-foreground/60" />
                </div>
              )}
              <div className="absolute inset-0 bg-accent-gradient opacity-0 mix-blend-soft-light transition-opacity duration-1000 group-hover:opacity-60" />
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="eyebrow">{p.status}</span>
                {p.placeholder && <span className="placeholder-tag">Placeholder</span>}
              </div>
              <h3 className="font-display text-3xl">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="chip font-mono text-[11px] text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm text-foreground transition-colors group-hover:text-crimson">
                View details <ArrowUpRight size={14} />
              </span>
            </div>
          </button>
        ))}
      </div>
      <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
        <DialogContent className="max-w-2xl border bg-card p-0 overflow-hidden rounded-2xl">
          {sel && (
            <>
              <div className="relative aspect-[16/7] border-b bg-background">
                {sel.image ? (
                  <img src={sel.image} alt={sel.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="absolute inset-0 grid-lines" />
                )}
                <div className="absolute inset-0 bg-accent-gradient opacity-20" />
              </div>
              <div className="p-8">
                <div className="mb-3 flex gap-3">
                  <span className="eyebrow">{sel.status}</span>
                  {sel.placeholder && <span className="placeholder-tag">Placeholder</span>}
                </div>
                <DialogTitle className="font-display text-4xl font-normal">{sel.name}</DialogTitle>
                <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {sel.details}
                </DialogDescription>
                <div className="mt-6 flex flex-wrap gap-2">
                  {sel.tech.map((t) => (
                    <span key={t} className="chip font-mono text-xs text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex gap-6 border-t pt-5 text-sm">
                  <LinkOrMuted href={sel.github} icon={<Github size={14} />}>
                    GitHub repository
                  </LinkOrMuted>
                  <LinkOrMuted href={sel.demo} icon={<ArrowUpRight size={14} />}>
                    Live demo
                  </LinkOrMuted>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      {preview && <SeeAll to="/projects" label="All projects" />}
    </Section>
  );
}

export function Skills({ bare = false }: { bare?: boolean }) {
  return (
    <Section
      bare={bare}
      id="skills"
      index="04"
      title="Skills"
      kicker="What I'm working with — listed without proficiency ratings."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((s, i) => (
          <div key={s.category} className="reveal panel p-7">
            <p className="font-mono text-xs text-crimson mb-3">0{i + 1}</p>
            <h3 className="font-display text-2xl mb-5">{s.category}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.length ? (
                s.items.map((it) => (
                  <span key={it} className="chip text-sm hover:border-crimson/60">
                    {it}
                  </span>
                ))
              ) : (
                <span className="placeholder-tag">Skills to be added</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" index="05" title="Education & achievements">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="reveal panel relative overflow-hidden p-8">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-crimson/20 blur-3xl" />
          <p className="eyebrow mb-6">Education</p>
          <h3 className="font-display text-3xl">{profile.school}</h3>
          <dl className="mt-8 space-y-3 text-sm">
            <div className="flex justify-between border-t pt-3">
              <dt className="text-muted-foreground">Current</dt>
              <dd>{profile.grade}</dd>
            </div>
            <div className="flex justify-between border-t pt-3">
              <dt className="text-muted-foreground">Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>
        <div className="reveal">
          <p className="eyebrow mb-4">Achievements</p>
          <ul className="space-y-3">
            {achievements.map((a, i) => (
              <li
                key={i}
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 panel p-5"
              >
                <Award size={18} strokeWidth={1.5} className="mt-1 text-crimson" />
                <div>
                  <p className="eyebrow mb-1">{a.type}</p>
                  <p className="font-display text-xl transition-colors group-hover:text-crimson">
                    {a.title}
                  </p>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="font-mono text-xs text-muted-foreground">{a.year}</span>
                  {a.placeholder && <span className="placeholder-tag">Placeholder</span>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const links = [
    {
      label: "GitHub",
      description: "Explore my projects and code.",
      icon: <Github size={22} />,
      href: contact.github,
    },
    {
      label: "LinkedIn",
      description: "Connect with me professionally.",
      icon: <Linkedin size={22} />,
      href: contact.linkedin,
    },
  ].filter((l) => l.href);
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="reveal panel relative isolate overflow-hidden px-8 py-16 md:px-16 md:py-24">
        <div className="absolute inset-0 -z-10 overflow-hidden opacity-70">
          <div className="hero-aura" />
        </div>
        <div className="absolute inset-0 -z-10 grid-lines opacity-40" />
        <p className="eyebrow mb-6 flex items-center gap-3">
          <span className="text-crimson">06</span>
          <span className="h-px w-10 bg-crimson" /> Contact
        </p>
        <h2 className="font-display text-5xl leading-[1.02] md:text-7xl max-w-3xl">
          Let's <em className="text-gradient">talk technology.</em>
        </h2>
        <p className="mt-6 max-w-lg text-muted-foreground">
          Open to conversations about technology, learning opportunities and collaboration.
        </p>
        {links.length > 0 && (
          <div className="mt-12 grid gap-4 border-t pt-8 sm:grid-cols-2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-32 items-center justify-between gap-5 rounded-2xl border border-border/70 bg-background/40 p-6 transition-all hover:-translate-y-1 hover:border-crimson/50 hover:bg-background/70"
              >
                <span className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-crimson/30 bg-crimson/5 text-crimson transition-colors group-hover:bg-crimson/10">
                    {l.icon}
                  </span>
                  <span>
                    <span className="block font-display text-2xl">{l.label}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {l.description}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson"
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  useReveal();
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>{children}</main>
      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-3 border-t px-6 py-10 text-sm text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} Dylan Davies</span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1 hover:text-foreground"
        >
          Back to top <ArrowDown size={14} className="rotate-180" />
        </button>
      </footer>
    </div>
  );
}

export function Portfolio() {
  return (
    <Shell>
      <Hero />
      <About />
      <Certifications preview />
      <Projects preview />
      <Education />
      <Contact />
    </Shell>
  );
}

export function SubPageHero({
  title,
  text,
  backLink = "/",
}: { title: string; text: string; backLink?: string }) {
  return (
    <div className="relative isolate overflow-hidden pt-32 pb-4">
      <div className="absolute inset-0 -z-10 overflow-hidden opacity-60">
        <div className="hero-aura" />
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <Link to={backLink} className="eyebrow hover:text-foreground">
          ← Back home
        </Link>
        <h1 className="mt-6 font-display text-5xl md:text-7xl">{title}</h1>
        <p className="mt-4 max-w-xl text-muted-foreground">{text}</p>
      </div>
    </div>
  );
}
