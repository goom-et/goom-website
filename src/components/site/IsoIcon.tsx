import type { LucideIcon } from "lucide-react";

const DEPTH = Array.from({ length: 7 }, (_, i) => `${i + 1}px ${i + 1}px 0 #14239a`).join(", ");

/** A blue tile drawn in isometric view, with an icon printed on top — for dark sections. */
export function IsoIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="grid h-20 w-20 place-items-center" aria-hidden="true">
      <div
        className="grid h-12 w-12 place-items-center rounded-[4px] text-white"
        style={{
          transform: "rotateX(55deg) rotateZ(-45deg)",
          background: "linear-gradient(135deg, #6d85ff 0%, #3553ff 45%, #1b2fd0 100%)",
          boxShadow: `${DEPTH}, 16px 20px 26px rgba(0,0,0,0.5)`,
        }}
      >
        <Icon className="h-5 w-5" strokeWidth={2.25} />
      </div>
    </div>
  );
}
