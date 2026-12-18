import powerbiPreview from "@/assets/powerbi-preview.webp";
import tableauPreview from "@/assets/tableau-preview.webp";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Mail,
  ShieldCheck,
  Bot,
  Users,
  Trophy,
  Moon,
  Handshake,
  ArrowUpRight,
  BarChart3,
  Ship,
  Check,
  Linkedin,
  ClipboardCheck,
  FileText,
  Layers,
  PenTool,
  type LucideIcon,
  Menu,
  X,
} from "lucide-react";
import aliSrc from "@/assets/ali.webp";
const ali = { url: aliSrc };
import logoSrc from "@/assets/ad-logo.webp";
const logo = { url: logoSrc };
import pennLogo from "@/assets/penn-foster-logo.webp";
import cryptersLogo from "@/assets/crypters-logo.webp";
import aynWordmark from "@/assets/ayn-wordmark.webp";
import { Metrics, ReadMore, SectionLabel } from "@/components/portfolio/ui";
import { Projects } from "@/components/portfolio/JobBasket";
import { TableauEmbed } from "@/components/portfolio/TableauEmbed";
import { LogoBadge } from "@/components/portfolio/ui";
import { TelemetryDock } from "@/components/portfolio/TelemetryCore";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ali Aldhyaei — Product Operations & QA Specialist" },
      {
        name: "description",
        content:
          "Ali Aldhyaei: hands-on digital product QA, written audit reports, product operations and remote team leadership. Fully bilingual English/Arabic.",
      },
      { property: "og:title", content: "Ali Aldhyaei — Product Operations & QA Specialist" },
      {
        property: "og:description",
        content: "I test digital products end to end, write the audit reports, and keep product operations running.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "ali@bizanalytics.online";
const LINKEDIN = "https://www.linkedin.com/in/ali-aldhyaei-415a07431";
const POWERBI_SRC =
  "https://app.powerbi.com/view?r=eyJrIjoiZjIwMzIzZjgtNDE3MS00NDdiLWFjOTAtY2NhZjkwNGYwNGY4IiwidCI6ImQxOWJmYWU3LWE1ODYtNDgyOS05MTE5LWJkYzUxZDg1NDFkOCJ9";

const skillGroups = [
  {
    name: "Digital Product QA & Testing",
    blurb: "I use digital products like a real user and find what breaks.",
    items: ["Manual & Exploratory QA", "User-Flow & Logic Auditing", "Written QA Audit Reports", "Dual-Reporting Method", "AI Output Review", "Prompt Engineering", "Requirements Definition"],
  },
  {
    name: "Product Operations",
    blurb: "I keep the product side organised and moving.",
    items: ["Workflow & Changelog Management", "UI/UX Mockups & Feature Concepts", "Internal Tools & Presentations", "AI-Assisted Prototyping", "API Quota & Tool Management", "Cloud & AI API Tooling"],
  },
  {
    name: "Community & Support",
    blurb: "I look after people: members, customers and my team.",
    items: ["Community Management", "Customer Support", "Moderation & Ticketing", "Conflict Resolution", "Social Media Management", "Team Leadership (15+)"],
  },
  {
    name: "Reporting & Data",
    blurb: "I turn raw numbers into clear dashboards.",
    items: ["Power BI", "Tableau", "Excel", "SQL (basic)", "KPI Dashboard Design", "Data Visualization"],
  },
];

const certs = [
  { name: "Google Data Analytics Professional Certificate", org: "Google" },
  { name: "Microsoft Power BI Data Analyst Professional Certificate", org: "Microsoft" },
  { name: "Google Project Management Professional Certificate", org: "Google" },
  { name: "Excel Skills for Business Specialization", org: "Macquarie University" },
  { name: "Prompt Engineering Specialization Certificate", org: "Vanderbilt University" },
];

const phases = [
  {
    icon: Handshake,
    title: "Closing Contract Deals",
    body: "I personally reached out to external Web3 founders, negotiated partnership terms, and signed cross-project collaboration and marketing contracts.",
  },
  {
    icon: Bot,
    title: "Setting up Bots",
    body: "I configured 12 Discord bots for onboarding, moderation and support ticketing, and resolved 100+ member inquiries myself.",
  },
  {
    icon: Users,
    title: "Managing People & Money",
    body: "I recruited and led a 15+ person remote team of moderators and contributors, tracked the budget, and ran monthly micro-rewards, task bounties and revenue-share programs.",
  },
  {
    icon: Trophy,
    title: "Running Events",
    body: "I organized multi-user gaming tournaments and handled the prize distribution logistics for the community.",
  },
  {
    icon: Moon,
    title: "Project status",
    body: "When the Web3 and NFT market slowed sharply, I paused the roadmap and moved the platform into a low-cost \"sleep mode\" to preserve resources — redirecting my full focus to core data systems, analytics, and infrastructure where demand is stable.",
  },
];

const ease = [0.2, 0.8, 0.2, 1] as const;

function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ y: 24 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SpringTilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 180, damping: 18 });
  const sy = useSpring(y, { stiffness: 180, damping: 18 });
  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const rotateY = useTransform(sx, [0, 1], [-6, 6]);
  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        x.set(px);
        y.set(py);
        ref.current!.style.setProperty("--mx", `${px * 100}%`);
        ref.current!.style.setProperty("--my", `${py * 100}%`);
      }}
      onMouseLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Cold overhead light that switches on as its section comes into view. */
