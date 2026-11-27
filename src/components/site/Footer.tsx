import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SocialRow } from "./Socials";
import { FullLogo } from "./Brand";
import { goomVerify } from "@/lib/products";
import { CONTAINER } from "./layout";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-[#0a0a0b] text-white">

      <div className={`${CONTAINER} relative py-16 sm:py-20`}>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link to="/" className="inline-block">
              <FullLogo tone="white" className="h-7 w-auto" />
            </Link>

            <p className="mt-5 text-sm text-white/60 max-w-sm leading-relaxed">
              A small software engineering studio and product company in Addis Ababa. We take on the hard parts and stay until they run quietly.
            </p>
            <div className="mt-6">
              <SocialRow
                tone="dark"
                size="md"
                links={{
                  twitter: "goomet",
                  github: "goom",
                  linkedin: "company/goom",
                  site: "mailto:hello@goom.et",
                }}
              />
            </div>
          </div>

          <FooterCol
            title="Products"
            links={[
              { label: "Overview", to: "/products" },
              { label: goomVerify.name, href: goomVerify.links.site },
              { label: "Goom Verify support", href: goomVerify.links.support },
            ]}
          />
          <FooterCol
            title="Studio"
            links={[
              { label: "Services", to: "/services" },
              { label: "Capabilities", to: "/capabilities" },
              { label: "Process", to: "/process" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { label: "Team", to: "/team" },
              { label: "Careers", to: "/careers" },
              { label: "Contact", to: "/contact" },
            ]}
          />

          <FooterCol
            title="About"
            links={[
              { label: "Overview", to: "/about" },
              { label: "Story", to: "/about/story" },
              { label: "Values", to: "/about/values" },
              { label: "Manifesto", to: "/about/manifesto" },
            ]}
          />
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between label-caps text-[10.5px] text-white/45">
          <div>© {new Date().getFullYear()} Goom. All rights reserved.</div>
          <div>ENGINEERING STUDIO & PRODUCT COMPANY · ADDIS ABABA</div>

        </div>
      </div>
    </footer>
  );
}

type FooterLink = { label: string; to?: string; href?: string };

function FooterCol({ title, links }: { title: string; links: FooterLink[] }) {
  const cls =
    "group text-sm text-white/75 hover:text-white transition-colors inline-flex items-center gap-1.5";
  const dash = <span className="h-px w-0 bg-[var(--blue)] transition-all duration-300 group-hover:w-3" />;
  return (
    <div>
      <div className="label-caps text-[10.5px] text-white/45">{title}</div>
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={(l.to ?? l.href) + l.label}>
            {l.to ? (
              <Link to={l.to} className={cls}>
                {dash}
                {l.label}
              </Link>
            ) : (
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {dash}
                {l.label}
                <ArrowUpRight className="h-3 w-3 opacity-50" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
