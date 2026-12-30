import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, X } from "lucide-react";
import { profile, scenes } from "./data";
import { Cutout, SceneCard } from "./Poster";

const SCENE = 3.2; // seconds per scene
const TOTAL = scenes.length * SCENE;
const ENTER = 0.7; // seconds the transition takes, matches --dur-scene

// cubic-bezier(0.16, 1, 0.3, 1), the curve every scene enters on
const bez = (p, a, b) => 3 * (1 - p) ** 2 * p * a + 3 * (1 - p) * p ** 2 * b + p ** 3;
const curvePoint = (p) => [bez(p, 0.16, 0.3), bez(p, 1, 1)];

const timecode = (t) => {
  const s = Math.floor(t);
  const f = Math.floor((t - s) * 30);
  return `00:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
};

// Agents that push each scene into place, named after the work they stand for.
const agents = [
  { name: "RAG", hue: "teal", spots: [[16, 30], [70, 78], [12, 62], [74, 34], [18, 80], [70, 28], [14, 40], [66, 76]] },
  { name: "Evals", hue: "pink", spots: [[68, 84], [14, 36], [66, 30], [16, 82], [68, 40], [12, 74], [64, 82], [12, 44]] },
  { name: "Robotics", hue: "orange", spots: [[58, 52], [54, 24], [48, 84], [56, 56], [50, 22], [58, 82], [56, 24], [54, 30]] },
];

// Runs only after the visitor presses "Play my intro", so sound is expected.
const startIntro = (video) => {
  video?.play().catch(() => {});
};

export default function Reel({ children }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState(null);
  const [playing, setPlaying] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [intro, setIntro] = useState(false);
  const time = useRef(0);
  const indexRef = useRef(0);
  const visible = useRef(true);
  const rootRef = useRef(null);
  const headRef = useRef(null);
  const codeRef = useRef(null);
  const rangeRef = useRef(null);
  const dotRef = useRef(null);
  const introButton = useRef(null);

  const paint = useCallback(() => {
    const t = time.current;
    if (headRef.current) headRef.current.style.transform = `translateX(${(t / TOTAL) * 100}%)`;
    if (codeRef.current) codeRef.current.textContent = timecode(t);
    if (rangeRef.current) rangeRef.current.value = t;
    if (dotRef.current) {
      const [x, y] = curvePoint(Math.min((t % SCENE) / ENTER, 1));
      dotRef.current.setAttribute("cx", 8 + x * 184);
      dotRef.current.setAttribute("cy", 82 - y * 70);
    }
    const next = Math.min(Math.floor(t / SCENE), scenes.length - 1);
    if (next !== indexRef.current) {
      setPrev(indexRef.current);
      indexRef.current = next;
      setIndex(next);
    }
  }, []);

  const seek = (t) => {
    time.current = Math.max(0, Math.min(t, TOTAL - 0.01));
    paint();
  };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
    });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || intro) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      // the first frame can be stamped earlier than `last`
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.1);
      last = now;
      if (visible.current) {
        time.current = (time.current + dt) % TOTAL;
        paint();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, intro, paint]);

  const closeIntro = () => {
    setIntro(false);
    requestAnimationFrame(() => introButton.current?.focus());
  };

  const scene = scenes[index];

  return (
    <div className="reel" ref={rootRef}>
      <div className="panel reel-copy">{children}</div>

      <div className="panel reel-side">
        <figure className="curve">
          <figcaption>Motion</figcaption>
          <svg viewBox="0 0 200 92" aria-hidden="true">
            <path className="curve-grid" d="M8 82H192M8 12H192M8 12V82M192 12V82" />
            <path className="curve-line" d="M8 82C37.4 12 63.2 12 192 12" />
            <circle ref={dotRef} className="curve-dot" cx="8" cy="82" r="4.5" />
          </svg>
        </figure>
        <div className="scene-tools">
          <h2>In this scene</h2>
          <ul>
            {scene.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
        <a className="btn btn-line scene-link" href={scene.href}>
          {scene.link}
        </a>
      </div>

      <div className="stage" aria-label="Reel stage" role="group">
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
              aria-label={`${profile.shortName} introduces himself`}
            />
            <button type="button" className="stage-btn" onClick={closeIntro} autoFocus>
              <X size={16} aria-hidden="true" /> Back to the reel
            </button>
          </>
        ) : (
          <>
            {prev !== null && prev !== index && (
              <div className="stage-layer" key={`prev-${prev}`} aria-hidden="true">
                <SceneCard scene={scenes[prev]} still />
              </div>
            )}
            <div className={`stage-layer enter-${scene.from}`} key={`now-${index}`}>
              <SceneCard scene={scene} still={prev === null} />
            </div>
            <div className="stage-agents" aria-hidden="true">
              {agents.map((a) => (
                <span
                  key={a.name}
                  className={`agent agent-${a.hue}`}
                  style={{ "--x": a.spots[index][0], "--y": a.spots[index][1] }}
                >
                  <svg viewBox="0 0 16 16" width="16" height="16">
                    <path d="M1 1l13 5.4-5.6 2L6 14z" />
                  </svg>
                  <b>{a.name}</b>
                </span>
              ))}
            </div>
            <button
              type="button"
              className="stage-btn"
              ref={introButton}
              onClick={() => setIntro(true)}
            >
              <Volume2 size={16} aria-hidden="true" /> Play my intro
            </button>
          </>
        )}
      </div>

      <div className="panel timeline">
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
            00:00:00
          </span>
          <span className="timeline-scene">
            Scene {index + 1} of {scenes.length}
          </span>
        </div>

        <div className="tracks">
          <div className="track-names" aria-hidden="true">
            <span>Scenes</span>
            <span>Words</span>
            <span>Cut-outs</span>
            <span>Moves</span>
          </div>
          <div className="track-area">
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
            <div className="track track-scenes">
              {scenes.map((s, i) => (
                <button
                  type="button"
                  key={s.id}
                  className={`clip clip-scene sheet-${s.sheet}`}
                  aria-current={i === index ? "true" : undefined}
                  aria-label={`Scene ${i + 1}: ${s.light} ${s.heavy}`}
                  onClick={() => {
                    setIntro(false);
                    seek(i * SCENE);
                  }}
                >
                  <Cutout art={s.art} eager />
                </button>
              ))}
            </div>
            <div className="track track-words" aria-hidden="true">
              {scenes.map((s) => (
                <span className="slot" key={s.id}>
                  {`${s.light} ${s.heavy}`.split(" ").map((w, i) => (
                    <i key={i} style={{ flexGrow: w.length }} />
                  ))}
                </span>
              ))}
            </div>
            <div className="track track-art" aria-hidden="true">
              {scenes.map((s) => (
                <span className="slot" key={s.id}>
                  <i>{s.art}</i>
                </span>
              ))}
            </div>
            <div className="track track-moves" aria-hidden="true">
              {scenes.map((s) => (
                <span className="slot" key={s.id}>
                  <i>{s.from}</i>
                </span>
              ))}
            </div>
            <div className="playhead" ref={headRef} aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
