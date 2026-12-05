import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Award, Github, Linkedin, Mail, Menu, X, FileText, ShieldCheck, FolderGit2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { profile, contact, certifications, projects, skills, achievements, type Project } from "@/content/portfolio";

const NAV = [
  ["home", "Home"], ["about", "About"], ["certifications", "Certifications"],
  ["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"],
] as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let cur = "home";
      for (const [id] of NAV) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 160) cur = id; }
      setActive(cur);
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "glass border-b" : "border-b border-transparent"}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="font-mono text-sm tracking-[0.3em] text-foreground">D<span className="text-crimson">/</span>D</a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={`relative px-3 py-2 text-sm transition-colors hover:text-foreground ${active === id ? "text-foreground" : "text-muted-foreground"}`}>
                {label}
                <span className={`absolute inset-x-3 -bottom-0.5 h-px bg-crimson transition-transform duration-300 origin-left ${active === id ? "scale-x-100" : "scale-x-0"}`} />
              </a>
            </li>
          ))}
        </ul>
        <button className="md:hidden p-2 text-foreground" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <ul className="md:hidden border-t px-6 pb-6 pt-2">
          {NAV.map(([id, label], i) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b py-4 text-lg text-foreground">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>{label}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}

function Section({ id, index, title, kicker, children }: { id: string; index: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="reveal mb-14 grid gap-6 md:grid-cols-[180px_1fr]">
        <p className="eyebrow pt-3"><span className="text-crimson">{index}</span> — {id}</p>
        <div>
          <h2 className="font-display text-4xl leading-tight md:text-6xl">{title}</h2>
          {kicker && <p className="mt-4 max-w-xl text-muted-foreground">{kicker}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current; if (!r) return;
    const b = r.getBoundingClientRect();
    r.style.setProperty("--mx", `${((e.clientX - b.left) / b.width) * 100}%`);
    r.style.setProperty("--my", `${((e.clientY - b.top) / b.height) * 100}%`);
  };
  return (
    <section id="home" ref={ref} onMouseMove={onMove} className="relative isolate flex min-h-svh items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden"><div className="hero-aura" /></div>
      <div className="absolute inset-0 -z-10 grid-lines opacity-60" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70 transition-opacity" style={{ background: "radial-gradient(500px circle at var(--mx,50%) var(--my,40%), color-mix(in oklab, var(--crimson) 18%, transparent), transparent 60%)" }} />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-background to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6 pt-24">
        <p className="eyebrow reveal is-visible mb-8 flex items-center gap-3"><span className="h-px w-10 bg-crimson" /> Personal portfolio · {profile.location}</p>
        <h1 className="font-mono text-sm tracking-[0.5em] text-foreground/80 mb-6">DYLAN DAVIES</h1>
        <p className="font-display text-5xl leading-[1.02] sm:text-7xl md:text-8xl max-w-4xl">
          Exploring technology.<br /><em className="text-gradient">Building what's next.</em>
        </p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{profile.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110">
            View projects <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href="#certifications" className="inline-flex items-center gap-2 rounded-sm border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-crimson hover:bg-accent">
            Certifications
          </a>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-muted-foreground hover:text-foreground">
        <span className="eyebrow">Scroll</span>
        <span className="flex h-10 w-6 justify-center rounded-full border pt-2"><span className="h-2 w-px bg-crimson animate-scrollcue" /></span>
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
            {profile.about.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="reveal panel p-6">
            <p className="eyebrow mb-5">Areas of interest</p>
            <ul>{profile.interests.map((it, i) => (
              <li key={it} className="flex items-center gap-4 border-t py-3.5 first:border-t-0">
                <span className="font-mono text-xs text-crimson">0{i + 1}</span><span>{it}</span>
              </li>))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Certifications() {
  return (
    <Section id="certifications" index="02" title="Certifications" kicker="Credentials earned along the way. Entries marked as placeholders are not yet completed.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <article key={i} className="reveal panel group flex flex-col p-6 hover:-translate-y-1">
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
                <LinkOrMuted href={c.certificateUrl} icon={<FileText size={14} />}>Certificate</LinkOrMuted>
                <LinkOrMuted href={c.verifyUrl} icon={<ArrowUpRight size={14} />}>Verify</LinkOrMuted>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function LinkOrMuted({ href, icon, children }: { href?: string | undefined; icon: ReactNode; children: ReactNode }) {
  if (!href) return <span className="inline-flex items-center gap-1 text-muted-foreground/50" title="Link not added yet">{icon}{children}</span>;
  return <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-crimson">{icon}{children}</a>;
}

function Projects() {
  const [sel, setSel] = useState<Project | null>(null);
  return (
    <Section id="projects" index="03" title="Projects" kicker="Independent work, documented honestly. Placeholder slots will be replaced as projects are built.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <button key={p.slug} onClick={() => setSel(p)} className="reveal panel group overflow-hidden text-left hover:-translate-y-1">
            <div className="relative aspect-[16/9] overflow-hidden border-b bg-background">
              {p.image ? <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                : <div className="absolute inset-0 grid-lines flex items-center justify-center"><FolderGit2 size={36} strokeWidth={1} className="text-muted-foreground/60" /></div>}
              <div className="absolute inset-0 bg-accent-gradient opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-60" />
            </div>
            <div className="p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="eyebrow">{p.status}</span>
                {p.placeholder && <span className="placeholder-tag">Placeholder</span>}
              </div>
              <h3 className="font-display text-3xl">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <span key={t} className="border px-2 py-1 font-mono text-[11px] text-muted-foreground">{t}</span>)}</div>
              <span className="mt-6 inline-flex items-center gap-1 text-sm text-foreground transition-colors group-hover:text-crimson">View details <ArrowUpRight size={14} /></span>
            </div>
          </button>
        ))}
      </div>
      <Dialog open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
        <DialogContent className="max-w-2xl border bg-card p-0 overflow-hidden rounded-md">
          {sel && <>
            <div className="relative aspect-[16/7] border-b bg-background">
              {sel.image ? <img src={sel.image} alt={sel.name} className="h-full w-full object-cover" /> : <div className="absolute inset-0 grid-lines" />}
              <div className="absolute inset-0 bg-accent-gradient opacity-20" />
            </div>
            <div className="p-8">
              <div className="mb-3 flex gap-3"><span className="eyebrow">{sel.status}</span>{sel.placeholder && <span className="placeholder-tag">Placeholder</span>}</div>
              <DialogTitle className="font-display text-4xl font-normal">{sel.name}</DialogTitle>
              <DialogDescription className="mt-4 text-base leading-relaxed text-muted-foreground">{sel.details}</DialogDescription>
              <div className="mt-6 flex flex-wrap gap-2">{sel.tech.map((t) => <span key={t} className="border px-2 py-1 font-mono text-xs text-muted-foreground">{t}</span>)}</div>
              <div className="mt-8 flex gap-6 border-t pt-5 text-sm">
                <LinkOrMuted href={sel.github} icon={<Github size={14} />}>GitHub repository</LinkOrMuted>
                <LinkOrMuted href={sel.demo} icon={<ArrowUpRight size={14} />}>Live demo</LinkOrMuted>
              </div>
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" index="04" title="Skills" kicker="What I'm working with — listed without proficiency ratings.">
      <div className="grid border-t md:grid-cols-2">
        {skills.map((s, i) => (
          <div key={s.category} className={`reveal border-b py-8 md:px-8 ${i % 2 === 0 ? "md:border-r md:pl-0" : ""}`}>
            <p className="font-mono text-xs text-crimson mb-3">0{i + 1}</p>
            <h3 className="font-display text-2xl mb-5">{s.category}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.length ? s.items.map((it) => <span key={it} className="border bg-surface px-3 py-1.5 text-sm transition-colors hover:border-crimson">{it}</span>)
                : <span className="placeholder-tag">Skills to be added</span>}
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
            <div className="flex justify-between border-t pt-3"><dt className="text-muted-foreground">Current</dt><dd>{profile.grade}</dd></div>
            <div className="flex justify-between border-t pt-3"><dt className="text-muted-foreground">Location</dt><dd>{profile.location}</dd></div>
          </dl>
        </div>
        <div className="reveal">
          <p className="eyebrow mb-4">Achievements</p>
          <ul className="border-t">
            {achievements.map((a, i) => (
              <li key={i} className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 border-b py-5">
                <Award size={18} strokeWidth={1.5} className="mt-1 text-crimson" />
                <div>
                  <p className="eyebrow mb-1">{a.type}</p>
                  <p className="font-display text-xl transition-colors group-hover:text-crimson">{a.title}</p>
                  <p className="text-sm text-muted-foreground">{a.description}</p>
                </div>
                <div className="flex flex-col items-end gap-2"><span className="font-mono text-xs text-muted-foreground">{a.year}</span>{a.placeholder && <span className="placeholder-tag">Placeholder</span>}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const rows = [
    { label: "Email", icon: <Mail size={18} />, href: contact.email ? `mailto:${contact.email}` : "", value: contact.email },
    { label: "GitHub", icon: <Github size={18} />, href: contact.github, value: contact.github.replace(/^https?:\/\//, "") },
    { label: "LinkedIn", icon: <Linkedin size={18} />, href: contact.linkedin, value: contact.linkedin.replace(/^https?:\/\//, "") },
  ];
  return (
    <Section id="contact" index="06" title="Get in touch" kicker="Open to conversations about technology, learning opportunities and collaboration.">
      <div className="grid gap-4 md:grid-cols-3">
        {rows.map((r) => {
          const inner = (<>
            <div className="flex items-center justify-between text-crimson">{r.icon}<ArrowUpRight size={16} className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" /></div>
            <p className="mt-10 eyebrow">{r.label}</p>
            <p className="mt-1 truncate text-foreground">{r.value || <span className="text-muted-foreground">Not added yet</span>}</p>
          </>);
          return r.href
            ? <a key={r.label} href={r.href} target={r.label === "Email" ? undefined : "_blank"} rel="noreferrer" className="reveal panel group p-6 hover:-translate-y-1">{inner}</a>
            : <div key={r.label} className="reveal panel group p-6 opacity-70">{inner}</div>;
        })}
      </div>
    </Section>
  );
}

export function Portfolio() {
  useReveal();
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Nav />
      <main>
        <Hero /><About /><Certifications /><Projects /><Skills /><Education /><Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-3 border-t px-6 py-10 text-sm text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} Dylan Davies</span>
        <a href="#home" className="inline-flex items-center gap-1 hover:text-foreground">Back to top <ArrowDown size={14} className="rotate-180" /></a>
      </footer>
    </div>
  );
}
