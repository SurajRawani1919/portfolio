import { profile } from "./data";

const asset = (name) => `${import.meta.env.BASE_URL}cutouts/${name}.webp`;

export function Cutout({ art, className = "", eager = false }) {
  return (
    <img
      className={`cutout cutout-${art} ${className}`}
      src={asset(art)}
      alt=""
      width="1000"
      height="1000"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

const SEAL =
  "M50 5C60 3 67 9 76 13C87 17 91 27 93 38C96 48 98 57 91 67C86 77 82 88 70 91C60 94 52 98 41 94C30 92 20 89 14 78C8 69 3 60 6 48C7 37 9 27 19 19C28 11 39 7 50 5Z";

function Envelope() {
  return (
    <svg className="envelope" viewBox="0 0 300 190" aria-hidden="true">
      <rect className="env-paper" x="1" y="1" width="298" height="188" rx="3" />
      <path className="env-fold" d="M2 188L118 92M298 188L182 92" />
      <path className="env-flap" d="M2 2L136 108Q150 118 164 108L298 2Z" />
      <g className="env-seal">
        <g transform="translate(103 62) scale(.94)">
          <path className="seal-wax" d={SEAL} />
          <circle className="seal-ring" cx="50" cy="50" r="32" />
          <text className="seal-letter" x="50" y="66" textAnchor="middle">
            S
          </text>
        </g>
      </g>
    </svg>
  );
}

function Stamp() {
  return (
    <div className="post-stamp">
      <div className="stamp-paper">
        <img src={profile.heroPhoto} alt="" />
        <span>AI/ML</span>
        <span>Suraj</span>
      </div>
      <svg className="postmark" viewBox="0 0 200 110" aria-hidden="true">
        <defs>
          <path id="postmark-arc" d="M19 55a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
        </defs>
        <circle cx="55" cy="55" r="48" />
        <circle cx="55" cy="55" r="29" />
        <text className="postmark-ring">
          <textPath href="#postmark-arc" textLength="220">
            NEW DELHI INDIA NEW DELHI INDIA
          </textPath>
        </text>
        <text className="postmark-mid" x="55" y="60" textAnchor="middle">
          DELHI
        </text>
        <path d="M106 28q12-9 24 0t24 0 24 0M106 46q12-9 24 0t24 0 24 0M106 64q12-9 24 0t24 0 24 0M106 82q12-9 24 0t24 0 24 0" />
      </svg>
    </div>
  );
}

/** One 9:16 scene: paper, disc, object, and a line that lands word by word. */
export function SceneCard({ scene, no, still = false }) {
  const light = scene.light.split(" ");
  const heavy = scene.heavy.split(" ");
  const word = (w, i) => (
    <span className="scene-word" key={i} style={{ "--i": i }}>
      {w}{" "}
    </span>
  );
  return (
    <div
      className={`scene sheet-${scene.sheet} scene-${scene.id} ${scene.giant ? "is-giant" : ""} ${still ? "is-still" : ""}`}
    >
      <span className="scene-disc" />
      <span className="scene-tag">
        <i />
        <svg viewBox="0 0 10 16" aria-hidden="true">
          <path d="M6 0L0 9h4l-1 7 7-10H6z" />
        </svg>
        <b>{no}</b>
      </span>
      {scene.art && <Cutout art={scene.art} eager />}
      {scene.kind === "post" && <Envelope />}
      {scene.kind === "stamp" && <Stamp />}
      {scene.kind === "letter" && (
        <span className="letter">
          <span className="signature">Suraj</span>
        </span>
      )}
      <p className="scene-line">
        <span className="scene-light">{light.map(word)}</span>
        <span className="scene-heavy" style={{ "--len": scene.heavy.length }}>
          {heavy.map((w, i) => word(w, i + light.length))}
        </span>
      </p>
      <span className="scene-credit">
        Made by
        <br />
        Suraj Rawani
      </span>
    </div>
  );
}
