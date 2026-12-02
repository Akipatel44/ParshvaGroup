/* ------------------------------------------------------------------ */
/* "Where it fits": the joint each gasket seals, for the exploded     */
/* diagram on product pages. Keyed by product slug.                   */
/* ------------------------------------------------------------------ */

export type PipeJointKind = "push-on" | "mj" | "flange" | "grooved" | "pvc-bell" | "cooker";

/** Application scenes for products that are not pipe gaskets. */
export type SceneKind =
  | "elevator-mount"
  | "guide-shoe"
  | "bridge-bearing"
  | "equipment-cover"
  | "oven-door"
  | "o-ring"
  | "glazing-profile"
  | "dock-bumper"
  | "suspension-bush"
  | "shaft-seal"
  | "machine-mount"
  | "machine-pads"
  | "expansion-bellows"
  | "conveyor"
  | "shock-boot"
  | "door-weatherstrip"
  | "floor-mat"
  | "mud-flap"
  | "solar-tube";

export type JointKind = PipeJointKind | SceneKind;

/** Pipe finishes the diagram can draw. */
export type PipeFinish = "ductile" | "pvc-blue" | "pvc-green" | "pvc-white" | "pvc-grey" | "steel";

/** How the gasket itself is drawn. */
export type GasketStyle =
  | "single" // one compound
  | "dual" // hard heel + soft bulb
  | "restrained" // with locking segments
  | "rieber" // steel-reinforced
  | "flat-red" // full-face red flange gasket
  | "c-type"
  | "lip"; // metal-cased lip seal with garter spring

export type JointPart = { label: string; detail: string };

export type Joint = {
  kind: JointKind;
  title: string;
  caption: string;
  /** How the drawing is presented; pipe joints are exploded views. */
  view?: "exploded" | "installed" | "section";
  gasket?: GasketStyle;
  /** Pipe on the bell / left side. */
  pipe?: PipeFinish;
  /** Pipe on the spigot / right side, when it differs (transition joints). */
  mating?: PipeFinish;
  /** Numbered parts, left to right (or top to bottom for the cooker). The gasket is marked. */
  parts: (JointPart & { gasket?: boolean })[];
};

const DI_PUSH_PARTS = (gasket: string, detail: string): Joint["parts"] => [
  { label: "Socket (bell) end", detail: "Ductile or cast iron pipe or fitting" },
  { label: gasket, detail, gasket: true },
  { label: "Spigot end", detail: "Chamfered pipe end, pushed home through the gasket" },
];

const PVC_PARTS = (pipe: string, gasket: string, detail: string): Joint["parts"] => [
  { label: "Bell end", detail: `${pipe} with a formed gasket groove` },
  { label: gasket, detail, gasket: true },
  { label: "Spigot end", detail: "Bevelled pipe end with an insertion mark" },
];

