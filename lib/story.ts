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
  video: string;
};

/* Wording and figures come from the approved machine list, laboratory list, strengths and milestones. */
export const storyChapters: StoryChapter[] = [
  {
    key: "press",
    step: "Power presses",
    title: "Auto & semi-auto power presses",
    lead: "15 power presses — Auto & semi-auto · 5 to 30 ton.",
    body: "Our tool room supports mould and die making, backed by in-house design capability and the ability to maintain tooling for production requirements.",
    facts: [{ value: "15", label: "power presses" }, { value: "5", label: "In-house tool room machines" }],
    link: { href: "/infrastructure", label: "Infrastructure" },
    poster: "/images/story/press.webp",
    video: "/videos/story/press.mp4",
  },
  {
    key: "cut",
    step: "Wire cutting & stripping",
    title: "Wire cutting & stripping",
    lead: "Managing material flow through identification systems and job cards.",
    body: "Displaying work instructions and standard operating procedures (SOPs) in the local language to support clear understanding.",
    facts: [{ value: "07", label: "Wire cutting & stripping · Machine Maker" }],
    link: { href: "/infrastructure", label: "Infrastructure" },
    poster: "/images/story/cut.webp",
    video: "/videos/story/cut.mp4",
  },
  {
    key: "machine",
    step: "Cutting, stripping & crimping",
    title: "Wire cutting, stripping & terminal crimping",
    lead: "Fully Automatic Wire cutting, stripping & terminal crimping — 14 machines",
    body: "Error-proofing practices are incorporated into manufacturing processes to help prevent mistakes and support consistent output.",
    facts: [{ value: "07", label: "Cutting & stripping" }, { value: "05", label: "Machine Maker" }, { value: "02", label: "Crimpton" }],
    link: { href: "/infrastructure", label: "Infrastructure" },
    poster: "/images/story/machine.webp",
    video: "/videos/story/machine.mp4",
  },
  {
    key: "crimp",
    step: "Terminal & joint crimping",
    title: "Terminal & joint crimping",
    lead: "Crimp cross-section analysis — Verification of crimp height and cross-section ratio.",
    body: "Push-pull tester — Portable testing of crimp pull force.",
    facts: [{ value: "60", label: "Semi-automatic crimping" }],
    link: { href: "/infrastructure", label: "Infrastructure" },
    poster: "/images/story/crimp.webp",
    video: "/videos/story/crimp.mp4",
  },
  {
    key: "assemble",
    step: "Harness assembly",
    title: "Wire harness assembly",
    lead: "Harness tester — Electrical testing of wire harnesses.",
    body: "We manufacture assembly wire harnesses for head lamps, tail lamps, winkers, meters and ADAS modules. Our manufacturing processes encompass wire cutting, stripping, crimping, sealing and in-house testing to ensure that each assembly meets the specified application requirements and customer specifications.",
    facts: [{ value: "19", label: "Heat sealing machines" }],
    link: { href: "/infrastructure", label: "Infrastructure" },
    poster: "/images/story/assemble.webp",
    video: "/videos/story/assemble.mp4",
  },
];
