import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward, Video, Volume2, VolumeX, X } from "lucide-react";
import { profile, scenes } from "./data";
import { Code, Layers, Library, Log, Motion, Wave } from "./Panels";
import { Cutout, SceneCard } from "./Poster";
import {
  BUILD,
  EMPTY,
  FRAMES,
  SCENE,
  TOTAL,
  agentHue,
  easeOf,
  eases,
  events,
  mixOf,
  sceneNo,
  voice,
} from "./reelData";
import { play as playSound } from "./sound";

const two = (n) => String(n).padStart(2, "0");
const timecode = (t) => `00:00:${two(Math.floor(t))}:${two(Math.floor((t % 1) * 60))}`;
const pct = (t) => `${(t / TOTAL) * 100}%`;
const SEEN = "reel-built";

// Twelve agents while it builds. `e` is how far the timeline has filled, 0 to 1.
const edge = (e, x) => Math.min(9 + e * 58 + x, 88);
const crew = {
  scenes: (i, e) => [edge(e, 3), 72],
  motion: (i, e) => [edge(e, 10), 74],
  cutout: (i, e) => [edge(e, 0), 78],
  type: (i, e) => [edge(e, 5), 82],
  sound: (i, e) => [edge(e, 1), 87],
  cuts: (i, e) => [edge(e, 8), 88],
  voice: (i, e) => [edge(e, 3), 93],
  code: (i) => [37 + ((i * 5) % 9), 14 + ((i * 11) % 38)],
  color: (i) => [54 + ((i * 3) % 7), 42 + (i % 3)],
  review: (i) => [20 + ((i * 4) % 9), 22 + ((i * 13) % 34)],
  rhythm: (i) => [55 + ((i * 5) % 8), 12 + ((i * 3) % 9)],
  camera: (i) => [74 + ((i * 7) % 16), 24 + ((i * 17) % 52)],
};
const wander = [[24, 22], [27, 41], [22, 52], [40, 30], [43, 48], [58, 24], [56, 44], [30, 14]];

function Cursor({ name, x, y }) {
  return (
    <span className={`agent hue-${agentHue[name]}`} style={{ "--x": x, "--y": y }}>
      <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
        <path d="M1 1l13 5.4-5.6 2L6 14z" />
      </svg>
      <b>{name}</b>
    </span>
  );
}

// Runs only after the visitor asks for the intro, so sound is expected.
const startIntro = (video) => {
  video?.play().catch(() => {});
};

// Music blocks, in scenes. Each has a tick on every half scene.
const bars = [2, 3, 2, 3, 2, 2, 2];
const music = bars.map((n, i) => ({ n, at: bars.slice(0, i).reduce((a, b) => a + b, 0) }));
const ruler = Array.from({ length: Math.floor(TOTAL / 5) + 1 }, (_, i) => i * 5);

