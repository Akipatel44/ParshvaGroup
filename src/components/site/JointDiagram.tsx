"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Joint, JointKind, PipeFinish } from "@/lib/joints";
import {
  BoltRow, CY, Centerline, E, FINISH, type Fill, Gasket, Grad, H, HEEL, Holes, type Ids, METAL, Mark, Marker, OUTLINE, PAINT, Pipe, PushArrow, RED, RUBBER, W, around, cone, cyl, ell, ring,
  type Stops,
} from "./joint-art";
import { SCENES, SCENE_CROP } from "./joint-scenes";

const PIPE_KINDS = new Set<JointKind>(["push-on", "mj", "flange", "grooved", "pvc-bell", "cooker"]);

/** On phones each drawing is framed tighter (x range of the view box) so parts and markers stay large. */
const PHONE_CROP: Partial<Record<JointKind, [number, number]>> = {
  "push-on": [250, 1010],
  mj: [270, 1010],
  flange: [300, 900],
  grooved: [280, 1000],
  "pvc-bell": [250, 1000],
  cooker: [290, 1040],
};

/* ------------------------------------------------------------------ */
/* Assemblies                                                          */
/* ------------------------------------------------------------------ */

function PushOn({ j, id, fill }: { j: Joint; id: Ids; fill: Fill }) {
  const R = 86, RB = 120, RO = 98;
  const f = j.pipe ?? "ductile";
  return (
    <>
      <g className="jd-left">
        <path d={cyl(-60, 322, R)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cone(322, R, 372, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(372, 500, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={ring(500, RB, RO)} fillRule="evenodd" fill={fill(`${f}-face`)} {...OUTLINE} />
        <path d={ell(500, CY, RO)} fill={fill(`${f}-inner`)} />
        <path d={ell(494, CY, R - 12)} fill="#05080c" opacity={0.45} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={648} ro={110} ri={80} w={24} style={j.gasket ?? "single"} />
      </g>
      <g className="jd-right">
        <Pipe fill={fill} finish={f} x1={800} x2={1260} r={R} wall={12} face="left" />
        <Mark x={905} r={R} color={FINISH[f].mark} />
        <PushArrow x={810} y={CY - R - 24} />
      </g>
      <Marker n={1} x={436} y={48} toY={CY - RB - 4} />
      <Marker n={2} x={636} y={48} toY={CY - 114} hot />
      <Marker n={3} x={950} y={48} toY={CY - R - 4} />
    </>
  );
}

function MJ({ j, id, fill }: { j: Joint; id: Ids; fill: Fill }) {
  const R = 86, RB = 112, RF = 150;
  const mating = j.mating ?? j.pipe ?? "ductile";
  const RS = j.mating ? 72 : R;
  const f = j.pipe ?? "ductile";
  return (
    <>
      <g className="jd-left">
        <path d={cyl(-60, 296, R)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cone(296, R, 338, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(338, 430, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(430, 458, RF)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={ring(458, RF, 98)} fillRule="evenodd" fill={fill(`${f}-face`)} {...OUTLINE} />
        <Holes cx={458} r={128} n={6} offset={Math.PI / 6} />
        <path d={ell(458, CY, 98)} fill={fill(`${f}-inner`)} />
        <path d={ell(452, CY, R - 12)} fill="#05080c" opacity={0.45} />
      </g>
      <g className="jd-bolts">
        <BoltRow fill={fill} x1={440} x2={808} ys={[CY - 128, CY + 128]} nutAt={[790]} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={600} ro={104} ri={RS - 8} w={22} style={j.gasket ?? "single"} />
      </g>
      <g className="jd-gland">
        <path d={cyl(712, 742, RF)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={ring(712, RF, RS + 8)} fillRule="evenodd" fill={fill("ductile-face")} {...OUTLINE} />
        <Holes cx={712} r={128} n={6} offset={Math.PI / 6} />
        <path d={ell(712, CY, RS + 8)} fill="#0b1219" opacity={0.5} />
      </g>
      <g className="jd-right">
        <Pipe fill={fill} finish={mating} x1={880} x2={1260} r={RS} wall={j.mating ? 7 : 12} face="left" />
        <Mark x={975} r={RS} color={FINISH[mating].mark} />
      </g>
      <Marker n={1} x={444} y={46} toY={CY - RF - 4} />
      <Marker n={2} x={578} y={46} toY={CY - 108} hot />
      <Marker n={3} x={736} y={46} toY={CY - RF - 4} />
      <Marker n={4} x={960} y={46} toY={CY - RS - 4} />
    </>
  );
}

function Flange({ j, id, fill }: { j: Joint; id: Ids; fill: Fill }) {
  const R = 78, RF = 148;
  const f = j.pipe ?? "ductile";
  return (
    <>
      <g className="jd-bolts">
        <BoltRow fill={fill} x1={392} x2={812} ys={[CY - 122, CY + 122]} nutAt={[404, 800]} />
      </g>
      <g className="jd-left">
        <path d={cyl(-60, 424, R)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(424, 456, RF)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={ring(456, RF, R - 10)} fillRule="evenodd" fill={fill(`${f}-face`)} {...OUTLINE} />
        <Holes cx={456} r={122} n={8} offset={Math.PI / 8} />
        <path d={ell(456, CY, R - 10)} fill={fill(`${f}-inner`)} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={608} ro={RF} ri={R - 6} w={10} style={j.gasket ?? "single"} />
      </g>
      <g className="jd-right">
        <path d={cyl(744, 776, RF)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(776, 1260, R)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={ring(744, RF, R - 10)} fillRule="evenodd" fill={fill(`${f}-face`)} {...OUTLINE} />
        <Holes cx={744} r={122} n={8} offset={Math.PI / 8} />
        <path d={ell(744, CY, R - 10)} fill={fill(`${f}-inner`)} />
      </g>
      <Marker n={1} x={440} y={46} toY={CY - RF - 4} />
      <Marker n={2} x={604} y={46} toY={CY - RF - 4} hot />
      <Marker n={3} x={760} y={46} toY={CY - RF - 4} />
    </>
  );
}

function Housing({ fill, y, flip }: { fill: Fill; y: number; flip?: boolean }) {
  // Side view of one coupling half: a curved shell with keys that drop into the pipe grooves.
  const s = flip ? -1 : 1;
  const top = y;
  const d = `M520,${top + 34 * s}
    Q520,${top} 548,${top} L672,${top} Q700,${top} 700,${top + 34 * s}
    L700,${top + 48 * s} L684,${top + 48 * s} L684,${top + 38 * s} L536,${top + 38 * s} L536,${top + 48 * s} L520,${top + 48 * s} Z`;
  return (
    <g>
      <path d={d} fill={fill("paint")} stroke="#0b1a2a" strokeOpacity={0.4} strokeWidth={1.2} />
      <rect x={596} y={flip ? top - 66 : top + 34} width={28} height={32} rx={5} fill={fill("paint")} stroke="#0b1a2a" strokeOpacity={0.35} />
      <rect x={604} y={flip ? top - 76 : top + 56} width={12} height={20} rx={2} fill={fill("metal")} />
    </g>
  );
}

function Grooved({ j, id, fill }: { j: Joint; id: Ids; fill: Fill }) {
  const R = 84;
  const f = j.pipe ?? "ductile";
  return (
    <>
      <g className="jd-left">
        <Pipe fill={fill} finish={f} x1={-60} x2={518} r={R} wall={9} face="right" />
        <path d={cyl(482, 496, R)} fill="#141a20" opacity={0.55} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={624} ro={98} ri={78} w={40} style={j.gasket ?? "single"} />
      </g>
      <g className="jd-right">
        <Pipe fill={fill} finish={f} x1={700} x2={1260} r={R} wall={9} face="left" />
        <path d={cyl(724, 738, R)} fill="#141a20" opacity={0.55} />
      </g>
      <g className="jd-up">
        <Housing fill={fill} y={22} />
      </g>
      <g className="jd-down">
        <Housing fill={fill} y={H - 22} flip />
      </g>
      <Marker n={1} x={330} y={64} toY={CY - R - 4} />
      <Marker n={2} x={604} y={CY} toX={604} toY={CY} hot />
      <Marker n={3} x={760} y={44} toX={702} toY={52} />
      <Marker n={4} x={950} y={64} toY={CY - R - 4} />
    </>
  );
}

function PvcBell({ j, id, fill }: { j: Joint; id: Ids; fill: Fill }) {
  const R = 80, RB = 96, RR = 107;
  const f = j.pipe ?? "ductile";
  return (
    <>
      <g className="jd-left">
        <path d={cyl(-60, 296, R)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cone(296, R, 356, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(356, 420, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cone(420, RB, 436, RR)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(436, 470, RR)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cone(470, RR, 486, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={cyl(486, 520, RB)} fill={fill(`${f}-body`)} {...OUTLINE} />
        <path d={ring(520, RB, RB - 7)} fillRule="evenodd" fill={fill(`${f}-face`)} {...OUTLINE} />
        <path d={ell(520, CY, RB - 7)} fill={fill(`${f}-inner`)} />
        <path d={ell(514, CY, R - 7)} fill="#05080c" opacity={0.4} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={652} ro={98} ri={74} w={22} style={j.gasket ?? "single"} />
      </g>
      <g className="jd-right">
        <Pipe fill={fill} finish={f} x1={796} x2={1260} r={R} wall={7} face="left" />
        <path d={ell(796, CY, R - 2)} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2} />
        <Mark x={900} r={R} color={FINISH[f].mark} />
        <PushArrow x={806} y={CY - R - 24} />
      </g>
      <Marker n={1} x={453} y={48} toY={CY - RR - 4} />
      <Marker n={2} x={640} y={48} toY={CY - 102} hot />
      <Marker n={3} x={950} y={48} toY={CY - R - 4} />
    </>
  );
}

function Cooker({ j, id, fill }: { j: Joint; id: Ids; fill: Fill }) {
  const e = 0.22;
  const el = (cx: number, cy: number, rx: number) => `M${cx - rx},${cy}a${rx},${rx * e} 0 1,0 ${2 * rx},0a${rx},${rx * e} 0 1,0 ${-2 * rx},0Z`;
  const cx = 600;
  const LID = 104, GASKET = 214, RIM = 306, BASE = 404;
  return (
    <>
      <g className="jd-up">
        <rect x={690} y={LID - 20} width={300} height={24} rx={12} fill={fill("bakelite")} />
        <path d={`M${cx - 192},${LID + 10} a192,${192 * e} 0 0,0 384,0 l0,-8 a192,${192 * e} 0 0,0 -384,0Z`} fill={fill("alu-h")} {...OUTLINE} />
        <path d={el(cx, LID, 176)} fill={fill("alu-top")} {...OUTLINE} />
        <rect x={cx - 11} y={LID - 48} width={22} height={44} rx={4} fill={fill("alu-h")} />
        <ellipse cx={cx} cy={LID - 50} rx={22} ry={9} fill={fill("bakelite")} />
        <ellipse cx={cx} cy={LID - 54} rx={14} ry={6} fill="#2a3038" />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={cx} ro={176} ri={154} w={12} style={j.gasket ?? "single"} cy={GASKET} top />
      </g>
      <g className="jd-down">
        <rect x={780} y={RIM + 12} width={240} height={24} rx={12} fill={fill("bakelite")} />
        <path d={`M${cx - 186},${RIM} L${cx - 186},${BASE} a186,${186 * e} 0 0,0 372,0 L${cx + 186},${RIM}Z`} fill={fill("alu-h")} {...OUTLINE} />
        <path d={el(cx, RIM, 186) + el(cx, RIM, 176)} fillRule="evenodd" fill={fill("alu-top")} {...OUTLINE} />
        <path d={el(cx, RIM, 176)} fill="#1c232b" />
      </g>
      <Marker n={1} x={330} y={LID + 4} toX={402} toY={LID + 4} />
      <Marker n={2} x={330} y={GASKET} toX={420} toY={GASKET} hot />
      <Marker n={3} x={330} y={RIM + 50} toX={412} toY={RIM + 50} />
    </>
  );
}

/* ------------------------------------------------------------------ */

export function JointDiagram({ joint }: { joint: Joint }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id: Ids = (name) => `jd${raw}-${name}`;
  const fill: Fill = (name) => `url(#${id(name)})`;
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cooker = joint.kind === "cooker";
  const pipes = new Set<PipeFinish>([joint.pipe ?? "steel", ...(joint.mating ? [joint.mating] : []), "ductile", "steel"]);
  let drawing: ReactNode;
  switch (joint.kind) {
    case "push-on": drawing = <PushOn j={joint} id={id} fill={fill} />; break;
    case "mj": drawing = <MJ j={joint} id={id} fill={fill} />; break;
    case "flange": drawing = <Flange j={joint} id={id} fill={fill} />; break;
    case "grooved": drawing = <Grooved j={joint} id={id} fill={fill} />; break;
    case "pvc-bell": drawing = <PvcBell j={joint} id={id} fill={fill} />; break;
    case "cooker": drawing = <Cooker j={joint} id={id} fill={fill} />; break;
    default: {
      const Scene = SCENES[joint.kind];
      drawing = <Scene j={joint} id={id} fill={fill} />;
    }
  }
  const pipeJoint = PIPE_KINDS.has(joint.kind);

  const [x0, x1] = phone ? (PHONE_CROP[joint.kind] ?? SCENE_CROP[joint.kind] ?? [240, 1010]) : [0, W];

  return (
    <div ref={ref} data-shown={shown} className={cn("jd relative", cooker && "jd-cooker")}>
      <svg
        viewBox={`${x0} 0 ${x1 - x0} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`${joint.title}: drawing showing where the product fits`}
        className="block h-auto w-full"
        style={{ aspectRatio: `${x1 - x0} / ${H}` }}
      >
        <defs>
          {[...pipes].map((p) => (
            <g key={p}>
              <Grad id={id(`${p}-body`)} stops={FINISH[p].body} />
              <Grad id={id(`${p}-face`)} stops={FINISH[p].face} horizontal />
              <Grad id={id(`${p}-inner`)} stops={FINISH[p].inner} />
            </g>
          ))}
          <Grad id={id("rubber")} stops={RUBBER} />
          <Grad id={id("heel")} stops={HEEL} />
          <Grad id={id("red")} stops={RED} />
          <Grad id={id("metal")} stops={METAL} />
          <Grad id={id("nut")} stops={METAL} />
          <Grad id={id("paint")} stops={PAINT} />
          <Grad id={id("bakelite")} stops={[[0, "#3b4148"], [0.3, "#6a737d"], [1, "#0b0d10"]]} />
          <Grad id={id("alu-h")} stops={[[0, "#7c8792"], [0.3, "#eef2f5"], [0.55, "#aab4bd"], [1, "#56616c"]]} horizontal />
          <Grad id={id("alu-top")} stops={[[0, "#f6f8fa"], [1, "#b5bec7"]]} />
          <Grad id={id("concrete")} stops={[[0, "#dde1e5"], [1, "#aab2ba"]]} />
          <Grad id={id("glass")} stops={[[0, "#e6f4fc"], [0.5, "#bfe0f3"], [1, "#94c6e3"]]} />
          <Grad id={id("machine")} stops={[[0, "#2f74bd"], [0.22, "#5b9ad8"], [0.6, "#1d528c"], [1, "#0e2e54"]]} />
          <Grad id={id("rubber-h")} stops={RUBBER} horizontal />
          <Grad id={id("metal-h")} stops={METAL} horizontal />
          <pattern id={id("hatch")} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="14" height="14" fill="#c9cfd5" />
            <line x1="0" y1="0" x2="0" y2="14" stroke="#9aa3ac" strokeWidth="3" />
          </pattern>
          <radialGradient id={id("glow")}>
            <stop offset="0" stopColor="#c6dd5a" stopOpacity={0.55} />
            <stop offset="0.6" stopColor="#a8c431" stopOpacity={0.18} />
            <stop offset="1" stopColor="#a8c431" stopOpacity={0} />
          </radialGradient>
        </defs>
        {pipeJoint && !cooker && <Centerline />}
        {drawing}
      </svg>
    </div>
  );
}
