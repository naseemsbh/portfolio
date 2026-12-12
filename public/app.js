'use strict';

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.json();
}

function createTag(label, isAccent = false) {
  const span = document.createElement('span');
  span.className = isAccent ? 'tag tag-accent' : 'tag';
  span.textContent = label;
  return span;
}

function renderFocusAreas(focusAreas) {
  const list = document.getElementById('focus-list');
  if (!list || !Array.isArray(focusAreas)) return;

  list.innerHTML = '';
  focusAreas.forEach((area) => {
    const row = document.createElement('div');
    row.className = 'focus-row';

    const title = document.createElement('strong');
    title.textContent = area.title;

    const stack = document.createElement('span');
    stack.textContent = area.stack;

    row.append(title, stack);
    list.appendChild(row);
  });
}

function renderHighlights(highlights) {
  const strip = document.getElementById('highlights-strip');
  if (!strip || !Array.isArray(highlights)) return;

  strip.innerHTML = '';
  highlights.forEach((item) => {
    const cell = document.createElement('div');
    cell.className = 'stat-cell';

    const val = document.createElement('div');
    val.className = 'stat-val';
    val.textContent = item.value;

    const lbl = document.createElement('div');
    lbl.className = 'stat-lbl';
    lbl.textContent = item.label;

    const sub = document.createElement('div');
    sub.className = 'stat-sub';
    sub.textContent = item.detail;

    cell.append(val, lbl, sub);
    strip.appendChild(cell);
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
  project.stack.forEach((item) => stackRow.appendChild(createTag(item, true)));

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
    summaryEl.className = 'editorial-copy';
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

  if (Array.isArray(project.screenshots) && project.screenshots.length > 0) {
    setupScreenshotShowcase(project.screenshots);
  }
}

function setupScreenshotShowcase(screenshots) {
  const imgEl = document.getElementById('showcase-img');
  const counterEl = document.getElementById('showcase-counter');
  const titleEl = document.getElementById('showcase-title');
  const captionEl = document.getElementById('showcase-caption');
  const thumbsEl = document.getElementById('showcase-thumbs');
  const prevBtn = document.getElementById('showcase-prev');
  const nextBtn = document.getElementById('showcase-next');
  const phoneTrigger = document.getElementById('phone-trigger');

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbTitle = document.getElementById('lightbox-title');
  const lbDesc = document.getElementById('lightbox-desc');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (!imgEl || !thumbsEl) return;

  let activeIndex = screenshots.length > 1 ? 1 : 0;
  const total = String(screenshots.length).padStart(2, '0');

  function updateView(index) {
    activeIndex = (index + screenshots.length) % screenshots.length;
    const item = screenshots[activeIndex];
    const numStr = String(activeIndex + 1).padStart(2, '0');

    imgEl.classList.add('is-switching');
    imgEl.src = item.src;
    imgEl.alt = `${item.title} — Expense Tracker Pro screenshot`;
    window.requestAnimationFrame(() => {
      imgEl.classList.remove('is-switching');
    });

    if (counterEl) counterEl.textContent = `Screen ${numStr} / ${total}`;
    if (titleEl) titleEl.textContent = item.title;
    if (captionEl) captionEl.textContent = item.caption;

    Array.from(thumbsEl.children).forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIndex);
      btn.setAttribute('aria-selected', idx === activeIndex ? 'true' : 'false');
    });

    if (lightbox && !lightbox.hidden) {
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbCounter.textContent = `Screen ${numStr} / ${total}`;
      lbTitle.textContent = item.title;
      lbDesc.textContent = item.caption;
    }
  }

  function openLightbox() {
    if (!lightbox) return;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    updateView(activeIndex);
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  thumbsEl.innerHTML = '';
  screenshots.forEach((item, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.role = 'tab';
    card.className = 'thumb-card';
    card.setAttribute('aria-label', `View ${item.title}`);

    const imgWrap = document.createElement('div');
    imgWrap.className = 'thumb-img-wrap';
    const thumbImg = document.createElement('img');
    thumbImg.src = item.src;
    thumbImg.alt = item.label;
    thumbImg.loading = 'lazy';
    imgWrap.appendChild(thumbImg);

    const meta = document.createElement('div');
    meta.className = 'thumb-meta';
    const num = document.createElement('span');
    num.className = 'thumb-num';
    num.textContent = String(index + 1).padStart(2, '0');
    const lbl = document.createElement('span');
    lbl.className = 'thumb-label';
    lbl.textContent = item.label;
    meta.append(num, lbl);

    card.append(imgWrap, meta);
    card.addEventListener('click', () => updateView(index));
    thumbsEl.appendChild(card);
  });

  if (prevBtn) prevBtn.addEventListener('click', () => updateView(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateView(activeIndex + 1));
  if (phoneTrigger) {
    phoneTrigger.addEventListener('click', openLightbox);
    phoneTrigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox();
      }
    });
  }

  if (lbImg) lbImg.addEventListener('click', closeLightbox);
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => updateView(activeIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => updateView(activeIndex + 1));

  if (lightbox) {
    lightbox.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') updateView(activeIndex - 1);
    if (event.key === 'ArrowRight') updateView(activeIndex + 1);
  });

  updateView(activeIndex);
}

