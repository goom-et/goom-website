import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Briefcase, Globe, Shuffle } from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { CONTAINER } from "../components/site/layout";
import { Eyebrow } from "../components/site/Eyebrow";
import { Btn } from "../components/site/Btn";
import { IsoIcon } from "../components/site/IsoIcon";
import { Reveal } from "../components/site/Reveal";
import { SocialRow, type Social } from "../components/site/Socials";
import { ClosingCTA } from "../components/site/ClosingCTA";
import { supabase } from "../lib/supabase";
import { Skeleton } from "../components/ui/skeleton";
import { cn } from "@/lib/utils";
import betheImg from "../assets/team-bethe.jpg";
import bisratBImg from "../assets/team-bisrat-b.jpg";
import bisratGImg from "../assets/team-bisrat-g.jpg";
import abrehamImg from "../assets/team-abreham.jpg";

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

type Discipline = "All" | "Product" | "Systems" | "Engineering" | "Innovation";

type Member = {
  id?: string;
  name: string;
  role: string;
  focus: string;
  discipline: Exclude<Discipline, "All">;
  bio: string;
  img: string;
  shipping: string;
  location: string;
  tenure: string;
  signal: string;
  social: Social;
};

function resolveTeamAvatar(imgUrl?: string, name?: string): string {
  if (imgUrl && (imgUrl.startsWith("http://") || imgUrl.startsWith("https://") || imgUrl.startsWith("data:"))) {
    return imgUrl;
  }
  const n = name?.toLowerCase() || "";
  if (n.includes("bethe")) return betheImg;
  if (n.includes("abreham")) return abrehamImg;
  if (n.includes("beriso")) return bisratBImg;
  if (n.includes("gulelat")) return bisratGImg;
  if (imgUrl && !imgUrl.startsWith("/team-")) return imgUrl;
  return "";
}

// Default fallback list
const defaultTeam: Member[] = [
  {
    name: "Bethe Bayou",
    role: "Co-Founder & Product Lead",
    focus: "Product strategy · Backend",
    discipline: "Product",
    bio: "Leads the company's overall direction and product strategy, specializing in backend engineering, system architecture, APIs, databases, scalable infrastructure, and AI-powered product development.",
    img: betheImg,
    shipping: "Company product strategy",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Architecture · APIs · AI products",
    social: { twitter: "bethebayou", github: "bethe", linkedin: "bethebayou" },
  },
  {
    name: "Abreham Nigus",
    role: "Co-Founder & Systems Lead",
    focus: "Distributed systems",
    discipline: "Systems",
    bio: "Leads backend and distributed systems engineering, specializing in microservices, data infrastructure, Kafka, Elasticsearch, Spark, and scalable system architecture.",
    img: abrehamImg,
    shipping: "Data infrastructure platform",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Kafka · Elasticsearch · Spark",
    social: { twitter: "abrehamnigus", github: "abreham", linkedin: "abrehamnigus" },
  },
  {
    name: "Bisrat Beriso",
    role: "Co-Founder & Engineering Lead",
    focus: "Full-stack · System design",
    discipline: "Engineering",
    bio: "Leads software engineering and technical architecture, focusing on full-stack development, system design, technical problem-solving, and building robust, maintainable solutions.",
    img: bisratBImg,
    shipping: "Core engineering architecture",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "Full-stack · System design",
    social: { github: "bisratb", linkedin: "bisratberiso" },
  },
  {
    name: "Bisrat Gulelat",
    role: "Co-Founder & Innovation Lead",
    focus: "AI · Mobile · Emerging tech",
    discipline: "Innovation",
    bio: "Leads innovation initiatives, focusing on artificial intelligence, mobile development, emerging technologies, product ideation, and exploring new opportunities for the company.",
    img: bisratGImg,
    shipping: "AI & mobile initiatives",
    location: "Addis Ababa",
    tenure: "Co-Founder",
    signal: "AI · Mobile · R&D",
    social: { twitter: "bisratg", github: "bisratg", linkedin: "bisratgulelat" },
  },
];

