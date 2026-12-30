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

/** One 9:16 scene: paper, disc, cut-out, and a line that lands word by word. */
export function SceneCard({ scene, still = false }) {
  const words = [
    ...scene.light.split(" ").map((w) => ({ w, heavy: false })),
    ...scene.heavy.split(" ").map((w) => ({ w, heavy: true })),
  ];
  const lightCount = scene.light.split(" ").length;
  const word = ({ w }, i) => (
    <span className="scene-word" key={i} style={{ "--i": i }}>
      {w}{" "}
    </span>
  );
  return (
    <div className={`scene sheet-${scene.sheet} scene-${scene.id} ${still ? "is-still" : ""}`}>
      <span className="scene-disc" />
      <span className="scene-dot" />
      <svg className="scene-cross" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 3l5 5 5-5 4 4-5 5 5 5-4 4-5-5-5 5-4-4 5-5-5-5z" />
      </svg>
      {scene.big && <span className="scene-big">{scene.big}</span>}
      <Cutout art={scene.art} eager />
      <p className="scene-line">
        <span className="scene-light">{words.slice(0, lightCount).map(word)}</span>
        <span className="scene-heavy">
          {words.slice(lightCount).map((x, i) => word(x, i + lightCount))}
        </span>
      </p>
    </div>
  );
}