function SkyLamp() {
  const still = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className="sky-lamp"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: still ? 1 : [0, 0.85, 0.3, 1] }}
      viewport={{ amount: 0.2 }}
      transition={still ? { duration: 0 } : { duration: 0.9, times: [0, 0.22, 0.42, 1], ease: "easeOut" }}
    />
  );
}

/** The work at a glance, beside the role summary; full detail stays in ReadMore. */
function Highlights({ items }: { items: { icon: LucideIcon; title: string; line: string }[] }) {
  return (
    <motion.ul
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="grid gap-3 sm:grid-cols-2"
    >
      {items.map((h) => (
        <motion.li key={h.title} variants={item} className="lamp-tile rounded-2xl border border-border bg-card p-5">
          <h.icon className="h-5 w-5 text-accent" />
          <h3 className="mt-4 font-display text-lg font-medium leading-tight">{h.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.line}</p>
        </motion.li>
      ))}
    </motion.ul>
  );
}

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { y: 12 },
  show: { y: 0, transition: { duration: 0.5, ease } },
};

function Index() {
  // Always open at the top: ignore a leftover #section in the address and the browser's remembered scroll spot
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Backdrop />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Rise><AboutMe /></Rise>
        <Rise><Bento /></Rise>
        <Rise><Experience /></Rise>
        <Rise><Crypters /></Rise>
        <DarkSheet>
          <Projects
            dashboards={[
              { id: "dashboards", index: "04.1", name: "Power BI", tagline: "Customer Revenue Intelligence", icon: BarChart3, image: powerbiPreview, panel: <PowerBiEngine /> },
              { id: "tableau", index: "04.2", name: "Tableau", tagline: "Maritime Operations Command Center", icon: Ship, image: tableauPreview, panel: <TableauDeck /> },
            ]}
          />
        </DarkSheet>
      </main>
      <TelemetryDock />
      <Rise><Footer /></Rise>
    </div>
  );
}

/** Same rising-into-place scroll effect as the black sheet, for every white section. */
function Rise({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 40%"] });
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  return (
    <motion.div ref={ref} style={{ y }} className="relative will-change-transform motion-reduce:!transform-none">
      {children}
    </motion.div>
  );
}

/** Black sheet that rises up over the white page as you scroll (transform only, cheap). */
function DarkSheet({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 30%"] });
  const y = useTransform(scrollYProgress, [0, 1], [140, 0]);
  // starts as an inset rounded sheet, then widens to the full screen edge (no white borders)
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 40]);
  return (
    <motion.div
      ref={ref}
      data-band="dark"
      style={{ y, scaleX, borderRadius: radius }}
      className="relative overflow-hidden py-4 will-change-transform motion-reduce:!transform-none"
    >
      {/* soft surface line where white meets the deep sea */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-accent/60 to-transparent" />
      {children}
      {/* matching soft line where the sea meets white again */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[10%] bottom-0 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent" />
    </motion.div>
  );
}

function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict]">
      {/* light from above, colour follows the section on screen */}
      <div
        className="absolute inset-x-0 -top-[30%] h-[85%] opacity-70"
        style={{ background: "radial-gradient(ellipse 65% 55% at 50% 0%, color-mix(in oklab, var(--scene) 34%, transparent), transparent 72%)" }}
      />
      {/* under-glow */}
      <div
        className="absolute inset-x-0 -bottom-[25%] h-[60%] opacity-70"
        style={{ animationDelay: "-13s", background: "radial-gradient(ellipse 70% 60% at 50% 100%, color-mix(in oklab, var(--under) 32%, transparent), transparent 72%)" }}
      />
      {/* calm drifting blue light */}
      <div className="absolute left-[-15%] top-[20%] h-[60vmax] w-[60vmax] rounded-full" style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--accent) 18%, transparent), transparent 65%)" }} />
      <div className="absolute right-[-20%] bottom-[0%] h-[55vmax] w-[55vmax] rounded-full" style={{ animationDelay: "-11s", background: "radial-gradient(circle, color-mix(in oklab, var(--accent) 14%, transparent), transparent 65%)" }} />
    </div>
  );
}

