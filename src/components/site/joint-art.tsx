import type { GasketStyle, PipeFinish } from "@/lib/joints";

/* ------------------------------------------------------------------ */
/* Shared drawing kit for the "where it fits" diagrams. Everything is  */
/* drawn in one 1200 × 470 space; round sections are ellipses squashed */
/* by E for a slight three-quarter view.                              */
/* ------------------------------------------------------------------ */

export const W = 1200;
export const H = 470;
export const CY = 238;
export const E = 0.3;

export const ell = (cx: number, cy: number, ry: number, rx = ry * E) =>
  `M${cx - rx},${cy}a${rx},${ry} 0 1,0 ${2 * rx},0a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;
export const ring = (cx: number, ro: number, ri: number, cy = CY) => ell(cx, cy, ro) + ell(cx, cy, ri);
/** Side silhouette of a cylinder between x1 and x2 (both ends drawn as their far half). */
export const cyl = (x1: number, x2: number, r: number, cy = CY) =>
  `M${x1},${cy - r}L${x2},${cy - r}A${r * E},${r} 0 0 1 ${x2},${cy + r}L${x1},${cy + r}A${r * E},${r} 0 0 1 ${x1},${cy - r}Z`;
/** Frustum from radius r1 at x1 to r2 at x2. */
export const cone = (x1: number, r1: number, x2: number, r2: number, cy = CY) =>
  `M${x1},${cy - r1}L${x2},${cy - r2}A${r2 * E},${r2} 0 0 1 ${x2},${cy + r2}L${x1},${cy + r1}A${r1 * E},${r1} 0 0 1 ${x1},${cy - r1}Z`;
/** Points on the visible face ellipse of radius r, for bolt holes and segments. */
export const around = (cx: number, r: number, n: number, offset = 0, cy = CY) =>
  Array.from({ length: n }, (_, i) => {
    const t = offset + (i / n) * Math.PI * 2;
    return { x: cx + Math.cos(t) * r * E, y: cy + Math.sin(t) * r, t };
  });

export type Stops = [number, string][];
export const FINISH: Record<PipeFinish, { body: Stops; face: Stops; inner: Stops; mark: string }> = {
  ductile: {
    body: [[0, "#3e4d5e"], [0.16, "#6b7d91"], [0.42, "#263240"], [1, "#0a1119"]],
    face: [[0, "#eef1f4"], [1, "#98a3ae"]],
    inner: [[0, "#cfd4d9"], [1, "#7d8791"]],
    mark: "#ffffff",
  },
  steel: {
    body: [[0, "#7f8b98"], [0.18, "#d2d9df"], [0.5, "#66727f"], [1, "#2b333c"]],
    face: [[0, "#f1f3f5"], [1, "#a1aab3"]],
    inner: [[0, "#59636d"], [1, "#272e35"]],
    mark: "#ffffff",
  },
  "pvc-blue": {
    body: [[0, "#2f78c8"], [0.18, "#86bdf0"], [0.48, "#1d5fa8"], [1, "#0c3463"]],
    face: [[0, "#9cc8f2"], [1, "#2c6fb6"]],
    inner: [[0, "#1f5694"], [1, "#0b2a4e"]],
    mark: "#ffffff",
  },
  "pvc-green": {
    body: [[0, "#4f8f3c"], [0.18, "#a5d28c"], [0.48, "#3a7329"], [1, "#183d12"]],
    face: [[0, "#bfe0ac"], [1, "#4b8a37"]],
    inner: [[0, "#2f5f22"], [1, "#132b0d"]],
    mark: "#ffffff",
  },
  "pvc-white": {
    body: [[0, "#e6eaee"], [0.18, "#ffffff"], [0.55, "#ccd3da"], [1, "#8e99a5"]],
    face: [[0, "#ffffff"], [1, "#c9d0d7"]],
    inner: [[0, "#b7c0c9"], [1, "#7c8793"]],
    mark: "#1d2a38",
  },
  "pvc-grey": {
    body: [[0, "#8d98a3"], [0.18, "#c9d0d6"], [0.5, "#717d89"], [1, "#3c4651"]],
    face: [[0, "#dfe4e8"], [1, "#8792a0"]],
    inner: [[0, "#5b6672"], [1, "#2c343d"]],
    mark: "#ffffff",
  },
};
export const RUBBER: Stops = [[0, "#3a4048"], [0.2, "#66707b"], [0.48, "#17191d"], [1, "#040506"]];
export const HEEL: Stops = [[0, "#55606c"], [0.25, "#8592a0"], [0.55, "#2c343c"], [1, "#11161b"]];
export const RED: Stops = [[0, "#c9533c"], [0.22, "#f09078"], [0.55, "#a83722"], [1, "#5d180c"]];
export const METAL: Stops = [[0, "#9aa4ae"], [0.3, "#eef1f4"], [0.6, "#7d8893"], [1, "#3b444d"]];
export const PAINT: Stops = [[0, "#c2410c"], [0.25, "#fb8a4c"], [0.6, "#c2410c"], [1, "#7c2d12"]];

/* ------------------------------------------------------------------ */

export type Ids = (name: string) => string;
export type Fill = (name: string) => string;

export function Grad({ id, stops, horizontal = false }: { id: string; stops: Stops; horizontal?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={horizontal ? 1 : 0} y2={horizontal ? 0 : 1}>
      {stops.map(([o, c]) => (
        <stop key={o} offset={o} stopColor={c} />
      ))}
    </linearGradient>
  );
}

export const OUTLINE = { stroke: "#0b1a2a", strokeOpacity: 0.28, strokeWidth: 1.2 } as const;

/** A pipe run with an optional visible end face (the end that faces the viewer's centre). */
export function Pipe({ fill, finish, x1, x2, r, wall, face }: {
  fill: Fill; finish: string; x1: number; x2: number; r: number; wall: number; face?: "left" | "right";
}) {
  const fx = face === "left" ? x1 : x2;
  return (
    <g>
      <path d={cyl(x1, x2, r)} fill={fill(`${finish}-body`)} {...OUTLINE} />
      {face && (
        <>
          <path d={ring(fx, r, r - wall)} fillRule="evenodd" fill={fill(`${finish}-face`)} {...OUTLINE} />
          <path d={ell(fx, CY, r - wall)} fill={fill(`${finish}-inner`)} />
          <path d={ell(fx + (face === "left" ? 5 : -5), CY, (r - wall) * 0.82)} fill="#05080c" opacity={0.35} />
        </>
      )}
    </g>
  );
}

/** Painted witness / insertion mark around a spigot. */
export function Mark({ x, r, color }: { x: number; r: number; color: string }) {
  return (
    <path d={`M${x},${CY - r}A${r * E},${r} 0 0 1 ${x},${CY + r}`} fill="none" stroke={color} strokeWidth={3} strokeOpacity={0.85} />
  );
}

/** Push direction arrow drawn above a spigot. */
export function PushArrow({ x, y }: { x: number; y: number }) {
  return (
    <g className="jd-arrow" stroke="#0567ae" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x + 70},${y}H${x}`} />
      <path d={`M${x + 12},${y - 9}L${x},${y}L${x + 12},${y + 9}`} />
    </g>
  );
}

