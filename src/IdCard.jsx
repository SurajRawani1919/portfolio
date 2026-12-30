import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { profile } from "./data";

const details = {
  name: profile.name,
  role: profile.role,
  location: profile.location,
  skills: ["Generative AI & RAG", "LLM evaluation", "Physical AI & robotics"],
  github: profile.github.replace("https://", ""),
};

/** Photo card used when WebGL or the 3D bundle is unavailable. */
function FlatCard() {
  return (
    <>
      <span className="idcard-anchor" aria-hidden="true" />
      <motion.div
        className="idcard-pendulum"
        initial={{ rotate: -18, y: -80, opacity: 0 }}
        whileInView={{ rotate: [-18, 10, -8, 5, -3, 0], y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{
          duration: 1.35,
          ease: [0.22, 1, 0.36, 1],
          times: [0, 0.28, 0.5, 0.7, 0.88, 1],
        }}
      >
        <span className="idcard-string" aria-hidden="true" />
        <span className="idcard-clip" aria-hidden="true" />
        <div className="idcard">
          <img src={profile.heroPhoto} alt={profile.name} />
        </div>
      </motion.div>
    </>
  );
}

export default function IdCard() {
  const stageRef = useRef(null);
  const holderRef = useRef(null);
  const cardRef = useRef(null);
  const [mode, setMode] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    const holder = holderRef.current;

    const load = async () => {
      // a fresh canvas each time, since a disposed one keeps its old context
      const canvas = document.createElement("canvas");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `ID card of ${profile.name}, ${profile.role}`);
      holder.replaceChildren(canvas);
      try {
        const { mountIdCard } = await import("./idCardScene.js");
        if (cancelled) return;
        const card = await mountIdCard(canvas, {
          photo: profile.heroPhoto,
          details,
          reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
          onLost: () => {
            cardRef.current?.dispose();
            cardRef.current = null;
            cancelled = true;
            setMode("flat");
          },
        });
        if (cancelled) {
          card.dispose();
          return;
        }
        cardRef.current = card;
        setMode("3d");
      } catch {
        if (!cancelled) setMode("flat");
      }
    };

    // Starting WebGL blocks the page for a moment, so wait until the visitor
    // scrolls: the hero reel must not stutter.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        load();
      },
      { rootMargin: "500px" }
    );
    const stage = stageRef.current;
    const watch = () => io.observe(stage);
    if (window.scrollY > 0) watch();
    else window.addEventListener("scroll", watch, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", watch);
      io.disconnect();
      cardRef.current?.dispose();
      cardRef.current = null;
    };
  }, []);

  return (
    <div className="idcard-stage" ref={stageRef}>
      {mode === "flat" ? (
        <FlatCard />
      ) : (
        <>
          <div className="idcard-3d" ref={holderRef} />
          {mode === "3d" && (
            <button
              type="button"
              className="idcard-flip"
              onClick={() => cardRef.current?.flip()}
            >
              <RefreshCw size={16} aria-hidden="true" /> Drag or tap to flip
            </button>
          )}
        </>
      )}
    </div>
  );
}