function renderProjects(projects) {
  const grid = document.getElementById('all-projects');
  grid.innerHTML = '';
  projects.forEach((proj, index) => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const top = document.createElement('div');
    top.className = 'project-top';

    const num = document.createElement('span');
    num.className = 'project-num';
    num.textContent = `N° 0${index + 2}`;

    const category = document.createElement('span');
    category.className = 'mono-label';
    category.textContent = proj.category;
    top.append(num, category);

    const title = document.createElement('h3');
    title.textContent = proj.name;

    const summary = document.createElement('p');
    summary.className = 'editorial-copy';
    summary.textContent = proj.summary;

    const stack = document.createElement('div');
    stack.className = 'tag-row';
    proj.stack.forEach((tech) => stack.appendChild(createTag(tech)));

    const list = document.createElement('ul');
    list.className = 'editorial-list';
    list.style.marginBottom = '0';
    proj.highlights.forEach((hl) => {
      const li = document.createElement('li');
      li.textContent = hl;
      list.appendChild(li);
    });

    card.append(top, title, summary, stack, list);
    grid.appendChild(card);
  });
}

const TECH_SVGS = {
  flutter: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z"/></svg>',
  kotlin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 2h20L12 12l10 10H2V2z"/></svg>',
  dart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.105 4.105S9.158 1.58 11.684.316a3.079 3.079 0 0 1 1.481-.315c.766.047 1.677.788 1.677.788L24 9.948v9.789h-4.263V24H9.789l-9-9C.303 14.5 0 13.795 0 13.105c0-.319.18-.818.316-1.105l3.789-7.895z"/></svg>',
  firebase: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.89 15.672L6.255.461A.542.542 0 0 1 7.27.288l2.543 4.771zm16.794 3.692l-2.25-14a.54.54 0 0 0-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 0 0 1.588 0zM14.3 7.147l-1.82-3.482a.542.542 0 0 0-.96 0L3.53 17.984z"/></svg>',
  nodejs: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339c.082.045.197.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.192-.137-.242l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.075 6.68c-.085.049-.139.144-.139.241v10.15c0 .095.054.189.138.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675a1.856 1.856 0 0 1-.922-1.604V6.921c0-.659.353-1.275.922-1.603l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.57.329.924.944.924 1.603v10.15c0 .659-.354 1.273-.924 1.604l-8.794 5.078c-.282.163-.603.247-.925.247z"/></svg>',
  python: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09zm3.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 3h6M10 3v5.5L4.8 18.3A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.7L14 8.5V3"/><path d="M7.5 14h9"/></svg>',
  postgres: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"/></svg>',
  javascript: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/></svg>',
  docker: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.186.186 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z"/></svg>',
  kubernetes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 20.5 6.8 22.5 16.2 16 22 8 22 1.5 16.2 3.5 6.8 12 2"/><circle cx="12" cy="12" r="2.8"/><path d="M12 5v4.2M12 14.8V19M5.8 8.5l3.7 2.1M14.5 13.4l3.7 2.1M18.2 8.5l-3.7 2.1M9.5 13.4l-3.7 2.1"/></svg>',
  git: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.184.387-.323.605-.42V8.832c-.217-.096-.424-.237-.605-.418-.545-.545-.676-1.342-.396-2.009L7.636 3.698.452 10.876c-.603.605-.603 1.582 0 2.186l10.48 10.477c.604.603 1.582.603 2.186 0l10.428-10.428c.604-.604.604-1.579 0-2.181"/></svg>',
};

