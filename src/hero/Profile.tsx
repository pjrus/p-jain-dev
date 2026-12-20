import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SkillsMarquee } from "../lib/SkillsMarquee";
import { Portrait, resume } from "./shared";

const facts = [
  ["Availability", "Open to graduate roles", "from July 2027"],
  ["Work rights", "Australian citizen"],
  ["Focus", "Meaningful impact", "through work that makes a real difference"],
  ["Scope", "Web, mobile, AI tools"],
];

export function Profile() {
  return (
    <section className="hero profile" data-hero="">
      <div className="wrap profile-grid" data-enter="">
        <div className="profile-copy">
          <h1 id="hero-title">
            <em>
              Paarangat <br />
              Jain
            </em>
            , developer <br />
            in Melbourne.
          </h1>
          <p>
            Computer science student at Monash University building practical
            software products—from local-first web tools and AI-powered apps to
            full-stack and mobile applications.
          </p>
          <div className="actions">
            <a className="button" href="#projects">
              See my work <ArrowDown />
            </a>
            <a
              className="button outline"
              href={resume}
              target="_blank"
              rel="noreferrer"
            >
              Read my résumé (PDF) <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="profile-card">
          <div className="card-head" aria-hidden="true">
            <span>Field profile</span>
            <span>Melbourne, AU</span>
          </div>
          <div className="card-id">
            <Portrait />
            <div>
              <strong>Paarangat Jain</strong>
              <span>Monash CS (Maths minor)</span>
              <b>Full-stack &amp; mobile software</b>
            </div>
          </div>
          <dl>
            {facts.map(([label, value, note]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {label === "Availability" && <i aria-hidden="true" />}
                  {value}
                  {note && <span>{note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <SkillsMarquee />
    </section>
  );
}
