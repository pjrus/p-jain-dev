import { Hero } from "../hero";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  FileText,
  ArrowRight,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { useState } from "react";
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
            I’m Paarangat, a Computer Science student at Monash University in
            Melbourne with a soft spot for software that feels genuinely useful.
            I enjoy switching between big-picture thinking and hands-on
            tinkering—whether that’s collaborating on accessibility work with
            the Monash Assistive Technology Team or figuring out what to ask in
            a user survey.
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
      <div className="projects-head">
        <h2 id="projects-title">Projects</h2>
        <p>
          Selected web, mobile and assistive technology work—from hackathon
          builds to local-first tools and 3D hardware visualisers.
        </p>
      </div>
      <div className="project-list">
        {featured.map((p) => (
          <article className="project" key={p.id}>
            <a
              className="shot"
              href={p.visit ?? p.github}
              tabIndex={-1}
            >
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
                  sizes="(max-width: 760px) 92vw, 30vw"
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
              <FaLinkedin />
              LinkedIn<span>paarangat-jain</span>
              <ArrowRight />
            </a>
            <a href="https://github.com/pjrus">
              <FaGithub />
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
                  <span id={`${field}-error`}>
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
