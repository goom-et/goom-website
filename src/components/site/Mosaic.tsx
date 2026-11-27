import { useMemo } from "react";
import { cn } from "@/lib/utils";

/** Electric blues, deepest first. */
const PALETTE = ["#1b2fd0", "#2440ec", "#3553ff", "#4d69ff", "#6d85ff", "#97a9ff", "#c3ceff", "#e4e9ff"];

/** Small seeded random generator (mulberry32), so server and browser draw the same mosaic. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The blue pixel-mosaic backdrop: square cells in vertical bands of blue,
 * lighter around `glow` (x, y as 0–1 of the panel). It fills its positioned
 * parent and crops to any aspect ratio, so the cells stay square.
 */
export function Mosaic({
  cols = 40,
  rows = 14,
  seed = 7,
  glow = [0.5, 0.55],
  className,
}: {
  cols?: number;
  rows?: number;
  seed?: number;
  glow?: [number, number];
  className?: string;
}) {
  const [gx, gy] = glow;
  const cells = useMemo(() => {
    const rand = seeded(seed);
    const bands = Array.from({ length: cols }, () => rand());
    const smooth = bands.map((b, i) => (b * 2 + (bands[i - 1] ?? b) + (bands[i + 1] ?? b)) / 4);
    const out: { x: number; y: number; fill: string }[] = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const dx = (x + 0.5) / cols - gx;
        const dy = (y + 0.5) / rows - gy;
        const g = Math.max(0, 1 - Math.sqrt(dx * dx * 2.2 + dy * dy * 3.2) * 1.6);
        const v = smooth[x] * 0.5 + rand() * 0.22 + g * 0.75 + (y / rows) * 0.1;
        const i = Math.min(PALETTE.length - 1, Math.max(0, Math.floor(v * PALETTE.length * 0.78)));
        out.push({ x, y, fill: PALETTE[i] });
      }
    }
    return out;
  }, [cols, rows, seed, gx, gy]);

  return (
    <svg
      viewBox={`0 0 ${cols} ${rows}`}
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className={cn("absolute inset-0 h-full w-full", className)}
      aria-hidden="true"
    >
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={1.02} height={1.02} fill={c.fill} />
      ))}
    </svg>
  );
}