function renderTechIcons(techIcons) {
  const grid = document.getElementById('tech-icons-grid');
  if (!grid || !Array.isArray(techIcons)) return;

  grid.innerHTML = '';
  techIcons.forEach((item) => {
    const tile = document.createElement('div');
    tile.className = 'dev-icon-item';
    tile.innerHTML = TECH_SVGS[item.key] || '';

    const label = document.createElement('span');
    label.className = 'dev-icon-label';
    label.textContent = item.label;

    tile.appendChild(label);
    grid.appendChild(tile);
  });
}

function renderCapabilityBullets(bullets) {
  const list = document.getElementById('capability-bullets');
  if (!list || !Array.isArray(bullets)) return;

  list.innerHTML = '';
  bullets.forEach((text) => {
    const li = document.createElement('li');
    const bolt = document.createElement('span');
    bolt.className = 'capability-bolt';
    bolt.setAttribute('aria-hidden', 'true');
    bolt.textContent = '⚡';

    const span = document.createElement('span');
    span.textContent = text;
    li.append(bolt, span);
    list.appendChild(li);
  });
}

function renderProficiency(proficiency) {
  const wrap = document.getElementById('proficiency-bars');
  if (!wrap || !Array.isArray(proficiency)) return;

  wrap.innerHTML = '';
  proficiency.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'meter-row';

    const head = document.createElement('div');
    head.className = 'meter-head';
    const title = document.createElement('span');
    title.className = 'meter-title';
    title.textContent = item.label;
    const pct = document.createElement('span');
    pct.className = 'meter-pct';
    pct.textContent = `${item.percent}%`;
    head.append(title, pct);

    const meter = document.createElement('div');
    meter.className = 'meter';
    const fill = document.createElement('span');
    fill.style.setProperty('--target-width', `${item.percent}%`);
    meter.appendChild(fill);

    row.append(head, meter);
    wrap.appendChild(row);
  });
}

function renderSkills(groups) {
  const grid = document.getElementById('skills-grid');
  grid.innerHTML = '';
  groups.forEach((group, index) => {
    const row = document.createElement('div');
    row.className = 'discipline-row';

    const num = document.createElement('span');
    num.className = 'discipline-num';
    num.textContent = `0${index + 1}`;

    const name = document.createElement('div');
    name.className = 'discipline-name';
    name.textContent = group.group;

    const head = document.createElement('div');
    head.className = 'discipline-head';
    head.append(num, name);

    const tags = document.createElement('div');
    tags.className = 'tag-row';
    group.items.forEach((skill) => tags.appendChild(createTag(skill)));

    row.append(head, tags);
    grid.appendChild(row);
  });
}

function renderExperienceFrames(experience) {
  const container = document.getElementById('experience-frames');
  if (!container || !Array.isArray(experience)) return;
  container.innerHTML = '';

  const total = String(experience.length).padStart(2, '0');
  experience.forEach((item, index) => {
    const frame = document.createElement('article');
    frame.className = 'frame-card';

    const top = document.createElement('div');
    top.className = 'frame-top';

    const idEl = document.createElement('span');
    idEl.className = 'frame-id';
    idEl.textContent = `${String(index + 1).padStart(2, '0')} / ${total}`;

    const periodEl = document.createElement('span');
    periodEl.className = 'frame-period';
    periodEl.textContent = item.period;
    top.append(idEl, periodEl);

    const h3 = document.createElement('h3');
    h3.textContent = item.title;

    const org = document.createElement('div');
    org.className = 'frame-org';
    org.textContent = `${item.organization} · ${item.type}`;

    const list = document.createElement('ul');
    list.className = 'editorial-list';
    item.bullets.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      list.appendChild(li);
    });

    frame.append(top, h3, org, list);
    container.appendChild(frame);
  });
}

