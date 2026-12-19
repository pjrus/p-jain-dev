import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  PenLine,
  Trash2,
} from "lucide-react";
import { projects } from "../lib/data/content";
import { Actions, Available, Byline, Portrait } from "./shared";

const alphabet = [..."paarangat"].map((c) => ({
  char: c,
  dots: (
    { p: "1234", a: "1", r: "1235", n: "1345", g: "1245", t: "2345" } as Record<
      string,
      string
    >
  )[c],
}));
export function Braille() {
  const [index, select] = useState(0);
  const { char, dots } = alphabet[index];
  return (
    <section className="hero braille">
      <div className="wrap split" data-enter="">
        <div>
          <Byline />
          <h1 id="hero-title">
            Software you
            <br /> can <em>feel.</em>
          </h1>
          <p>
            At Monash, I work on refreshable Braille displays. Try reading my
            first name, one letter at a time.
          </p>
          <Actions />
        </div>
        <div className="reader">
          <div
            className="cell"
            role="img"
            aria-label={`Braille letter ${char}. Raised dots ${dots.split("").join(", ")}`}
          >
            {[1, 4, 2, 5, 3, 6].map((dot) => (
              <i key={dot} className={dots.includes(String(dot)) ? "up" : ""} />
            ))}
          </div>
          <div className="letters" role="group" aria-label="Choose a letter">
            {alphabet.map(({ char }, i) => (
              <button
                key={i}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                {i === 0 ? char.toUpperCase() : char}
              </button>
            ))}
          </div>
          <span className="readout" aria-live="polite">
            Raised dot{dots.length > 1 ? "s" : ""} {dots.split("").join(" · ")}
          </span>
        </div>
      </div>
    </section>
  );
}

function SketchPad() {
  const surface = useRef<SVGSVGElement>(null);
  const current = useRef<SVGPathElement | null>(null);
  const [marked, setMarked] = useState(false);
  return (
    <div className="pad">
      <svg
        ref={surface}
        viewBox="0 0 480 340"
        aria-label="Drawing area"
        role="img"
        onPointerDown={(e) => {
          const svg = e.currentTarget;
          svg.setPointerCapture(e.pointerId);
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
            svg.getScreenCTM()!.inverse(),
          );
          const line = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "path",
          );
          line.setAttribute("d", `M${p.x} ${p.y}l0.1 0.1`);
          svg.append(line);
          current.current = line;
          setMarked(true);
        }}
        onPointerMove={(e) => {
          if (
            !current.current ||
            !e.currentTarget.hasPointerCapture(e.pointerId)
          )
            return;
          const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
            e.currentTarget.getScreenCTM()!.inverse(),
          );
          current.current.setAttribute(
            "d",
            current.current.getAttribute("d") + ` L${p.x} ${p.y}`,
          );
        }}
        onLostPointerCapture={() => {
          current.current = null;
        }}
      >
        <g>
          <path d="M32 261 Q75 212 95 182L112 198 196 70 241 146 269 121 346 229 381 174 449 261 Q250 252 31 265M150 141l32-14 12 16 12-20 22 5 M231 161l9-14 M260 133l18 21 4-13 M32 280q105-10 319 1M145 298q102-9 174-3" />
          <path
            d="M339 60c-51 2-39 72 4 67 45-4 38-74-7-66m4-27 2-20m1 132 1 16m-59-67-21 2m130-7 21-2m-116-36-15-14m99 95 15 15m-14-97 14-15"
            stroke="#cb6714"
          />
        </g>
      </svg>
      <div>
        <span>
          <PenLine />
          Draw here
        </span>
        <button
          disabled={!marked}
          onClick={() => {
            surface.current
              ?.querySelectorAll(":scope > path")
              .forEach((path) => path.remove());
            setMarked(false);
          }}
        >
          <Trash2 />
          Clear
        </button>
      </div>
    </div>
  );
}
export function Sketch() {
  return (
    <section className="hero sketch">
      <div className="wrap split" data-enter="">
        <div>
          <Byline />
          <h1 id="hero-title">
            Tools for
            <br />
            <em>thinking.</em>
          </h1>
          <p>
            I built Inkboard so I could sketch, type and mark up PDFs on the
            same canvas. Everything stays on your device.
          </p>
          <div className="actions">
            <a
              className="button"
              href={projects.find((p) => p.id === "inkboard")!.visit}
            >
              Open Inkboard <ArrowUpRight />
            </a>
            <a className="text" href="#projects">
              All projects <ArrowDown />
            </a>
          </div>
        </div>
        <SketchPad />
      </div>
    </section>
  );
}

const work = projects.filter((p) => p.featured).reverse();
export function Workbench() {
  const [idx, set] = useState(1);
  const entry = work[idx];
  return (
    <section className="hero workbench">
      <div className="wrap split" data-enter="">
        <div>
          <Available />
          <h1 id="hero-title">
            Hi, I’m <em>Paarangat.</em>
          </h1>
          <p>
            I’m a Melbourne developer building tools for learning, writing and
            accessibility.
          </p>
          <Actions />
        </div>
        <div className="featured">
          <a href={entry.visit} aria-label={`Open ${entry.title}`}>
            <img key={entry.id} src={entry.image} alt={entry.alt} />
          </a>
          <div>
            <a href={entry.visit} aria-live="polite">
              {entry.title}
              <ArrowUpRight />
            </a>
            <button
              aria-label="Previous project"
              onClick={() => set((idx + work.length - 1) % work.length)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next project"
              onClick={() => set((idx + 1) % work.length)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Letter() {
  return (
    <section className="hero letter">
      <div className="wrap" data-enter="">
        <div className="letterhead">
          <span>Melbourne, Australia</span>
          <Portrait />
        </div>
        <h1 id="hero-title">
          Hello, I’m <em>Paarangat.</em>
        </h1>
        <p>
          I study computer science at Monash. Right now I’m working on Braille
          displays and building{" "}
          <a href="#projects">software that works offline</a>.
        </p>
        <p>
          I’m looking for a graduate role from July 2027. If that sounds like
          your team, <a href="#contact">I’d love to hear from you</a>.
        </p>
        <div className="sign">Paarangat Jain</div>
      </div>
    </section>
  );
}
