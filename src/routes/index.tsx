import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  ChevronDown,
  GraduationCap,
  ServerCrash,
  Star,
} from "lucide-react";
import { Reveal } from "../components/site/Reveal";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { CenteredTitle, Eyebrow } from "../components/site/Eyebrow";
import { Btn } from "../components/site/Btn";
import { Mosaic } from "../components/site/Mosaic";
import { IsoIcon } from "../components/site/IsoIcon";
import { LogoMark } from "../components/site/Brand";
import { GoomVerifyOverview } from "../components/products/GoomVerifyOverview";
import { cn } from "@/lib/utils";
import { CONTAINER } from "../components/site/layout";
import abrehamImg from "../assets/thumbs/team-abreham.jpg";
import betheImg from "../assets/thumbs/team-bethe.jpg";
import bisratBImg from "../assets/thumbs/team-bisrat-b.jpg";
import bisratGImg from "../assets/thumbs/team-bisrat-g.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Goom — Engineering Studio & Product Company" },
      {
        name: "description",
        content:
          "Goom is a senior engineering studio in Addis Ababa. We build software systems that hold up — for clients, and for our own products, starting with Goom Verify.",
      },
      { property: "og:title", content: "Goom — Engineering Studio & Product Company" },
      {
        property: "og:description",
        content:
          "Software that holds up, built by senior engineers — for teams that ship, and for products of our own.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const TEAM = [
  { name: "Abreham", img: abrehamImg },
  { name: "Bethe", img: betheImg },
  { name: "Bisrat", img: bisratBImg },
  { name: "Bisrat", img: bisratGImg },
];

function Home() {
  return (
    <>
      <Hero />
      <StackRow />
      <Problem />
      <Solution />
      <ProductsSection />
      <Studio />
      <Testimonials />
      <ClosingCTA />
    </>
  );
}

