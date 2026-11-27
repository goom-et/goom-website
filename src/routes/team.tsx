import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  ClipboardCheck,
  Code2,
  Compass,
  Globe,
  Shuffle,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { CONTAINER } from "../components/site/layout";
import { Eyebrow } from "../components/site/Eyebrow";
import { Btn } from "../components/site/Btn";
import { IsoIcon } from "../components/site/IsoIcon";
import { Mosaic } from "../components/site/Mosaic";
import { Reveal } from "../components/site/Reveal";
import { SocialRow, type Social } from "../components/site/Socials";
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
    role: "Co-Founder & Chief Executive Officer",
    focus: "Priorities · Execution",
    discipline: "Leadership",
    bio: "Leads Goom's priorities and execution — coordinating work across the team, running founder meetings and decisions, following through on commitments, and representing Goom with clients and partners.",
    shipping: "Company priorities",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Strategy · Operations · Partnerships",
    social: { twitter: "bethebayou", github: "bethe", linkedin: "bethebayou" },
  },
  {
    name: "Abreham Nigus",
    role: "Co-Founder & Chief Technology Officer",
    focus: "Architecture · Delivery",
    discipline: "Engineering",
    bio: "Leads technical architecture and engineering standards — the technology stack, code review, security, reliability and testing — and owns technical delivery on every project Goom ships.",
    shipping: "Technical delivery",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Tech stack · Code review · Reliability",
    social: { twitter: "abrehamnigus", github: "abreham", linkedin: "abrehamnigus" },
  },
  {
    name: "Bisrat Gulelat",
    role: "Co-Founder & Chief Growth Officer",
    focus: "Sales · Partnerships",
    discipline: "Growth",
    bio: "Leads growth — customer research, sales strategy, outreach, pricing and partnerships — setting measurable goals for each planning period and reporting results against them.",
    shipping: "Sales & growth",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Customer research · Pricing · Outreach",
    social: { twitter: "bisratg", github: "bisratg", linkedin: "bisratgulelat" },
  },
  {
    name: "Bisrat Beriso",
    role: "Co-Founder & Chief Product Officer",
    focus: "Product · Quality",
    discipline: "Product",
    bio: "Leads product decisions within the agreed strategy — the roadmap, requirements, user flows and design — and owns quality, from acceptance criteria and testing to the sign-off before every release.",
    shipping: "Product & quality",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Roadmap · Requirements · Release sign-off",
    social: { github: "bisratb", linkedin: "bisratberiso" },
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
              <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="border-b border-r border-border p-5 sm:p-6">
                    <Skeleton className="h-11 w-11 rounded-[6px]" />
                    <div className="mt-5 space-y-2">
                      <Skeleton className="h-5 w-2/3 rounded-[3px]" />
                      <Skeleton className="h-3 w-3/4 rounded-[2px]" />
                    </div>
                    <div className="mt-4 space-y-1.5">
                      <Skeleton className="h-2.5 w-full rounded-[2px]" />
                      <Skeleton className="h-2.5 w-full rounded-[2px]" />
                      <Skeleton className="h-2.5 w-2/3 rounded-[2px]" />
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border pt-3">
                      <Skeleton className="h-6 w-20 rounded-[3px]" />
                      <div className="flex gap-1.5">
                        <Skeleton className="h-8 w-8 rounded-[4px]" />
                        <Skeleton className="h-8 w-8 rounded-[4px]" />
                      </div>
                    </div>
                  </div>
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

              <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
                {filtered.map((m, i) => (
                  <Reveal key={m.id || m.name} delay={i * 70} className="h-full border-b border-r border-border">
                    <TeamCard member={m} index={i} />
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

/** The founders' areas from the agreement, each with its own icon. */
const AREA_ICONS: Record<Exclude<Discipline, "All">, LucideIcon> = {
  Leadership: Compass,
  Engineering: Code2,
  Growth: TrendingUp,
  Product: ClipboardCheck,
};

function TeamCard({ member, index }: { member: Member; index: number }) {
  const idx = String(index + 1).padStart(2, "0");
  const AreaIcon = AREA_ICONS[member.discipline];
  return (
    <article className="group flex h-full flex-col p-5 transition-colors duration-300 hover:bg-surface sm:p-6">
      <div className="flex items-start justify-between gap-3">
        {/* The founder's area: its icon on a small mosaic tile */}
        <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-[6px]">
          <Mosaic cols={4} rows={4} seed={index * 37 + 11} glow={[1.4, -0.4]} />
          <AreaIcon className="relative h-5 w-5 text-white" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="label-caps text-[9.5px] text-muted-foreground">№{idx}</span>
      </div>

      <h3 className="mt-5 text-display text-xl leading-tight">{member.name}</h3>
      <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{member.role}</p>

      <div className="mt-3 flex items-center gap-2 label-caps text-[9.5px] text-foreground/70">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue)]" />
        <span className="truncate">Leads · {member.shipping}</span>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-foreground/70">{member.bio}</p>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <span className="rounded-[3px] bg-surface px-2 py-1 label-caps text-[9.5px] text-foreground/80">
            {member.discipline}
          </span>
          <SocialRow links={member.social} />
        </div>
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
