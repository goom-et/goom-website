import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { PageHero } from "../components/site/SectionHeader";
import { CONTAINER } from "../components/site/layout";
import { Eyebrow } from "../components/site/Eyebrow";
import { Btn } from "../components/site/Btn";
import { Mosaic } from "../components/site/Mosaic";
import { Reveal } from "../components/site/Reveal";
import { fetchJobOpenings, type JobOpeningData } from "../lib/api-supabase";
import { Skeleton } from "../components/ui/skeleton";
import { cn } from "@/lib/utils";

// Helper to render markdown bold (**), italic (*), code (`) safely in JSX
function renderMarkdownText(text: string) {
  if (!text) return "";

  // Split by bold (**text**)
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={index} className="italic text-foreground/90">{part.slice(1, -1)}</em>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={index} className="rounded-[3px] bg-surface px-1.5 py-0.5 font-mono text-xs text-[var(--blue)]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

/** A comma- or newline-separated string (or an array) as a clean list. */
function toList(value: unknown, separator: string): string[] {
  if (Array.isArray(value)) return value;
  if (typeof value === "string") return value.split(separator).map((v) => v.trim()).filter(Boolean);
  return [];
}

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Goom" },
      { name: "description", content: "Open engineering roles at Goom." },
      { property: "og:title", content: "Careers — Goom" },
      { property: "og:description", content: "We're hiring senior engineers who'd rather ship than meet." },
    ],
  }),
  component: Careers,
});