const disciplines: Discipline[] = ["All", "Product", "Systems", "Engineering", "Innovation"];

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
            discipline: (db.discipline as any) || "Product",
            focus: db.focus || db.role,
            bio: db.bio || "",
            img: resolveTeamAvatar(db.imgUrl, db.name),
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
                  <div key={i} className="border-b border-r border-border p-3 sm:p-4">
                    <Skeleton className="aspect-[4/5] w-full rounded-[4px]" />
                    <div className="space-y-2 px-1 pt-4">
                      <Skeleton className="h-2.5 w-24 rounded-[2px]" />
                      <Skeleton className="h-5 w-2/3 rounded-[3px]" />
                      <Skeleton className="h-3 w-1/2 rounded-[2px]" />
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-border px-1 pt-3">
                      <Skeleton className="h-3 w-1/3 rounded-[2px]" />
                      <div className="flex gap-1.5">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-8 w-8 rounded-full" />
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

function TeamCard({ member, index }: { member: Member; index: number }) {
  const idx = String(index + 1).padStart(2, "0");
  return (
    <article className="group relative flex h-full flex-col p-3 sm:p-4">
      {/* Photo plate */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-surface">
        <img
          src={member.img}
          alt={`${member.name} — ${member.role} at Goom`}
          loading="lazy"
          width={768}
          height={960}
          className="absolute inset-0 h-full w-full object-cover transition-all duration-[1600ms] ease-out group-hover:scale-[1.05] [filter:grayscale(0.55)_contrast(1.02)] group-hover:[filter:grayscale(0)_contrast(1.05)]"
        />

        {/* Top meta strip */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between bg-gradient-to-b from-black/45 to-transparent p-3 pb-8">
          <span className="label-caps text-[9.5px] text-white/90">File №{idx}</span>
          <span className="rounded-[3px] bg-white/90 px-2 py-1 label-caps text-[9.5px] text-[#0b0d12] backdrop-blur">
            {member.discipline}
          </span>
        </div>

        {/* Bio reveal overlay — hover on desktop, hidden on mobile (bio rendered below instead) */}
        <div className="absolute inset-0 hidden translate-y-3 flex-col bg-[#0a0a0b]/92 p-5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
          <div className="flex items-center justify-between label-caps text-[9.5px] text-white/55">
            <span>Dossier · №{idx}</span>
            <span>{member.tenure}</span>
          </div>
          <h4 className="mt-3 text-display text-2xl leading-tight">{member.name}</h4>
          <div className="mt-0.5 text-xs text-white/65">
            {member.role} — {member.focus}
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-white/85">{member.bio}</p>
          <div className="mt-auto grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
            <Meta k="Based in" v={member.location} />
            <Meta k="Focus" v={member.focus} />
          </div>
          <div className="mt-3 label-caps text-[9.5px] text-white/45">{member.signal}</div>
        </div>
      </div>

      {/* Name plate */}
      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex items-center gap-2 label-caps text-[9.5px] text-muted-foreground">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--blue)]" />
          <span className="truncate">Now shipping · {member.shipping}</span>
        </div>
        <h3 className="mt-2 text-display text-2xl leading-tight">{member.name}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{member.role}</p>

        {/* Mobile-only bio — no hover on touch */}
        <div className="sm:hidden">
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{member.bio}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 label-caps text-[10px] text-muted-foreground">
            <span>{member.location}</span>
            <span className="opacity-40">·</span>
            <span>{member.tenure}</span>
          </div>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
            <div className="min-w-0">
              <div className="label-caps text-[9.5px] text-muted-foreground">Focus</div>
              <div className="mt-0.5 truncate text-xs font-medium">{member.focus}</div>
            </div>
            <div className="shrink-0">
              <SocialRow links={member.social} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="label-caps text-[9.5px] text-white/50">{k}</div>
      <div className="mt-1 text-sm">{v}</div>
    </div>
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
