// @ts-nocheck
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { buildContactMailto, validateContact } from "../src/lib/contact.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const BUILD_DIR = path.join(ROOT, "dist/client");

test("validateContact rejects missing or invalid fields", () => {
  const empty = validateContact({
    name: "   ",
    email: "not-an-email",
    message: "",
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.nameError);
  assert.ok(empty.emailError);
  assert.ok(empty.messageError);
});

test("validateContact trims valid fields and buildContactMailto encodes URI components", () => {
  const res = validateContact({
    name: "  Ada Lovelace ",
    email: " ada@example.com ",
    message: "Hello & welcome!",
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.trimmed, {
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "Hello & welcome!",
  });

  const href = buildContactMailto(res.trimmed);
  assert.ok(href.startsWith("mailto:paarangatj@gmail.com?subject="));
  assert.ok(href.includes("Portfolio%20enquiry%20from%20Ada%20Lovelace"));
  assert.ok(href.includes("Hello%20%26%20welcome!"));
  assert.ok(href.includes("Email%3A%20ada%40example.com"));
});

test("built static site includes routes and has no blog or scrollcraft leftovers", () => {
  assert.ok(
    fs.existsSync(BUILD_DIR),
    "Expected dist/client/ directory — run `npm run build` first",
  );

  const indexHtml = fs.readFileSync(path.join(BUILD_DIR, "index.html"), "utf8");
  const aboutHtml = fs.readFileSync(
    path.join(BUILD_DIR, "about/index.html"),
    "utf8",
  );
  const sitemapXml = fs.readFileSync(
    path.join(BUILD_DIR, "sitemap.xml"),
    "utf8",
  );
  const robotsTxt = fs.readFileSync(path.join(BUILD_DIR, "robots.txt"), "utf8");

  for (const [name, html] of [
    ["index.html", indexHtml],
    ["about/index.html", aboutHtml],
  ]) {
    assert.ok(
      !html.includes("scrollcraft"),
      `${name} should not reference scrollcraft`,
    );
  }

  assert.equal(
    fs.existsSync(path.join(BUILD_DIR, "blog.html")),
    false,
    "blog.html should not be prerendered",
  );
  assert.ok(robotsTxt.includes("Sitemap: https://www.p-jain.dev/sitemap.xml"));
  assert.ok(sitemapXml.includes("<loc>https://www.p-jain.dev/</loc>"));
  assert.ok(sitemapXml.includes("<loc>https://www.p-jain.dev/about/</loc>"));
  assert.equal(
    sitemapXml.includes("/blog"),
    false,
    "sitemap.xml should not include /blog",
  );

  const heroMatch = indexHtml.match(/<h1[^>]*id="hero-title"[\s\S]*?<\/h1>/);
  assert.ok(heroMatch, "index.html should include #hero-title");
  assert.ok(
    heroMatch[0].replace(/<[^>]+>/g, "").includes("Paarangat Jain"),
    "#hero-title should render plain heading text with the full name",
  );

  assert.equal(
    indexHtml.includes("Pomo App"),
    false,
    "index.html should hide the Pomo App project while unfeatured",
  );
  assert.equal(
    fs.existsSync(path.join(BUILD_DIR, "images", "pomo-app.svg")),
    true,
    "dist/client/images/pomo-app.svg should be kept in build output",
  );
});

test("Pages artifact contains all public assets referenced by both routes", () => {
  for (const name of ["index.html", "about/index.html"]) {
    const html = fs.readFileSync(path.join(BUILD_DIR, name), "utf8");
    for (const [, asset] of html.matchAll(
      /(?:href|src)="(\/(?:assets|images)\/[^"]+|\/[^"]+\.pdf)"/g,
    )) {
      assert.ok(fs.existsSync(path.join(BUILD_DIR, asset)), asset);
    }
    assert.match(html, /<title>[^<]*Paarangat Jain/);
  }
  assert.equal(
    fs.readFileSync(path.join(BUILD_DIR, "CNAME"), "utf8").trim(),
    "www.p-jain.dev",
  );
  assert.ok(fs.existsSync(path.join(BUILD_DIR, "404.html")));
});

test("Homepage exposes the portrait, experience timeline and separate contact section", () => {
  const html = fs.readFileSync(path.join(BUILD_DIR, "index.html"), "utf8");
  assert.match(html, /<span class="portrait"/);
  assert.match(html, /class="timeline"/);
  assert.ok(!html.includes("<details"));
  assert.ok(
    html.indexOf('id="contact"') > 0 &&
      html.indexOf('id="contact"') < html.indexOf("<footer"),
  );
  assert.match(html, /Paarangat-Jain-Resume\.pdf"[^>]*target="_blank"/);
});

test("Profile hero includes the skills marquee and leads into the intro and featured project cards", () => {
  const html = fs.readFileSync(path.join(BUILD_DIR, "index.html"), "utf8");
  assert.doesNotMatch(html, /ranges(-small)?\.webp|pinned-chapters/);
  assert.match(html, /class="skills"/);
  assert.match(html, /id="about"/);
  const hero = html.indexOf('class="hero profile"');
  const about = html.indexOf('id="about"');
  const track = html.indexOf('class="project-list"');
  assert.ok(hero >= 0 && hero < about && about < track);
  assert.equal(html.match(/class="project"/g)?.length, 4);
});
test("About includes graduation and MATT responsibilities", () => {
  const html = fs.readFileSync(
    path.join(BUILD_DIR, "about/index.html"),
    "utf8",
  );
  for (const fact of [
    "July 2027",
    "minor in Mathematics",
    "Tactile Display Project",
    "digital experience",
    "deep learning",
  ])
    assert.ok(html.includes(fact), fact);
});

test("Each page has its own canonical URL, share tags and Person data", () => {
  for (const [name, url] of [
    ["index.html", "https://www.p-jain.dev/"],
    ["about/index.html", "https://www.p-jain.dev/about/"],
  ]) {
    const html = fs.readFileSync(path.join(BUILD_DIR, name), "utf8");
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), name);
    assert.ok(html.includes(`property="og:url" content="${url}"`), name);
    assert.match(html, /name="description" content="[^"]{50,160}"/);
    assert.ok(html.includes("/images/paarangat-jain.jpg"), name);
    const ld = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/);
    assert.ok(ld, `${name} has JSON-LD`);
    const graph = JSON.parse(ld[1])["@graph"];
    assert.equal(graph[0].name, "Paarangat Jain");
    assert.equal(graph[1]["@id"], url);
  }
  assert.ok(fs.existsSync(path.join(BUILD_DIR, "images/paarangat-jain.jpg")));
});
