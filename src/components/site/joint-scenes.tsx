import type { ReactNode } from "react";
import type { Joint, JointKind, SceneKind } from "@/lib/joints";
import { BoltRow, CY, Centerline, Gasket, Holes, Marker, OUTLINE, cone, cyl, ell, ring, type Fill, type Ids } from "./joint-art";

/* ------------------------------------------------------------------ */
/* Application scenes: where products that are not pipe gaskets are    */
/* used. Same 1200 × 470 space, palette and markers as the pipe        */
/* drawings; the Parshva part is outlined in lime and glows.          */
/* ------------------------------------------------------------------ */

type SceneProps = { j: Joint; id: Ids; fill: Fill };

const HOT = { stroke: "#a8c431", strokeWidth: 2.5, strokeLinejoin: "round" } as const;

function Glow({ fill, cx, cy, rx, ry }: { fill: Fill; cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse className="jd-glow" cx={cx} cy={cy} rx={rx} ry={ry} fill={fill("glow")} />;
}

function Floor({ fill, x1, x2, y }: { fill: Fill; x1: number; x2: number; y: number }) {
  return (
    <g>
      <rect x={x1} y={y} width={x2 - x1} height={470 - y} fill={fill("hatch")} />
      <line x1={x1} x2={x2} y1={y} y2={y} stroke="#6b7682" strokeWidth={2} />
    </g>
  );
}

/** Small motion arrow. */
function Arrow({ x1, x2, y, color = "#0567ae" }: { x1: number; x2: number; y: number; color?: string }) {
  const dir = Math.sign(x2 - x1);
  return (
    <g className="jd-arrow" stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x1},${y}H${x2}`} />
      <path d={`M${x2 - 12 * dir},${y - 9}L${x2},${y}L${x2 - 12 * dir},${y + 9}`} />
    </g>
  );
}

/** Oblique face of a box: a rectangle seen at an angle (depth runs up and to the right). */
const face = (x: number, y0: number, y1: number, d: number) =>
  `M${x},${y0}L${x + d * 0.35},${y0 - d * 0.2}L${x + d * 0.35},${y1 - d * 0.2}L${x},${y1}Z`;

/* ------------------------------------------------------------------ */

function ElevatorMount({ fill }: SceneProps) {
  const pad = (x: number) => (
    <g key={x}>
      <rect x={x} y={322} width={80} height={8} rx={2} fill={fill("metal")} {...OUTLINE} />
      <path d={`M${x + 4},330 Q${x - 4},342 ${x + 4},354 L${x + 76},354 Q${x + 84},342 ${x + 76},330 Z`} fill={fill("rubber")} {...HOT} />
      <rect x={x} y={354} width={80} height={8} rx={2} fill={fill("metal")} {...OUTLINE} />
    </g>
  );
  return (
    <>
      <g className="jd-down">
        <Floor fill={fill} x1={140} x2={1060} y={410} />
        {[688, 700, 882, 894].map((x) => (
          <line key={x} x1={x} x2={x} y1={300} y2={470} stroke="#4b5560" strokeWidth={3} />
        ))}
        <rect x={290} y={362} width={620} height={36} rx={3} fill={fill("steel-body")} {...OUTLINE} />
        <line x1={290} x2={910} y1={368} y2={368} stroke="#fff" strokeOpacity={0.35} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={410} cy={342} rx={90} ry={44} />
        <Glow fill={fill} cx={790} cy={342} rx={90} ry={44} />
        {pad(370)}
        {pad(750)}
      </g>
      <g className="jd-up">
        {[688, 700, 882, 894].map((x) => (
          <line key={x} x1={x} x2={x} y1={200} y2={300} stroke="#4b5560" strokeWidth={3} />
        ))}
        <rect x={340} y={282} width={540} height={18} rx={3} fill={fill("ductile-body")} {...OUTLINE} />
        <rect x={360} y={140} width={330} height={142} rx={18} fill={fill("machine")} {...OUTLINE} />
        {[180, 205, 230, 255].map((y) => (
          <line key={y} x1={380} x2={670} y1={y} y2={y} stroke="#0b1a2a" strokeOpacity={0.25} strokeWidth={2} />
        ))}
        <rect x={690} y={168} width={40} height={108} rx={6} fill={fill("ductile-body")} {...OUTLINE} />
        <circle cx={790} cy={200} r={98} fill={fill("metal")} {...OUTLINE} />
        {[86, 76, 66].map((r) => (
          <circle key={r} cx={790} cy={200} r={r} fill="none" stroke="#38424c" strokeOpacity={0.55} strokeWidth={2} />
        ))}
        <circle cx={790} cy={200} r={24} fill={fill("ductile-body")} />
      </g>
      <Marker n={1} x={240} y={200} toX={360} toY={200} />
      <Marker n={2} x={240} y={342} toX={366} toY={342} hot />
      <Marker n={3} x={240} y={384} toX={290} toY={384} />
    </>
  );
}

function GuideShoe({ fill }: SceneProps) {
  // Plan section through a T-section guide rail and the shoe that runs on it.
  const U = (x0: number, x1: number, y0: number, ix0: number, ix1: number, iy: number, y1: number) =>
    `M${x0},${y1}V${y0 + 12}Q${x0},${y0} ${x0 + 12},${y0}H${x1 - 12}Q${x1},${y0} ${x1},${y0 + 12}V${y1}Z M${ix0},${y1}V${iy}H${ix1}V${y1}Z`;
  return (
    <>
      <g className="jd-up">
        <rect x={400} y={8} width={400} height={32} rx={4} fill={fill("machine")} {...OUTLINE} />
        <rect x={450} y={40} width={300} height={18} rx={3} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={U(500, 700, 58, 540, 660, 96, 230)} fillRule="evenodd" fill={fill("ductile-body")} {...OUTLINE} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={600} cy={220} rx={120} ry={95} />
        <path d={U(540, 660, 150, 572, 628, 172, 292)} fillRule="evenodd" fill={fill("rubber")} {...HOT} />
      </g>
      <g className="jd-down">
        <path d="M572,392V246Q572,232 586,232H614Q628,232 628,246V392Z" fill={fill("steel-body")} {...OUTLINE} />
        <rect x={380} y={380} width={440} height={34} rx={4} fill={fill("steel-body")} {...OUTLINE} />
        <rect x={300} y={414} width={600} height={56} fill={fill("hatch")} />
      </g>
      <Marker n={1} x={300} y={120} toX={500} toY={120} />
      <Marker n={2} x={300} y={250} toX={540} toY={250} hot />
      <Marker n={3} x={300} y={340} toX={572} toY={340} />
    </>
  );
}

function BridgeBearing({ fill }: SceneProps) {
  const e = 0.22;
  const disc = (cx: number, top: number, rx: number, h: number) =>
    `M${cx - rx},${top}L${cx - rx},${top + h}A${rx},${rx * e} 0 0,0 ${cx + rx},${top + h}L${cx + rx},${top}A${rx},${rx * e} 0 0,0 ${cx - rx},${top}Z`;
  const top = (cx: number, y: number, rx: number) =>
    `M${cx - rx},${y}a${rx},${rx * e} 0 1,0 ${2 * rx},0a${rx},${rx * e} 0 1,0 ${-2 * rx},0Z`;
  return (
    <>
      <g className="jd-up">
        <rect x={140} y={18} width={920} height={22} fill="#3b434c" />
        <rect x={140} y={40} width={920} height={84} fill={fill("concrete")} {...OUTLINE} />
        <rect x={420} y={124} width={360} height={18} rx={2} fill={fill("metal")} {...OUTLINE} />
        <path d={disc(600, 172, 124, 26)} fill={fill("alu-h")} {...OUTLINE} />
        <path d={top(600, 172, 124)} fill={fill("alu-top")} {...OUTLINE} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={600} cy={262} rx={190} ry={60} />
        <path d={disc(600, 252, 124, 20)} fill={fill("rubber-h")} {...HOT} />
        <path d={top(600, 252, 124)} fill={fill("rubber")} {...HOT} />
      </g>
      <g className="jd-down">
        <rect x={380} y={404} width={440} height={66} fill={fill("concrete")} {...OUTLINE} />
        <rect x={430} y={388} width={340} height={16} rx={2} fill={fill("metal")} {...OUTLINE} />
        <path d={disc(600, 330, 150, 58)} fill={fill("alu-h")} {...OUTLINE} />
        <path d={top(600, 330, 150) + top(600, 330, 128)} fillRule="evenodd" fill={fill("alu-top")} {...OUTLINE} />
        <path d={top(600, 330, 128)} fill="#1c232b" />
      </g>
      <Marker n={1} x={250} y={82} toX={300} toY={82} />
      <Marker n={2} x={250} y={185} toX={476} toY={185} />
      <Marker n={3} x={250} y={262} toX={476} toY={262} hot />
      <Marker n={4} x={250} y={360} toX={450} toY={360} />
    </>
  );
}

function EquipmentCover({ id, fill }: SceneProps) {
  return (
    <>
      <Centerline />
      <g className="jd-bolts">
        <BoltRow fill={fill} x1={384} x2={840} ys={[CY - 152, CY + 152]} nutAt={[396, 826]} />
      </g>
      <g className="jd-left">
        <path d={cyl(-60, 402, 150)} fill={fill("machine")} {...OUTLINE} />
        <path d={cyl(402, 434, 176)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={ring(434, 176, 120)} fillRule="evenodd" fill={fill("ductile-face")} {...OUTLINE} />
        <Holes cx={434} r={152} n={12} offset={Math.PI / 12} />
        <path d={ell(434, CY, 120)} fill="#121a22" />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={600} ro={170} ri={124} w={10} style="single" />
      </g>
      <g className="jd-right">
        <path d={cyl(760, 800, 176)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={cone(800, 150, 880, 96)} fill={fill("machine")} {...OUTLINE} />
        <path d={cyl(880, 960, 40)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={ell(760, CY, 176)} fill={fill("ductile-face")} {...OUTLINE} />
        <Holes cx={760} r={152} n={12} offset={Math.PI / 12} />
      </g>
      <Marker n={1} x={300} y={40} toY={CY - 154} />
      <Marker n={2} x={590} y={40} toY={CY - 174} hot />
      <Marker n={3} x={800} y={40} toY={CY - 180} />
    </>
  );
}

function OvenDoor({ fill }: SceneProps) {
  const y0 = 160, y1 = 420, d = 300;
  const inset = (x: number, k: number) => face(x + k * 0.35 * 0.06, y0 + k, y1 - k, d - k * 2.2);
  return (
    <>
      <g className="jd-left">
        {/* side, top and open front of the oven */}
        <path d={`M200,${y0}H470V${y1}H200Z`} fill={fill("alu-h")} {...OUTLINE} />
        <path d={`M200,${y0}L${200 + d * 0.35},${y0 - d * 0.2}H${470 + d * 0.35}L470,${y0}Z`} fill={fill("alu-top")} {...OUTLINE} />
        <path d={face(470, y0, y1, d)} fill={fill("alu-top")} {...OUTLINE} />
        <path d={inset(470, 26)} fill="#2a1a12" />
        <path d={inset(470, 40)} fill="#f97316" opacity={0.28} />
        <rect x={230} y={y0 + 30} width={200} height={26} rx={4} fill="#1f2730" />
        <circle cx={260} cy={y0 + 43} r={7} fill="#f97316" />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={690} cy={(y0 + y1) / 2 - 30} rx={120} ry={180} />
        <path d={face(626, y0 + 6, y1 - 6, d - 12)} fill="#7f1d1d" opacity={0.6} />
        <path d={face(634, y0 + 6, y1 - 6, d - 12) + inset(634, 20)} fillRule="evenodd" fill={fill("red")} {...HOT} />
      </g>
      <g className="jd-right">
        <path d={face(800, y0, y1, d)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={face(812, y0 + 60, y1 - 90, d - 80)} fill={fill("glass")} opacity={0.85} />
        <rect x={910} y={y0 + 10} width={14} height={150} rx={7} fill={fill("metal-h")} {...OUTLINE} />
      </g>
      <Marker n={1} x={335} y={70} toX={335} toY={y0} />
      <Marker n={2} x={690} y={60} toX={688} toY={y0 - 52} hot />
      <Marker n={3} x={880} y={60} toX={862} toY={y0 - 22} />
    </>
  );
}

function ORing({ id, fill }: SceneProps) {
  return (
    <>
      <Centerline />
      <g className="jd-left">
        <path d={cyl(-60, 500, 80)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={cyl(438, 468, 80)} fill="#0b1219" opacity={0.55} />
        <path d={cone(500, 80, 522, 70)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ell(522, CY, 70)} fill={fill("steel-face")} {...OUTLINE} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={652} ro={86} ri={66} w={16} style="single" />
      </g>
      <g className="jd-right">
        <path d={cyl(790, 1260, 132)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ring(790, 132, 84)} fillRule="evenodd" fill={fill("steel-face")} {...OUTLINE} />
        <path d={ell(790, CY, 84)} fill={fill("steel-inner")} />
        <path d={ell(790, CY, 92)} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
      </g>
      <Marker n={1} x={330} y={60} toY={CY - 84} />
      <Marker n={2} x={640} y={60} toY={CY - 90} hot />
      <Marker n={3} x={960} y={60} toY={CY - 136} />
    </>
  );
}

function GlazingProfile({ fill }: SceneProps) {
  const profile = (x: number, flip: boolean) => {
    const s = flip ? -1 : 1;
    const o = (dx: number) => x + dx * s;
    return `M${o(0)},300 L${o(0)},372 L${o(10)},372 L${o(10)},350 L${o(40)},346 L${o(40)},336 L${o(10)},334 L${o(10)},322 L${o(44)},318 L${o(44)},306 Q${o(22)},292 ${o(0)},300Z`;
  };
  return (
    <>
      <g className="jd-down">
        <path d="M460,290H520V384H680V290H740V430H460Z" fill={fill("alu-h")} {...OUTLINE} />
        <rect x={380} y={430} width={440} height={40} fill={fill("hatch")} />
        <rect x={578} y={378} width={44} height={8} rx={2} fill="#4b5560" />
      </g>
      <g className="jd-up">
        <rect x={584} y={30} width={32} height={348} rx={2} fill={fill("glass")} stroke="#5b8db0" strokeOpacity={0.5} />
        <line x1={592} x2={592} y1={40} y2={360} stroke="#fff" strokeOpacity={0.7} strokeWidth={2} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={600} cy={338} rx={150} ry={70} />
        <path d={profile(520, false)} fill={fill("rubber")} {...HOT} />
        <path d={profile(680, true)} fill={fill("rubber")} {...HOT} />
      </g>
      <Marker n={1} x={330} y={150} toX={584} toY={150} />
      <Marker n={2} x={330} y={330} toX={520} toY={330} hot />
      <Marker n={3} x={330} y={410} toX={460} toY={410} />
    </>
  );
}

function DockBumper({ fill }: SceneProps) {
  return (
    <>
      <g className="jd-down">
        <rect x={0} y={420} width={760} height={50} fill={fill("concrete")} />
        <rect x={760} y={250} width={440} height={220} fill={fill("hatch")} />
        <line x1={760} x2={1200} y1={250} y2={250} stroke="#6b7682" strokeWidth={2} />
        <rect x={860} y={30} width={340} height={220} fill={fill("concrete")} {...OUTLINE} />
        <rect x={900} y={70} width={260} height={180} fill="#4b5560" />
        {[100, 130, 160, 190, 220].map((y) => (
          <line key={y} x1={900} x2={1160} y1={y} y2={y} stroke="#38414a" strokeWidth={2} />
        ))}
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={742} cy={305} rx={50} ry={70} />
        <rect x={722} y={268} width={38} height={76} rx={6} fill={fill("rubber-h")} {...HOT} />
        {[285, 327].map((y) => (
          <circle key={y} cx={741} cy={y} r={4} fill={fill("metal")} />
        ))}
      </g>
      <g className="jd-left">
        <rect x={170} y={90} width={470} height={240} rx={6} fill={fill("alu-top")} {...OUTLINE} />
        {[260, 350, 440, 530].map((x) => (
          <line key={x} x1={x} x2={x} y1={96} y2={324} stroke="#8d99a6" strokeWidth={2} />
        ))}
        <rect x={626} y={90} width={14} height={240} fill={fill("ductile-body")} />
        <rect x={170} y={330} width={470} height={16} fill="#2b333c" />
        <rect x={580} y={346} width={60} height={14} rx={2} fill="#c2410c" />
        {[300, 400].map((x) => (
          <g key={x}>
            <circle cx={x} cy={376} r={44} fill="#16191d" />
            <circle cx={x} cy={376} r={22} fill={fill("metal")} />
          </g>
        ))}
        <Arrow x1={540} x2={640} y={62} />
      </g>
      <Marker n={1} x={400} y={40} toX={400} toY={90} />
      <Marker n={2} x={741} y={196} toX={741} toY={266} hot />
      <Marker n={3} x={1010} y={300} toX={1010} toY={254} />
    </>
  );
}

function SuspensionBush({ id, fill }: SceneProps) {
  return (
    <>
      <Centerline />
      <g className="jd-left">
        <path d={`M120,${CY - 36}L380,${CY - 64}V${CY + 64}L120,${CY + 36}Z`} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={cyl(380, 460, 118)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={ring(460, 118, 94)} fillRule="evenodd" fill={fill("ductile-face")} {...OUTLINE} />
        <path d={ell(460, CY, 94)} fill="#121a22" />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={660} ro={92} ri={46} w={70} style="single" />
      </g>
      <g className="jd-right">
        <path d={cyl(790, 880, 44)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ring(790, 44, 30)} fillRule="evenodd" fill={fill("steel-face")} {...OUTLINE} />
        <path d={ell(790, CY, 30)} fill="#121a22" />
        <path d={cyl(930, 1150, 28)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={cyl(1150, 1190, 46)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={ell(930, CY, 28)} fill={fill("steel-face")} {...OUTLINE} />
      </g>
      <Marker n={1} x={420} y={60} toY={CY - 122} />
      <Marker n={2} x={630} y={60} toY={CY - 96} hot />
      <Marker n={3} x={835} y={60} toY={CY - 48} />
      <Marker n={4} x={1040} y={60} toY={CY - 32} />
    </>
  );
}

function ShaftSeal({ id, fill }: SceneProps) {
  return (
    <>
      <Centerline />
      <g className="jd-left">
        <path d={cyl(-60, 470, 150)} fill={fill("machine")} {...OUTLINE} />
        <path d={ring(470, 150, 100)} fillRule="evenodd" fill={fill("ductile-face")} {...OUTLINE} />
        <path d={ell(470, CY, 100)} fill="#121a22" />
        <path d={ring(462, 70, 66)} fillRule="evenodd" fill={fill("metal")} />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={630} ro={100} ri={62} w={26} style="lip" />
      </g>
      <g className="jd-right">
        <path d={cyl(760, 1260, 66)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ell(760, CY, 66)} fill={fill("steel-face")} {...OUTLINE} />
        <g className="jd-arrow" fill="none" stroke="#0567ae" strokeWidth={2.5} strokeLinecap="round">
          <path d={`M940,${CY - 96} A32,96 0 0 1 940,${CY + 96}`} />
          <path d={`M928,${CY + 86} L940,${CY + 96} L952,${CY + 84}`} />
        </g>
      </g>
      <Marker n={1} x={330} y={40} toY={CY - 154} />
      <Marker n={2} x={616} y={40} toY={CY - 104} hot />
      <Marker n={3} x={1060} y={60} toY={CY - 70} />
    </>
  );
}

function MachineMount({ fill }: SceneProps) {
  const mount = (x: number) => (
    <g key={x}>
      <rect x={x + 26} y={314} width={18} height={18} fill={fill("metal-h")} />
      <rect x={x} y={330} width={70} height={7} rx={2} fill={fill("metal")} {...OUTLINE} />
      <path d={`M${x + 6},337 Q${x - 4},354 ${x + 6},372 L${x + 64},372 Q${x + 74},354 ${x + 64},337 Z`} fill={fill("rubber")} {...HOT} />
      <rect x={x} y={372} width={70} height={7} rx={2} fill={fill("metal")} {...OUTLINE} />
    </g>
  );
  return (
    <>
      <g className="jd-down">
        <Floor fill={fill} x1={180} x2={1020} y={412} />
        <rect x={260} y={379} width={680} height={33} rx={3} fill={fill("steel-body")} {...OUTLINE} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={365} cy={352} rx={80} ry={44} />
        <Glow fill={fill} cx={835} cy={352} rx={80} ry={44} />
        {mount(330)}
        {mount(800)}
      </g>
      <g className="jd-up">
        <rect x={290} y={286} width={620} height={20} rx={3} fill={fill("ductile-body")} {...OUTLINE} />
        <rect x={300} y={136} width={400} height={150} rx={14} fill={fill("machine")} {...OUTLINE} />
        {[330, 380, 430, 480, 530, 580, 630].map((x) => (
          <rect key={x} x={x} y={110} width={30} height={26} rx={4} fill={fill("ductile-body")} />
        ))}
        <rect x={700} y={120} width={200} height={166} rx={8} fill={fill("ductile-body")} {...OUTLINE} />
        {[145, 165, 185, 205, 225, 245, 265].map((y) => (
          <line key={y} x1={716} x2={884} y1={y} y2={y} stroke="#8d99a6" strokeWidth={2} />
        ))}
      </g>
      <Marker n={1} x={220} y={210} toX={300} toY={210} />
      <Marker n={2} x={220} y={352} toX={326} toY={352} hot />
      <Marker n={3} x={220} y={400} toX={260} toY={400} />
    </>
  );
}

function MachinePads({ fill }: SceneProps) {
  const pad = (x: number) => {
    const ribs = Array.from({ length: 10 }, (_, i) => `L${x + i * 10 + 5},384 L${x + i * 10 + 10},390`).join(" ");
    return <path key={x} d={`M${x},410 V390 ${ribs} V410 Z`} fill={fill("rubber")} {...HOT} />;
  };
  return (
    <>
      <g className="jd-down">
        <Floor fill={fill} x1={160} x2={1040} y={410} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={390} cy={398} rx={90} ry={34} />
        <Glow fill={fill} cx={810} cy={398} rx={90} ry={34} />
        {pad(340)}
        {pad(760)}
      </g>
      <g className="jd-up">
        <rect x={350} y={350} width={80} height={26} rx={3} fill={fill("ductile-body")} />
        <rect x={770} y={350} width={80} height={26} rx={3} fill={fill("ductile-body")} />
        <rect x={300} y={240} width={600} height={120} rx={60} fill={fill("machine")} {...OUTLINE} />
        <rect x={380} y={130} width={170} height={110} rx={10} fill={fill("ductile-body")} {...OUTLINE} />
        {[150, 170, 190, 210].map((y) => (
          <line key={y} x1={392} x2={538} y1={y} y2={y} stroke="#8d99a6" strokeWidth={2} />
        ))}
        <rect x={620} y={150} width={200} height={90} rx={30} fill={fill("alu-h")} {...OUTLINE} />
        <g fill="none" stroke="#0567ae" strokeWidth={2} strokeLinecap="round" className="jd-arrow">
          <path d="M360,120 q-10,-12 0,-24" />
          <path d="M344,124 q-14,-18 0,-36" />
          <path d="M570,120 q10,-12 0,-24" />
          <path d="M586,124 q14,-18 0,-36" />
        </g>
      </g>
      <Marker n={1} x={240} y={190} toX={380} toY={190} />
      <Marker n={2} x={240} y={396} toX={338} toY={396} hot />
      <Marker n={3} x={240} y={448} toX={300} toY={448} />
    </>
  );
}

function ExpansionBellows({ fill }: SceneProps) {
  const R = 78, RF = 140;
  return (
    <>
      <Centerline />
      <g className="jd-left">
        <path d={cyl(-60, 400, R)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={cyl(400, 430, RF)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ring(430, RF, R - 8)} fillRule="evenodd" fill={fill("steel-face")} {...OUTLINE} />
        <Holes cx={430} r={114} n={8} offset={Math.PI / 8} />
        <path d={ell(430, CY, R - 8)} fill={fill("steel-inner")} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={610} cy={CY} rx={170} ry={190} />
        <path d={cyl(520, 540, RF)} fill={fill("rubber")} {...HOT} />
        <path d={cone(540, 100, 570, 124)} fill={fill("rubber")} {...HOT} />
        <path d={cone(570, 124, 600, 100)} fill={fill("rubber")} {...HOT} />
        <path d={cone(600, 100, 630, 124)} fill={fill("rubber")} {...HOT} />
        <path d={cone(630, 124, 660, 100)} fill={fill("rubber")} {...HOT} />
        <path d={cyl(660, 680, RF)} fill={fill("rubber")} {...HOT} />
        <path d={ring(520, RF, 88)} fillRule="evenodd" fill={fill("rubber")} {...HOT} />
        <Holes cx={520} r={114} n={8} offset={Math.PI / 8} />
        <path d={ell(520, CY, 88)} fill="#0b0d10" />
        <g className="jd-arrow" stroke="#0567ae" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M560,52H660" />
          <path d="M572,43L560,52L572,61" />
          <path d="M648,43L660,52L648,61" />
        </g>
      </g>
      <g className="jd-right">
        <path d={cyl(790, 820, RF)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={cyl(820, 1260, R)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ring(790, RF, R - 8)} fillRule="evenodd" fill={fill("steel-face")} {...OUTLINE} />
        <Holes cx={790} r={114} n={8} offset={Math.PI / 8} />
        <path d={ell(790, CY, R - 8)} fill={fill("steel-inner")} />
      </g>
      <Marker n={1} x={414} y={40} toY={CY - RF - 4} />
      <Marker n={2} x={720} y={40} toX={672} toY={CY - RF - 4} hot />
      <Marker n={3} x={805} y={40} toX={805} toY={CY - RF - 4} />
    </>
  );
}

function Conveyor({ fill }: SceneProps) {
  const loop = (r: number) => `M240,${250 - r}H960A${r},${r} 0 0 1 960,${250 + r}H240A${r},${r} 0 0 1 240,${250 - r}Z`;
  const rocks = [370, 420, 470, 520, 570, 620, 670, 720, 770, 820];
  return (
    <>
      <g className="jd-down">
        <Floor fill={fill} x1={150} x2={1050} y={440} />
        {[270, 600, 930].map((x) => (
          <rect key={x} x={x - 8} y={344} width={16} height={96} fill={fill("ductile-body")} />
        ))}
        <rect x={200} y={330} width={800} height={14} fill={fill("steel-body")} {...OUTLINE} />
        {[340, 460, 580, 700, 820].map((x) => (
          <g key={x}>
            <circle cx={x} cy={216} r={15} fill={fill("metal")} {...OUTLINE} />
            <circle cx={x} cy={316} r={12} fill={fill("metal")} {...OUTLINE} />
          </g>
        ))}
      </g>
      <g className="jd-mid">
        <path d={loop(58) + loop(48)} fillRule="evenodd" fill={fill("rubber")} {...HOT} />
        {rocks.map((x, i) => (
          <path key={x} d={`M${x - 18},192 Q${x - 14},${172 - (i % 3) * 6} ${x},${170 - (i % 2) * 8} Q${x + 16},${176 - (i % 3) * 4} ${x + 20},192Z`} fill="#8b7765" stroke="#5b4a3c" strokeWidth={1} />
        ))}
      </g>
      <g className="jd-up">
        <circle cx={240} cy={250} r={48} fill={fill("metal")} {...OUTLINE} />
        <circle cx={240} cy={250} r={14} fill={fill("ductile-body")} />
        <circle cx={960} cy={250} r={48} fill={fill("metal")} {...OUTLINE} />
        <circle cx={960} cy={250} r={14} fill={fill("ductile-body")} />
        <rect x={1000} y={300} width={70} height={60} rx={8} fill={fill("machine")} {...OUTLINE} />
        <Arrow x1={540} x2={680} y={130} />
      </g>
      <Marker n={1} x={960} y={110} toX={960} toY={196} />
      <Marker n={2} x={430} y={110} toX={430} toY={188} hot />
      <Marker n={3} x={460} y={400} toX={460} toY={346} />
    </>
  );
}

function ShockBoot({ fill }: SceneProps) {
  // Strut laid along the axis: top mount, piston rod under its dust cover, damper body.
  const folds = [380, 410, 440, 470, 500, 530, 560, 590, 620, 650];
  return (
    <>
      <Centerline />
      <g className="jd-left">
        <path d={cyl(250, 280, 110)} fill={fill("ductile-body")} {...OUTLINE} />
        <path d={ell(280, CY, 110)} fill={fill("ductile-face")} {...OUTLINE} />
        <path d={cyl(200, 250, 16)} fill={fill("steel-body")} />
        <path d={cyl(280, 700, 13)} fill={fill("metal")} {...OUTLINE} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={520} cy={CY} rx={210} ry={100} />
        {folds.map((x, i) => (
          <path key={x} d={cone(x, i % 2 ? 54 : 40, x + 30, i % 2 ? 40 : 54)} fill={fill("rubber")} {...HOT} />
        ))}
        <path d={cyl(350, 380, 40)} fill={fill("rubber")} {...HOT} />
      </g>
      <g className="jd-right">
        <path d={cyl(700, 1080, 58)} fill={fill("machine")} {...OUTLINE} />
        <path d={ell(700, CY, 58)} fill={fill("ductile-face")} {...OUTLINE} />
        <path d={ell(700, CY, 15)} fill="#121a22" />
        <circle cx={1120} cy={CY} r={36} fill="none" stroke={fill("ductile-body")} strokeWidth={16} />
        <rect x={1076} y={CY - 16} width={22} height={32} fill={fill("ductile-body")} />
      </g>
      <Marker n={1} x={265} y={60} toY={CY - 114} />
      <Marker n={2} x={520} y={60} toY={CY - 58} hot />
      <Marker n={3} x={890} y={60} toY={CY - 62} />
    </>
  );
}

function DoorWeatherstrip({ fill }: SceneProps) {
  // Plan section at the closing edge of a door.
  return (
    <>
      <g className="jd-right">
        <rect x={760} y={110} width={260} height={340} fill={fill("hatch")} />
        <path d="M560,150H760V420H610V290H560Z" fill={fill("alu-h")} {...OUTLINE} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={548} cy={256} rx={60} ry={70} />
        <path d="M560,226V286H550Q526,286 526,256Q526,226 550,226Z" fill={fill("rubber")} {...HOT} />
        <path d="M542,240Q534,256 542,272" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
      </g>
      <g className="jd-left">
        <rect x={180} y={222} width={310} height={68} rx={4} fill={fill("machine")} {...OUTLINE} />
        <line x1={190} x2={480} y1={232} y2={232} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
        <Arrow x1={380} x2={470} y={196} />
      </g>
      <Marker n={1} x={300} y={140} toX={300} toY={222} />
      <Marker n={2} x={546} y={90} toX={546} toY={224} hot />
      <Marker n={3} x={690} y={90} toX={690} toY={150} />
    </>
  );
}

function FloorMat({ fill }: SceneProps) {
  const ribs = Array.from({ length: 39 }, (_, i) => `L${250 + i * 10 + 5},386 L${250 + i * 10 + 10},392`).join(" ");
  return (
    <>
      <g className="jd-down">
        <Floor fill={fill} x1={140} x2={1060} y={410} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={445} cy={400} rx={230} ry={36} />
        <path d={`M240,410 L250,392 ${ribs} L650,410 Z`} fill={fill("rubber")} {...HOT} />
      </g>
      <g className="jd-up">
        <rect x={660} y={220} width={360} height={26} rx={3} fill={fill("machine")} {...OUTLINE} />
        <rect x={680} y={246} width={16} height={164} fill={fill("ductile-body")} />
        <rect x={984} y={246} width={16} height={164} fill={fill("ductile-body")} />
        <rect x={700} y={120} width={240} height={100} rx={8} fill={fill("ductile-body")} {...OUTLINE} />
        <rect x={720} y={140} width={90} height={50} rx={4} fill={fill("glass")} />
        <g fill="#94a3b8">
          <circle cx={460} cy={168} r={24} />
          <rect x={428} y={198} width={64} height={120} rx={22} />
          <rect x={432} y={300} width={24} height={92} rx={10} />
          <rect x={464} y={300} width={24} height={92} rx={10} />
          <rect x={486} y={214} width={140} height={20} rx={10} />
        </g>
      </g>
      <Marker n={1} x={850} y={70} toX={850} toY={120} />
      <Marker n={2} x={300} y={320} toX={300} toY={392} hot />
      <Marker n={3} x={1010} y={440} toX={1040} toY={420} />
    </>
  );
}

function MudFlap({ fill }: SceneProps) {
  const drops = [
    [700, 400], [716, 380], [732, 362], [744, 392], [728, 412], [752, 372],
  ];
  return (
    <>
      <g className="jd-left">
        <rect x={60} y={60} width={840} height={190} rx={6} fill={fill("alu-top")} {...OUTLINE} />
        {[160, 260, 360, 460, 560, 660, 760].map((x) => (
          <line key={x} x1={x} x2={x} y1={66} y2={244} stroke="#8d99a6" strokeWidth={2} />
        ))}
        <rect x={60} y={250} width={840} height={26} fill="#2b333c" />
        <path d="M440,276 Q520,236 600,276 Q680,236 760,276" fill="none" stroke="#2b333c" strokeWidth={12} />
        {[520, 680].map((x) => (
          <g key={x}>
            <circle cx={x} cy={376} r={62} fill="#16191d" />
            <circle cx={x} cy={376} r={32} fill={fill("metal")} />
            <circle cx={x} cy={376} r={9} fill="#2b333c" />
          </g>
        ))}
        <Arrow x1={420} x2={300} y={34} />
      </g>
      <g className="jd-mid">
        <Glow fill={fill} cx={786} cy={360} rx={60} ry={100} />
        <rect x={760} y={276} width={52} height={12} fill="#2b333c" />
        <path d="M766,288 L806,270 L806,420 L766,438 Z" fill={fill("rubber-h")} {...HOT} />
        {drops.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={4} fill="#7fa7c9" className="jd-arrow" />
        ))}
      </g>
      <rect x={0} y={438} width={1200} height={32} fill={fill("concrete")} />
      <Marker n={1} x={400} y={150} toX={400} toY={150} />
      <Marker n={2} x={880} y={330} toX={808} toY={330} hot />
      <Marker n={3} x={440} y={400} toX={468} toY={392} />
    </>
  );
}

function SolarTube({ id, fill }: SceneProps) {
  return (
    <>
      <Centerline />
      <g className="jd-left">
        <path d={cyl(-60, 380, 168)} fill={fill("alu-h")} {...OUTLINE} />
        <path d={cyl(380, 440, 70)} fill={fill("steel-body")} {...OUTLINE} />
        <path d={ring(440, 70, 54)} fillRule="evenodd" fill={fill("steel-face")} {...OUTLINE} />
        <path d={ell(440, CY, 54)} fill="#121a22" />
      </g>
      <g className="jd-mid">
        <Gasket id={id} fill={fill} cx={590} ro={66} ri={48} w={30} style="single" />
      </g>
      <g className="jd-right">
        <path d={cyl(720, 1260, 50)} fill={fill("glass")} stroke="#5b8db0" strokeOpacity={0.5} />
        <path d={cyl(730, 1260, 36)} fill="#1e3a5f" opacity={0.85} />
        <path d={ring(720, 50, 38)} fillRule="evenodd" fill={fill("glass")} stroke="#5b8db0" strokeOpacity={0.6} />
        <path d={ell(720, CY, 38)} fill="#0d1f33" />
        <line x1={760} x2={1200} y1={CY - 40} y2={CY - 40} stroke="#fff" strokeOpacity={0.6} strokeWidth={2} />
      </g>
      <Marker n={1} x={300} y={40} toY={CY - 172} />
      <Marker n={2} x={578} y={60} toY={CY - 70} hot />
      <Marker n={3} x={950} y={60} toY={CY - 54} />
    </>
  );
}

export const SCENES: Record<SceneKind, (p: SceneProps) => ReactNode> = {
  "elevator-mount": ElevatorMount,
  "guide-shoe": GuideShoe,
  "bridge-bearing": BridgeBearing,
  "equipment-cover": EquipmentCover,
  "oven-door": OvenDoor,
  "o-ring": ORing,
  "glazing-profile": GlazingProfile,
  "dock-bumper": DockBumper,
  "suspension-bush": SuspensionBush,
  "shaft-seal": ShaftSeal,
  "machine-mount": MachineMount,
  "machine-pads": MachinePads,
  "expansion-bellows": ExpansionBellows,
  conveyor: Conveyor,
  "shock-boot": ShockBoot,
  "door-weatherstrip": DoorWeatherstrip,
  "floor-mat": FloorMat,
  "mud-flap": MudFlap,
  "solar-tube": SolarTube,
};

/** Phone framing (x range) for scenes whose parts sit outside the default window. */
export const SCENE_CROP: Partial<Record<JointKind, [number, number]>> = {
  "elevator-mount": [200, 940],
  "guide-shoe": [260, 860],
  "bridge-bearing": [210, 990],
  "equipment-cover": [250, 1000],
  "oven-door": [180, 960],
  "glazing-profile": [290, 790],
  "dock-bumper": [160, 1060],
  "suspension-bush": [300, 1100],
  "shaft-seal": [280, 1100],
  "machine-mount": [180, 940],
  "machine-pads": [200, 940],
  "expansion-bellows": [300, 920],
  conveyor: [170, 1080],
  "shock-boot": [200, 1010],
  "door-weatherstrip": [170, 1020],
  "floor-mat": [200, 1045],
  "mud-flap": [250, 1000],
  "solar-tube": [260, 1000],
};