export default function Reel({ phase, setPhase }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [quarter, setQuarter] = useState(0);
  const [filled, setFilled] = useState(-1);
  const [cue, setCue] = useState(null);
  const [playing, setPlaying] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [sound, setSound] = useState(false);
  const [intro, setIntro] = useState(false);
  const [hasBuilt, setHasBuilt] = useState(false);
  // what the visitor changed in the Motion panel
  const [mine, setMine] = useState({});
  const time = useRef(0);
  const indexRef = useRef(0);
  const visible = useRef(true);
  const rootRef = useRef(null);
  const areaRef = useRef(null);
  const headRef = useRef(null);
  const codeRef = useRef(null);
  const frameRef = useRef(null);
  const rangeRef = useRef(null);
  const introButton = useRef(null);
  const building = phase === "build";

  const paint = useCallback(
    (fill = TOTAL) => {
      // while building, the playhead trails the edge that is being filled
      const t = fill < TOTAL ? fill * (fill / TOTAL) ** 0.5 : time.current;
      if (headRef.current) headRef.current.style.transform = `translateX(${(t / TOTAL) * 100}%)`;
      if (codeRef.current) codeRef.current.textContent = timecode(t);
      if (frameRef.current) frameRef.current.textContent = String(Math.floor(t * 60)).padStart(4, "0");
      if (rangeRef.current) rangeRef.current.value = t;
      areaRef.current?.style.setProperty("--fill", fill / TOTAL);
      const next = Math.min(Math.floor(t / SCENE), scenes.length - 1);
      setFilled(Math.floor(fill / SCENE));
      setQuarter(Math.min(Math.floor(((t % SCENE) / SCENE) * 4), 3));
      if (next !== indexRef.current) {
        setPrev(indexRef.current);
        indexRef.current = next;
        setIndex(next);
      }
    },
    []
  );

  const start = (to) => {
    time.current = 0;
    indexRef.current = 0;
    setPrev(null);
    setIndex(0);
    setPhase(to);
  };

  const seek = (t) => {
    setIntro(false);
    if (phase !== "play") {
      setPhase("play");
      setHasBuilt(true);
    }
    time.current = Math.max(0, Math.min(t, TOTAL - 0.01));
    paint();
  };

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {
      // private mode: the opening simply plays again next time
    }
    time.current = 0;
    indexRef.current = 0;
    setPrev(null);
    setIndex(0);
    setHasBuilt(true);
    setPhase("play");
    paint();
  }, [paint, setPhase]);

  const rebuild = () => {
    setIntro(false);
    setPlaying(true);
    start("empty");
    paint(0);
  };

  useEffect(() => {
    paint(phase === "play" ? TOTAL : 0);
    // only the phase the page opens in
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "empty") return;
    let live = true;
    const wait = (ms) => new Promise((done) => setTimeout(done, ms));
    const art = [...rootRef.current.querySelectorAll(".clip-sheet img")].map((img) =>
      img.decode().catch(() => {})
    );
    // build once the cut-outs are ready, but never keep a slow connection waiting
    Promise.all([wait(EMPTY), Promise.race([Promise.all(art), wait(2500)])]).then(() => {
      if (live) setPhase((p) => (p === "empty" ? "build" : p));
    });
    return () => {
      live = false;
    };
  }, [phase, setPhase]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
    });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || intro || phase === "empty") return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      // the first frame can be stamped earlier than `last`
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.1);
      last = now;
      if (visible.current) {
        if (phase === "build") {
          time.current += (dt * TOTAL) / BUILD;
          if (time.current >= TOTAL) {
            finish();
            return;
          }
          paint(time.current);
        } else {
          const from = time.current;
          time.current = (from + dt) % TOTAL;
          const now = events.filter((e) => e.t > from && e.t <= from + dt);
          if (now.length) setCue(now[now.length - 1].name);
          if (sound) now.forEach((e) => playSound(e.name));
          paint();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, intro, phase, sound, paint, finish]);

  const openIntro = useCallback(() => {
    if (phase !== "play") finish();
    setIntro(true);
  }, [phase, finish]);
  const closeIntro = () => {
    setIntro(false);
    requestAnimationFrame(() => introButton.current?.focus());
  };
  const toggleSound = useCallback(() => {
    // this first sound also unlocks audio in the browser
    if (!sound) playSound("chime");
    setSound(!sound);
  }, [sound]);

  const scene = scenes[index];
  const started = phase !== "empty";
  const on = (i) => (phase === "play" || (building && i <= filled) ? "" : undefined);
  const mix = useMemo(() => ({ ...mixOf(index), ...mine }), [index, mine]);
  const look = {
    "--ease-scene": `cubic-bezier(${eases[mine.ease ?? easeOf[scene.from]].at.join()})`,
    "--dur-scene": `${mix.slide}s`,
    "--art-scale": mix.scale,
    "--art-y": `${mix.eye}cqw`,
    "--dot": `${mix.dot}px`,
    "--disc-scale": mix.disc,
    ...(mine.color && { "--disc-own": `var(--color-${mine.color})` }),
  };
  const fill = (filled + 1) / scenes.length;

  return (
    <div className={`reel is-${phase}`} ref={rootRef}>
      <Library
        index={started ? index : -1}
        cue={phase === "play" ? cue : null}
        sound={sound}
        onSound={toggleSound}
        onIntro={openIntro}
      />
      <Layers index={index} on={started} />
      <Log index={index} quarter={quarter} building={building} on={started} />
      <Code index={index} quarter={quarter} on={started} />
      <Motion
        index={index}
        quarter={quarter}
        mix={mix}
        mine={mine}
        setMine={setMine}
        building={building}
        on={started}
      />

      <section className="panel stage-panel" aria-label="Reel stage">
        <div className="panel-head">
          <h2>Stage</h2>
          <span>
            {started ? `scene ${sceneNo(index)} of ${scenes.length}, 9:16` : "no scenes yet"}
          </span>
        </div>
        <div className="stage" style={look}>
          {intro ? (
            <>
              <video
                className="stage-video"
                src={profile.heroVideo}
                poster={profile.heroPhoto}
                ref={startIntro}
                controls
                playsInline
                onEnded={closeIntro}
                aria-label={`${profile.shortName} introduction video`}
              />
              <button type="button" className="stage-btn" onClick={closeIntro} autoFocus>
                <X size={16} aria-hidden="true" /> Back to the reel
              </button>
            </>
          ) : (
            started && (
              <>
                {!building && prev !== null && prev !== index && (
                  <div className={`stage-layer exit-${scene.from}`} key={`prev-${prev}`} aria-hidden="true">
                    <SceneCard scene={scenes[prev]} no={sceneNo(prev)} still />
                  </div>
                )}
                <div
                  className={`stage-layer ${building ? "" : `enter-${scene.from}`}`}
                  key={`${phase}-${index}`}
                >
                  <SceneCard
                    scene={scene}
                    no={sceneNo(index)}
                    still={building || (prev === null && !hasBuilt)}
                  />
                </div>
                {building && (
                  <>
                    <div className="wire" key={`wire-${index}`} aria-hidden="true">
                      <span className="wire-type" />
                      <span className="wire-art" />
                    </div>
                    <span className="chip chip-top">
                      <Play size={11} fill="currentColor" aria-hidden="true" /> 12 agents building
                    </span>
                    <span className="chip chip-frame" aria-hidden="true">
                      frame <b ref={frameRef}>0000</b> / {FRAMES}
                    </span>
                  </>
                )}
              </>
            )
          )}
        </div>
      </section>

      <section className="panel timeline" aria-label="Timeline">
        <div className="timeline-bar">
          <button
            type="button"
            className="play"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause the reel" : "Play the reel"}
          >
            {playing ? (
              <Pause size={16} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={16} fill="currentColor" aria-hidden="true" />
            )}
          </button>
          <span className="timecode" ref={codeRef}>
            00:00:00:00
          </span>
          <span className="timecode-end">/ {timecode(TOTAL)}</span>
          <span className="status">
            {phase === "empty"
              ? "Ready"
              : building
                ? "12 agents, building"
                : playing
                  ? "Playing 1x"
                  : "Paused"}
          </span>
          <span className="timeline-note">cut on the words, 9:16, 60 fps</span>
          {phase === "play" ? (
            <>
              <button type="button" className="tool tool-intro" ref={introButton} onClick={openIntro} aria-label="Play my intro">
                <Video size={16} aria-hidden="true" /> <span>Play my intro</span>
              </button>
              <button type="button" className="tool" aria-pressed={sound} onClick={toggleSound} aria-label="Sound">
                {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}{" "}
                <span>Sound</span>
              </button>
              <button type="button" className="tool" onClick={rebuild} aria-label="Build again">
                <RotateCcw size={16} aria-hidden="true" /> <span>Build again</span>
              </button>
            </>
          ) : (
            <button type="button" className="tool skip-build" onClick={finish}>
              <SkipForward size={16} aria-hidden="true" /> Skip
            </button>
          )}
        </div>

        <div className="tracks">
          <div className="track-names" aria-hidden="true">
            {["Sheets", "Cutouts", "Type", "Moves", "Sound", "Voice", "Music"].map((n, i) => (
              <span
                key={n}
                className={`name-${n.toLowerCase()} hue-${["violet", "green", "gold", "orange", "lime", "pink", "blue"][i]}`}
              >
                {n}
              </span>
            ))}
          </div>
          <div className="track-area" ref={areaRef}>
            <div className="ruler" aria-hidden="true">
              {ruler.map((s) => (
                <span key={s} style={{ left: pct(s) }}>
                  {s}s
                </span>
              ))}
            </div>
            <input
              ref={rangeRef}
              className="scrub"
              type="range"
              min="0"
              max={TOTAL}
              step="0.1"
              defaultValue="0"
              aria-label="Scrub the reel"
              onChange={(e) => seek(Number(e.target.value))}
            />
            <div className="track track-sheets">
              {scenes.map((s, i) => (
                <button
                  type="button"
                  key={s.id}
                  className={`clip clip-sheet sheet-${s.sheet}`}
                  data-on={on(i)}
                  tabIndex={on(i) === undefined ? -1 : undefined}
                  aria-current={i === index && started ? "true" : undefined}
                  aria-label={`Scene ${i + 1}: ${s.light} ${s.heavy}`}
                  onClick={() => seek(i * SCENE)}
                >
                  {s.art ? (
                    <Cutout art={s.art} eager />
                  ) : s.kind === "stamp" ? (
                    <img src={profile.heroPhoto} alt="" />
                  ) : (
                    <span className="mini-post" />
                  )}
                  <b>
                    {i + 1} {s.name}
                  </b>
                </button>
              ))}
            </div>
            <div className="track track-cutouts" aria-hidden="true">
              {scenes.map((s, i) => (
                <span className="clip hue-green" key={s.id} data-on={on(i)}>
                  {s.prop}
                </span>
              ))}
            </div>
            <div className="track track-type" aria-hidden="true">
              {scenes.map((s, i) => (
                <span className="cell" key={s.id} data-on={on(i)}>
                  <span className="clip hue-gold" style={{ flex: "0 0 11%", marginLeft: "10%" }} />
                  <span className="clip hue-gold" style={{ flex: `0 1 ${24 + s.heavy.length * 3}%` }}>
                    {s.heavy}
                  </span>
                </span>
              ))}
            </div>
            <div className="track track-moves" aria-hidden="true">
              {scenes.map((s, i) => (
                <span className="cell" key={s.id} data-on={on(i)}>
                  <span className="clip hue-teal" style={{ flex: "0 0 22%" }}>
                    {s.from}
                  </span>
                  <span className="clip hue-orange" style={{ flex: "1 1 0" }}>
                    {s.kind ? s.name : "drift"}
                  </span>
                </span>
              ))}
            </div>
            <div className="track-free track-sound" aria-hidden="true">
              {events.map((e, i) => (
                <i
                  key={i}
                  className={`hue-${e.hue}`}
                  style={{ left: pct(e.t), top: `${12 + ((i * 37) % 64)}%` }}
                />
              ))}
            </div>
            <div className="track-free track-voice" aria-hidden="true">
              <Wave values={voice} />
            </div>
            <div className="track-free track-music" aria-hidden="true">
              {music.map((m) => (
                <span key={m.at} style={{ left: pct(m.at * SCENE), width: pct(m.n * SCENE) }}>
                  {Array.from({ length: m.n * 2 }, (_, i) => (
                    <i key={i} />
                  ))}
                </span>
              ))}
            </div>
            <div className="playhead" ref={headRef} aria-hidden="true" />
          </div>
        </div>
      </section>

      {phase === "empty" && (
        <div className="lap-start">
          <button type="button" onClick={() => setPhase("build")}>
            <Play size={28} fill="currentColor" aria-hidden="true" /> Build it
          </button>
          <svg className="tap" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1 1l13 5.4-5.6 2L6 14z" />
          </svg>
        </div>
      )}

      {started && !intro && (
        <div className="crew" aria-hidden="true">
          {building ? (
            Object.entries(crew).map(([name, at]) => {
              const [x, y] = at(index, fill);
              return <Cursor key={name} name={name} x={x} y={y} />;
            })
          ) : (
            <>
              <Cursor
                name="review"
                x={wander[index % wander.length][0]}
                y={wander[index % wander.length][1]}
              />
              <Cursor name="rhythm" x={8 + ((index + (quarter + 1) / 4) / scenes.length) * 59} y={92} />
            </>
          )}
        </div>
      )}
    </div>
  );
}
