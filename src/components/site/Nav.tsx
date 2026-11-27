import { Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Compass,
  GitBranch,
  Layers,
  Menu,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { MegaMenu } from "./MegaMenu";
import { LogoMark, Wordmark } from "./Brand";
import { ThemeToggle } from "./ThemeToggle";
import { Btn } from "./Btn";
import { GoomVerifyMark } from "../products/GoomVerifyMark";
import { CONTAINER } from "./layout";

// ─── Menu content (desktop dropdowns and the mobile panel share it) ──────────
const services = [
  { to: "/services", label: "Services", description: "High-impact engineering for teams that ship.", icon: <Code2 className="h-4 w-4" /> },
  { to: "/capabilities", label: "Capabilities", description: "A studio built like infrastructure.", icon: <Layers className="h-4 w-4" /> },
  { to: "/process", label: "Process", description: "How engagements run, week by week.", icon: <Activity className="h-4 w-4" /> },
];

const company = [
  { to: "/about", label: "Overview", description: "Thesis, beliefs, and the numbers behind it.", icon: <Compass className="h-4 w-4" /> },
  { to: "/about/story", label: "Story", description: "How Goom came to be.", icon: <BookOpen className="h-4 w-4" /> },
  { to: "/about/values", label: "Values", description: "The principles that decide what we build.", icon: <GitBranch className="h-4 w-4" /> },
  { to: "/about/manifesto", label: "Manifesto", description: "What we owe the work.", icon: <Sparkles className="h-4 w-4" /> },
  { to: "/team", label: "Team", description: "The minds behind the machine.", icon: <Users className="h-4 w-4" /> },
];

const mobileSections = [
  {
    heading: "Products",
    items: [
      {
        to: "/products",
        label: "Goom Verify",
        description: "Payments verified at the table, reconciled every night.",
        icon: <GoomVerifyMark className="h-4" />,
      },
    ],
  },
  { heading: "Studio", items: services },
  {
    heading: "Company",
    items: [
      ...company,
      { to: "/careers", label: "Careers", description: "Small team. High autonomy. Real ownership.", icon: <Briefcase className="h-4 w-4" /> },
    ],
  },
];

function AnnouncementBar() {
  return (
    <Link
      to="/products"
      className="group flex items-center justify-center gap-2 bg-[#0a0a0b] px-4 py-2 text-center text-[12px] text-white/80 transition-colors hover:text-white"
    >
      <span>
        Introducing <span className="font-semibold text-white">Goom Verify</span>
        <span className="hidden sm:inline"> — payments verified at the table, reconciled every night</span>
      </span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // Close the mobile menu on route change.
  useEffect(() => router.subscribe("onBeforeLoad", () => setOpen(false)), [router]);

  // The menu only exists below lg: close it if the window grows past that,
  // so the scroll lock below can't outlive the hidden panel.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className={`${CONTAINER} flex h-16 items-center gap-6`}>
          <Link to="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
            <LogoMark className="block h-7 w-auto sm:hidden" />
            <Wordmark className="hidden h-[20px] w-auto sm:block" />
          </Link>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 pl-4 text-[13px] text-foreground/75 lg:flex">
            <Link to="/products" className="transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              Products
            </Link>
            <MegaMenu
              label="Services"
              to="/services"
              sections={[{ heading: "Studio", items: services }]}
              feature={{
                eyebrow: "Our methodology",
                title: "Measure twice. Build once.",
                body: "How we ship complex systems with unblocked velocity.",
                to: "/process",
                cta: "Read our process",
              }}
            />
            <MegaMenu
              label="Company"
              to="/about"
              sections={[{ heading: "Company", items: company }]}
              feature={{
                eyebrow: "Now hiring",
                title: "Build with people who ship.",
                body: "Small team. High autonomy. Real ownership.",
                to: "/careers",
                cta: "See open roles",
              }}
            />
            <Link to="/careers" className="transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              Careers
            </Link>
          </nav>

          {/* Right controls */}
          <div className="ml-auto flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            <Link to="/contact" className="hidden label-caps text-foreground/80 transition-colors hover:text-foreground md:inline">
              Contact
            </Link>
            <Btn to="/contact" className="hidden sm:inline-flex">
              Start a project
            </Btn>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-[3px] border border-border lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* ── Mobile panel ─────────────────────────────────────────────── */}
        <div
          inert={!open}
          className={`absolute inset-x-0 top-full border-b border-border bg-background transition-all duration-300 lg:hidden ${
            open ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-1 opacity-0"
          }`}
        >
          <div className={`${CONTAINER} no-scrollbar flex max-h-[78vh] flex-col gap-5 overflow-y-auto py-4 pb-6`}>
            {mobileSections.map((section) => (
              <div key={section.heading}>
                <div className="mb-2 px-1 label-caps text-[10px] text-muted-foreground">{section.heading}</div>
                <div className="grid grid-cols-1 gap-1">
                  {section.items.map((item) => (
                    <Link
                      key={item.to + item.label}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-3 rounded-[4px] px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-border bg-background">
                        {item.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium leading-tight">{item.label}</span>
                        <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{item.description}</span>
                      </span>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <Btn to="/contact" lead className="w-full">
              Start a project
            </Btn>
          </div>
        </div>
      </header>

      {/* Backdrop behind the mobile panel */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />
    </>
  );
}
