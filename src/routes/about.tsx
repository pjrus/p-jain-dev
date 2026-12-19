import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code,
  GraduationCap,
  Users,
} from "lucide-react";
import { milestones, projects } from "../lib/data/content";
import { pageHead } from "../lib/head";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Paarangat Jain",
      "My work on assistive technology at Monash University, and milestones from school to graduation.",
      "/about",
    ),
  component: About,
});
const icons = {
  study: GraduationCap,
  work: BriefcaseBusiness,
  lead: Users,
  project: Code,
};
function Timeline() {
  let year = "";
  return (
    <ol className="milestones">
      {milestones.flatMap((m, i) => {
        const project = projects.find((p) => p.id === m.project);
        const Icon = icons[m.kind as keyof typeof icons];
        const items = [];
        const y = m.date.split(" ")[1];
        if (y !== year) {
          year = y;
          items.push(
            <li className="year" key={year}>
              <h3>{year}</h3>
            </li>,
          );
        }
        items.push(
          <li
            key={m.title}
            className={`milestone ${i % 2 ? "right" : "left"}${m.upcoming ? " upcoming" : ""}`}
          >
            <article>
              <span className="when">
                <Icon aria-hidden="true" />
                {m.date}
                {m.upcoming && " · upcoming"}
              </span>
              <h4>{m.title}</h4>
              <p>{m.detail}</p>
              {project?.visit && (
                <a className="text" href={project.visit}>
                  See {project.title} <ArrowUpRight />
                </a>
              )}
            </article>
          </li>,
        );
        return items;
      })}
    </ol>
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
      <h2>Milestones</h2>
      <Timeline />
      <a className="text" href="/#contact">
        Get in touch <ArrowUpRight />
      </a>
    </main>
  );
}
