'use strict';

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.json();
}

function createChip(label, isGold = false) {
  const chip = document.createElement(isGold ? 'li' : 'span');
  chip.className = isGold ? 'chip chip-gold' : 'chip';
  chip.textContent = label;
  return chip;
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
  if (!modules.length) return;

  function selectModule(index) {
    const mod = modules[index];
    Array.from(tabs.children).forEach((btn, idx) => {
      const selected = idx === index;
      btn.setAttribute('aria-selected', String(selected));
      btn.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs.children[index].id);

    panel.innerHTML = '';
    const title = document.createElement('h4');
    title.textContent = `${mod.name} — ${mod.role}`;

    const pathEl = document.createElement('div');
    pathEl.className = 'module-path';
    pathEl.textContent = mod.path;

    const summaryEl = document.createElement('p');
    summaryEl.className = 'lead-text';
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
    btn.id = `module-tab-${index}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-controls', panel.id);
    btn.textContent = mod.name;
    btn.addEventListener('click', () => selectModule(index));
    tabs.appendChild(btn);
  });

  tabs.addEventListener('keydown', (event) => {
    const current = Array.from(tabs.children).indexOf(event.target);
    if (current === -1) return;

    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (current - 1 + modules.length) % modules.length; break;
      case 'ArrowRight': next = (current + 1) % modules.length; break;
      case 'Home': next = 0; break;
      case 'End': next = modules.length - 1; break;
      default: return;
    }
    event.preventDefault();
    selectModule(next);
    tabs.children[next].focus();
  });

  selectModule(0);
  document.getElementById('architecture').hidden = false;
}

function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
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
    detail.className = 'detail-text';
    detail.textContent = item.detail;

    card.append(head, org, detail);
    eduList.appendChild(card);
  });
}

function setupContact() {
  const emailLink = document.getElementById('contact-email');
  const emailAction = document.getElementById('email-action');
  const copyButton = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');

  if (navigator.clipboard?.writeText) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailLink.textContent);
        status.textContent = 'Email address copied.';
      } catch {
        status.textContent = 'Copy failed. Select the email address or use Send an email.';
      }
    });
  }

  return (email) => {
    emailLink.textContent = email;
    emailLink.href = `mailto:${email}`;
    emailAction.href = emailLink.href;
  };
}

async function init() {
  const updateContact = setupContact();
  try {
    const data = await fetchJson('/api/portfolio');
    if (data.profile.email) updateContact(data.profile.email);
    document.getElementById('availability-text').textContent = data.profile.availability;
    document.getElementById('hero-name').textContent = data.profile.name;
    document.getElementById('hero-role').textContent = data.profile.role;
    document.getElementById('hero-summary').textContent = data.profile.tagline;

    renderFeaturedProject(data.featuredProject);
    renderProjects(data.projects);
    renderSkills(data.skills);
    renderTimeline(data.experience, data.education);
  } catch (error) {
    console.error('Failed to load portfolio data:', error);
    for (const id of ['projects-grid', 'skills-grid', 'experience-list', 'education-list']) {
      const section = document.getElementById(id);
      if (section.childElementCount) continue;
      const message = document.createElement('p');
      message.className = 'load-error';
      message.textContent = 'Details are unavailable right now.';
      section.appendChild(message);
    }
  }
}

document.addEventListener('DOMContentLoaded', init);
