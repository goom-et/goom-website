import { Check } from "lucide-react";
import { Btn } from "../site/Btn";
import { Mosaic } from "../site/Mosaic";
import { GoomVerifyLogo, GoomVerifyMark } from "./GoomVerifyMark";
import { AlreadyUsedCard, BankStack, FoundAtBankChip, ReconciledCard, VerifiedCard } from "./VerifyCards";
import { goomVerify } from "@/lib/products";

/**
 * Goom Verify in one block: a short overview on the left, the product's
 * own interface on the blue mosaic on the right. Details live on the
 * product's website, which every button here links to.
 */
export function GoomVerifyOverview({ secondary }: { secondary?: { label: string; to: string } }) {
  return (
    <article className="grid overflow-hidden rounded-[6px] border border-border bg-card lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <GoomVerifyLogo />
          <span className="rounded-[3px] bg-[var(--blue)] px-1.5 py-0.5 label-caps text-[9.5px] text-white">
            {goomVerify.badge}
          </span>
        </div>
        <p className="mt-2 label-caps text-[10px] text-muted-foreground">{goomVerify.category}</p>

        <h3 className="mt-7 text-display text-3xl sm:text-4xl">
          {goomVerify.headline[0]} <span className="text-muted-foreground">{goomVerify.headline[1]}</span>
        </h3>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">{goomVerify.summary}</p>

        <ul className="mt-7 space-y-3">
          {goomVerify.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[3px] bg-foreground text-background">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex items-center gap-3">
          <BankStack ring="var(--card)" size="sm" />
          <span className="text-xs text-muted-foreground">telebirr, CBE, CBE Birr, Dashen, Abyssinia and M-Pesa</span>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
          <Btn href={goomVerify.links.site} lead>
            Visit Goom Verify
          </Btn>
          {secondary ? (
            <Btn to={secondary.to} variant="outline">
              {secondary.label}
            </Btn>
          ) : (
            <Btn href={goomVerify.links.signup} variant="outline">
              Start free trial
            </Btn>
          )}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{goomVerify.trial}</p>
      </div>

      <a
        href={goomVerify.links.site}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the Goom Verify website"
        className="group relative block min-h-[420px] overflow-hidden border-t border-border lg:border-l lg:border-t-0"
      >
        <Mosaic cols={22} rows={20} seed={23} glow={[0.5, 0.5]} />
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-20 w-20 place-items-center rounded-[10px] bg-white shadow-[0_24px_60px_-20px_rgba(10,25,120,0.6)] transition-transform duration-500 group-hover:scale-105">
            <GoomVerifyMark onWhite className="h-11" />
          </span>
        </div>
        <div className="absolute left-[6%] top-[8%] animate-bob">
          <VerifiedCard />
        </div>
        <div className="absolute right-[5%] top-[13%] hidden animate-bob sm:block" style={{ animationDelay: "-2s" }}>
          <FoundAtBankChip />
        </div>
        <div className="absolute bottom-[9%] left-[7%] hidden animate-bob sm:block" style={{ animationDelay: "-3.5s" }}>
          <AlreadyUsedCard />
        </div>
        <div className="absolute bottom-[7%] right-[5%] animate-bob" style={{ animationDelay: "-5s" }}>
          <ReconciledCard />
        </div>
      </a>
    </article>
  );
}
