import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { profile } from "./data";

/** The talking intro: plays silently while on screen, one press restarts it with sound. */
export default function IntroVideo() {
  const ref = useRef(null);
  const [silent, setSilent] = useState(true);

  useEffect(() => {
    const video = ref.current;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) video.pause();
        else if (video.muted && !still) video.play().catch(() => {});
      },
      { threshold: 0.4 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const listen = () => {
    const video = ref.current;
    video.muted = false;
    video.loop = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    video.focus();
  };

  return (
    <div className="intro-video">
      <video
        ref={ref}
        src={profile.heroVideo}
        poster={profile.heroPhoto}
        width="900"
        height="1200"
        muted
        loop
        controls
        playsInline
        preload="none"
        aria-label={`${profile.shortName} introduction video`}
        onVolumeChange={(e) => setSilent(e.currentTarget.muted)}
      />
      {silent && (
        <button type="button" className="btn btn-export" onClick={listen}>
          <Volume2 size={18} aria-hidden="true" /> Hear my intro
        </button>
      )}
    </div>
  );
}
