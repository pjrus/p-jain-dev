import { Hero } from "../hero/Profile";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  FileText,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { projects, experience, education } from "../lib/data/content";
import { pageHead } from "../lib/head";
import { buildContactMailto, validateContact } from "../lib/contact";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Paarangat Jain, Software Developer in Melbourne",
      "Monash computer science student building web and mobile apps and assistive technology. Explore my projects and experience in Melbourne.",
    ),
  component: Home,
});
const featured = projects.filter((p) => p.featured);
const resume = "/Paarangat-Jain-Resume.pdf";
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
  return (
    <div className="wrap page about intro" id="about">
      <section aria-labelledby="about-title">
        <h2 id="about-title">
          About <em>me</em>
        </h2>
        <div>
          <p>
            Hey, thanks for stopping by! I’m a Computer Science student at
            Monash University in Melbourne, and what really drives me is making
            a difference. I love building things that are genuinely useful and
            showing up for causes I care about, whether that’s accessibility
            work with the Monash Assistive Technology Team or volunteering with
            Ocean Connect to support marine life.
          </p>
          <p>
            Away from my laptop, I’m usually hunting down a new Melbourne
            restaurant, rewatching a cult classic (anything by Scorsese or
            Nolan), or catching the latest Marvel film. If you want the full
            story of how I got here, I’ve put a bit more on the next page.
          </p>
          <a className="text" href="/about">
            More about me <ArrowRight />
          </a>
        </div>
        <figure className="photo">
          <img
            src="/images/dharamshala.jpg"
            alt="The snow-covered Dhauladhar range above the town"
            loading="lazy"
          />
          <figcaption>Dharamshala, India</figcaption>
        </figure>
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
          <h3 className="sr-only">Work</h3>
          {experience.map((e) => (
            <article className="job" key={e.role}>
              <div className="position">
                <h4>{e.role}</h4>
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
const host = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");
function Projects() {
  return (
    <section
      className="wrap page"
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title">Projects</h2>
      <div className="project-list">
        {featured.map((p) => (
          <article className="project" key={p.id}>
            <a className="shot" href={p.visit ?? p.github} tabIndex={-1}>
              <div className="shot-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>{host(p.visit ?? p.github)}</span>
              </div>
              <div className="shot-view">
                <img
                  src={p.image}
                  srcSet={
                    p.width
                      ? `${p.image.replace(".png", "-small.webp")} 680w, ${p.image} ${p.width}w`
                      : undefined
                  }
                  sizes="(max-width: 760px) 92vw, 35vw"
                  alt={p.alt}
                  width={p.width}
                  height={p.height}
                  loading="lazy"
                />
              </div>
            </a>
            <div className="project-copy">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul>
                {p.tags.map((t) => (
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
              <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
              </svg>
              LinkedIn<span>paarangat-jain</span>
              <ArrowRight />
            </a>
            <a href="https://github.com/pjrus">
              <svg viewBox="0 0 496 512" fill="currentColor" aria-hidden="true">
                <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
              </svg>
              GitHub<span>github.com/pjrus</span>
              <ArrowRight />
            </a>
            <a href={resume} target="_blank" rel="noreferrer">
              <FileText />
              Résumé<span>Open PDF</span>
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
                    rows={4}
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
                  <span id={`${field}-error`}>{errors[`${field}Error`]}</span>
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
