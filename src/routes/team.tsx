import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  Globe,
  Linkedin,
  Shuffle,
} from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { CONTAINER } from "../components/site/layout";
import { Eyebrow } from "../components/site/Eyebrow";
import { Btn } from "../components/site/Btn";
import { IsoIcon } from "../components/site/IsoIcon";
import { Mosaic } from "../components/site/Mosaic";
import { Reveal } from "../components/site/Reveal";
import type { Social } from "../components/site/Socials";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { supabase } from "../lib/supabase";
import { Skeleton } from "../components/ui/skeleton";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Goom" },
      { name: "description", content: "The senior engineering team behind Goom — operators, architects, and product builders." },
      { property: "og:title", content: "Team — Goom" },
      { property: "og:description", content: "Meet the engineers behind Goom." },
    ],
  }),
  component: Team,
});

/** Each founder's area, as set out in the Founders' Agreement (section 3). */
type Discipline = "All" | "Leadership" | "Engineering" | "Growth" | "Product";

type Member = {
  id?: string;
  name: string;
  role: string;
  focus: string;
  discipline: Exclude<Discipline, "All">;
  bio: string;
  shipping: string;
  location: string;
  tenure: string;
  signal: string;
  social: Social;
};

// Default fallback list
const defaultTeam: Member[] = [
  {
    name: "Bethe Bayou",
    role: "Co-Founder",
    focus: "Priorities · Execution",
    discipline: "Leadership",
    bio: "Leads Goom's priorities and execution — coordinating work across the team, running founder meetings and decisions, following through on commitments, and representing Goom with clients and partners.",
    shipping: "Company priorities",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Strategy · Operations · Partnerships",
    social: { linkedin: "bethe-bayou" },
  },
  {
    name: "Abreham Nigus",
    role: "Co-Founder",
    focus: "Architecture · Delivery",
    discipline: "Engineering",
    bio: "Leads technical architecture and engineering standards — the technology stack, code review, security, reliability and testing — and owns technical delivery on every project Goom ships.",
    shipping: "Technical delivery",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Tech stack · Code review · Reliability",
    social: { linkedin: "abreham-nigus" },
  },
  {
    name: "Bisrat Gulelat",
    role: "Co-Founder",
    focus: "Sales · Partnerships",
    discipline: "Growth",
    bio: "Leads growth — customer research, sales strategy, outreach, pricing and partnerships — setting measurable goals for each planning period and reporting results against them.",
    shipping: "Sales & growth",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Customer research · Pricing · Outreach",
    social: { linkedin: "bisrat-gulelat-220b0a3ab" },
  },
  {
    name: "Bisrat Beriso",
    role: "Co-Founder",
    focus: "Product · Quality",
    discipline: "Product",
    bio: "Leads product decisions within the agreed strategy — the roadmap, requirements, user flows and design — and owns quality, from acceptance criteria and testing to the sign-off before every release.",
    shipping: "Product & quality",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Roadmap · Requirements · Release sign-off",
    social: { linkedin: "bisrat-beriso" },
  },
];

const disciplines: Discipline[] = ["All", "Leadership", "Engineering", "Growth", "Product"];

