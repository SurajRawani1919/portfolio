import { memo } from "react";
import { AudioLines, Volume2 } from "lucide-react";
import { profile, scenes } from "./data";
import { Cutout } from "./Poster";
import { play } from "./sound";
import {
  agents,
  code,
  cues,
  easeOf,
  eases,
  enterOf,
  events,
  log,
  paperOf,
  sceneNo,
  voice,
} from "./reelData";

function Head({ title, children }) {
  return (
    <div className="panel-head">
      <h2>{title}</h2>
      <span>{children}</span>
    </div>
  );
}

export function Wave({ values = voice }) {
  return (
    <svg className="wave" viewBox={`0 0 ${values.length} 100`} preserveAspectRatio="none" aria-hidden="true">
      <path
        d={values
          .map((v, i) => {
            const h = Math.max(v * 48, 4);
            return `M${i + 0.5} ${50 - h}V${50 + h}`;
          })
          .join("")}
      />
    </svg>
  );
}

function SceneThumb({ scene }) {
  if (scene.kind === "stamp") return <img src={profile.heroPhoto} alt="" />;
  if (scene.kind === "post") return <span className="mini-post" />;
  return <Cutout art={scene.art} eager />;
}

// 16 scenes, 6 props cut on a second paper, the photo and the intro video.
const spare = [
  ["helmet", "red"],
  ["gauntlet", "cream"],
  ["phone", "red"],
  ["arm", "cream"],
  ["book", "ink"],
  ["portrait", "cream"],
];
const footage = scenes.length + spare.length + 2;
const items = footage + cues.length + 2;

export const Library = memo(function Library({ index, cue, sound, onSound, onIntro }) {
  return (
    <section className="panel library">
      <Head title="Library">{items} items</Head>
      <button type="button" className="file" aria-pressed={sound} onClick={onSound}>
        <i>
          <AudioLines size={18} aria-hidden="true" />
        </i>
        <span>
          <b>sound.js</b>
          <small>{sound ? "on, made live" : "off, press to hear"}</small>
        </span>
      </button>
      <p className="panel-label">footage and props</p>
      <div className="props" aria-hidden="true">
        {scenes.map((s, i) => (
          <span key={s.id} className={`sheet-${s.sheet}`} data-active={i === index || undefined}>
            <SceneThumb scene={s} />
          </span>
        ))}
        {spare.map(([art, sheet]) => (
          <span key={art} className={`sheet-${sheet}`}>
            <Cutout art={art} eager />
          </span>
        ))}
        <span>
          <img src={profile.photo} alt="" />
        </span>
        <span>
          <img src={profile.heroPhoto} alt="" />
        </span>
      </div>
      <p className="panel-label">sound cues, {events.length}</p>
      <div className="cues">
        {cues.map(([name, hue]) => (
          <button
            type="button"
            key={name}
            data-active={cue === name || undefined}
            aria-label={`Hear the ${name} sound`}
            onClick={() => play(name)}
          >
            <i className={`hue-${hue}`} />
            {name}
          </button>
        ))}
      </div>
      <p className="panel-label">voice</p>
      <button type="button" className="voice" onClick={onIntro} aria-label="Play my intro video">
        <b>
          intro.mp4 <Volume2 size={13} aria-hidden="true" />
        </b>
        <small>my voice, 10 seconds</small>
        <Wave />
      </button>
    </section>
  );
});