function LinkedInNode({ big = false }: { big?: boolean }) {
  return (
    <motion.a
      href={LINKEDIN}
      target="_blank"
      rel="noreferrer"
      whileTap={{ scale: 0.97 }}
      className={`btn btn-solid group ${big ? "px-6 py-3.5 text-base" : "px-5 py-3 text-sm"}`}
    >
      <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-white">
        <Linkedin className="h-4 w-4" />
      </span>
      Connect on LinkedIn
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </motion.a>
  );
}

function Nav() {
  const links = [
    ["About me", "#about"],
    ["Skills", "#stack"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Live dashboards", "#dashboards"],
    ["Contact", "#contact"],
  ];
  const [overDark, setOverDark] = useState(false);
  useEffect(() => {
    const bands = Array.from(document.querySelectorAll('[data-band="dark"]'));
    if (!bands.length) return;
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
        setOverDark(seen.size > 0);
      },
      { rootMargin: "-40px 0px -92% 0px" },
    );
    bands.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  return (
    <motion.header
      data-over={overDark ? "dark" : "light"}
      initial={{ y: -12 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav className="glass rounded-3xl flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <a href="#top" className="flex min-w-0 items-center gap-2 font-display font-semibold">
          <img src={logo.url} alt="AD logo" className="h-10 w-10 shrink-0 object-contain" />
          <span className="hidden truncate sm:inline">Ali Aldhyaei</span>
        </a>
        <div className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
          {links.slice(0, 5).map(([l, h]) => (
            <a key={h} href={h} className="rounded-full px-3 py-1.5 transition-colors hover:bg-accent/10 hover:text-accent">
              {l}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a href={`mailto:${EMAIL}`} className="btn btn-solid px-5 py-2 text-sm">
            Contact
          </a>
          <PhoneMenu links={links} />
        </div>

      </nav>
    </motion.header>
  );
}

function PhoneMenu({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="relative md:hidden">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="phone-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="btn btn-outline h-11 w-11 p-0"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && (
        <div id="phone-menu" className="absolute z-50 border border-border bg-card shadow-[var(--shadow-glow)] right-0 top-14 flex w-56 flex-col rounded-2xl p-2">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-base hover:bg-muted focus-visible:outline-2 focus-visible:outline-accent">
              {l}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Hero() {
  const words = ["Ali Aldhyaei"];
  return (
    <section
      id="top"
      className="mx-auto grid max-w-[1600px] items-center gap-14 px-6 pb-24 pt-36 lg:grid-cols-[1.3fr_1fr] lg:pt-44 2xl:px-16"
    >
      <div>
        <motion.div
          initial={{ y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="glass mb-8 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs text-muted-foreground"
        >
          <span className="h-2 w-2 rounded-full bg-glow-2 animate-pulse-dot" />
          Canadian citizen · Open to remote roles
        </motion.div>
        <h1 className="font-semibold leading-[0.9] tracking-[-0.05em]">
          {words.map((w, i) => (
            <span key={w} className="block overflow-hidden">
              <motion.span
                initial={{ y: 12 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="block whitespace-nowrap pb-2 text-gradient text-4xl leading-[1.05] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-7xl"
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mt-8 max-w-2xl text-[clamp(1.25rem,2.2vw,2rem)] font-display leading-tight text-foreground"
        >
          Product Operations & QA Specialist{" "}
          <span className="block mt-3 text-[clamp(1rem,1.5vw,1.25rem)] text-muted-foreground">QA testing · Business reporting · Product operations</span>
        </motion.p>
        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <LinkedInNode big />
          <a
            href={`mailto:${EMAIL}`}
            className="btn btn-outline px-5 py-3 text-sm font-medium"
          >
            <Mail className="h-4 w-4 text-primary" /> {EMAIL}
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 12 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="relative mx-auto w-full max-w-[520px]">
          <div aria-hidden className="absolute -inset-10 -z-10 rounded-full opacity-70 blur-3xl" style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--scene) 45%, transparent), transparent 70%)" }} />
          <SpringTilt className="rounded-3xl bg-card p-3 shadow-[0_50px_90px_-35px_color-mix(in_oklab,var(--accent)_55%,transparent),0_25px_50px_-30px_rgba(0,0,0,0.5)] ring-1 ring-border sm:p-4">
            <img src={ali.url} alt="Ali Aldhyaei" width={1200} height={900} className="block aspect-[4/3] w-full rounded-2xl object-cover" />
          </SpringTilt>
          <div className="glass absolute -bottom-5 left-6 flex items-center gap-2 rounded-full px-4 py-2 text-sm">
            <span className="animate-pulse-dot h-2 w-2 rounded-full" style={{ background: "var(--scene)" }} /> Ali Aldhyaei · Open to work
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Experience() {
  const points = [
    "I tested an AI career platform end to end by hand: features, logic, user flows and wording, documented with screenshots in written audit reports (17+ full audits).",
    "I created a dual-reporting method that pairs my hands-on findings with an AI analyst's UX and copy review and an independent second review, ending in an accepted / rejected / deferred decision log. I wrote every finding myself.",
    "I designed UI/UX mockups, feature concepts, internal tools and company presentations, tracked in a clear review changelog.",
    "I supported daily operations, including cloud and AI API tooling, and ran the official LinkedIn, X and Discord channels.",
  ];
  return (
    <section id="experience" style={{ ["--tint" as string]: "var(--tint-white)" }} className="terrain light-edge isolate mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 lg:py-20 2xl:px-16">
      <SkyLamp />
      <Reveal>
        <SectionLabel index="03.1">Experience</SectionLabel>
      </Reveal>
      <Reveal className="editorial-role relative py-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <img src={aynWordmark} alt="AYN AI logo" loading="lazy" className="h-10 w-auto shrink-0 object-contain" />
              <span className="min-w-0">AYN AI · Contract · Remote · 2026</span>
            </div>
            <h2 className="mt-3 text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.03em]">
              Product Operations & QA Specialist
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground">
              I tested AYN's app like a real customer and reported what broke.
            </p>
            <Metrics items={[["17+", "Full app audits"], ["3-step", "Review method"], ["Daily", "Testing & bug reports"]]} />
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">Client work is confidential. This is a summary of my responsibilities and approach, not internal company documents.</p>
          </div>
          <Highlights
            items={[
              { icon: ClipboardCheck, title: "Hands-on testing", line: "Features, logic, user flows and wording, checked by hand" },
              { icon: FileText, title: "Written audit reports", line: "Every finding documented with screenshots" },
              { icon: Layers, title: "Dual-reporting method", line: "My findings, an AI review and an independent second check" },
              { icon: PenTool, title: "Design and operations", line: "Mockups, internal tools and the official channels" },
            ]}
          />
        </div>
        <ReadMore label="My work at AYN">
          <ul className="grid gap-px bg-border md:grid-cols-2">
            {points.map((pt) => (
              <li key={pt} className="bg-background/90 p-6 text-sm leading-relaxed text-muted-foreground">
                {pt}
              </li>
            ))}
          </ul>
        </ReadMore>
      </Reveal>
    </section>
  );
}

function AboutMe() {
  const facts: [string, string][] = [
    ["Citizenship", "Canadian"],
    ["Languages", "English · Arabic"],
    ["Certifications", `${certs.length} Professional`],
    ["Open to", "Remote roles"],
  ];
  return (
    <section id="about" style={{ ["--tint" as string]: "var(--tint-white)" }} className="terrain light-edge isolate mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 lg:py-20 2xl:px-16">
      <SkyLamp />
      <Reveal>
        <SectionLabel index="01">About me</SectionLabel>
      </Reveal>
      <Reveal className="glass rounded-2xl p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div className="min-w-0">
            <h2 className="type-card text-gradient">
              Quality, data and day-to-day operations
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
              I make sure products work before launch, measure how they perform after, and keep them running. I test by hand and write <span className="text-foreground">clear audit reports</span> (AYN AI, JobBasket), build <span className="text-foreground">KPI dashboards</span> in Power BI and Tableau, and run <span className="text-foreground">operations and communities</span> (Crypters Desert, Crypfish).
            </p>
            <Link to="/resume" className="btn btn-solid mt-8 px-6 py-4 text-sm">
              View &amp; Download Resume <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <motion.dl
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
          >
            {facts.map(([k, v]) => (
              <motion.div key={k} variants={item} className="lamp-tile flex items-center justify-between gap-4 rounded-2xl border border-border bg-muted/40 px-5 py-4 sm:block lg:flex">
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{k}</dt>
                <dd className="text-right font-display font-medium sm:mt-1 sm:text-left lg:mt-0 lg:text-right">{v}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </Reveal>
    </section>
  );
}

function Bento() {
  return (
    <section id="stack" style={{ ["--tint" as string]: "var(--tint-green)" }} className="terrain light-edge isolate mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 lg:py-20 2xl:px-16">
      <SkyLamp />
      <Reveal>
        <SectionLabel index="02">Skills</SectionLabel>
        <h2 className="max-w-3xl type-section">
          What I'm <span className="text-accent">good at</span>
        </h2>
        <p className="mb-12 mt-5 max-w-sm leading-relaxed text-muted-foreground">In plain words</p>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-6">
        <div className="skill-grid grid gap-5 sm:grid-cols-2 md:col-span-4">
          {skillGroups.map((g, i) => (
            <Reveal key={g.name} delay={i * 0.05} className="skill-card glass rounded-3xl light-edge relative p-6">
              <h3 className="font-display text-lg font-semibold">{g.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{g.blurb}</p>
              <ul className="mt-4 space-y-1.5 text-sm">
                {g.items.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="h-1 w-1 shrink-0 bg-accent" />
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1} className="glass flex flex-col justify-between rounded-2xl p-8 md:col-span-2">
          <div className="space-y-3">
            <div className="lamp-tile flex items-center gap-3 rounded-2xl border border-border px-4 py-3">
              <img src={pennLogo} loading="lazy" decoding="async" alt="Penn Foster logo" className="h-9 w-auto object-contain" />
              <div>
                <div className="font-display leading-tight">High School Diploma</div>
                <div className="font-mono text-xs text-muted-foreground">Penn Foster</div>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-accent" /> Certificates
            </div>
            {certs.map((c) => (
              <div key={c.name} className="lamp-tile flex min-h-24 flex-col justify-center gap-2 rounded-xl border border-border px-4 py-4">
                <div className="text-sm font-medium leading-snug">{c.name}</div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{c.org}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DashMeta({
  tag,
  name,
  icon: Icon,
  context,
  impact,
}: {
  tag: string;
  name: string;
  icon: typeof Ship;
  context: string;
  impact: string;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Icon aria-hidden className="h-11 w-11 shrink-0 text-accent" strokeWidth={1.75} />
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-widest text-accent">{tag}</div>
          <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{name}</h3>
        </div>
      </div>
      <div className="space-y-4 text-sm text-muted-foreground">
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest">What it is</div>
          {context}
        </div>
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-widest">What it shows</div>
          {impact}
        </div>
      </div>
    </div>
  );
}

const TABLEAU_URL =
  "https://public.tableau.com/views/MaritimeOperationsCommandCenter/OperationsCommandCenter?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link";

/** Phones: the real dashboard opens full-screen in its own viewer. */
function OpenFull({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="btn btn-solid mt-5 w-full px-6 py-4 text-base md:hidden">
      Open full dashboard <ArrowUpRight className="h-5 w-5" />
    </a>
  );
}

function PowerBiEngine() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div>
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_600px]">
        <DashMeta
          tag="Built in Power BI"
          name="Customer Revenue Intelligence"
          icon={BarChart3}
          context="I engineered this entirely within the Microsoft Power BI ecosystem."
          impact="I built it to track subscription contract behaviors and isolate consumer revenue leaks across 7,000 active customer rows."
        />
        <div className="relative mx-auto aspect-[600/373.5] w-full max-w-[600px] overflow-hidden rounded-2xl border border-border bg-background/60">
          {!loaded && <div className="absolute inset-0 skeleton" />}
          <ScrollShield />
          <iframe
            title="Customer Revenue Intelligence (1)"
            src={POWERBI_SRC}
            loading="lazy"
            allowFullScreen
            onLoad={() => setLoaded(true)}
            className="relative h-full w-full rounded-2xl border-0"
          />
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 font-mono text-xs md:hidden">Preview</span>
        </div>
        <OpenFull href={POWERBI_SRC} />
      </div>
    </div>
  );
}

function TableauDeck() {
  return (
    <div>
      <div className="mb-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
        <DashMeta
          tag="Built in Tableau"
          name="Maritime Operations Command Center"
          icon={Ship}
          context="I engineered this entirely within the Tableau Public application framework."
          impact="I built it to map global logistics telemetry, tracking transit risk levels, route disruptions, and delayed financial impacts across critical shipping ports."
        />
        <div className="border-l border-accent/40 pl-4 text-sm">
          <p className="mb-2 leading-relaxed text-muted-foreground">If the dashboard doesn’t load, use this direct link.</p>
          <a
            href={TABLEAU_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
          >
            Open on Tableau Public <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>
        </div>
      </div>
      <div className="relative">
        <ScrollShield />
        <TableauEmbed />
        <span className="pointer-events-none absolute left-3 top-3 z-20 rounded-full bg-background/90 px-3 py-1 font-mono text-xs md:hidden">Preview</span>
      </div>
      <OpenFull href={TABLEAU_URL} />
    </div>
  );
}

function Crypters() {
  return (
    <section id="crypters" style={{ ["--tint" as string]: "var(--tint-white)" }} className="terrain light-edge isolate mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 lg:py-20 2xl:px-16">
      <SkyLamp />
      <Reveal>
        <SectionLabel index="03.2">Experience</SectionLabel>
      </Reveal>
      <Reveal className="editorial-role py-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div className="min-w-0">
        <div className="flex items-center gap-4">
          <LogoBadge src={cryptersLogo} alt="Crypters Desert logo" size="md" />
          <h2 className="type-card">
            Crypters Desert
            <span className="block text-xl font-normal text-muted-foreground sm:text-2xl">Founder · Community operations · 2024–2025</span>
          </h2>
        </div>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground">
          I grew an online community from zero to 550+ members and led the team that kept it running every day.
        </p>
        <Metrics items={[["550+", "Community members"], ["15+", "Team members led"], ["12", "Bots set up"]]} />
          </div>
          <Highlights
            items={[
              { icon: Handshake, title: "Partnerships", line: "Negotiated and signed collaboration deals with other founders" },
              { icon: Bot, title: "Automation", line: "12 bots for onboarding, moderation and support tickets" },
              { icon: Users, title: "Team and budget", line: "Recruited and led 15+ remote moderators and contributors" },
              { icon: Trophy, title: "Events", line: "Community tournaments and prize logistics" },
            ]}
          />
        </div>
        <ReadMore label="How I ran it">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            I founded and scaled the community from March 2024 to September 2025, recruited and led a 15+ person
            remote team, and built the whole behind-the-scenes setup myself.
          </p>
          <div className="mt-6 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {phases.map((p, i) => (
              <article key={p.title} className={`bg-background p-6 ${i === phases.length - 1 ? "sm:col-span-2" : ""}`}>
                <p.icon className="h-5 w-5" style={{ color: "var(--tint-white)" }} />
                <h3 className="mt-4 font-display text-lg font-medium">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </article>
            ))}
          </div>
        </ReadMore>
      </Reveal>
    </section>
  );
}

/** Lets the page scroll past an embed until the visitor chooses to use it. */
function ScrollShield() {
  const [on, setOn] = useState(true);
  if (!on) return null;
  return (
    <button
      type="button"
      onClick={() => setOn(false)}
      className="group absolute inset-0 z-10 grid place-items-center bg-background/10 transition hover:bg-background/40"
    >
      <span className="btn btn-solid px-6 py-3 text-sm group-hover:bg-accent group-hover:text-white">
        Click to interact
      </span>
    </button>
  );
}

function Footer() {
  return (
    <footer id="contact" className="relative z-10 scroll-mt-28 border-t border-border px-6 py-16">
      <SkyLamp />
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
        <img src={logo.url} loading="lazy" decoding="async" alt="AD logo" className="h-24 w-24 object-contain" />
        <SectionLabel index="06">Contact</SectionLabel>
        <h2 className="type-section">
          Need someone who protects quality and makes data clear
        </h2>
        <p className="text-lg text-muted-foreground">Open to remote Product Operations, QA and Business Analytics roles</p>
        <div className="flex flex-wrap justify-center gap-4">
          <LinkedInNode big />
          <a
            href={`mailto:${EMAIL}`}
            className="btn btn-outline px-5 py-3 text-sm font-medium"
          >
            <Mail className="h-4 w-4 text-primary" /> {EMAIL}
          </a>
        </div>
      </Reveal>
      <div className="mx-auto mt-16 max-w-6xl text-right font-mono text-xs text-muted-foreground">© {new Date().getFullYear()}</div>
    </footer>
  );
}
