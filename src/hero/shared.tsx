import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Globe2 } from "lucide-react";
export const resume = "/Paarangat-Jain-Resume.pdf";
export function Portrait() {
  return (
    <a className="portrait" href="/about" aria-label="About Paarangat Jain">
      <img
        src="/images/paarangat-jain.webp"
        alt="Paarangat Jain"
        width="300"
        height="300"
      />
    </a>
  );
}
export function Available() {
  return (
    <div className="status">
      <i />
      Open to graduate roles from July 2027
    </div>
  );
}
export function Actions() {
  return (
    <div className="actions">
      <a className="button" href="#projects">
        View projects <ArrowDown />
      </a>
      <a className="text" href={resume} target="_blank" rel="noreferrer">
        Résumé <ArrowUpRight />
      </a>
    </div>
  );
}
export function Name() {
  return (
    <h1 id="hero-title">
      Paarangat <em>Jain</em>
    </h1>
  );
}
export function Byline() {
  return (
    <div className="byline">
      <Portrait />
      <div>
        Paarangat Jain<span>Software developer</span>
      </div>
    </div>
  );
}
export function useMelbourneTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Australia/Melbourne",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const id = setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);
  return time;
}
export function Edge() {
  const time = useMelbourneTime();
  return (
    <div className="wrap bottom">
      <a href="#projects">
        <ArrowDown />
        Scroll to explore
      </a>
      <span>
        <Globe2 /> Melbourne, AU {time && " · " + time}
      </span>
    </div>
  );
}