export const JOINTS: Record<string, Joint> = {
  "push-on-gasket": {
    kind: "push-on",
    title: "Push-on joint, ductile iron pipe",
    caption:
      "The gasket seats in the groove inside the bell. The chamfered spigot is pushed through it, and the compressed rubber seals the joint without bolts or glands.",
    gasket: "dual",
    pipe: "ductile",
    parts: DI_PUSH_PARTS("Push-On Gasket", "Two-compound ring: firm heel holds the groove, soft bulb seals"),
  },
  "tyton-gasket": {
    kind: "push-on",
    title: "Tyton socket joint, ductile iron pipe",
    caption:
      "The hard heel locks into the socket groove while the soft bulb is compressed by the spigot, sealing water and sewer mains under pressure.",
    gasket: "dual",
    pipe: "ductile",
    parts: DI_PUSH_PARTS("Push-On / Tyton Gasket", "Dual-hardness: hard heel retains, soft bulb seals"),
  },
  "posit-restrained-joint-gasket": {
    kind: "push-on",
    title: "Restrained push-on joint, ductile iron pipe",
    caption:
      "Installed like a push-on gasket, it also restrains the joint against separation under thrust, so fittings hold without external restraints.",
    gasket: "restrained",
    pipe: "ductile",
    parts: DI_PUSH_PARTS("Posit Restrained Joint Gasket", "Sealing ring with locking segments that grip the spigot"),
  },
  "mechanical-joint-gasket": {
    kind: "mj",
    title: "Mechanical joint, ductile iron pipe",
    caption:
      "The gasket slides onto the spigot ahead of the gland. Tightening the T-bolts pulls the gland toward the bell and wedges the gasket into the joint.",
    gasket: "single",
    pipe: "ductile",
    parts: [
      { label: "MJ bell", detail: "Bell with bolting flange on the pipe or fitting" },
      { label: "Mechanical Joint Gasket", detail: "Wedge-section ring compressed into the bell", gasket: true },
      { label: "Gland & T-bolts", detail: "Follower ring that compresses the gasket" },
      { label: "Spigot end", detail: "Plain end of the mating pipe" },
    ],
  },
  "mechanical-transition-gasket": {
    kind: "mj",
    title: "Transition joint, ductile iron to dissimilar pipe",
    caption:
      "Fits an MJ bell to a pipe of a different outside diameter, such as PVC, steel or asbestos cement, so two pipe systems join in one mechanical joint.",
    gasket: "single",
    pipe: "ductile",
    mating: "pvc-blue",
    parts: [
      { label: "MJ bell", detail: "Ductile iron pipe or fitting" },
      { label: "Mechanical Transition Gasket", detail: "Sized for the mating pipe's outside diameter", gasket: true },
      { label: "Gland & T-bolts", detail: "Compress the gasket into the bell" },
      { label: "Dissimilar pipe", detail: "PVC, steel or AC pipe of a different OD" },
    ],
  },
  "flange-gasket": {
    kind: "flange",
    title: "Flanged joint",
    caption:
      "The full-face gasket sits between two flanges, its bolt holes lining up with theirs. Bolting the flanges together compresses it into a leak-tight face seal.",
    gasket: "flat-red",
    pipe: "ductile",
    parts: [
      { label: "Flanged pipe end", detail: "Pipe, valve or fitting flange" },
      { label: "Flange Gasket", detail: "Full-face red SBR, punched to the bolt pattern", gasket: true },
      { label: "Mating flange", detail: "Bolted through to compress the gasket" },
    ],
  },
  "grooved-coupling-gasket": {
    kind: "grooved",
    title: "Grooved coupling, fire-protection piping",
    caption:
      "The gasket bridges the two grooved pipe ends. The coupling housings close over it and key into the grooves, and line pressure energises the seal.",
    gasket: "c-type",
    pipe: "steel",
    parts: [
      { label: "Grooved pipe end", detail: "Roll- or cut-grooved pipe" },
      { label: "Grooved Coupling Gasket", detail: "C-type or flush E-type, seals both pipe ends", gasket: true },
      { label: "Coupling housings", detail: "Two halves bolted over the gasket" },
      { label: "Grooved pipe end", detail: "Mating pipe or fitting" },
    ],
  },
  "pr-seal-rubber-gasket": {
    kind: "pvc-bell",
    title: "PVC socket joint",
    caption:
      "The seal sits in the groove of the PVC socket. The spigot pushes through it and the rubber seals by compression, for water supply and drainage lines.",
    gasket: "single",
    pipe: "pvc-grey",
    parts: PVC_PARTS("PVC pipe", "PR Seal Rubber Gasket", "Compression seal in the socket groove"),
  },
  "pip-irrigation-rieber-gasket": {
    kind: "pvc-bell",
    title: "Rieber joint, irrigation PVC (PIP)",
    caption:
      "A steel-reinforced gasket is locked into the bell as the pipe is formed, so it cannot roll out or be fitted wrongly in the field.",
    gasket: "rieber",
    pipe: "pvc-white",
    parts: PVC_PARTS("Irrigation PVC pipe", "PIP Irrigation Rieber Gasket", "Steel-reinforced, locked in at the factory"),
  },
  "sewer-rieber-gasket": {
    kind: "pvc-bell",
    title: "Rieber joint, PVC sewer pipe",
    caption:
      "Locked into the bell during manufacture, the reinforced gasket keeps sewer and drainage joints sealed against infiltration and exfiltration.",
    gasket: "rieber",
    pipe: "pvc-green",
    parts: PVC_PARTS("PVC sewer pipe", "Sewer Rieber Gasket", "Steel-reinforced, locked in at the factory"),
  },
  "ips-rieber-gasket": {
    kind: "pvc-bell",
    title: "Rieber joint, IPS PVC pressure pipe",
    caption:
      "The reinforced gasket is formed into the bell, giving a pressure-tight push-fit joint for potable and high-pressure water mains.",
    gasket: "rieber",
    pipe: "pvc-white",
    parts: PVC_PARTS("IPS PVC pressure pipe", "IPS Rieber Gasket", "Steel-reinforced, locked in at the factory"),
  },
  "c900-c905-rieber-gasket": {
    kind: "pvc-bell",
    title: "Rieber joint, C900 / C905 PVC water main",
    caption:
      "Locked into the bell of C900 and C905 pressure pipe, the gasket seals municipal potable-water mains with a simple push-fit assembly.",
    gasket: "rieber",
    pipe: "pvc-blue",
    parts: PVC_PARTS("C900 / C905 PVC pipe", "C900 & C905 Rieber Gasket", "Steel-reinforced, locked in at the factory"),
  },
  "pressure-cooker-gasket": {
    kind: "cooker",
    title: "Pressure cooker lid seal",
    caption:
      "The gasket fits into the rim of the lid. When the lid is closed and the cooker heats, steam pressure presses the rubber against the body to keep the seal tight.",
    gasket: "single",
    pipe: "steel",
    parts: [
      { label: "Lid", detail: "Outer lid with whistle and handle" },
      { label: "Pressure Cooker Gasket", detail: "Seats in the lid rim", gasket: true },
      { label: "Cooker body", detail: "1 to 6.5 litre vessels" },
    ],
  },
  // Wider-range (older catalogue) pipe gaskets.
  "agriculture-pipe-gasket": {
    kind: "pvc-bell",
    title: "Socket joint, agricultural PVC pipe",
    caption:
      "The gasket sits in the socket of the irrigation pipe. The next length is pushed in and the rubber seals the joint, with no solvent cement needed in the field.",
    gasket: "single",
    pipe: "pvc-grey",
    parts: PVC_PARTS("Agricultural PVC pipe", "Agriculture Pipe Gasket", "Seals the socket joint of irrigation lines"),
  },
  "pvc-joint-gasket": {
    kind: "pvc-bell",
    title: "PVC pipe socket joint",
    caption:
      "Seated in the PVC socket, the gasket is compressed by the spigot as it is pushed home, giving a sealed push-fit joint.",
    gasket: "single",
    pipe: "pvc-white",
    parts: PVC_PARTS("PVC pipe", "PVC Joint Gasket", "Compression seal for PVC pipe joints"),
  },
  "push-on-rubber-gasket": {
    kind: "push-on",
    title: "Push-on (slip-fit) pipe joint",
    caption:
      "The gasket seats inside the socket and the plain end slips through it. Compression of the rubber seals the joint without bolts.",
    gasket: "single",
    pipe: "ductile",
    parts: DI_PUSH_PARTS("Push-On Gasket", "Slip-fit sealing ring for quick assembly"),
  },
  "transition-gaskets": {
    kind: "mj",
    title: "Transition joint between dissimilar pipes",
    caption:
      "Connects pipes of different materials or outside diameters in one bolted joint, so systems built to different standards can be joined.",
    gasket: "single",
    pipe: "ductile",
    mating: "pvc-blue",
    parts: [
      { label: "Bell end", detail: "Ductile iron pipe or fitting" },
      { label: "Transition Gasket", detail: "Sized to the mating pipe", gasket: true },
      { label: "Gland & bolts", detail: "Compress the gasket into the bell" },
      { label: "Dissimilar pipe", detail: "Different material or outside diameter" },
    ],
  },

  /* ---------------- Application scenes (not pipe gaskets) ---------------- */
  "vibration-isolation-pad": {
    kind: "elevator-mount",
    view: "exploded",
    title: "Under an elevator traction machine",
    caption:
      "Bonded rubber-to-metal pads sit between the traction machine and its bedplate, stopping vibration, chatter and machine noise from travelling into the building.",
    parts: [
      { label: "Traction machine", detail: "Motor, brake and drive sheave" },
      { label: "Vibration Isolation Pads", detail: "Rubber bonded between steel plates", gasket: true },
      { label: "Bedplate & machine-room floor", detail: "Steel frame carrying the machine" },
    ],
  },
  "guide-shoe": {
    kind: "guide-shoe",
    view: "section",
    title: "Inside an elevator guide shoe",
    caption:
      "The elastomer insert lines the guide shoe and runs on the blade of the T-section guide rail, absorbing small rail misalignments for a smoother, quieter ride.",
    parts: [
      { label: "Guide shoe housing", detail: "Bolted to the elevator car or counterweight frame" },
      { label: "Guide Shoe insert", detail: "Elastomer liner that runs on the rail", gasket: true },
      { label: "T-section guide rail", detail: "Fixed in the shaft; the car travels along it" },
    ],
  },
  "bridge-bearing-pad": {
    kind: "bridge-bearing",
    view: "exploded",
    title: "Inside a POT bearing on a bridge pier",
    caption:
      "The neoprene pad is confined in a steel pot under the piston. It carries the deck load while allowing rotation, and the bearing accommodates thermal movement of the deck.",
    parts: [
      { label: "Bridge girder & sole plate", detail: "Deck load comes down through here" },
      { label: "Piston", detail: "Steel disc that presses on the pad" },
      { label: "Bridge Bearing Pad", detail: "Neoprene to BS EN 1337, confined in the pot", gasket: true },
      { label: "Steel pot on pier", detail: "Holds the pad; anchored to the pier cap" },
    ],
  },
  "mechanical-gaskets": {
    kind: "equipment-cover",
    view: "exploded",
    title: "Sealing an equipment cover joint",
    caption:
      "Fitted between the casing flange and the cover of pumps, vessels and machinery, the gasket is clamped by the bolts to hold pressure without leaks.",
    parts: [
      { label: "Equipment casing", detail: "Pump, vessel or gearbox flange" },
      { label: "Mechanical Gasket", detail: "Cut to the flange and bolt pattern", gasket: true },
      { label: "Cover / bonnet", detail: "Bolted down to compress the gasket" },
    ],
  },
  "silicon-rubber-gasket": {
    kind: "oven-door",
    view: "exploded",
    title: "Sealing an industrial oven door",
    caption:
      "The silicone gasket runs around the door opening. It stays flexible at oven temperatures, so the door closes onto it and keeps heat in.",
    parts: [
      { label: "Oven body", detail: "Door opening of the heated chamber" },
      { label: "Silicone Rubber Gasket", detail: "Heat-resistant seal around the opening", gasket: true },
      { label: "Oven door", detail: "Closes onto the gasket" },
    ],
  },
  "o-ring": {
    kind: "o-ring",
    view: "exploded",
    title: "In a hydraulic or pneumatic fitting",
    caption:
      "The O-ring sits in a groove on the shaft or male fitting. When it is pushed into the bore, the ring is squeezed between the two parts and seals the joint.",
    parts: [
      { label: "Shaft / male fitting", detail: "With a groove that holds the ring" },
      { label: "O-Ring", detail: "Nitrile, EPDM, silicone or Viton", gasket: true },
      { label: "Housing bore", detail: "The ring seals against this surface" },
    ],
  },
  "rubber-profile": {
    kind: "glazing-profile",
    view: "section",
    title: "Glazing a window or panel frame",
    caption:
      "Extruded profiles grip the glass or panel inside the frame channel, sealing out water and air and cushioning the pane.",
    parts: [
      { label: "Glass or panel", detail: "Rests on a setting block in the channel" },
      { label: "Rubber Profiles", detail: "Grip the pane on both faces", gasket: true },
      { label: "Frame", detail: "Aluminium or steel channel" },
    ],
  },
  "rubber-bumpers": {
    kind: "dock-bumper",
    view: "installed",
    title: "At a loading dock",
    caption:
      "Bumpers bolted to the dock face take the impact when a truck reverses in, protecting both the building and the vehicle.",
    parts: [
      { label: "Truck", detail: "Reversing up to the dock" },
      { label: "Rubber Bumper", detail: "Absorbs the impact", gasket: true },
      { label: "Loading dock", detail: "Dock wall and platform" },
    ],
  },
  "rubber-molded-parts": {
    kind: "suspension-bush",
    view: "exploded",
    title: "Example: a moulded suspension bush",
    caption:
      "Moulded parts are made to each customer's design. A typical example is a bush pressed into a suspension arm, isolating vibration between metal parts.",
    parts: [
      { label: "Suspension arm eye", detail: "The part the bush is pressed into" },
      { label: "Rubber Molded Part", detail: "Moulded to the customer's drawing", gasket: true },
      { label: "Inner sleeve", detail: "Steel tube bonded or fitted inside" },
      { label: "Bolt", detail: "Fixes the assembly to the vehicle" },
    ],
  },
  "rubber-seals": {
    kind: "shaft-seal",
    view: "exploded",
    title: "Sealing a rotating shaft",
    caption:
      "Pressed into the housing bore, the seal's lip runs on the rotating shaft and keeps oil or fluid in and dirt out.",
    parts: [
      { label: "Housing", detail: "Pump, gearbox or motor bore" },
      { label: "Rubber Seal", detail: "Sealing lip on a metal case", gasket: true },
      { label: "Rotating shaft", detail: "The lip runs on this surface" },
    ],
  },
  "rubber-mounting": {
    kind: "machine-mount",
    view: "exploded",
    title: "Under a generator or engine",
    caption:
      "Threaded rubber mounts fix the machine to its base frame and soak up vibration and shock, reducing noise and wear.",
    parts: [
      { label: "Generator / engine set", detail: "Bolted onto the mounts" },
      { label: "Rubber Mountings", detail: "Rubber bonded to threaded metal plates", gasket: true },
      { label: "Base frame", detail: "Steel frame on the floor" },
    ],
  },
  "anti-vibration-pads": {
    kind: "machine-pads",
    view: "exploded",
    title: "Under compressors, pumps and machines",
    caption:
      "Ribbed pads go under the machine's feet, isolating vibration from the floor and stopping the machine from walking.",
    parts: [
      { label: "Compressor / machine", detail: "Its feet stand on the pads" },
      { label: "Anti-Vibration Pads", detail: "Ribbed rubber pads", gasket: true },
      { label: "Floor", detail: "Vibration no longer passes into it" },
    ],
  },
  bellows: {
    kind: "expansion-bellows",
    view: "exploded",
    title: "Between two flanged pipes",
    caption:
      "The rubber bellows is bolted between flanges. Its convolutions flex to absorb vibration, misalignment and thermal expansion in the line.",
    parts: [
      { label: "Flanged pipe", detail: "Pump outlet or pipe run" },
      { label: "Bellows", detail: "Flexible rubber expansion joint", gasket: true },
      { label: "Flanged pipe", detail: "Mating pipe or equipment" },
    ],
  },
  "conveyor-belt-sheet": {
    kind: "conveyor",
    view: "installed",
    title: "On a belt conveyor",
    caption:
      "The belt loops around the drive and tail pulleys and rides on idlers, carrying bulk material such as stone, sand, coal or grain.",
    parts: [
      { label: "Drive & tail pulleys", detail: "Turn and tension the belt" },
      { label: "Conveyor Belt", detail: "Made from our conveyor belt sheet", gasket: true },
      { label: "Idlers & frame", detail: "Support the loaded belt" },
    ],
  },
  "dust-covers": {
    kind: "shock-boot",
    view: "installed",
    title: "On a shock absorber",
    caption:
      "The dust cover shields the polished piston rod from dirt, water and grit, so the damper's seals last longer.",
    parts: [
      { label: "Top mount", detail: "Fixes the strut to the vehicle" },
      { label: "Dust Cover", detail: "Bellows boot over the piston rod", gasket: true },
      { label: "Damper body", detail: "The rod slides into it" },
    ],
  },
  "epdm-strips": {
    kind: "door-weatherstrip",
    view: "section",
    title: "Weatherstripping a door frame",
    caption:
      "Fixed to the frame stop, the strip is compressed when the door closes, sealing out draughts, dust and rain. EPDM stays flexible in sun and cold.",
    parts: [
      { label: "Door leaf", detail: "Closes onto the strip" },
      { label: "EPDM Strip", detail: "Compressible weather seal", gasket: true },
      { label: "Door frame", detail: "Frame and stop fixed to the wall" },
    ],
  },
  "floor-mats": {
    kind: "floor-mat",
    view: "installed",
    title: "At a workstation",
    caption:
      "Rubber mats give a cushioned, slip-resistant surface where people stand for long hours, in factories, warehouses, kitchens and shops.",
    parts: [
      { label: "Workstation", detail: "Machine or workbench" },
      { label: "Floor Mat", detail: "Ribbed, anti-slip and anti-fatigue", gasket: true },
      { label: "Floor", detail: "Protected from wear and spills" },
    ],
  },
  "mud-flaps": {
    kind: "mud-flap",
    view: "installed",
    title: "Behind a truck's rear wheels",
    caption:
      "Hung behind the wheels, the flap catches spray, mud and stones thrown up by the tyres, protecting following vehicles.",
    parts: [
      { label: "Truck body", detail: "Flap hangs from the chassis" },
      { label: "Mud Flap", detail: "Heavy-duty rubber flap", gasket: true },
      { label: "Rear wheels", detail: "Throw spray and stones backwards" },
    ],
  },
  "silicon-solar-ring": {
    kind: "solar-tube",
    view: "exploded",
    title: "Sealing a solar water heater tube",
    caption:
      "The silicone ring seals the glass vacuum tube where it enters the tank, keeping water in and rain out through years of heat and sunlight.",
    parts: [
      { label: "Hot-water tank port", detail: "Collar on the insulated tank" },
      { label: "Silicon Solar Ring", detail: "Heat- and UV-resistant seal", gasket: true },
      { label: "Evacuated glass tube", detail: "Absorbs the sun's heat" },
    ],
  },
};

export const jointFor = (slug: string): Joint | undefined => JOINTS[slug];