function Team() {
  const [filter, setFilter] = useState<Discipline>("All");
  const [teamMembers, setTeamMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTeam() {
      try {
        if (!supabase) {
          setTeamMembers(defaultTeam);
          setLoading(false);
          return;
        }
        const { data, error } = await supabase
          .from("TeamMember")
          .select("*")
          .order("orderIndex", { ascending: true });

        if (error) throw error;
        if (data && data.length > 0) {
          const mapped: Member[] = data.map((db: any) => ({
            id: db.id,
            name: db.name,
            role: db.role,
            discipline: (disciplines as string[]).includes(db.discipline) ? db.discipline : "Product",
            focus: db.focus || db.role,
            bio: db.bio || "",
            shipping: db.shipping || "Studio operations",
            location: db.location || "Addis Ababa",
            tenure: db.tenure || "Senior Engineer",
            signal: db.signal || "Engineering",
            social: db.socials || {},
          }));
          setTeamMembers(mapped);
        } else {
          setTeamMembers(defaultTeam);
        }
      } catch (err) {
        console.warn("Error fetching TeamMembers from Supabase:", err);
        setTeamMembers(defaultTeam);
      } finally {
        setLoading(false);
      }
    }
    loadTeam();
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? teamMembers : teamMembers.filter((m) => m.discipline === filter)),
    [filter, teamMembers],
  );

  return (
    <>
      <PageHero
        eyebrow="THE TEAM · DOSSIER"
        title={
          <>
            The minds behind <span className="italic">the machine.</span>
          </>
        }
        description="A small, opinionated team of senior builders. Every one of us ships."
      />

      <section className="pb-20 sm:pb-28">
        <div className={CONTAINER}>
          {loading ? (
            <>
              <div className="mb-8 flex flex-wrap items-center gap-2">
                <Skeleton className="h-9 w-40 rounded-[3px]" />
                <Skeleton className="h-9 w-24 rounded-[3px]" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-[4/3] w-full rounded-[8px]" />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 label-caps text-[10.5px] text-muted-foreground">
                    Filter · {String(filtered.length).padStart(2, "0")} / {String(teamMembers.length).padStart(2, "0")}
                  </span>
                  {disciplines.map((d) => {
                    const active = filter === d;
                    return (
                      <button
                        key={d}
                        onClick={() => setFilter(d)}
                        className={cn(
                          "h-9 rounded-[3px] border px-3.5 text-[13px] transition-colors duration-200",
                          active
                            ? "border-foreground bg-foreground text-background"
                            : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                        )}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
                <div className="hidden items-center gap-2 label-caps text-[10px] text-muted-foreground sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
                  Roster · live · v2026.06
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {filtered.map((m, i) => (
                  <Reveal key={m.id || m.name} delay={i * 70} className="h-full">
                    <TeamCard member={m} index={teamMembers.indexOf(m)} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {!loading && filter === "All" && <JoinBand />}
      <ClosingCTA />
    </>
  );
}

/** Where each card's light falls: kept high so the name sits on deep blue. */
const CARD_GLOW: [number, number][] = [
  [0.88, 0.05],
  [0.6, -0.08],
  [1.0, 0.22],
  [0.74, -0.02],
];

/** Minimal founder card: the blue mosaic with a name, a title and LinkedIn. */
function TeamCard({ member, index }: { member: Member; index: number }) {
  const linkedin = member.social.linkedin?.replace(/^@/, "");
  return (
    <article className="group relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[#1b2fd0] text-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(10,25,120,0.7)]">
      <Mosaic
        cols={16}
        rows={12}
        seed={index * 37 + 11}
        glow={CARD_GLOW[index % CARD_GLOW.length]}
        className="transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1050]/60 via-[#0a1050]/10 to-transparent" />

      {linkedin && (
        <a
          href={`https://www.linkedin.com/in/${linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on LinkedIn`}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-[4px] bg-white/15 ring-1 ring-white/30 backdrop-blur-sm transition-colors hover:bg-white hover:text-[#1b2fd0]"
        >
          <Linkedin className="h-4 w-4" />
        </a>
      )}

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="text-display text-[28px] leading-tight">{member.name}</h3>
        <p className="mt-1 text-[13px] leading-snug text-white/80">{member.role}</p>
      </div>
    </article>
  );
}

/** Full-width black band inviting people to the careers page. */
function JoinBand() {
  const stats = [
    { icon: Globe, v: "Remote", k: "Work from anywhere" },
    { icon: Shuffle, v: "Hybrid", k: "Flexible schedule" },
    { icon: Briefcase, v: "Full-time", k: "Dedicated roles" },
  ];
  return (
    <section className="bg-[#0a0a0b] py-20 text-white sm:py-24 dark:border-y dark:border-white/10 dark:bg-black">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <Eyebrow tone="light">Open roles · 2026</Eyebrow>
              <h2 className="mt-5 text-display text-4xl sm:text-5xl">
                Join the <span className="italic">roster.</span>
              </h2>
              <p className="mt-4 max-w-md text-pretty leading-relaxed text-white/65">
                We're always looking for senior engineers who'd rather ship than meet. No bureaucracy. Real ownership.
              </p>
            </div>
            <Btn to="/careers" variant="light" lead className="self-start lg:self-end">
              See open positions
            </Btn>
          </div>
        </Reveal>
        <div className="mt-12 grid border border-white/10 sm:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.v} delay={i * 80} className="h-full">
              <div
                className={cn(
                  "flex h-full items-center gap-4 p-5 sm:p-7",
                  i > 0 && "border-t border-white/10 sm:border-l sm:border-t-0",
                )}
              >
                <IsoIcon icon={s.icon} />
                <div>
                  <p className="text-display text-3xl">{s.v}</p>
                  <p className="mt-1 label-caps text-[10px] text-white/50">{s.k}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