function Careers() {
  const [roles, setRoles] = useState<JobOpeningData[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    async function loadRoles() {
      setLoading(true);
      const liveRoles = await fetchJobOpenings();
      setRoles(liveRoles);
      setLoading(false);
    }
    loadRoles();
  }, []);

  return (
    <>
      <PageHero
        eyebrow="CAREERS"
        title={
          <>
            Build with people who <span className="italic">actually ship.</span>
          </>
        }
        description="Small team. High autonomy. Real ownership. If you're a senior engineer who'd rather build than meet, we'd like to talk."
      />

      <section className="pb-20 sm:pb-28">
        <div className={CONTAINER}>
          <Eyebrow className="mb-6">Open roles · {loading ? "—" : roles.length}</Eyebrow>

          {loading ? (
            <div className="divide-y divide-border overflow-hidden rounded-[6px] border border-border bg-background">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_auto] items-center gap-6 p-6 sm:grid-cols-[2fr_1fr_1fr_auto] sm:p-8"
                >
                  <div className="space-y-2">
                    <Skeleton className="h-8 w-3/4 rounded-[3px]" />
                    <Skeleton className="h-3 w-1/3 rounded-[2px]" />
                  </div>
                  <Skeleton className="hidden h-4 w-20 rounded-[2px] sm:block" />
                  <Skeleton className="hidden h-4 w-16 rounded-[2px] sm:block" />
                  <Skeleton className="h-10 w-10 shrink-0 rounded-[3px]" />
                </div>
              ))}
            </div>
          ) : roles.length === 0 ? (
            <div className="rounded-[6px] border border-dashed border-border bg-background px-6 py-14 text-center">
              <p className="text-display text-2xl sm:text-3xl">No open positions at this time.</p>
            </div>
          ) : (
            <div className="divide-y divide-border overflow-hidden rounded-[6px] border border-border bg-background">
              {roles.map((r, i) => {
                const open = openIdx === i;
                const skills = toList(r.skills, ",");
                const requirements = toList(r.bullets, "\n");
                const niceToHave = toList(r.niceToHave, "\n");
                return (
                  <div key={r.title + i} className="group">
                    <button
                      onClick={() => setOpenIdx(open ? null : i)}
                      aria-expanded={open}
                      className="grid w-full grid-cols-[1fr_auto] items-center gap-6 p-6 text-left transition-colors hover:bg-surface sm:grid-cols-[2fr_1fr_1fr_auto] sm:p-8"
                    >
                      <div>
                        <div className="text-display text-2xl sm:text-3xl">{r.title}</div>
                        <div className="mt-1.5 label-caps text-[10.5px] text-muted-foreground">{r.team}</div>
                      </div>
                      <div className="hidden text-sm text-muted-foreground sm:block">{r.location}</div>
                      <div className="hidden text-sm text-muted-foreground sm:block">{r.type}</div>
                      <span
                        className={cn(
                          "grid h-10 w-10 place-items-center rounded-[3px] border transition-colors duration-300",
                          open ? "border-foreground bg-foreground text-background" : "border-border",
                        )}
                      >
                        <Plus className={cn("h-4 w-4 transition-transform duration-500", open && "rotate-45")} />
                      </span>
                    </button>
                    <div
                      inert={!open}
                      className={cn(
                        "grid transition-all duration-500 ease-out",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="grid gap-8 px-6 pb-8 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
                          <div>
                            <div className="max-w-2xl whitespace-pre-wrap text-base leading-relaxed text-foreground/85">
                              {renderMarkdownText(r.about)}
                            </div>

                            {skills.length > 0 && (
                              <div className="mt-5 flex flex-wrap gap-2">
                                {skills.map((skill, sIdx) => (
                                  <span
                                    key={sIdx}
                                    className="rounded-[3px] border border-border bg-surface px-2.5 py-1 label-caps text-[10px] text-foreground/80"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            )}

                            {requirements.length > 0 && (
                              <div className="mt-7">
                                <div className="label-caps text-[10px] text-muted-foreground">Requirements</div>
                                <ul className="mt-3 space-y-2.5">
                                  {requirements.map((b, bIdx) => (
                                    <li key={bIdx} className="flex gap-3 text-sm text-muted-foreground">
                                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-foreground" />
                                      {b}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {niceToHave.length > 0 && (
                              <div className="mt-7">
                                <div className="label-caps text-[10px] text-muted-foreground">Nice to have</div>
                                <ul className="mt-3 space-y-2.5">
                                  {niceToHave.map((nth, nIdx) => (
                                    <li key={nIdx} className="flex gap-3 text-sm text-muted-foreground">
                                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[var(--blue)]" />
                                      {nth}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          {/* Apply — a white card on the blue mosaic */}
                          <div className="relative overflow-hidden rounded-[4px] p-5 sm:p-6 lg:self-start">
                            <Mosaic cols={16} rows={12} seed={41 + i} glow={[0.5, 0.5]} />
                            <div className="float-card relative p-5 sm:p-6">
                              <div className="label-caps text-[10px] text-neutral-500">Apply</div>
                              <div className="mt-2 text-display text-2xl leading-tight">
                                Tell us about your last great ship.
                              </div>
                              <Link
                                to="/contact"
                                search={{ topic: "Careers", role: r.title }}
                                className="mt-5 inline-flex h-10 items-center gap-2 rounded-[3px] bg-[#0b0d12] px-4 label-caps text-white transition-opacity hover:opacity-85"
                              >
                                <ArrowRight className="h-3.5 w-3.5" />
                                Apply for {r.title.split(" ").slice(-1)[0]}
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Don't see your role? — a card on the blue mosaic */}
      <section className="relative overflow-hidden border-t border-border">
        <Mosaic cols={40} rows={12} seed={73} glow={[0.3, 0.5]} />
        <div className={cn(CONTAINER, "relative py-20 sm:py-24")}>
          <Reveal className="max-w-xl">
            <div className="rounded-[8px] border border-black/5 bg-card p-7 shadow-[0_30px_80px_-30px_rgba(10,25,120,0.6)] sm:p-10">
              <Eyebrow>Don't see your role?</Eyebrow>
              <h2 className="mt-5 text-display text-4xl sm:text-5xl">Tell us anyway.</h2>
              <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
                If you're exceptional at what you do, we want to know — even if we don't have a role posted for it yet.
              </p>
              <Btn to="/contact" lead className="mt-8">
                Get in touch
              </Btn>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
