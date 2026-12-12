'use strict';

const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createAppServer } = require('../src/server');

describe('Portfolio Application Delivery Server', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createAppServer();
    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve);
    });
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('serves the portfolio HTML page on /', async () => {
    const res = await fetch(`${baseUrl}/`);
    const html = await res.text();
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /text\/html/);
    assert.match(html, /Naseem Sabah A P/);
    assert.match(html, /Expense Tracker Pro/);
    assert.match(html, /Kotlin/);
    assert.doesNotMatch(html, /Open · 2026/);
    assert.doesNotMatch(html, /AVAILABLE FOR APPLICATION DEVELOPER ROLES/);
  });

  it('responds healthy on /health and /healthz', async () => {
    for (const route of ['/health', '/healthz']) {
      const res = await fetch(`${baseUrl}${route}`);
      const json = await res.json();
      assert.equal(res.status, 200);
      assert.equal(json.status, 'healthy');
      assert.equal(json.service, 'portfolio');
    }
  });

  it('responds ready on /ready and /readyz', async () => {
    for (const route of ['/ready', '/readyz']) {
      const res = await fetch(`${baseUrl}${route}`);
      const json = await res.json();
      assert.equal(res.status, 200);
      assert.equal(json.status, 'ready');
      assert.equal(json.checks.staticBundle, true);
    }
  });

  it('exposes Prometheus metrics on /metrics', async () => {
    const res = await fetch(`${baseUrl}/metrics`);
    const body = await res.text();
    assert.equal(res.status, 200);
    assert.match(body, /portfolio_app_info/);
    assert.match(body, /portfolio_http_requests_total/);
  });

  it('returns portfolio JSON with Expense Tracker Pro repository details', async () => {
    const res = await fetch(`${baseUrl}/api/portfolio`);
    const data = await res.json();
    assert.equal(res.status, 200);
    assert.equal(data.profile.name, 'Naseem Sabah A P');
    assert.equal(data.profile.role, 'Application Developer');
    assert.equal(data.profile.phone, undefined);
    assert.equal(data.featuredProject.id, 'expense-tracker');
    assert.equal(
      data.featuredProject.repoUrl,
      'https://github.com/naseemsbh/expense-tracker'
    );
    assert.equal(data.featuredProject.architecture.modules.length, 6);
    assert.equal(data.featuredProject.screenshots.length, 8);
    assert.ok(Array.isArray(data.highlights) && data.highlights.length === 4);
    assert.ok(Array.isArray(data.focusAreas) && data.focusAreas.length === 3);
    assert.ok(Array.isArray(data.techIcons) && data.techIcons.length === 12);
    assert.ok(Array.isArray(data.proficiency) && data.proficiency.length === 3);
    assert.equal(data.education[0].monogram, 'CUSAT');
    assert.ok(Array.isArray(data.projects) && data.projects.length >= 3);
  });

  it('serves Expense Tracker screenshots as PNGs', async () => {
    const res = await fetch(`${baseUrl}/screenshots/02-home.png`);
    const buffer = Buffer.from(await res.arrayBuffer());
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'image/png');
    assert.equal(buffer.subarray(1, 4).toString('utf8'), 'PNG');
  });

  it('serves the SVG favicon on /favicon.svg', async () => {
    const res = await fetch(`${baseUrl}/favicon.svg`);
    const body = await res.text();
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'image/svg+xml');
    assert.match(body, /<svg/);
  });

  it('serves the downloaded resume PDF on /Naseem_DevOps.pdf', async () => {
    const res = await fetch(`${baseUrl}/Naseem_DevOps.pdf`);
    const buffer = Buffer.from(await res.arrayBuffer());
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('content-type'), 'application/pdf');
    assert.equal(buffer.subarray(0, 4).toString('utf8'), '%PDF');
  });

  it('blocks directory traversal and returns 404 for unknown routes', async () => {
    const notFound = await fetch(`${baseUrl}/missing-page`);
    assert.equal(notFound.status, 404);

    const traversal = await fetch(`${baseUrl}/../package.json`);
    assert.equal(traversal.status, 404);
  });

  it('rejects unsupported HTTP methods with 405', async () => {
    const res = await fetch(`${baseUrl}/health`, { method: 'POST' });
    assert.equal(res.status, 405);
  });
});
