import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { AlertCircle, ArrowRight, Check, Clock, Globe, Phone, Loader2, UserCheck, Briefcase, ChevronDown, Building2 } from "lucide-react";
import { brandConfig } from "../brand.config";
import { PageHero } from "../components/site/SectionHeader";
import { Reveal } from "../components/site/Reveal";
import { Mosaic } from "../components/site/Mosaic";
import { CONTAINER } from "../components/site/layout";
import { submitContactInquiry, fetchJobOpenings, type JobOpeningData } from "../lib/api-supabase";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { topic?: string; role?: string } => {
    return {
      topic: search.topic as string | undefined,
      role: search.role as string | undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Contact & Careers — Goom Engineering Studio" },
      {
        name: "description",
        content:
          "Tell us what you're building or submit your application to join the Goom engineering team.",
      },
      { property: "og:title", content: "Contact & Careers — Goom Engineering Studio" },
      {
        property: "og:description",
        content: "Client project inquiries and engineering candidate applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const contactChoices = [
  { id: "client", label: "Client Inquiry", description: "I'm looking to hire Goom or build a product" },
  { id: "candidate", label: "Candidate Application", description: "I'm applying to join the engineering team" },
] as const;

/** Shared look for inputs, selects and textareas. */
const INPUT =
  "w-full rounded-[4px] border border-border bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground/70 transition-colors focus:border-foreground/60 focus:outline-none focus:ring-2 focus:ring-[var(--blue)]/20";

function Contact() {
  const search = useSearch({ from: "/contact" });
  const [choice, setChoice] = useState<"client" | "candidate">(
    search.topic === "Careers" || search.role ? "candidate" : "client"
  );
  const [selectedRole, setSelectedRole] = useState<string>(search.role || "Principal Systems Architect");
  const [openRoles, setOpenRoles] = useState<JobOpeningData[]>([]);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadRoles() {
      const roles = await fetchJobOpenings();
      setOpenRoles(roles);
      if (search.role) {
        const match = roles.find((r) => r.title.toLowerCase() === search.role?.toLowerCase());
        if (match) setSelectedRole(match.title);
      } else if (roles[0]) {
        setSelectedRole(roles[0].title);
      }
    }
    loadRoles();
  }, [search.role]);

  useEffect(() => {
    if (search.topic === "Careers" || search.role) {
      setChoice("candidate");
    }
  }, [search.topic, search.role]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setFailed(false);
    const formData = new FormData(e.currentTarget);
    let result: { success: boolean };
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    if (choice === "candidate") {
      const role = (formData.get("selectedRole") as string) || selectedRole;
      const github = formData.get("github") as string;
      const linkedin = formData.get("linkedin") as string;
      const portfolio = formData.get("portfolio") as string;
      const resume = formData.get("resume") as string;
      const coverNote = formData.get("brief") as string;

      const briefPayload = `APPLIED ROLE: ${role}\n` +
        (github ? `GITHUB: ${github}\n` : "") +
        (linkedin ? `LINKEDIN: ${linkedin}\n` : "") +
        (portfolio ? `PORTFOLIO / WEBSITE: ${portfolio}\n` : "") +
        (resume ? `RESUME / CV: ${resume}\n` : "") +
        `\nCOVER NOTE & SHIPS:\n${coverNote}`;

      result = await submitContactInquiry({
        name,
        email,
        company: github || linkedin || portfolio || "Applicant",
        topic: "Careers",
        brief: briefPayload,
      });
    } else {
      const company = formData.get("company") as string;
      const brief = formData.get("brief") as string;
      result = await submitContactInquiry({
        name,
        email,
        company: company || undefined,
        topic: "Client Inquiry",
        brief,
      });
    }

    setSubmitting(false);
    // Only say "sent" when it was. On failure the form keeps what was typed
    // and points to the phone number instead.
    if (result.success) setSent(true);
    else setFailed(true);
  }

  const isCandidateMode = choice === "candidate";

  return (
    <>
      <PageHero
        eyebrow={isCandidateMode ? "CAREERS APPLICATION" : "CLIENT INQUIRY"}
        title={
          isCandidateMode ? (
            <>Apply to join <span className="italic">Goom Engineering.</span></>
          ) : (
            <>Tell us what <span className="italic">you're building.</span></>
          )
        }
        description={
          isCandidateMode
            ? "We hire senior engineers who'd rather ship than meet. Select your target role below to submit your application directly to our engineering lead."
            : "A short note is enough. If it's a fit, we'll come back with questions and a realistic shape for the work — not a sales deck."
        }
      />

      <section className="pb-20 sm:pb-28">
        <div className={`${CONTAINER} grid items-start gap-4 sm:gap-6 lg:grid-cols-[1.25fr_0.75fr]`}>
          <Reveal className="rounded-[6px] border border-border bg-card p-6 sm:p-10">
            {sent ? (
              <div className="flex flex-col items-start gap-5 py-10">
                <span className="grid h-11 w-11 place-items-center rounded-[4px] bg-[var(--blue)] text-white">
                  <Check className="h-5 w-5" strokeWidth={2.5} />
                </span>
                <h2 className="text-display text-4xl">
                  {isCandidateMode ? "Application Received." : "Message noted."}
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  {isCandidateMode
                    ? "Thanks for reaching out! Our engineering team reads every application directly. Expect a reply within one working day."
                    : "Thanks — we read everything ourselves. Expect a reply within one working day."}
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="label-caps text-muted-foreground transition-colors hover:text-foreground"
                >
                  {isCandidateMode ? "Submit Another Application" : "Send another note"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 2-CHOICE TOGGLE SELECTOR */}
                <fieldset>
                  <legend className="mb-3 label-caps text-[10.5px] text-muted-foreground">Select Inquiry Type</legend>
                  <div className="grid overflow-hidden rounded-[4px] border border-border sm:grid-cols-2">
                    {contactChoices.map((c, i) => {
                      const active = choice === c.id;
                      return (
                        <button
                          type="button"
                          key={c.id}
                          onClick={() => setChoice(c.id as "client" | "candidate")}
                          aria-pressed={active}
                          className={`flex flex-col p-4 text-left transition-colors ${
                            i > 0 ? "border-t border-border sm:border-l sm:border-t-0" : ""
                          } ${active ? "bg-foreground text-background" : "bg-background text-muted-foreground hover:bg-surface"}`}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="text-sm font-semibold">
                              {c.id === "client" ? (
                                <span className="flex items-center gap-2">
                                  <Building2 className="h-4 w-4" /> {c.label}
                                </span>
                              ) : (
                                <span className="flex items-center gap-2">
                                  <UserCheck className="h-4 w-4" /> {c.label}
                                </span>
                              )}
                            </span>
                            {active && (
                              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-[var(--blue)] text-white">
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </span>
                            )}
                          </div>
                          <span className={`mt-1.5 text-xs leading-snug ${active ? "text-background/75" : "text-muted-foreground/80"}`}>
                            {c.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* DEDICATED CAREER APPLICATION MODE */}
                {isCandidateMode ? (
                  <div className="space-y-6 border-t border-border pt-6">
                    <div className="flex items-center justify-between label-caps text-[var(--blue)]">
                      <span className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4" /> Engineering Candidate Portal
                      </span>
                      <span className="text-[10px] text-muted-foreground">{openRoles.length} Active Positions</span>
                    </div>

                    {/* Position selector */}
                    <div>
                      <label htmlFor="selectedRole" className="mb-2 block label-caps text-[10.5px] text-muted-foreground">
                        Select Target Role
                      </label>
                      <div className="relative">
                        <select
                          id="selectedRole"
                          name="selectedRole"
                          value={selectedRole}
                          onChange={(e) => setSelectedRole(e.target.value)}
                          className={`${INPUT} cursor-pointer appearance-none pr-10 font-medium`}
                        >
                          {openRoles.map((r, rIdx) => (
                            <option key={rIdx} value={r.title} className="bg-background py-2 font-medium text-foreground">
                              {r.title} — {r.team} ({r.location})
                            </option>
                          ))}
                          <option value="General Engineering Inquiry" className="bg-background py-2 font-medium text-foreground">
                            General / Other Engineering Role
                          </option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Full Name" name="name" placeholder="Bisrat Beriso" required />
                      <Field label="Email Address" name="email" type="email" placeholder="name@example.com" required />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="GitHub Profile / Repo Link" name="github" placeholder="https://github.com/username" />
                      <Field label="LinkedIn Profile URL" name="linkedin" placeholder="https://linkedin.com/in/username" />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Portfolio / Personal Website" name="portfolio" placeholder="https://yourwebsite.com" />
                      <Field label="Resume / CV Link" name="resume" placeholder="https://drive.google.com/file/..." />
                    </div>

                    <div>
                      <label htmlFor="brief" className="label-caps text-[10.5px] text-muted-foreground">
                        Tell us about your last great ship
                      </label>
                      <textarea
                        id="brief"
                        name="brief"
                        rows={5}
                        required
                        placeholder="What systems have you built? What tools or architecture are you proud of? Why Goom?"
                        className={`${INPUT} mt-2 leading-relaxed`}
                      />
                    </div>
                  </div>
                ) : (
                  /* CLIENT INQUIRY MODE */
                  <div className="space-y-6 border-t border-border pt-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Your Name" name="name" placeholder="Alex Rivers" required />
                      <Field label="Work Email" name="email" type="email" placeholder="alex@company.com" required />
                    </div>
                    <Field label="Company / Organization" name="company" placeholder="e.g. Acme Corp (Optional)" />

                    <div>
                      <label htmlFor="brief" className="label-caps text-[10.5px] text-muted-foreground">
                        The Project Brief
                      </label>
                      <textarea
                        id="brief"
                        name="brief"
                        rows={6}
                        required
                        placeholder="What are you building, what's in the way, and when does it need to be live?"
                        className={`${INPUT} mt-2 leading-relaxed`}
                      />
                    </div>
                  </div>
                )}

                {failed && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-[4px] border border-red-500/30 bg-red-500/5 p-4 text-sm leading-relaxed"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                    <span>
                      Your message didn't go through. Please call or text us on{" "}
                      <a href={brandConfig.contact.phoneHref} className="font-medium underline underline-offset-4">
                        {brandConfig.contact.phone}
                      </a>{" "}
                      — what you typed is still here.
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-foreground px-5 label-caps text-background transition-opacity hover:opacity-85 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        {isCandidateMode ? "Submitting Application..." : "Submitting..."}
                      </>
                    ) : (
                      <>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        {isCandidateMode ? "Submit Job Application" : "Send Client Message"}
                      </>
                    )}
                  </button>
                  <span className="text-xs text-muted-foreground">
                    Or call us on{" "}
                    <a
                      href={brandConfig.contact.phoneHref}
                      className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
                    >
                      {brandConfig.contact.phone}
                    </a>
                  </span>
                </div>
              </form>
            )}
          </Reveal>

          {/* Sidebar */}
          <div className="space-y-4">
            <Reveal delay={80}>
              <div className="relative grid min-h-[260px] place-items-center overflow-hidden rounded-[6px] p-6">
                <Mosaic cols={16} rows={12} seed={isCandidateMode ? 61 : 43} glow={[0.5, 0.5]} />
                <a
                  href={brandConfig.contact.phoneHref}
                  className="float-card relative block w-full max-w-xs p-5 transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-[4px] bg-[#0b0d12] text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="mt-5 block label-caps text-[10px] text-neutral-500">Call or text</span>
                  <span className="mt-1.5 block text-display text-2xl">{brandConfig.contact.phone}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="divide-y divide-border rounded-[6px] border border-border bg-card">
                <div className="p-6 sm:p-8">
                  <Clock className="h-5 w-5 text-[var(--blue)]" />
                  <div className="mt-6 label-caps text-[10.5px] text-muted-foreground">Reply time</div>
                  <div className="mt-2 text-display text-3xl">One working day.</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {isCandidateMode
                      ? "Every application is evaluated by an engineering lead."
                      : "Every message is read by an engineer, not a funnel."}
                  </p>
                </div>
                <div className="p-6 sm:p-8">
                  <Globe className="h-5 w-5 text-[var(--blue)]" />
                  <div className="mt-6 label-caps text-[10.5px] text-muted-foreground">Where we work</div>
                  <div className="mt-2 text-display text-3xl">Remote-first.</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Based in Addis Ababa, working across European and North American hours.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="label-caps text-[10.5px] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={`${INPUT} mt-2`}
      />
    </div>
  );
}