/** The highlighted product: a rubber ring with depth, a lime halo and the chosen profile.
 *  `top` draws it lying flat (seen from above) instead of standing on the pipe axis. */
export function Gasket({ id, fill, cx, ro, ri, w, style, cy = CY, top = false }: {
  id: Ids; fill: Fill; cx: number; ro: number; ri: number; w: number; style: GasketStyle; cy?: number; top?: boolean;
}) {
  const TOP_E = 0.22;
  const rxOf = (r: number) => (top ? r : r * E);
  const ryOf = (r: number) => (top ? r * TOP_E : r);
  const el = (x: number, y: number, r: number) =>
    `M${x - rxOf(r)},${y}a${rxOf(r)},${ryOf(r)} 0 1,0 ${2 * rxOf(r)},0a${rxOf(r)},${ryOf(r)} 0 1,0 ${-2 * rxOf(r)},0Z`;
  const at = (r: number, t: number) => ({ x: cx + Math.cos(t) * rxOf(r), y: cy + Math.sin(t) * ryOf(r) });
  const body = style === "flat-red" ? "red" : "rubber";
  // The back face sits behind the front one: to the left for a standing ring, below for a flat one.
  const bx = top ? cx : cx - w;
  const by = top ? cy + w : cy;
  const mid = ri + (ro - ri) * 0.48;
  const key = `${cx}-${cy}`;
  return (
    <g className="jd-gasket">
      <ellipse
        className="jd-glow"
        cx={(cx + bx) / 2}
        cy={(cy + by) / 2}
        rx={rxOf(ro) + (top ? 60 : w + 40)}
        ry={ryOf(ro) + (top ? 40 : 34)}
        fill={fill("glow")}
      />
      <clipPath id={id(`clip-${key}`)}>
        <path d={el(cx, cy, ri)} />
      </clipPath>
      <mask id={id(`see-${key}`)} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
        <rect width={W} height={H} fill="#fff" />
        {/* What you see through the bore: the overlap of the front and back openings. */}
        <g clipPath={`url(#${id(`clip-${key}`)})`}>
          <path d={el(bx, by, ri)} fill="#000" />
        </g>
      </mask>
      <g mask={`url(#${id(`see-${key}`)})`}>
        <path d={el(bx, by, ro)} fill={fill(body)} {...OUTLINE} />
        {top ? (
          <rect x={cx - ro} y={cy} width={ro * 2} height={w} fill={fill(body)} />
        ) : (
          <rect x={bx} y={cy - ro} width={w} height={ro * 2} fill={fill(body)} />
        )}
        <path d={el(cx, cy, ri)} fill="#0b0d10" />
        {style === "dual" ? (
          <>
            <path d={el(cx, cy, ro) + el(cx, cy, mid)} fillRule="evenodd" fill={fill("heel")} {...OUTLINE} />
            <path d={el(cx, cy, mid) + el(cx, cy, ri)} fillRule="evenodd" fill={fill("rubber")} />
          </>
        ) : (
          <path d={el(cx, cy, ro) + el(cx, cy, ri)} fillRule="evenodd" fill={fill(body)} {...OUTLINE} />
        )}
        <path d={el(cx, cy, (ro + ri) / 2)} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={2} />
        {style === "rieber" && (
          <path d={el(cx, cy, mid)} fill="none" stroke={fill("metal")} strokeWidth={4} strokeDasharray="10 5" />
        )}
        {style === "restrained" &&
          Array.from({ length: 12 }, (_, i) => {
            const p = at(ri + 7, (i / 12) * Math.PI * 2);
            return (
              <rect key={i} x={p.x - 3.5} y={p.y - 6} width={7} height={12} rx={2} fill={fill("metal")} stroke="#1b232b" strokeWidth={0.8} />
            );
          })}
        {style === "flat-red" &&
          Array.from({ length: 8 }, (_, i) => {
            const p = at((ro + ri) / 2 + 8, Math.PI / 8 + (i / 8) * Math.PI * 2);
            return <ellipse key={i} cx={p.x} cy={p.y} rx={rxOf(9) + 1} ry={ryOf(9)} fill="#4a130a" />;
          })}
        {style === "lip" && (
          <>
            <path d={el(cx, cy, ro) + el(cx, cy, ro - (ro - ri) * 0.32)} fillRule="evenodd" fill={fill("metal")} {...OUTLINE} />
            <path d={el(cx, cy, ri + 7)} fill="none" stroke={fill("metal")} strokeWidth={5} strokeDasharray="3 2" />
          </>
        )}
        {style === "c-type" && (
          <path d={el(cx, cy, ri + 6)} fill="none" stroke="#5f6a75" strokeWidth={2} strokeOpacity={0.7} />
        )}
      </g>
      {/* lime outline marks the Parshva part */}
      <path d={el(cx, cy, ro)} fill="none" stroke="#a8c431" strokeWidth={2.5} className="jd-outline" />
    </g>
  );
}

