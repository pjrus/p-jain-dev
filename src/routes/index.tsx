import { Hero } from "../hero";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  FileText,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";
import { projects, experience, education } from "../lib/data/content";
import { pageHead } from "../lib/head";
import { buildContactMailto, validateContact } from "../lib/contact";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Paarangat Jain — Software Developer in Melbourne",
      "Monash computer science student building web and mobile apps and assistive technology. Explore my projects and experience in Melbourne.",
    ),
  component: Home,
});
const featured = projects.filter((p) => p.featured);
const resume = "/Paarangat-Jain-Resume.pdf";
const profile = [
  {
    label: "Availability",
    value: "Open to graduate roles",
    note: "from July 2027",
    open: true,
  },
  { label: "Work rights", value: "Australian citizen" },
  {
    label: "Currently",
    value: "Leading the Tactile Display Project",
    note: "Monash Assistive Technology Team",
  },
  { label: "Stack", value: "TypeScript, React, React Native, Expo" },
  { label: "Scope", value: "Web, mobile, AI tools" },
];
function Home() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <Intro />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer>
        <div className="wrap bottom">
          <span>© Paarangat Jain</span>
          <a href="#main-content">
            Back to top <ArrowUp />
          </a>
        </div>
      </footer>
    </>
  );
}
function Intro() {
  const link = (id: string) => projects.find((p) => p.id === id)?.visit;
  return (
    <div className="wrap page about intro" id="about">
      <section aria-labelledby="about-title">
        <div>
          <h2 id="about-title">
            About <em>me</em>
          </h2>
          <p>
            I’m Paarangat, a Computer Science student at Monash University in
            Melbourne, minoring in Mathematics and graduating in July 2027. Most
            of my time goes into the Monash Assistive Technology Team (MATT),
            where I lead the Tactile Display Project: a low-cost refreshable
            Braille display for blind and low-vision users.
          </p>
          <p>
            I also lead the companion app and help run operations across the
            team, so one day I’m writing React Native and the next I’m working
            out what to ask in a user survey. Beyond MATT, I build full-stack web
            and mobile apps, and I like the problems underneath them.{" "}
            <a href={link("inkboard")}>Inkboard</a> had me merging edits to a
            handwritten page while keeping notes on the device, and{" "}
            <a href={link("skilliton")}>Skilliton</a>, built at UniHack, had me
            asking when an AI suggestion is actually useful.
          </p>
          <p>
            Outside uni, I’m usually trying a new Melbourne restaurant, watching
            a K-drama or catching the latest Marvel film.
          </p>
          <a className="text" href="/about">
            More about me <ArrowRight />
          </a>
        </div>
        <aside className="profile" aria-label="Profile at a glance">
          <div className="profile-head">
            <span>Field profile</span>
            <span>Melbourne, AU</span>
          </div>
          <div className="profile-id">
            <p className="profile-title">Computer Science, Monash</p>
            <p>Maths minor · graduating July 2027</p>
            <p className="profile-role">Full-stack and mobile software</p>
          </div>
          <dl>
            {profile.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd>
                  {row.open && <span className="dot" aria-hidden="true" />}
                  {row.value}
                  {row.note && <span>{row.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
    </div>
  );
}
function Experience() {
  return (
    <section id="experience">
      <div className="wrap page career">
        <div className="background">
          <h2>
            Experience <br />
            and <em>education</em>
          </h2>
          <p>
            My work spans full-stack development, community websites and
            assistive technology at Monash.
          </p>
          <h3>Education</h3>
          {education.map((e) => (
            <article className="school" key={e.institution}>
              <span className="period">{e.period}</span>
              <h4>{e.institution}</h4>
              <div>{e.award}</div>
              <p>
                {e.detail} · {e.location}
              </p>
            </article>
          ))}
        </div>
        <div className="timeline">
          {experience.map((e) => (
            <article className="job" key={e.role}>
              <div className="position">
                <h3>{e.role}</h3>
                <span className="period">{e.period}</span>
              </div>
              <div className="organisation">
                {e.organisation} <span>({e.location})</span>
              </div>
              <p>{e.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });
  useEffect(() => {
    const el = track.current!;
    const measure = () => {
      const start = el.scrollLeft <= 1;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
      setEnds((old) =>
        old.start === start && old.end === end ? old : { start, end },
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);
  function move(direction: number) {
    if (direction < 0 ? ends.start : ends.end) return;
    const el = track.current!;
    const [first, second] = el.children;
    if (second)
      el.scrollBy({
        left:
          direction *
          (second.getBoundingClientRect().left -
            first.getBoundingClientRect().left),
      });
  }
  function revealCard(target: EventTarget | null) {
    const scroller = track.current;
    if (!scroller || !(target instanceof Element)) return;
    const card = target.closest(".project");
    if (!(card instanceof HTMLElement)) return;
    const frame = scroller.getBoundingClientRect();
    const box = card.getBoundingClientRect();
    if (box.left >= frame.left - 1 && box.right <= frame.right + 1) return;
    scroller.style.scrollBehavior = "auto";
    scroller.scrollLeft += box.left - frame.left;
  }
  return (
    <section
      className="wrap page"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="project-heading">
        <h2 id="projects-title">
          Selected <em>projects</em>
        </h2>
        <div className="project-controls">
          <button
            aria-label="Previous project"
            aria-controls="project-track"
            aria-disabled={ends.start}
            onClick={(event) => {
              if (ends.start) event.preventDefault();
              else move(-1);
              event.currentTarget.focus();
            }}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Next project"
            aria-controls="project-track"
            aria-disabled={ends.end}
            onClick={(event) => {
              if (ends.end) event.preventDefault();
              else move(1);
              event.currentTarget.focus();
            }}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="project-track"
        id="project-track"
        role="group"
        aria-label="Featured projects"
        ref={track}
        onFocus={(event) => revealCard(event.target)}
        onBlur={(event) => {
          const next = event.relatedTarget;
          if (next instanceof Node && event.currentTarget.contains(next))
            return;
          event.currentTarget.style.scrollBehavior = "";
        }}
      >
        {featured.map((p) => (
          <article className="project" key={p.id}>
            <img
              src={p.image}
              srcSet={
                p.width
                  ? `${p.image.replace(".png", "-small.webp")} 680w, ${p.image} ${p.width}w`
                  : undefined
              }
              sizes="(max-width: 760px) 88vw, 29vw"
              alt={p.alt}
              width={p.width}
              height={p.height}
              loading="lazy"
            />
            <div className="project-copy">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul>
                {p.tags.slice(0, 4).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="project-links">
                {p.visit && (
                  <a
                    className="text"
                    href={p.visit}
                    aria-label={`Visit project · ${p.title}`}
                  >
                    Visit project <ArrowUpRight />
                  </a>
                )}
                <a
                  className="text"
                  href={p.github}
                  aria-label={`Source code · ${p.title}`}
                >
                  Source code <ArrowUpRight />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function readContact(form: HTMLFormElement) {
  const data = new FormData(form);
  return validateContact({
    name: String(data.get("name") ?? ""),
    email: String(data.get("email") ?? ""),
    message: String(data.get("message") ?? ""),
  });
}
function Contact() {
  const [errors, setErrors] = useState<ReturnType<typeof validateContact>>();
  return (
    <section id="contact">
      <div className="wrap">
        <h2>
          Get in <em>touch</em>
        </h2>
        <div className="contact">
          <div className="channels">
            <p>
              I’m looking for graduate and junior full-stack roles in Melbourne
              from July 2027. I’d also love to hear from teams working on
              accessible software.
            </p>
            <a href="mailto:paarangatj@gmail.com">
              <Mail />
              Email<span>paarangatj@gmail.com</span>
              <ArrowRight />
            </a>
            <a href="https://www.linkedin.com/in/paarangat-jain-6aa1321ba/">
              <FaLinkedin />
              LinkedIn<span>paarangat-jain</span>
              <ArrowRight />
            </a>
            <a href="https://github.com/pjrus">
              <FaGithub />
              GitHub<span>github.com/pjrus</span>
              <ArrowRight />
            </a>
            <a href={resume} download>
              <FileText />
              Résumé<span>Download PDF</span>
              <ArrowRight />
            </a>
          </div>
          <form
            noValidate
            onInput={(e) => {
              if (errors) setErrors(readContact(e.currentTarget));
            }}
            onSubmit={(e) => {
              e.preventDefault();
              const result = readContact(e.currentTarget);
              setErrors(result);
              if (result.valid) {
                window.location.href = buildContactMailto(result.trimmed);
              } else {
                const first = (["name", "email", "message"] as const).find(
                  (field) => result[`${field}Error`],
                );
                if (first)
                  e.currentTarget
                    .querySelector<HTMLElement>(`#${first}`)
                    ?.focus();
              }
            }}
          >
            {(["name", "email", "message"] as const).map((field) => (
              <div className="field" key={field}>
                <label htmlFor={field}>{field}</label>
                {field === "message" ? (
                  <textarea
                    name={field}
                    id={field}
                    aria-invalid={errors?.[`${field}Error`] ? true : undefined}
                    aria-describedby={
                      errors?.[`${field}Error`] ? `${field}-error` : undefined
                    }
                    required
                    rows={5}
                  />
                ) : (
                  <input
                    name={field}
                    id={field}
                    aria-invalid={errors?.[`${field}Error`] ? true : undefined}
                    aria-describedby={
                      errors?.[`${field}Error`] ? `${field}-error` : undefined
                    }
                    autoComplete={field}
                    type={field === "email" ? "email" : "text"}
                    required
                  />
                )}
                {errors?.[`${field}Error`] ? (
                  <span id={`${field}-error`} role="alert">
                    {errors[`${field}Error`]}
                  </span>
                ) : null}
              </div>
            ))}
            <div className="draft">
              <p>Opens your email app with the message filled in.</p>
              <button className="button">
                Open email draft <ArrowRight />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
