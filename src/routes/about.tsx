import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { experience, projects, skills } from "../lib/data/content";
import { pageHead } from "../lib/head";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Paarangat Jain",
      "My work on assistive technology at Monash University, education and technical skills.",
      "/about",
    ),
  component: About,
});
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const now = new Date();
const thisMonth = now.getFullYear() * 12 + now.getMonth();
function month(text: string) {
  const [name, year] = text.split(" ");
  return Number(year) * 12 + MONTHS.indexOf(name);
}
// Months as year*12 + index; a role's end is exclusive.
const roles = experience
  .map((e) => {
    const [from, to] = e.period.split(" – ");
    const ongoing = to === "present";
    return {
      ...e,
      ongoing,
      start: month(from),
      end: ongoing ? thisMonth + 1 : month(to) + 1,
    };
  })
  .sort((a, b) => a.start - b.start);
const first = Math.floor(roles[0].start / 12) * 12;
const last = Math.ceil(Math.max(...roles.map((r) => r.end)) / 3) * 3;
const span = last - first;
const pct = (m: number) => `${((m - first) / span) * 100}%`;
const ticks = Array.from({ length: span / 3 + 1 }, (_, i) => first + i * 3);
function Timeline() {
  const vars = {
    "--quarters": span / 3,
    "--now": pct(thisMonth + 1),
  } as React.CSSProperties;
  return (
    <div className="chart" style={vars}>
      <div className="chart-row chart-axis" aria-hidden="true">
        <div />
        <div className="chart-track">
          {ticks.map((t) => (
            <span
              key={t}
              style={{ left: pct(t) }}
              className={t % 12 ? undefined : "year"}
            >
              {t % 12 ? MONTHS[t % 12] : Math.floor(t / 12)}
            </span>
          ))}
          <b>Now</b>
        </div>
      </div>
      <ol>
        {roles.map((r) => (
          <li className="chart-row" key={r.role}>
            <div className="chart-label">
              <h3>{r.role}</h3>
              <p>
                {r.organisation} · {r.period}
              </p>
            </div>
            <div className="chart-track" aria-hidden="true">
              <span
                className={r.ongoing ? "bar ongoing" : "bar"}
                style={{
                  left: pct(r.start),
                  width: `${((r.end - r.start) / span) * 100}%`,
                }}
              />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
function About() {
  return (
    <main className="wrap page about" id="main-content">
      <section data-enter="">
        <div>
          <h1>
            About <em>me</em>
          </h1>
          <p>
            I’m Paarangat Jain. I’m studying Computer Science at Monash
            University in Melbourne, with a minor in Mathematics. I’ll graduate
            in July 2027.
          </p>
          <p>
            I lead the Tactile Display Project at the Monash Assistive
            Technology Team (MATT). We’re working on a low-cost refreshable
            Braille display for blind and low-vision users.
          </p>
          <p>
            I lead development of the companion app and help with operations and
            digital experience across MATT. That means some days I’m writing
            React Native code, and on others I’m working out what to ask in a
            user survey.
          </p>
          <p>
            I enjoy full-stack web development and building mobile apps with
            React Native and Expo. I also like digging into systems and
            algorithms. Building{" "}
            <a href={projects.find((p) => p.id === "inkboard")?.visit}>
              Inkboard
            </a>
            , for instance, got me thinking about how to merge edits to a
            handwritten page while keeping the notes on the device.
          </p>
          <p>
            I’m interested in applied AI and deep learning, especially how to
            tell whether a suggestion is actually useful. At UniHack, I worked
            on{" "}
            <a href={projects.find((p) => p.id === "skilliton")?.visit}>
              Skilliton
            </a>
            , which suggests students who could teach each other a skill.
          </p>
          <p>
            Outside uni, I’m usually trying a new Melbourne restaurant, watching
            a K-drama or catching the latest Marvel film.
          </p>
          <a className="button" href="/Paarangat-Jain-Resume.pdf">
            Read résumé <ArrowUpRight />
          </a>
        </div>
        <figure className="photo">
          <img
            src="/images/dharamshala.jpg"
            alt="The snow-covered Dhauladhar range above the town"
          />
          <figcaption>Dharamshala, India</figcaption>
        </figure>
      </section>
      <h2>Experience</h2>
      <Timeline />
      <h2>Skills</h2>
      <dl className="skill-groups">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
      <a className="text" href="/#contact">
        Get in touch <ArrowUpRight />
      </a>
    </main>
  );
}
