/** "How Deep Auto works" — five chapters modelled on video from our own shop floor, one per 3D scene in /models/daepl-story.glb. */
export type StoryChapter = {
  key: "press" | "cut" | "machine" | "crimp" | "assemble";
  step: string;
  title: string;
  lead: string;
  body: string;
  facts: { value: string; label: string }[];
  link: { href: string; label: string };
  poster: string;
};

export const storyChapters: StoryChapter[] = [
  {
    key: "press",
    step: "Power press",
    title: "Metal, pressed into shape.",
    lead: "A flat blank goes under the die. One stroke later it is a formed part.",
    body: "Operators feed metal blanks into the press by hand. The flywheel drives the ram down, the die forms the part, and finished pieces collect in the crate alongside. We build our dies in our own tool room.",
    facts: [{ value: "15", label: "power presses, 5–30 ton" }, { value: "5", label: "tool room machines incl. EDM" }, { value: "2003", label: "tooling in-house since" }],
    link: { href: "/products/terminals", label: "Electrical terminals" },
    poster: "/images/story/press.webp",
  },
  {
    key: "cut",
    step: "Wire cutting & stripping",
    title: "Every wire cut to length.",
    lead: "Two wires at a time, straightened, measured, cut and stripped.",
    body: "Wire pulls off the coil and through a set of straightening rollers. Knurled rollers feed the set length, the blade cuts it and strips the ends, and the wires drop into a box marked with the machine number.",
    facts: [{ value: "10", label: "cutting & stripping machines" }, { value: "2", label: "wires cut together" }, { value: "2", label: "jobs in one pass: cut and strip" }],
    link: { href: "/infrastructure", label: "Machine list" },
    poster: "/images/story/cut.webp",
  },
  {
    key: "machine",
    step: "Automatic cut, strip & crimp",
    title: "Wire in. Finished lead out.",
    lead: "One automatic machine cuts, strips and crimps without the wire being handled in between.",
    body: "Wire is straightened and fed in by rollers while a chain of terminals comes down from the reel above. In one cycle the machine cuts the wire to length, strips the end, crimps a terminal on to it and drops the finished lead in the tray.",
    facts: [{ value: "4", label: "machines that also crimp" }, { value: "1", label: "cycle per finished lead" }, { value: "3", label: "operations in one machine" }],
    link: { href: "/infrastructure", label: "Machine list" },
    poster: "/images/story/machine.webp",
  },
  {
    key: "crimp",
    step: "Inside the crimp",
    title: "Copper gripped, insulation held.",
    lead: "A closer look at the moment the terminal closes around the wire.",
    body: "The tool comes down and folds two pairs of wings: one around the bare copper to carry the current, one around the insulation to take the strain. Crimp height, pull force and cross-section are verified in our internal laboratory.",
    facts: [{ value: "44", label: "semi-automatic crimping machines" }, { value: "2", label: "grips: copper and insulation" }, { value: "3", label: "crimp checks: height, pull, section" }],
    link: { href: "/infrastructure", label: "Machine list" },
    poster: "/images/story/crimp.webp",
  },
  {
    key: "assemble",
    step: "Connector assembly",
    title: "Terminals in, harness done.",
    lead: "Crimped wires are pushed into their connectors by hand, one cavity at a time.",
    body: "At the assembly table each terminal goes into its place in the connector. Sleeves and bulb-holder boots are fitted, and the finished harnesses are bundled together.",
    facts: [{ value: "5", label: "harness families" }, { value: "2023", label: "dedicated harness plant" }, { value: "1998", label: "established" }],
    link: { href: "/products/wire-harnesses", label: "Wire harnesses" },
    poster: "/images/story/assemble.webp",
  },
];

/** Hotspots shown on the interactive harness (Blender node name → label). */
export const harnessHotspots: { node: string; title: string; text: string; pos: [number, number, number] }[] = [
  { node: "conn_main", title: "Main connector", text: "A 4-way housing moulded in-house. Terminals are crimped, checked and locked into each cavity.", pos: [-1.68, 0.24, 0.18] },
  { node: "conn_lamp", title: "Head-lamp branch", text: "Branches are formed on the layout board so every circuit reaches its exact point in the vehicle.", pos: [-0.75, 1.3, 0.16] },
  { node: "tape", title: "Taping, clips & grommet", text: "The bundle is taped, clipped and grommeted to drawing — so it routes and mounts correctly.", pos: [0.28, 0.12, 0.12] },
  { node: "conn_winker", title: "Winker branch", text: "Crimp height and pull force are verified before the terminal goes into its housing.", pos: [0.95, -1.26, 0.16] },
  { node: "conn_meter", title: "Meter connector", text: "Every finished harness is plugged into an electrical test board before it ships.", pos: [1.68, 0.22, 0.16] },
];
