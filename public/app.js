'use strict';

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.json();
}

async function fetchText(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.text();
}

function createChip(label, isGold = false) {
  const span = document.createElement('span');
  span.className = isGold ? 'chip chip-gold' : 'chip';
  span.textContent = label;
  return span;
}

function renderFeaturedProject(project) {
  const stackRow = document.getElementById('featured-stack');
  const desc = document.getElementById('featured-desc');
  const highlights = document.getElementById('featured-highlights');
  const tabs = document.getElementById('module-tabs');
  const panel = document.getElementById('module-panel');

  desc.textContent = project.overview;
  stackRow.innerHTML = '';
  project.stack.forEach((item) => stackRow.appendChild(createChip(item, true)));

  highlights.innerHTML = '';
  project.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    highlights.appendChild(li);
  });

  const modules = project.architecture.modules;
  function selectModule(index) {
    const mod = modules[index];
    Array.from(tabs.children).forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
      btn.setAttribute('aria-selected', idx === index ? 'true' : 'false');
    });

    panel.innerHTML = '';
    const title = document.createElement('h4');
    title.textContent = `${mod.name} — ${mod.role}`;

    const pathEl = document.createElement('div');
    pathEl.className = 'module-path';
    pathEl.textContent = mod.path;

    const summaryEl = document.createElement('p');
    summaryEl.className = 'lead-text';
    summaryEl.style.marginTop = '0.5rem';
    summaryEl.style.marginBottom = '0';
    summaryEl.textContent = mod.summary;

    const filesWrap = document.createElement('div');
    filesWrap.className = 'module-files';
    mod.files.forEach((fileName) => {
      const code = document.createElement('code');
      code.textContent = fileName;
      filesWrap.appendChild(code);
    });

    panel.append(title, pathEl, summaryEl, filesWrap);
  }

  tabs.innerHTML = '';
  modules.forEach((mod, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'module-tab';
    btn.role = 'tab';
    btn.textContent = mod.name;
    btn.addEventListener('click', () => selectModule(index));
    tabs.appendChild(btn);
  });

  if (modules.length > 0) {
    selectModule(0);
  }
}

function renderDeliveryPipeline(stages) {
  const grid = document.getElementById('pipeline-grid');
  grid.innerHTML = '';
  stages.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'pipeline-card';

    const stage = document.createElement('div');
    stage.className = 'pipeline-stage';
    stage.textContent = item.stage;

    const artifact = document.createElement('div');
    artifact.className = 'pipeline-artifact';
    artifact.textContent = item.artifact;

    const detail = document.createElement('p');
    detail.className = 'pipeline-detail';
    detail.textContent = item.detail;

    card.append(stage, artifact, detail);
    grid.appendChild(card);
  });
}

function renderDevOpsProjects(projects) {
  const grid = document.getElementById('devops-projects-grid');
  grid.innerHTML = '';
  projects.forEach((proj) => {
    const card = document.createElement('article');
    card.className = 'card project-card';

    const category = document.createElement('div');
    category.className = 'project-category';
    category.textContent = proj.category;

    const title = document.createElement('h3');
    title.textContent = proj.name;

    const summary = document.createElement('p');
    summary.className = 'lead-text';
    summary.textContent = proj.summary;

    const stack = document.createElement('div');
    stack.className = 'stack-row';
    proj.stack.forEach((tech) => stack.appendChild(createChip(tech)));

    const list = document.createElement('ul');
    list.className = 'check-list';
    list.style.marginBottom = '0';
    proj.highlights.forEach((hl) => {
      const li = document.createElement('li');
      li.textContent = hl;
      list.appendChild(li);
    });

    card.append(category, title, summary, stack, list);
    grid.appendChild(card);
  });
}

function renderSkills(groups) {
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = '';
  groups.forEach((group) => {
    const card = document.createElement('article');
    card.className = 'card skill-card';

    const title = document.createElement('h3');
    title.textContent = group.group;

    const row = document.createElement('div');
    row.className = 'stack-row';
    row.style.marginBottom = '0';
    group.items.forEach((skill) => row.appendChild(createChip(skill)));

    card.append(title, row);
    grid.appendChild(card);
  });
}

function renderTimeline(experience, education) {
  const expList = document.getElementById('experience-list');
  const eduList = document.getElementById('education-list');

  expList.innerHTML = '';
  experience.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';

    const head = document.createElement('div');
    head.className = 'timeline-head';
    const h4 = document.createElement('h4');
    h4.textContent = item.title;
    const period = document.createElement('span');
    period.className = 'period-badge';
    period.textContent = item.period;
    head.append(h4, period);

    const org = document.createElement('div');
    org.className = 'org-line';
    org.textContent = `${item.organization} · ${item.type}`;

    const list = document.createElement('ul');
    list.className = 'check-list';
    list.style.marginBottom = '0';
    item.bullets.forEach((b) => {
      const li = document.createElement('li');
      li.textContent = b;
      list.appendChild(li);
    });

    card.append(head, org, list);
    expList.appendChild(card);
  });

  eduList.innerHTML = '';
  education.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';

    const head = document.createElement('div');
    head.className = 'timeline-head';
    const h4 = document.createElement('h4');
    h4.textContent = item.credential;
    const period = document.createElement('span');
    period.className = 'period-badge';
    period.textContent = item.period;
    head.append(h4, period);

    const org = document.createElement('div');
    org.className = 'org-line';
    org.textContent = item.institution;

    const detail = document.createElement('p');
    detail.className = 'pipeline-detail';
    detail.textContent = item.detail;

    card.append(head, org, detail);
    eduList.appendChild(card);
  });
}

async function refreshTelemetry() {
  const healthEl = document.getElementById('telemetry-health');
  const metricsEl = document.getElementById('telemetry-metrics');
  const pillText = document.getElementById('health-pill-text');

  try {
    const [health, metricsText] = await Promise.all([
      fetchJson('/health'),
      fetchText('/metrics'),
    ]);

    healthEl.textContent = JSON.stringify(health, null, 2);
    const previewLines = metricsText
      .split('\n')
      .filter((line) => line && !line.startsWith('#'))
      .slice(0, 6)
      .join('\n');
    metricsEl.textContent = previewLines;
    pillText.textContent = `healthy · up ${health.uptimeSeconds}s`;
  } catch (error) {
    healthEl.textContent = `Error polling /health: ${error.message}`;
    pillText.textContent = 'health probe error';
  }
}

async function init() {
  const terminalTitle = document.getElementById('terminal-title');
  if (terminalTitle && window.location.host) {
    terminalTitle.textContent = `live-delivery-probe · ${window.location.host}`;
  }

  try {
    const data = await fetchJson('/api/portfolio');
    document.getElementById('availability-text').textContent = data.profile.availability;
    document.getElementById('hero-name').textContent = data.profile.name;
    document.getElementById('hero-role').textContent = data.profile.role;
    document.getElementById('hero-summary').textContent = `${data.profile.tagline} ${data.summary}`;

    renderFeaturedProject(data.featuredProject);
    renderDeliveryPipeline(data.deliveryPipeline);
    renderDevOpsProjects(data.devopsProjects);
    renderSkills(data.skills);
    renderTimeline(data.experience, data.education);
  } catch (error) {
    console.error('Failed to hydrate portfolio data:', error);
  }

  await refreshTelemetry();
  setInterval(refreshTelemetry, 5000);

  document.getElementById('refresh-telemetry').addEventListener('click', refreshTelemetry);
  document.getElementById('health-pill').addEventListener('click', refreshTelemetry);
}

document.addEventListener('DOMContentLoaded', init);
