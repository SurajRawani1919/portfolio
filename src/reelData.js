import { scenes } from "./data";

// Timings measured from the reference reel: 23 scenes in 40.3 s is 1.75 s each.
export const EMPTY = 700; // ms before the editor starts to build
export const BUILD = 3.8; // seconds the build takes
export const SCENE = 1.75; // seconds per scene
export const TOTAL = scenes.length * SCENE;
export const FRAMES = TOTAL * 60;

export const eases = {
  expo: { name: "expo.out", at: [0.16, 1, 0.3, 1] },
  back: { name: "back.out(1.4)", at: [0.34, 1.4, 0.64, 1] },
  inOut: { name: "power3.inOut", at: [0.65, 0, 0.35, 1] },
  sine: { name: "sine.inOut", at: [0.37, 0, 0.63, 1] },
};
export const easeOf = { up: "expo", down: "sine", left: "inOut", right: "inOut", zoom: "back" };
export const enterOf = {
  up: "slide up",
  down: "slide down",
  left: "slide left",
  right: "slide right",
  zoom: "zoom in",
};
export const paperOf = { cream: "cream", red: "red", ink: "night" };

export const cues = [
  ["pen", "fog"],
  ["paper", "cream"],
  ["slide", "teal"],
  ["stamp", "red"],
  ["type", "gold"],
  ["print", "orange"],
  ["chime", "lime"],
  ["clock", "violet"],
  ["drum", "blue"],
  ["click", "pink"],
];
const hueOf = Object.fromEntries(cues);

const mark = { letter: "pen", post: "paper", stamp: "stamp" };

/** Each sound on the timeline: when it plays and which one it is. */
export const events = scenes
  .flatMap((s, i) => {
    const words = `${s.light} ${s.heavy}`.split(" ");
    return [
      [0, "slide"],
      [0.02, "drum"],
      [0.14, "print"],
      ...words.map((_, w) => [0.2 + w * 0.075, "type"]),
      [0.72, mark[s.kind] ?? (s.giant ? "chime" : "click")],
      [0.875, "drum"],
      [1.3, "clock"],
    ].map(([at, name]) => ({ t: i * SCENE + at, name, hue: hueOf[name] }));
  })
  .sort((a, b) => a.t - b.t);

const num = (i) => String(i + 1).padStart(2, "0");
export const sceneNo = num;

/** Rows of the agent log for one scene: [agent, action]. */
export const log = scenes.map((s, i) => [
  ["scenes", `${num(i)} ${s.name}`],
  ["cuts", `in: ${enterOf[s.from]}`],
  ["color", `${paperOf[s.sheet]} paper`],
  ["cutout", `cut ${s.prop}`],
  ["type", `set "${s.heavy.replace(/[.?]$/, "")}"`],
  ["sound", s.kind ? mark[s.kind] : "sheet slides"],
  ["motion", s.giant ? "word behind it" : `${s.prop} lands`],
  ["color", "print dots"],
]);

const disc = { red: "INK", cream: "RED", ink: "RED" };
/** The scene as code: every value is the one the stage uses. */
export const code = scenes.map((s, i) => [
  `/* ${num(i)}. ${s.name} */`,
  `scene(${(i * SCENE).toFixed(2)}, (t) => {`,
  `  sheet("${paperOf[s.sheet]}");`,
  `  disc(50, 63, 82, ${disc[s.sheet]});`,
  s.kind === "letter"
    ? `  sign("Suraj", at(t, 0.35));`
    : s.kind === "post"
      ? `  seal("S", at(t, 0.40));`
      : s.kind === "stamp"
        ? `  postmark("New Delhi");`
        : `  land("${s.art}", at(t, 0.09));`,
  `  say("${s.light}");`,
  s.giant ? `  giant("${s.heavy}", { w: 100 });` : `  say("${s.heavy}", { big: 13 });`,
  `  drift(t, 1.035);`,
  `  dots(grain);`,
  `}, enter("${enterOf[s.from]}"));`,
  "",
]);

/** Loudness of the real intro recording, 120 steps. */
export const voice = [
  0, 0, 0.95, 1, 0.5, 0.03, 0.59, 0.5, 0.28, 0.37, 0.67, 0.13, 0.34, 0.51, 0.55, 0.56, 0.46, 0.38,
  0.2, 0.14, 0.26, 0.3, 0.34, 0.38, 0.33, 0.32, 0.27, 0.25, 0.13, 0.01, 0.33, 0.41, 0.07, 0.73,
  0.34, 0.64, 0.68, 0.31, 0.38, 0.61, 0.42, 0.54, 0.41, 0.22, 0.58, 0.29, 0.21, 0.35, 0.5, 0.34,
  0.48, 0.27, 0.22, 0.3, 0.25, 0.21, 0.19, 0.01, 0, 0, 0, 0.31, 0.81, 0.82, 0.1, 0.03, 0, 0.46,
  0.49, 0.87, 0.47, 0.5, 0.82, 0.58, 0.5, 0.43, 0.5, 0.34, 0.47, 0.48, 0.39, 0.17, 0.55, 0.31,
  0.33, 0.18, 0.25, 0.2, 0.2, 0.15, 0.08, 0.02, 0, 0.16, 0.69, 0.64, 0.47, 0.33, 0.49, 0.37, 0.4,
  0.33, 0.36, 0.34, 0.18, 0.1, 0.01, 0, 0, 0.28, 0.36, 0.37, 0.76, 0.56, 0.51, 0.36, 0.29, 0.21,
  0.03, 0,
];

export const agents = [
  ["scenes", "violet"],
  ["type", "gold"],
  ["motion", "orange"],
  ["voice", "pink"],
  ["color", "red"],
  ["code", "lilac"],
  ["cutout", "green"],
  ["cuts", "teal"],
  ["sound", "lime"],
  ["camera", "cream"],
  ["rhythm", "blue"],
  ["review", "mint"],
];
export const agentHue = Object.fromEntries(agents);

/** Default slider values; every scene is framed a little differently. */
export const mixOf = (i) => ({
  scale: 0.97 + ((i * 7) % 5) * 0.025,
  eye: ((i * 5) % 4) - 1.5,
  slide: 0.45,
  dot: 4 + ((i * 3) % 4),
  disc: 0.94 + ((i * 4) % 5) * 0.03,
});
