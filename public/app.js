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
  const expandBtn = document.getElementById('showcase-expand');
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

    imgEl.src = item.src;
    imgEl.alt = `${item.title} — Expense Tracker Pro screenshot`;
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
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.role = 'tab';
    pill.className = 'thumb-pill';
    pill.textContent = item.label;
    pill.addEventListener('click', () => updateView(index));
    thumbsEl.appendChild(pill);
  });

  if (prevBtn) prevBtn.addEventListener('click', () => updateView(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateView(activeIndex + 1));
  if (expandBtn) expandBtn.addEventListener('click', openLightbox);
  if (phoneTrigger) {
    phoneTrigger.addEventListener('click', openLightbox);
    phoneTrigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox();
      }
    });
  }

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

    const tags = document.createElement('div');
    tags.className = 'tag-row';
    group.items.forEach((skill) => tags.appendChild(createTag(skill)));

    row.append(num, name, tags);
    grid.appendChild(row);
  });
}

function renderBackgroundFrames(experience, education) {
  const container = document.getElementById('background-frames');
  if (!container) return;
  container.innerHTML = '';

  const items = [
    ...experience.map((item) => ({
      title: item.title,
      org: `${item.organization} · ${item.type}`,
      period: item.period,
      bullets: item.bullets,
    })),
    ...education.map((item) => ({
      title: item.credential,
      org: item.institution,
      period: item.period,
      bullets: [item.detail],
    })),
  ];

  const total = String(items.length).padStart(2, '0');
  items.forEach((entry, index) => {
    const frame = document.createElement('article');
    frame.className = 'frame-card';

    const top = document.createElement('div');
    top.className = 'frame-top';

    const idEl = document.createElement('span');
    idEl.className = 'frame-id';
    idEl.textContent = `Fr. ${String(index + 1).padStart(2, '0')} / ${total}`;

    const periodEl = document.createElement('span');
    periodEl.className = 'frame-period';
    periodEl.textContent = entry.period;
    top.append(idEl, periodEl);

    const h3 = document.createElement('h3');
    h3.textContent = entry.title;

    const org = document.createElement('div');
    org.className = 'frame-org';
    org.textContent = entry.org;

    const list = document.createElement('ul');
    list.className = 'editorial-list';
    entry.bullets.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      list.appendChild(li);
    });

    frame.append(top, h3, org, list);
    container.appendChild(frame);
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

function setupCustomCursor() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'sv-cursor-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const halo = document.createElement('div');
  halo.className = 'sv-cursor-halo';
  halo.setAttribute('aria-hidden', 'true');

  const dot = document.createElement('div');
  dot.className = 'sv-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  const label = document.createElement('span');
  label.className = 'sv-cursor-label';
  label.textContent = 'VIEW ↗';
  dot.appendChild(label);

  document.body.append(canvas, halo, dot);
  document.documentElement.classList.add('sv-cursor-on');

  const ctx = canvas.getContext('2d');
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  let targetX = -100;
  let targetY = -100;
  let dotX = -100;
  let dotY = -100;
  let haloX = -100;
  let haloY = -100;
  let lastSpawnX = -100;
  let lastSpawnY = -100;
  let isVisible = false;
  let isDown = false;
  let rafId = null;

  const particles = [];
  const MAX_PARTICLES = 55;

  function spawnParticles(x, y, overDisplay) {
    const count = overDisplay ? 3 : 1;
    for (let i = 0; i < count; i += 1) {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const angle = Math.random() * Math.PI * 2;
      const speed = (overDisplay ? 0.9 : 0.45) + Math.random() * 1.1;
      particles.push({
        x: x + (Math.random() - 0.5) * (overDisplay ? 14 : 6),
        y: y + (Math.random() - 0.5) * (overDisplay ? 14 : 6),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.15,
        size: (overDisplay ? 2.1 : 1.4) + Math.random() * 2.2,
        life: 1,
        decay: 0.025 + Math.random() * 0.025,
      });
    }
  }

  function updateCursorState(target) {
    if (!target || !(target instanceof Element)) {
      document.body.classList.remove('sv-cursor-hover', 'sv-cursor-view');
      return;
    }

    const interactive = target.closest('a, button, [role="button"], .module-tab');
    const viewCard = target.closest('.project-card, .phone-frame');

    if (viewCard && !interactive) {
      document.body.classList.add('sv-cursor-view');
      document.body.classList.remove('sv-cursor-hover');
    } else if (interactive) {
      document.body.classList.add('sv-cursor-hover');
      document.body.classList.remove('sv-cursor-view');
    } else {
      document.body.classList.remove('sv-cursor-hover', 'sv-cursor-view');
    }
  }

  function tick() {
    dotX += (targetX - dotX) * 0.42;
    dotY += (targetY - dotY) * 0.42;
    haloX += (targetX - haloX) * 0.16;
    haloY += (targetY - haloY) * 0.16;

    const scale = isDown ? 0.84 : 1;
    dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0) scale(${scale})`;
    halo.style.transform = `translate3d(${haloX.toFixed(1)}px, ${haloY.toFixed(1)}px, 0) scale(${isDown ? 0.9 : 1})`;

    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(224, 64, 47, ${(p.life * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const settled =
      Math.abs(targetX - haloX) < 0.25 &&
      Math.abs(targetY - haloY) < 0.25 &&
      particles.length === 0;

    if (!settled) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!isVisible) {
        dotX = targetX;
        dotY = targetY;
        haloX = targetX;
        haloY = targetY;
        isVisible = true;
        document.body.classList.add('sv-cursor-active');
      }

      const dist = Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY);
      if (dist >= 10) {
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        const overDisplay = Boolean(
          event.target instanceof Element &&
            event.target.closest('.hero-display, .section-title, .contact-display, .marquee-band')
        );
        spawnParticles(targetX, targetY, overDisplay);
      }

      updateCursorState(event.target);
      ensureLoop();
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType === 'touch') return;
      isDown = true;
      ensureLoop();
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerup',
    () => {
      isDown = false;
      ensureLoop();
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    isVisible = false;
    document.body.classList.remove('sv-cursor-active', 'sv-cursor-hover', 'sv-cursor-view');
  });
}

async function init() {
  setupNavigation();
  setupCustomCursor();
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
    renderSkills(data.skills);
    renderBackgroundFrames(data.experience, data.education);
  } catch (error) {
    console.error('Failed to hydrate portfolio data:', error);
  }

  setupCopyEmail(contactEmail);
}

document.addEventListener('DOMContentLoaded', init);