/** Numbered callout with a leader line to the part. */
export function Marker({ n, x, y, toX = x, toY, hot }: { n: number; x: number; y: number; toX?: number; toY: number; hot?: boolean }) {
  return (
    <g className="jd-marker">
      <line x1={x} y1={y} x2={toX} y2={toY} stroke={hot ? "#8aa524" : "#0b1a2a"} strokeOpacity={hot ? 0.9 : 0.35} strokeWidth={1.5} strokeDasharray="3 4" />
      <circle cx={toX} cy={toY} r={3.5} fill={hot ? "#8aa524" : "#0b1a2a"} />
      <g className="jd-badge">
        <circle cx={x} cy={y} r={17} fill={hot ? "#a8c431" : "#0b1a2a"} stroke="#fff" strokeWidth={3} />
        <text x={x} y={y + 5.5} textAnchor="middle" fontSize={16} fontWeight={700} fill={hot ? "#0b1a2a" : "#fff"} fontFamily="ui-sans-serif, system-ui">
          {n}
        </text>
      </g>
    </g>
  );
}

export function Centerline() {
  return <line x1={0} x2={W} y1={CY} y2={CY} stroke="#0567ae" strokeOpacity={0.3} strokeWidth={1.2} strokeDasharray="22 6 4 6" />;
}

export function BoltRow({ fill, x1, x2, ys, nutAt }: { fill: Fill; x1: number; x2: number; ys: number[]; nutAt: number[] }) {
  return (
    <g>
      {ys.map((y) => (
        <g key={y}>
          <rect x={x1} y={y - 4} width={x2 - x1} height={8} rx={3} fill={fill("metal")} stroke="#1b232b" strokeWidth={0.8} />
          {nutAt.map((nx) => (
            <rect key={nx} x={nx - 11} y={y - 14} width={22} height={28} rx={4} fill={fill("nut")} stroke="#0b1a2a" strokeOpacity={0.5} />
          ))}
        </g>
      ))}
    </g>
  );
}

export function Holes({ cx, r, n, offset }: { cx: number; r: number; n: number; offset: number }) {
  return (
    <>
      {around(cx, r, n, offset).map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx={10 * E + 1} ry={10} fill="#0b1219" opacity={0.85} />
      ))}
    </>
  );
}

