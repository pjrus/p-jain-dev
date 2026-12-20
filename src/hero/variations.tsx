import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  FileDown,
  UserRound,
  Layers,
  Mail,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";
import { Actions, Available, Byline, Name, Portrait, resume } from "./shared";
import { projects, education, experience } from "../lib/data/content";
import { Bouquet, Tramline } from "./illustrations";

export function Skyline() {
  return (
    <section className="hero skyline">
      <div className="wrap" data-enter="">
        <Byline />
        <h1 id="hero-title">
          Made in <em>Melbourne.</em>
        </h1>
        <p>
          I’m a Monash computer science student building web apps, mobile tools
          and assistive technology.
        </p>
        <Actions />
      </div>
      <Tramline />
    </section>
  );
}

const faces = ["Serif", "Sans", "Mono"];
export function Typeset() {
  const [face, select] = useState(0);
  const uni = education[0];
  return (
    <section className="hero typeset">
      <div className="wrap split" data-enter="">
        <div>
          <Byline />
          <h1 id="hero-title">
            A résumé <br />
            in <em>type.</em>
          </h1>
          <p>
            I built Ressie to turn a form into a typeset résumé in your browser.
            Try a typeface on mine.
          </p>
          <div className="actions">
            <a
              className="button"
              href={projects.find((p) => p.id === "ressie")!.visit}
            >
              Try Ressie <ArrowUpRight />
            </a>
            <a className="text" href={resume}>
              My résumé <FileDown />
            </a>
          </div>
        </div>
        <div className="proof">
          <div className="fonts" role="group" aria-label="Preview typeface">
            {faces.map((name, i) => (
              <button
                key={name}
                aria-pressed={face === i}
                onClick={() => select(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="sheet" key={face} data-font={faces[face]}>
            <strong>Paarangat Jain</strong>
            <div>Software developer · Melbourne</div>
            <b>
              <GraduationCap />
              Education
            </b>
            <div>{uni.institution}</div>
            <span>{uni.award}</span>
            <b>
              <BriefcaseBusiness />
              Experience
            </b>
            {experience.slice(0, 2).map((e) => (
              <div key={e.role}>
                {e.role}
                <span>{e.organisation}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Garden() {
  return (
    <section className="hero garden">
      <div className="wrap split" data-enter="">
        <div>
          <Available />
          <h1 id="hero-title">
            Hi, I’m <br />
            <em>Paarangat.</em>
          </h1>
          <p>
            I build software for the web and mobile. At Monash, I help develop
            low-cost Braille displays.
          </p>
          <Actions />
        </div>
        <Bouquet />
      </div>
    </section>
  );
}

const keys = [
  { name: "Projects", href: "#projects", Icon: Layers },
  { name: "About me", href: "/about/", Icon: UserRound },
  { name: "Résumé", href: resume, Icon: FileDown },
  { name: "Contact", href: "#contact", Icon: Mail },
];
export function Keypad() {
  return (
    <section className="hero keypad">
      <div className="wrap split" data-enter="">
        <div>
          <Portrait />
          <Name />
          <p>
            Melbourne software developer working on local-first apps and
            assistive technology.
          </p>
          <Available />
        </div>
        <div className="keyboard">
          {keys.map(({ name, href, Icon }) => (
            <a key={name} href={href}>
              <Icon />
              {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

const samples = ["inkboard", "braille-visualiser", "ressie"].map((id) =>
  projects.find((p) => p.id === id)!,
);
export function Gallery() {
  return (
    <section className="hero gallery">
      <div className="wrap" data-enter="">
        <Available />
        <h1 id="hero-title">
          Things I’ve <em>built.</em>
        </h1>
        <p>
          I’m Paarangat Jain, a developer in Melbourne. Explore my tools for
          writing, sketching and prototyping Braille keyboards.
        </p>
        <a className="text" href="#projects">
          See all projects <ArrowDown />
        </a>
      </div>
      <div className="screens">
        {samples.map((p) => (
          <a key={p.id} href={p.visit} aria-label={`Open ${p.title}`}>
            <img src={p.image} width={p.width} height={p.height} alt={p.alt} />
          </a>
        ))}
      </div>
    </section>
  );
}