/* ─── Hero ──────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="pt-14 sm:pt-20">
      <div className={CONTAINER}>
        <div className="flex items-center gap-2 text-xs text-muted-foreground animate-rise">
          <span className="grid h-5 w-5 place-items-center rounded-[3px] bg-foreground">
            <LogoMark className="h-3 w-auto invert dark:invert-0" />
          </span>
          Senior engineering studio · Addis Ababa
        </div>

        <h1
          className="mt-6 max-w-3xl text-display text-[2.6rem] sm:text-6xl lg:text-[4.25rem] animate-rise"
          style={{ animationDelay: "80ms" }}
        >
          Software That Holds Up, Built by Senior Engineers
        </h1>

        <p
          className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground animate-rise"
          style={{ animationDelay: "160ms" }}
        >
          Goom is an engineering studio in Addis Ababa. We design, build and run systems for teams
          that ship — and products of our own, starting with Goom Verify.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 animate-rise" style={{ animationDelay: "240ms" }}>
          <Btn to="/products" variant="outline">
            Our products
          </Btn>
          <Btn to="/contact" lead>
            Start a project
          </Btn>
        </div>
      </div>

      <div
        className="relative mt-12 h-[360px] overflow-hidden border-y border-border sm:mt-14 sm:h-[460px] animate-rise"
        style={{ animationDelay: "320ms" }}
      >
        <Mosaic cols={48} rows={12} seed={7} glow={[0.5, 0.55]} />
        <div className="absolute inset-0 grid place-items-center px-4">
          <BriefCard />
        </div>
      </div>
    </section>
  );
}

/** The "prompt box" on the hero mosaic: a project brief that opens the contact page. */
function BriefCard() {
  return (
    <Link
      to="/contact"
      className="float-card group block w-full max-w-[560px] p-3 text-left transition-transform duration-300 hover:-translate-y-0.5"
    >
      <p className="px-1 pt-0.5 text-[11px] text-neutral-500">Start a project</p>
      <div className="mt-2 rounded-[6px] border border-neutral-200 p-3">
        <p className="text-sm text-neutral-800">
          Tell us what you're building
          <span className="ml-0.5 inline-block h-4 w-px translate-y-[3px] bg-neutral-800 animate-caret" />
        </p>
        <div className="mt-8 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-[4px] border border-neutral-200 px-2 py-1 text-[11px] text-neutral-600">
            Senior team · 4 engineers <ChevronDown className="h-3 w-3" />
          </span>
          <span className="grid h-7 w-7 place-items-center rounded-[4px] bg-[#0b0d12] text-white transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ─── Stack row ─────────────────────────────────────────────────────────── */

function StackRow() {
  const stack = [
    { name: "TypeScript", slug: "typescript" },
    { name: "Go", slug: "go" },
    { name: "PostgreSQL", slug: "postgresql" },
    { name: "React", slug: "react" },
    { name: "Python", slug: "python" },
    { name: "Flutter", slug: "flutter" },
    { name: "Docker", slug: "docker" },
  ];
  return (
    <section className="border-b border-border py-8" aria-label="Technologies we work with">
      <ul
        className={cn(
          CONTAINER,
          "grid grid-cols-3 items-center gap-x-6 gap-y-6 sm:grid-cols-4 lg:flex lg:justify-between",
        )}
      >
        {stack.map((t) => (
          <li
            key={t.slug}
            className="flex items-center justify-center gap-2 opacity-60 grayscale transition-all hover:opacity-100 hover:grayscale-0"
          >
            <img
              src={`https://cdn.simpleicons.org/${t.slug}`}
              alt=""
              className="h-5 w-5 dark:brightness-0 dark:invert"
              loading="lazy"
            />
            <span className="text-[15px] font-semibold tracking-tight">{t.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ─── The problem (black band) ──────────────────────────────────────────── */

function Problem() {
  const items = [
    {
      icon: GraduationCap,
      title: "Juniors Learning on Your Dime",
      body: "The pitch is made by seniors; the project is staffed with juniors. You pay for the learning curve.",
    },
    {
      icon: CalendarClock,
      title: "Roadmaps That Quietly Slip",
      body: "Six-month plans become twelve, with status decks in place of working software.",
    },
    {
      icon: ServerCrash,
      title: "Systems Nobody Can Run",
      body: "Code handed over without tests, logs or docs — so every incident starts from zero.",
    },
  ];
  return (
    <section className="bg-[#0a0a0b] py-20 text-white sm:py-28 dark:border-b dark:border-white/10 dark:bg-black">
      <div className={CONTAINER}>
        <Reveal>
          <CenteredTitle
            tone="light"
            eyebrow="The problem"
            title="Most Software Projects Slip on Junior Teams,"
            muted="Vague Roadmaps, and Systems Nobody Can Run."
          />
        </Reveal>
        <div className="mt-14 grid border border-white/10 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 90} className="h-full">
              <div
                className={cn(
                  "group flex h-full min-h-[260px] flex-col p-6 transition-colors hover:bg-white/[0.03] sm:p-8",
                  i > 0 && "border-t border-white/10 md:border-l md:border-t-0",
                )}
              >
                <IsoIcon icon={it.icon} />
                <div className="mt-auto pt-10">
                  <h3 className="text-display text-xl">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{it.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── The solution: feature rows ────────────────────────────────────────── */

function FeatureRow({
  label,
  title,
  body,
  points,
  link,
  visual,
  reverse = false,
}: {
  label: string;
  title: string;
  body: string;
  points: string[];
  link: { to: string; text: string };
  visual: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={cn(reverse && "lg:order-2")}>
        <Eyebrow>{label}</Eyebrow>
        <h3 className="mt-4 text-display text-3xl sm:text-4xl">{title}</h3>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">{body}</p>
        <ul className="mt-6 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-foreground text-background">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link
          to={link.to}
          className="mt-7 inline-flex items-center gap-1.5 label-caps transition-colors hover:text-[var(--blue)]"
        >
          {link.text} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </Reveal>
      <Reveal delay={100} className={cn(reverse && "lg:order-1")}>
        {visual}
      </Reveal>
    </div>
  );
}

function MosaicPanel({ seed, children }: { seed: number; children: ReactNode }) {
  return (
    <div className="relative grid min-h-[360px] place-items-center overflow-hidden rounded-[4px] p-6 sm:min-h-[400px]">
      <Mosaic cols={24} rows={18} seed={seed} glow={[0.5, 0.5]} />
      <div className="relative w-full max-w-sm">{children}</div>
    </div>
  );
}

function EngagementCard() {
  const rows = [
    { t: "Domain and architecture mapped", done: true },
    { t: "Core services built and tested", done: true },
    { t: "Observability and alerts wired", done: true },
    { t: "Production deploy · Friday", done: false },
  ];
  return (
    <div className="float-card p-4">
      <div className="flex items-center justify-between">
        <p className="label-caps text-[10px] text-neutral-500">Engagement · Week 6</p>
        <span className="flex -space-x-1.5">
          {TEAM.map((m, i) => (
            <img
              key={i}
              src={m.img}
              alt=""
              className="h-6 w-6 rounded-full object-cover ring-2 ring-white"
            />
          ))}
        </span>
      </div>
      <ul className="mt-3 divide-y divide-neutral-100 rounded-[6px] border border-neutral-200">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center gap-2.5 px-3 py-2.5 text-[13px]">
            {r.done ? (
              <span className="grid h-4 w-4 place-items-center rounded-full bg-[#007d50] text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
              </span>
            ) : (
              <span className="h-4 w-4 rounded-full border-2 border-[#4361ff] border-t-transparent animate-spin" />
            )}
            <span className={r.done ? "text-neutral-800" : "font-medium text-neutral-900"}>
              {r.t}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DeployCard() {
  const lines = [
    { c: "text-neutral-400", t: "$ goom deploy --env production" },
    { c: "text-[#007d50]", t: "✓ test suite passed" },
    { c: "text-[#007d50]", t: "✓ migrations applied" },
    { c: "text-[#007d50]", t: "✓ zero-downtime rollout" },
    { c: "text-[#4361ff]", t: "● live · Friday 16:00" },
  ];
  return (
    <div className="float-card overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-neutral-200 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-neutral-300" />
        <span className="h-2 w-2 rounded-full bg-neutral-300" />
        <span className="h-2 w-2 rounded-full bg-neutral-300" />
        <span className="ml-2 label-caps text-[9.5px] text-neutral-500">Release</span>
      </div>
      <pre className="px-4 py-4 font-mono text-[12px] leading-6">
        {lines.map((l) => (
          <div key={l.t} className={l.c}>
            {l.t}
          </div>
        ))}
      </pre>
    </div>
  );
}

function Solution() {
  return (
    <section className="py-20 sm:py-28">
      <div className={CONTAINER}>
        <Reveal>
          <CenteredTitle
            eyebrow="The solution"
            title="Senior Engineers, a Process That Measures Twice,"
            muted="and Systems That Run Quietly in Production."
          />
        </Reveal>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          <FeatureRow
            label="Services"
            title="Engineering that ships alongside your team."
            body="Embedded senior teams that ship production systems next to yours — or run the build end-to-end. No slide decks, no junior developers learning on your dime."
            points={[
              "High-impact engineering on your codebase",
              "Realtime systems and event-driven backends",
              "Scalable, cloud-native architecture",
            ]}
            link={{ to: "/services", text: "All services" }}
            visual={
              <MosaicPanel seed={31}>
                <EngagementCard />
              </MosaicPanel>
            }
          />
          <FeatureRow
            reverse
            label="Process"
            title="Measure twice. Build once. Run quietly."
            body="Two weeks mapping the domain and designing the architecture. Then small senior teams build, and the system goes live with full observability and zero-downtime deploys."
            points={[
              "Architecture before code",
              "Production deploys every Friday",
              "Logs, tests and docs handed over",
            ]}
            link={{ to: "/process", text: "Read our methodology" }}
            visual={
              <MosaicPanel seed={57}>
                <DeployCard />
              </MosaicPanel>
            }
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Products ──────────────────────────────────────────────────────────── */

function ProductsSection() {
  return (
    <section id="products" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className={CONTAINER}>
        <Reveal>
          <CenteredTitle
            eyebrow="Our products"
            title="Software We Build"
            muted="and Run Ourselves."
            lead="Client work keeps us sharp. Our own products keep us honest — we live with every decision in production."
          />
        </Reveal>
        <Reveal delay={100} className="mt-14 block">
          <GoomVerifyOverview secondary={{ label: "All products", to: "/products" }} />
        </Reveal>
      </div>
    </section>
  );
}

/* ─── The studio: numbers in a bordered grid ────────────────────────────── */

function Studio() {
  const cells = [
    { v: "4", k: "Senior engineers", sub: "Full ownership, no juniors.", team: true },
    { v: "2025", k: "Founded", sub: "In Addis Ababa, Ethiopia." },
    { v: "3+", k: "Continents served", sub: "Clients across time zones." },
    { v: "Friday", k: "Every week", sub: "Production deploys, always." },
  ];
  return (
    <section className="border-t border-border">
      <div
        className={cn(
          CONTAINER,
          "flex flex-col gap-4 py-10 sm:flex-row sm:items-end sm:justify-between",
        )}
      >
        <div>
          <Eyebrow>The studio</Eyebrow>
          <h2 className="mt-4 text-display text-3xl sm:text-4xl">
            Small on purpose. <span className="text-muted-foreground">Senior by default.</span>
          </h2>
        </div>
        <Link
          to="/team"
          className="inline-flex items-center gap-1.5 label-caps transition-colors hover:text-[var(--blue)]"
        >
          Meet the team <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="border-t border-border">
        <div className={cn(CONTAINER, "grid grid-cols-2 lg:grid-cols-4")}>
          {cells.map((c, i) => (
            <Reveal key={c.k} delay={i * 70} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col py-8 pr-5 sm:py-10 sm:pr-8",
                  i % 2 === 1 && "border-l border-border pl-5 sm:pl-8",
                  i >= 2 && "border-t border-border lg:border-t-0",
                  i === 2 && "lg:border-l lg:pl-8",
                )}
              >
                <p className="label-caps text-[10px] text-muted-foreground">{c.k}</p>
                <p className="mt-6 text-display text-5xl sm:text-6xl">{c.v}</p>
                <p className="mt-3 text-sm text-muted-foreground">{c.sub}</p>
                {c.team && (
                  <div className="mt-5 flex -space-x-2">
                    {TEAM.map((m, j) => (
                      <img
                        key={j}
                        src={m.img}
                        alt={m.name}
                        className="h-8 w-8 rounded-full object-cover ring-2 ring-background"
                        loading="lazy"
                      />
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ──────────────────────────────────────────────────────── */

function Testimonials() {
  const items = [
    {
      quote:
        "They replaced a six-month roadmap with a six-week build — and that system is still the spine of our platform two years later.",
      who: "VP Engineering",
      where: "Global logistics operator",
    },
    {
      quote:
        "Senior, opinionated, and calm under pressure. They ship the way you wish your own team did.",
      who: "Founder",
      where: "Series B fintech",
    },
    {
      quote:
        "The rare team that tells you what a thing will actually cost, then delivers it on that number.",
      who: "Head of Platform",
      where: "Enterprise SaaS",
    },
  ];
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <Reveal className={CONTAINER}>
        <CenteredTitle eyebrow="In their words" title="Teams Who" muted="Measure Twice." />
      </Reveal>
      <div className="mt-14 border-y border-border">
        <div className={cn(CONTAINER, "grid md:grid-cols-3")}>
          {items.map((it, i) => (
            <Reveal key={it.who} delay={i * 90} className="h-full">
              <figure
                className={cn(
                  "flex h-full flex-col py-8 sm:py-10 md:pr-8",
                  i > 0 && "border-t border-border md:border-l md:border-t-0 md:pl-8",
                )}
              >
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[var(--blue)] text-[var(--blue)]" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-display text-xl leading-snug">
                  “{it.quote}”
                </blockquote>
                <figcaption className="mt-8">
                  <span className="block text-sm font-semibold">{it.who}</span>
                  <span className="mt-0.5 block label-caps text-[10px] text-muted-foreground">
                    {it.where}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
