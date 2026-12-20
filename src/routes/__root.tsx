import {
  createRootRoute,
  HeadContent,
  useLocation,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import css from "../app.css?url";
// Runs before paint so the saved or system theme never flashes.
const themeScript = `try{document.documentElement.dataset.theme=localStorage.theme||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}`;
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.theme = next;
  } catch {}
}
export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "page-type", content: "service" },
      { name: "site-kind", content: "other" },
    ],
    links: [
      { rel: "stylesheet", href: css },
      { rel: "icon", href: "/images/apple-touch-icon.png" },
    ],
    scripts: [{ children: themeScript }],
  }),
  component: Root,
  notFoundComponent: () => (
    <main className="wrap page">
      <h1>Page missing</h1>
      <a href="/">Return home</a>
    </main>
  ),
});
function Root() {
  const onAbout = useLocation({
    select: (loc) => loc.pathname.replace(/\/$/, "") === "/about",
  });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  return (
    <html lang="en-AU" data-type="service" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          className="skip skip-link"
          href="#main-content"
          onClick={() => setOpen(false)}
        >
          Skip to content
        </a>
        <header
          className="nav wrap"
          onKeyDown={(e) => {
            if (e.key === "Escape" && open) {
              setOpen(false);
              e.currentTarget.querySelector("button")?.focus();
            }
          }}
        >
          <a href="/" className="logo" aria-label="Paarangat Jain home">
            PJ<span>.</span>
          </a>
          <button
            className="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={open ? "open" : ""}
            onClick={() => setOpen(false)}
          >
            <a href="/#projects">Projects</a>
            <a href="/#experience">Experience</a>
            <a href="/about/" aria-current={onAbout ? "page" : undefined}>
              About me
            </a>
          </nav>
          <div className="header-end">
            <button
              className="theme"
              aria-label="Switch colour theme"
              onClick={toggleTheme}
            >
              <Sun className="sun" />
              <Moon className="moon" />
            </button>
            <a
              href="/#contact"
              className="button outline"
              onClick={() => setOpen(false)}
            >
              Get in touch <ArrowUpRight />
            </a>
          </div>
        </header>
        <div inert={open}>
          <Outlet />
        </div>
        <Scripts />
      </body>
    </html>
  );
}
