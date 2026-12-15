// @ts-nocheck
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { buildContactMailto, validateContact } from '../src/lib/contact.js';
import { clamp01 } from '../src/lib/scroll.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const BUILD_DIR = path.join(ROOT, 'build');

test('validateContact rejects missing or invalid fields', () => {
  const empty = validateContact({ name: '   ', email: 'not-an-email', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.nameError);
  assert.ok(empty.emailError);
  assert.ok(empty.messageError);
});

test('validateContact trims valid fields and buildContactMailto encodes URI components', () => {
  const res = validateContact({
    name: '  Ada Lovelace ',
    email: ' ada@example.com ',
    message: 'Hello & welcome!',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.trimmed, {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    message: 'Hello & welcome!',
  });

  const href = buildContactMailto(res.trimmed);
  assert.ok(href.startsWith('mailto:paarangatj@gmail.com?subject='));
  assert.ok(href.includes('Portfolio%20enquiry%20from%20Ada%20Lovelace'));
  assert.ok(href.includes('Hello%20%26%20welcome!'));
  assert.ok(href.includes('Email%3A%20ada%40example.com'));
});

test('clamp01 constrains scroll progress to [0, 1]', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.5), 1);
});

test('built static site includes routes and has no blog or scrollcraft leftovers', () => {
  assert.ok(fs.existsSync(BUILD_DIR), 'Expected build/ directory — run `npm run build` first');

  const indexHtml = fs.readFileSync(path.join(BUILD_DIR, 'index.html'), 'utf8');
  const aboutHtml = fs.readFileSync(path.join(BUILD_DIR, 'about.html'), 'utf8');
  const sitemapXml = fs.readFileSync(path.join(BUILD_DIR, 'sitemap.xml'), 'utf8');
  const robotsTxt = fs.readFileSync(path.join(BUILD_DIR, 'robots.txt'), 'utf8');

  for (const [name, html] of [
    ['index.html', indexHtml],
    ['about.html', aboutHtml],
  ]) {
    assert.ok(!html.includes('scrollcraft'), `${name} should not reference scrollcraft`);
  }

  assert.equal(fs.existsSync(path.join(BUILD_DIR, 'blog.html')), false, 'blog.html should not be prerendered');
  assert.ok(robotsTxt.includes('Sitemap: https://www.p-jain.dev/sitemap.xml'));
  assert.ok(sitemapXml.includes('<loc>https://www.p-jain.dev</loc>'));
  assert.ok(sitemapXml.includes('<loc>https://www.p-jain.dev/about</loc>'));
  assert.equal(sitemapXml.includes('/blog'), false, 'sitemap.xml should not include /blog');

  const heroMatch = indexHtml.match(/<h1[^>]*id="hero-title"[\s\S]*?<\/h1>/);
  assert.ok(heroMatch, 'index.html should include #hero-title');
  assert.ok(
    heroMatch[0].includes('Paarangat Jain, developer in Melbourne.'),
    '#hero-title should render plain heading text without span splitting'
  );

  assert.equal(indexHtml.includes('Pomo App'), false, 'index.html should hide the Pomo App project while unfeatured');
  assert.equal(
    fs.existsSync(path.join(BUILD_DIR, 'images', 'pomo-app.svg')),
    true,
    'build/images/pomo-app.svg should be kept in build output'
  );
});
