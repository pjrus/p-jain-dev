import { useEffect, useRef, useState } from "react";
import {
  AppWindow,
  Smartphone,
  BrainCircuit,
  Network,
  Cpu,
  GitBranch,
  Accessibility,
  Pause,
  Play,
} from "lucide-react";

const disciplines = [
  [AppWindow, "Full-stack web development"],
  [Smartphone, "Mobile apps · React Native & Expo"],
  [BrainCircuit, "Applied AI"],
  [Network, "Deep learning"],
  [Cpu, "Systems"],
  [GitBranch, "Algorithms"],
  [Accessibility, "Accessibility engineering"],
] as const;

export function SkillsMarquee() {
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [motionKnown, setMotionKnown] = useState(false);
  const expanded = paused || reduced;
  // The scrolling window is a tab stop only while it actually moves.
  // Reduced motion and an explicit pause already show every skill.
  const canFocusWindow = motionKnown && !expanded;
  const stopped = hover || focus;
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    setMotionKnown(true);
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = track.current!;
    if (expanded) return;
    let frame = 0;
    function sync() {
      cancelAnimationFrame(frame);

      const animation = el.getAnimations()[0];
      if (!animation) return;
      const initial = animation.playbackRate;
      const target = stopped ? 0 : 1;
      if (initial === target) return;
      // Ease the speed without resetting the loop's current position.
      const start = performance.now();
      function step(now: number) {
        const t = Math.min(1, Math.max(0, (now - start) / 180));
        animation.updatePlaybackRate(
          initial + (target - initial) * t * (2 - t),
        );
        if (t < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    }
    sync();

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [stopped, expanded]);

  return (
    <div
      className="skills"
      role="region"
      data-expanded={expanded}
      aria-label="Core skills"
    >
      <div className="wrap skills-inner">
        <div
          className="skills-window"
          tabIndex={canFocusWindow ? 0 : undefined}
          role="group"
          aria-label={
            expanded ? "Skills list" : "Skills list. Focus to pause scrolling."
          }
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") setHover(true);
          }}
          onPointerLeave={() => setHover(false)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
        >
          <div className="skills-track" ref={track}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {disciplines.map(([Icon, name]) => (
                  <li key={name}>
                    <Icon aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          title={paused ? "Resume scrolling" : "Pause and show all skills"}
          aria-label={paused ? "Resume skills marquee" : "Pause skills marquee"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </div>
  );
}
