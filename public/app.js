'use strict';

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.json();
}

function createChip(label, isGold = false) {
  const span = document.createElement('span');
  span.className = isGold ? 'chip chip-gold' : 'chip';
  span.textContent = label;
  return span;
}

function renderFocusAreas(focusAreas) {
  const list = document.getElementById('focus-list');
  if (!list || !Array.isArray(focusAreas)) return;

  list.innerHTML = '';
  focusAreas.forEach((area) => {
    const item = document.createElement('div');
    item.className = 'focus-item';

    const title = document.createElement('h3');
    title.textContent = area.title;

    const stack = document.createElement('div');
    stack.className = 'focus-stack';
    stack.textContent = area.stack;

    const detail = document.createElement('p');
    detail.textContent = area.detail;

    item.append(title, stack, detail);
    list.appendChild(item);
  });
}

function renderHighlights(highlights) {
  const strip = document.getElementById('highlights-strip');
  if (!strip || !Array.isArray(highlights)) return;

  strip.innerHTML = '';
  highlights.forEach((item) => {
    const tile = document.createElement('div');
    tile.className = 'metric-tile';

    const val = document.createElement('div');
    val.className = 'metric-value';
    val.textContent = item.value;

    const label = document.createElement('div');
    label.className = 'metric-label';
    label.textContent = item.label;

    const detail = document.createElement('div');
    detail.className = 'metric-detail';
    detail.textContent = item.detail;

    tile.append(val, label, detail);
    strip.appendChild(tile);
  });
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
    detail.className = 'detail-text';
    detail.textContent = item.detail;

    card.append(head, org, detail);
    eduList.appendChild(card);
  });
}

function setupNavigation() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('primary-nav');
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a'));

  if (toggle) {
    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('open')) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          links.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

function setupCopyEmail(email) {
  const copyEmailBtn = document.getElementById('copy-email');
  if (!copyEmailBtn) return;

  copyEmailBtn.addEventListener('click', async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied Email!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy Email';
      }, 2000);
    } catch (_) {
      copyEmailBtn.textContent = email;
    }
  });
}

async function init() {
  setupNavigation();

  let contactEmail = 'naseemsabah808@gmail.com';
  try {
    const data = await fetchJson('/api/portfolio');
    contactEmail = data.profile.email || contactEmail;
    document.getElementById('availability-text').textContent = data.profile.availability;
    document.getElementById('hero-name').textContent = data.profile.name;
    document.getElementById('hero-role').textContent = data.profile.role;
    document.getElementById('hero-summary').textContent = `${data.profile.tagline} ${data.summary}`;

    renderFocusAreas(data.focusAreas);
    renderHighlights(data.highlights);
    renderFeaturedProject(data.featuredProject);
    renderProjects(data.projects);
    renderSkills(data.skills);
    renderTimeline(data.experience, data.education);
  } catch (error) {
    console.error('Failed to hydrate portfolio data:', error);
  }

  setupCopyEmail(contactEmail);
}

document.addEventListener('DOMContentLoaded', init);