export const Layers = memo(function Layers({ index, on }) {
  const s = scenes[index];
  const rows = [
    ["cream", "sheet", `${paperOf[s.sheet]} paper`],
    ["teal", "enter", enterOf[s.from]],
    ["red", "print", "halftone dots"],
    ["green", "cutout", s.prop],
    ["orange", "move", s.giant ? "word behind it" : "lands, then drifts"],
    ["gold", "type", s.heavy],
  ];
  return (
    <section className="panel layers">
      <Head title="Layers">{on && `${sceneNo(index)} ${s.name}`}</Head>
      {on && (
        <dl>
          {rows.map(([hue, key, value]) => (
            <div key={key}>
              <dt>
                <i className={`hue-${hue}`} />
                {key}
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {on && (
        <a className="layer-link" href={s.href}>
          Open {s.name}
        </a>
      )}
    </section>
  );
});

const actions = log.flat().length;
const hueOf = Object.fromEntries(agents);

export const Log = memo(function Log({ index, quarter, building, on }) {
  const done = log.slice(0, index).flat();
  const current = log[index].slice(0, Math.ceil((log[index].length * (quarter + 1)) / 4));
  const rows = on ? [...done, ...current] : [];
  const first = Math.max(rows.length - 24, 0);
  return (
    <section className="panel log" aria-hidden="true">
      <Head title="Agent log">{on && (building ? `${actions} actions` : "review ok")}</Head>
      <ol className={rows.length > 12 ? "is-full" : ""}>
        {rows.slice(first).map(([who, what], i) => (
          <li key={first + i}>
            <b className={`ink-${hueOf[who]}`}>{who}</b>
            {what}
          </li>
        ))}
      </ol>
    </section>
  );
});

const TOKENS = /(\/\*.*\*\/)|("[^"]*")|(\b\d+(?:\.\d+)?\b)|(\b(?:RED|INK)\b)|(\b[a-z]+(?=\())/g;
const paint = (line) => {
  const out = [];
  let from = 0;
  for (const m of line.matchAll(TOKENS)) {
    out.push(line.slice(from, m.index));
    const kind = m[1] ? "note" : m[2] ? "str" : m[3] || m[4] ? "num" : "fn";
    out.push(
      <span key={m.index} className={`c-${kind}`}>
        {m[0]}
      </span>
    );
    from = m.index + m[0].length;
  }
  out.push(line.slice(from));
  return out;
};
const painted = code.map((lines) => lines.map(paint));

export const Code = memo(function Code({ index, quarter, on }) {
  const lines = [0, 1, 2].flatMap((n) => painted[(index + n) % painted.length]).slice(0, -1);
  const hot = [3, 5, 6, 8][quarter];
  return (
    <section className="panel code" aria-hidden="true">
      <Head title="Poster.js">{on && `${lines.length} lines`}</Head>
      {on && (
        <ol>
          {lines.map((line, i) => (
            <li key={i} className={i === hot ? "is-hot" : undefined}>
              {line}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
});

const sliders = [
  ["scale", "Scale", 0.7, 1.4, 0.01, (v) => v.toFixed(2)],
  ["eye", "Eye line", -12, 12, 0.5, (v) => v.toFixed(1)],
  ["slide", "Slide", 0.2, 1.2, 0.05, (v) => `${v.toFixed(2)}s`],
  ["dot", "Print dot", 3, 12, 0.5, (v) => v.toFixed(1)],
  ["disc", "Disc", 0.6, 1.2, 0.01, (v) => v.toFixed(2)],
];
const papers = ["red", "cream-hi", "gold", "ink", "steel", "green"];

export const Motion = memo(function Motion({ index, quarter, mix, mine, setMine, building, on }) {
  const auto = easeOf[scenes[index].from];
  const ease = mine.ease ?? auto;
  const [x1, y1, x2, y2] = eases[ease].at;
  const px = (x) => 10 + x * 180;
  const py = (y) => 86 - y * 66;
  const busy = (name, i) => {
    if (!on) return 0;
    if (building) return 25 + ((i * 37 + index * 53) % 70);
    return { rhythm: 55, review: 75 }[name] ?? 6;
  };
  const own = Object.keys(mine).length > 0;
  return (
    <section className="panel motion">
      <div className="panel-head">
        <h2>Motion</h2>
        {own ? (
          <button type="button" className="reset" onClick={() => setMine({})}>
            Reset
          </button>
        ) : (
          <span>{on && eases[ease].name}</span>
        )}
      </div>
      <svg className="curve" viewBox="0 0 200 96" preserveAspectRatio="none" aria-hidden="true">
        <path className="curve-line" d={`M10 86C${px(x1)} ${py(y1)} ${px(x2)} ${py(y2)} 190 20`} />
        <g className="curve-now" style={{ "--q": quarter }}>
          <path d="M10 4V92" />
        </g>
      </svg>
      <div className="tabs" role="group" aria-label="Easing">
        {Object.keys(eases).map((k) => (
          <button
            type="button"
            key={k}
            aria-pressed={k === ease}
            onClick={() => setMine((m) => ({ ...m, ease: k }))}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="sliders">
        {sliders.map(([key, label, min, max, step, show]) => (
          <label key={key} style={{ "--v": (mix[key] - min) / (max - min) }}>
            {label}
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={mix[key]}
              onChange={(e) => setMine((m) => ({ ...m, [key]: Number(e.target.value) }))}
            />
            <output>{show(mix[key])}</output>
          </label>
        ))}
      </div>
      <h2>Project colors</h2>
      <div className="swatches" role="group" aria-label="Disc color">
        {papers.map((c) => (
          <button
            type="button"
            key={c}
            aria-label={`Paint the disc ${c.replace("-hi", "")}`}
            aria-pressed={mine.color ? mine.color === c : c === (scenes[index].sheet === "red" ? "ink" : "red")}
            style={{ background: `var(--color-${c})` }}
            onClick={() => setMine((m) => ({ ...m, color: c }))}
          />
        ))}
      </div>
      <p className="swatch-note">red, paper, gold, ink</p>
      <div className="panel-head agents-head">
        <h2>Agents</h2>
        <span>{on ? (building ? "12 working" : "2 working") : "idle"}</span>
      </div>
      <ul className="agent-list" aria-hidden="true">
        {agents.map(([name, hue], i) => (
          <li key={name}>
            {name}
            <i className={`hue-${hue}`} style={{ "--w": busy(name, i) / 100 }} />
          </li>
        ))}
      </ul>
    </section>
  );
});