function renderEducation(education) {
  const container = document.getElementById('education-list');
  if (!container || !Array.isArray(education)) return;
  container.innerHTML = '';

  education.forEach((item) => {
    const wrapper = document.createElement('article');
    wrapper.className = 'edu-item';

    const card = document.createElement('div');
    card.className = 'edu-card';

    const emblem = document.createElement('div');
    emblem.className = 'edu-emblem';
    emblem.setAttribute('aria-hidden', 'true');
    emblem.textContent = item.monogram || 'EDU';

    const body = document.createElement('div');
    body.className = 'edu-body';

    const header = document.createElement('div');
    header.className = 'edu-header';

    const school = document.createElement('h3');
    school.className = 'edu-school';
    school.textContent = item.institution;

    const period = document.createElement('span');
    period.className = 'frame-period';
    period.textContent = item.period;
    header.append(school, period);

    const degree = document.createElement('div');
    degree.className = 'edu-degree';
    degree.textContent = item.credential;

    const submeta = document.createElement('div');
    submeta.className = 'edu-submeta';
    if (item.campus) {
      const campusSpan = document.createElement('span');
      campusSpan.textContent = item.campus;
      submeta.appendChild(campusSpan);
    }
    if (item.detail) {
      const detailSpan = document.createElement('span');
      detailSpan.className = 'edu-badge';
      detailSpan.textContent = item.detail;
      submeta.appendChild(detailSpan);
    }

    body.append(header, degree, submeta);

    if (Array.isArray(item.bullets) && item.bullets.length > 0) {
      const list = document.createElement('ul');
      list.className = 'editorial-list';
      list.style.marginBottom = '0';
      item.bullets.forEach((b) => {
        const li = document.createElement('li');
        li.textContent = b;
        list.appendChild(li);
      });
      body.appendChild(list);
    }

    card.append(emblem, body);

    const border = document.createElement('div');
    border.className = 'edu-border';
    border.setAttribute('aria-hidden', 'true');

    wrapper.append(card, border);
    container.appendChild(wrapper);
  });
}

function setupScrollReveal() {
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (revealEls.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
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
      copyEmailBtn.textContent = 'Copied';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    } catch (_) {
      copyEmailBtn.textContent = email;
    }
  });
}

function startLiveClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  const update = () => {
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `${formatted} IST`;
    } catch (_) {
      clockEl.textContent = 'IST';
    }
  };

  update();
  setInterval(update, 30000);
}

async function init() {
  setupNavigation();
  setupScrollReveal();
  startLiveClock();

  let contactEmail = 'naseemsabah808@gmail.com';
  try {
    const data = await fetchJson('/api/portfolio');
    contactEmail = data.profile.email || contactEmail;
    document.getElementById('availability-text').textContent = data.profile.availability;
    document.getElementById('hero-summary').textContent = `${data.profile.tagline} ${data.summary}`;

    renderFocusAreas(data.focusAreas);
    renderHighlights(data.highlights);
    renderFeaturedProject(data.featuredProject);
    renderProjects(data.projects);
    renderTechIcons(data.techIcons);
    renderCapabilityBullets(data.capabilityHighlights);
    renderProficiency(data.proficiency);
    renderSkills(data.skills);
    renderExperienceFrames(data.experience);
    renderEducation(data.education);
  } catch (error) {
    console.error('Failed to hydrate portfolio data:', error);
  }

  setupCopyEmail(contactEmail);
}

document.addEventListener('DOMContentLoaded', init);
