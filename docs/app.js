import {
  PROFILE,
  ORBIT_NODES,
  CATEGORIES,
  PROJECTS,
  TALK_SCOPES,
  TALK_TIMELINES,
} from './data.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const state = {
  view: 'orbit',
  activeCategory: 'cloud',
  activeIndex: 0,
  rotY: 0,
  rotX: -0.12,
  velY: 0.0014,
  velX: 0,
  dragging: false,
  hoveringNode: false,
  pointerX: 0,
  pointerY: 0,
  selectedScopes: new Set([TALK_SCOPES[0]]),
  selectedTimeline: TALK_TIMELINES[1],
  wheelLock: 0,
};

// DOM refs
const app = document.getElementById('app');
const splash = document.getElementById('splash');
const orbitView = document.getElementById('orbit-view');
const stackView = document.getElementById('stack-view');
const orbitStage = document.getElementById('orbit-stage');
const orbitCanvas = document.getElementById('orbit-canvas');
const orbitSpokes = document.getElementById('orbit-spokes');
const orbitNodesEl = document.getElementById('orbit-nodes');
const orbitCenter = document.getElementById('orbit-center');
const orbitReturnBtn = document.getElementById('orbit-return-btn');
const categoryTabs = document.getElementById('category-tabs');
const stackViewport = document.getElementById('stack-viewport');
const stackTrack = document.getElementById('stack-track');
const prevCardBtn = document.getElementById('prev-card-btn');
const nextCardBtn = document.getElementById('next-card-btn');
const stackCounter = document.getElementById('stack-counter');
const themeToggle = document.getElementById('theme-toggle');
const talkFab = document.getElementById('talk-fab');
const modalBackdrop = document.getElementById('modal-backdrop');
const projectModal = document.getElementById('project-modal');
const aboutModal = document.getElementById('about-modal');
const socialsModal = document.getElementById('socials-modal');
const talkModal = document.getElementById('talk-modal');
const cursorDot = document.getElementById('cursor-dot');
const toastEl = document.getElementById('toast');

// Escape helper
function esc(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

// Theme management
function getPalette() {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    dark,
    line: dark ? 'rgba(245,245,243,0.12)' : 'rgba(12,12,13,0.11)',
    lineStrong: dark ? 'rgba(245,245,243,0.34)' : 'rgba(12,12,13,0.28)',
    dot: dark ? 'rgba(245,245,243,0.75)' : 'rgba(12,12,13,0.7)',
    ink: dark ? '#F5F5F3' : '#0C0C0D',
  };
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try {
    localStorage.setItem('vishesh-orbit-theme-v2', next);
  } catch {}
  document.querySelectorAll('img.card-shot[data-dark]').forEach((img) => {
    const target = next === 'dark' ? img.dataset.dark : img.dataset.light;
    if (target && img.getAttribute('src') !== target) img.setAttribute('src', target);
  });
});

// Splash dismiss
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => splash.classList.add('is-done'), prefersReducedMotion ? 50 : 620);
  setTimeout(() => splash.remove(), prefersReducedMotion ? 100 : 1300);
});

// Custom dot cursor
if (hasFinePointer && !prefersReducedMotion) {
  document.body.classList.add('has-custom-cursor');
  let cx = -100, cy = -100, tx = -100, ty = -100;
  document.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    cursorDot.classList.add('visible');
    const interactive = e.target.closest('button, a, textarea, [data-cursor="hover"], .project-card');
    cursorDot.classList.toggle('is-hover', Boolean(interactive));
  });
  document.addEventListener('pointerleave', () => cursorDot.classList.remove('visible'));

  const tickCursor = () => {
    cx += (tx - cx) * 0.24;
    cy += (ty - cy) * 0.24;
    const off = cursorDot.classList.contains('is-hover') ? 12 : 5;
    cursorDot.style.transform = `translate3d(${(cx - off).toFixed(1)}px, ${(cy - off).toFixed(1)}px, 0)`;
    requestAnimationFrame(tickCursor);
  };
  requestAnimationFrame(tickCursor);
}

// ==================== PROJECT UI VISUALS ====================
function renderProjectVisual(project, inModal = false) {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const badgeHtml = !inModal && project.badge
    ? `<span class="card-visual-badge">${esc(project.badge)}</span>`
    : '';
  const tagHtml = !inModal
    ? `<span class="card-visual-tag">${esc(project.repoName)}</span>`
    : '';

  if (project.shotDark || project.shotLight) {
    const srcDark = project.shotDark || project.shotLight;
    const srcLight = project.shotLight || project.shotDark;
    const src = isDark ? srcDark : srcLight;
    return `
      <img
        class="card-shot"
        src="${esc(src)}"
        data-dark="${esc(srcDark)}"
        data-light="${esc(srcLight)}"
        alt="${esc(project.title)} UI preview"
        loading="${inModal ? 'eager' : 'lazy'}"
        decoding="async"
      />
      ${tagHtml}${badgeHtml}
    `;
  }

  let inner = '';
  switch (project.visualType) {
    case 'azure-iac':
      inner = `
        <div class="viz-box">
          <div class="viz-code-panel">
            <div class="viz-code-head"><span>settings_main.yaml</span><span>azurerm 5.5</span></div>
            <div>environment: dev</div>
            <div>state: Azure AD remote backend</div>
            <div>secrets: Key Vault reference</div>
            <div>pipeline: GitHub Actions OIDC</div>
          </div>
          <div class="viz-pipeline">
            <div class="viz-step is-solid">validate_yaml.py</div>
            <div class="viz-step">terraform plan</div>
            <div class="viz-step">post_deploy_audit</div>
          </div>
        </div>`;
      break;
    case 'gitops':
      inner = `
        <div class="viz-box">
          <div class="viz-flow">
            <div class="viz-flow-node"><strong>Azure DevOps</strong><span>CI Build</span></div>
            <div class="viz-flow-arrow">→</div>
            <div class="viz-flow-node is-solid"><strong>Argo CD</strong><span>GitOps Sync</span></div>
            <div class="viz-flow-arrow">→</div>
            <div class="viz-flow-node"><strong>Terraform</strong><span>Dev / Prod</span></div>
          </div>
        </div>`;
      break;
    case 'terraform-labs':
      inner = `
        <div class="viz-box">
          <div class="viz-code-panel">
            <div class="viz-code-head"><span>azure-terraform-labs/</span><span>HCL</span></div>
            <div>├── storage-account-blob.tf</div>
            <div>├── vnet-subnet-topology.tf</div>
            <div>├── depends-on-patterns.tf</div>
            <div>└── locals-reusable-blocks.tf</div>
          </div>
        </div>`;
      break;
    case 'sitesaathi':
    case 'fieldlog':
      inner = `
        <div class="viz-box">
          <div class="viz-phone">
            <div class="viz-phone-bar"><span>${project.id === 'sitesaathi' ? 'OFFLINE READY' : 'BUILD #6'}</span><span>ANDROID</span></div>
            <div class="viz-phone-title">${project.id === 'sitesaathi' ? 'Daily Site Ledger' : 'Multi-Site Attendance'}</div>
            <div class="viz-tile-pair">
              <div class="viz-tile is-solid">MODE<b>Local-First</b></div>
              <div class="viz-tile">${project.id === 'sitesaathi' ? 'RELEASE' : 'BACKEND'}<b>${project.id === 'sitesaathi' ? 'v1.0 APK' : 'Render API'}</b></div>
            </div>
            <div class="viz-line"></div>
            <div class="viz-line short"></div>
          </div>
        </div>`;
      break;
    case 'fleetkhata':
      inner = `
        <div class="viz-box">
          <div class="viz-kpi-row">
            <div class="viz-kpi"><span>CATALOG</span><strong>8 Classes</strong></div>
            <div class="viz-kpi"><span>LEDGER</span><strong>Dispatch</strong></div>
            <div class="viz-kpi"><span>EXPENSES</span><strong>Diesel &amp; Spares</strong></div>
          </div>
          <div class="viz-chart-card" style="margin-top:10px">
            <div class="viz-bars">
              <div class="viz-bar" style="height:42%"></div>
              <div class="viz-bar" style="height:68%"></div>
              <div class="viz-bar hi" style="height:88%"></div>
              <div class="viz-bar" style="height:56%"></div>
              <div class="viz-bar hi" style="height:94%"></div>
              <div class="viz-bar" style="height:62%"></div>
              <div class="viz-bar" style="height:74%"></div>
            </div>
          </div>
        </div>`;
      break;
    case 'surveypulse':
      inner = `
        <div class="viz-box">
          <div class="viz-flow">
            <div class="viz-flow-node"><strong>Capture</strong><span>Field Survey</span></div>
            <div class="viz-flow-arrow">→</div>
            <div class="viz-flow-node is-solid"><strong>Offline</strong><span>Local Store</span></div>
            <div class="viz-flow-arrow">→</div>
            <div class="viz-flow-node"><strong>Signed</strong><span>Google Drive</span></div>
          </div>
        </div>`;
      break;
    case 'paimana':
      inner = `
        <div class="viz-box">
          <div class="viz-chart-card">
            <div class="viz-code-head" style="border:0;padding:0;margin-bottom:6px;font-family:var(--font-mono);font-size:10px;color:var(--ink-soft)">
              <span>RISK TRAJECTORY</span><span>MoSPI · IPMD</span>
            </div>
            <svg viewBox="0 0 360 110" fill="none" aria-hidden="true">
              <line x1="8" y1="24" x2="352" y2="24" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="4 5"/>
              <line x1="8" y1="58" x2="352" y2="58" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="4 5"/>
              <line x1="8" y1="92" x2="352" y2="92" stroke="currentColor" stroke-opacity="0.15"/>
              <path d="M12 86 L68 68 L124 76 L180 44 L236 52 L292 22 L348 34" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="180" cy="44" r="4" fill="currentColor"/>
              <circle cx="292" cy="22" r="5" fill="currentColor"/>
            </svg>
          </div>
        </div>`;
      break;
    case 'fastapi':
      inner = `
        <div class="viz-box">
          <div class="viz-code-panel">
            <div class="viz-code-head"><span>GET /assistant/plan</span><span>200 OK</span></div>
            <div>runtime: Python 3.10+</div>
            <div>framework: FastAPI 0.110+</div>
            <div>focus: student workflow automation</div>
          </div>
        </div>`;
      break;
    case 'analytics':
      inner = `
        <div class="viz-box">
          <div class="viz-chart-card">
            <div class="viz-code-head" style="border:0;padding:0;margin-bottom:4px;font-family:var(--font-mono);font-size:10px;color:var(--ink-soft)">
              <span>PREVALENCE DISTRIBUTION</span><span>STREAMLIT</span>
            </div>
            <div class="viz-bars">
              <div class="viz-bar" style="height:36%"></div>
              <div class="viz-bar" style="height:54%"></div>
              <div class="viz-bar hi" style="height:82%"></div>
              <div class="viz-bar hi" style="height:96%"></div>
              <div class="viz-bar" style="height:66%"></div>
              <div class="viz-bar" style="height:48%"></div>
            </div>
          </div>
        </div>`;
      break;
    case 'classdesk':
      inner = `
        <div class="viz-box">
          <div class="viz-kpi-row">
            <div class="viz-kpi"><span>ATTENDANCE</span><strong>93.3%</strong></div>
            <div class="viz-kpi"><span>FEES</span><strong>₹1.42L</strong></div>
            <div class="viz-kpi"><span>TOP SCORE</span><strong>79.4%</strong></div>
          </div>
        </div>`;
      break;
    case 'editorial':
      inner = `
        <div class="viz-box">
          <div class="viz-code-panel" style="text-align:center;padding:24px 18px">
            <div style="font-family:var(--font-sans);font-size:19px;font-weight:700;letter-spacing:-0.03em;color:var(--ink);margin-bottom:6px">Inborn Talent</div>
            <div style="font-size:11px;color:var(--ink-soft)">Next.js 15 App Router · Marketing Platform</div>
          </div>
        </div>`;
      break;
    default:
      inner = `
        <div class="viz-box">
          <div class="viz-flow">
            <div class="viz-flow-node"><strong>HTML Form</strong><span>Validation</span></div>
            <div class="viz-flow-arrow">→</div>
            <div class="viz-flow-node is-solid"><strong>PHP · Flask · Node</strong><span>Connectors</span></div>
            <div class="viz-flow-arrow">→</div>
            <div class="viz-flow-node"><strong>MySQL</strong><span>Query Fetch</span></div>
          </div>
        </div>`;
  }

  return `${tagHtml}${badgeHtml}${inner}`;
}

// ==================== 3D ORBIT ENGINE ====================
const nodeButtons = new Map();
const spokeLines = new Map();

function initOrbit() {
  const svgNS = 'http://www.w3.org/2000/svg';
  ORBIT_NODES.forEach((node) => {
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('stroke-width', '1');
    line.setAttribute('stroke-linecap', 'round');
    orbitSpokes.appendChild(line);
    spokeLines.set(node.id, line);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'orbit-node';
    btn.setAttribute('data-cursor', 'hover');
    const count = node.kind === 'category'
      ? PROJECTS.filter((p) => p.category === node.id).length
      : null;
    btn.innerHTML = `${esc(node.label)}${count ? `<span class="node-count">${count}</span>` : ''}`;
    btn.addEventListener('pointerenter', () => { state.hoveringNode = true; });
    btn.addEventListener('pointerleave', () => { state.hoveringNode = false; });
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (node.kind === 'category') {
        openCategory(node.id);
      } else if (node.id === 'about') {
        openModal('about');
      } else if (node.id === 'socials') {
        openModal('socials');
      }
    });
    orbitNodesEl.appendChild(btn);
    nodeButtons.set(node.id, btn);
  });

  // Drag-to-orbit physics
  let lastX = 0, lastY = 0;
  orbitStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.orbit-node')) return;
    state.dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    orbitStage.classList.add('is-dragging');
    orbitStage.setPointerCapture(e.pointerId);
  });
  orbitStage.addEventListener('pointermove', (e) => {
    const rect = orbitStage.getBoundingClientRect();
    state.pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    state.pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    if (!state.dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    state.velY = dx * 0.0055;
    state.velX = dy * 0.0035;
    state.rotY += state.velY;
    state.rotX = Math.max(-0.62, Math.min(0.62, state.rotX + state.velX));
  });
  const endDrag = () => {
    state.dragging = false;
    orbitStage.classList.remove('is-dragging');
  };
  orbitStage.addEventListener('pointerup', endDrag);
  orbitStage.addEventListener('pointercancel', endDrag);

  resizeOrbit();
  window.addEventListener('resize', resizeOrbit);
  requestAnimationFrame(renderOrbit);
}

let stageW = 1, stageH = 1;
function resizeOrbit() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  stageW = orbitStage.clientWidth || window.innerWidth;
  stageH = orbitStage.clientHeight || window.innerHeight;
  orbitCanvas.width = Math.floor(stageW * dpr);
  orbitCanvas.height = Math.floor(stageH * dpr);
  orbitSpokes.setAttribute('viewBox', `0 0 ${stageW} ${stageH}`);
  const ctx = orbitCanvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function project3D(x, y, z, rx, ry, cx, cy, baseR) {
  // Rotate Y
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  // Rotate X
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  const fov = 3.2;
  const scale = fov / (fov - z2 * 0.55);
  return {
    sx: cx + x1 * baseR * scale,
    sy: cy + y2 * baseR * scale,
    z: z2,
    scale,
  };
}

function renderOrbit() {
  if (state.view === 'orbit') {
    if (!state.dragging && !state.hoveringNode && !prefersReducedMotion) {
      state.rotY += state.velY;
      state.velY += (0.0014 - state.velY) * 0.025;
      state.rotX += (-0.12 + state.pointerY * 0.08 - state.rotX) * 0.03;
    }

    const pal = getPalette();
    const cx = stageW * 0.5;
    const cy = stageH * 0.52;
    const baseR = Math.min(stageW * 0.34, stageH * 0.34, 295);
    const rx = state.rotX;
    const ry = state.rotY;

    const ctx = orbitCanvas.getContext('2d');
    ctx.clearRect(0, 0, stageW, stageH);

    // Subtle 3D orbital wire rings
    const drawRing = (tiltZ, radiusMul, dashed) => {
      ctx.save();
      ctx.beginPath();
      if (dashed) ctx.setLineDash([3, 7]);
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1;
      const steps = 84;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const x = Math.cos(a) * radiusMul;
        const z = Math.sin(a) * radiusMul;
        const y = Math.sin(a + tiltZ) * 0.32 * radiusMul;
        const p = project3D(x, y, z, rx, ry, cx, cy, baseR);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
      ctx.restore();
    };

    drawRing(0.4, 1.04, false);
    drawRing(2.1, 0.86, true);
    drawRing(-1.0, 0.62, false);

    // Gentle parallax shift on center wordmark
    const shiftX = state.pointerX * 4;
    const shiftY = state.pointerY * 3;
    const centerX = cx + shiftX;
    const centerY = cy + shiftY;
    orbitCenter.style.transform = `translate(calc(-50% + ${shiftX.toFixed(1)}px), calc(-50% + ${shiftY.toFixed(1)}px))`;

    // Project all 6 node positions first, then gently separate overlapping pills & protect center wordmark
    const projected = ORBIT_NODES.map((node) => {
      const r = node.radius;
      const x = Math.cos(node.theta) * Math.cos(node.phi) * r;
      const y = -Math.sin(node.phi) * r;
      const z = Math.sin(node.theta) * Math.cos(node.phi) * r;
      const p = project3D(x, y, z, rx, ry, cx, cy, baseR);
      return { node, sx: p.sx, sy: p.sy, z: p.z };
    });

    // Enforce clear breathing room around the central VISHESH wordmark and between sibling pills
    const safeCenterRx = Math.min(stageW * 0.16, 148);
    const safeCenterRy = Math.min(stageH * 0.11, 74);
    for (let iter = 0; iter < 5; iter++) {
      // Keep pills clear of the center wordmark halo
      for (const a of projected) {
        const dx = a.sx - centerX;
        const dy = a.sy - centerY;
        const nx = dx / safeCenterRx;
        const ny = dy / safeCenterRy;
        const d = Math.hypot(nx, ny);
        if (d < 1) {
          const factor = d < 0.01 ? 1 : 1 / d;
          a.sx = centerX + (d < 0.01 ? safeCenterRx : dx * factor);
          a.sy = centerY + (d < 0.01 ? -safeCenterRy : dy * factor);
        }
      }
      // Keep pills clear of each other
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = b.sx - a.sx;
          const dy = b.sy - a.sy;
          const minX = 148;
          const minY = 48;
          const overlapX = minX - Math.abs(dx);
          const overlapY = minY - Math.abs(dy);
          if (overlapX > 0 && overlapY > 0) {
            if (overlapY < overlapX) {
              const push = (overlapY * 0.55) * (dy >= 0 ? 1 : -1);
              a.sy -= push;
              b.sy += push;
            } else {
              const push = (overlapX * 0.55) * (dx >= 0 ? 1 : -1);
              a.sx -= push;
              b.sx += push;
            }
          }
        }
      }
    }

    // Clamp softly inside viewport bounds away from header & Let's talk pill
    for (const p of projected) {
      p.sx = Math.max(82, Math.min(stageW - 82, p.sx));
      p.sy = Math.max(144, Math.min(stageH - 122, p.sy));

      const line = spokeLines.get(p.node.id);
      line.setAttribute('x1', centerX.toFixed(1));
      line.setAttribute('y1', centerY.toFixed(1));
      line.setAttribute('x2', p.sx.toFixed(1));
      line.setAttribute('y2', p.sy.toFixed(1));
      const depthAlpha = Math.max(0.14, Math.min(0.42, 0.25 + p.z * 0.16));
      line.setAttribute('stroke', pal.ink);
      line.setAttribute('stroke-opacity', depthAlpha.toFixed(2));

      const btn = nodeButtons.get(p.node.id);
      const scale = Math.max(0.86, Math.min(1.08, 0.96 + p.z * 0.12));
      const opacity = Math.max(0.62, Math.min(1, 0.82 + p.z * 0.18));
      btn.style.transform = `translate(${p.sx.toFixed(1)}px, ${p.sy.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      btn.style.opacity = opacity.toFixed(2);
      btn.style.zIndex = String(Math.round(10 + p.z * 10));
    }
  }
  requestAnimationFrame(renderOrbit);
}

// ==================== STACKED CAROUSEL VIEW ====================
function buildCategoryTabs() {
  categoryTabs.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cat-tab';
    btn.setAttribute('data-cat', cat.id);
    btn.setAttribute('data-cursor', 'hover');
    btn.textContent = cat.label;
    btn.addEventListener('click', () => openCategory(cat.id));
    categoryTabs.appendChild(btn);
  });
}

function getCategoryProjects() {
  return PROJECTS.filter((p) => p.category === state.activeCategory);
}

function openCategory(catId) {
  state.activeCategory = catId;
  state.activeIndex = 0;
  state.view = 'stack';
  app.setAttribute('data-view', 'stack');
  orbitView.hidden = true;
  stackView.hidden = false;

  Array.from(categoryTabs.children).forEach((el) => {
    el.classList.toggle('is-active', el.getAttribute('data-cat') === catId);
  });

  renderStackCards();
  updateStackPositions();
  stackViewport.focus({ preventScroll: true });
}

function returnToOrbit() {
  state.view = 'orbit';
  app.setAttribute('data-view', 'orbit');
  stackView.hidden = true;
  orbitView.hidden = false;
  resizeOrbit();
}

orbitReturnBtn.addEventListener('click', returnToOrbit);

function renderStackCards() {
  const list = getCategoryProjects();
  stackTrack.innerHTML = '';
  list.forEach((project, idx) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-index', String(idx));
    card.setAttribute('data-cursor', 'hover');
    card.innerHTML = `
      <div class="card-visual">${renderProjectVisual(project)}</div>
      <div class="card-body">
        <div>
          <h3 class="card-title">${esc(project.title)}</h3>
          <p class="card-summary">${esc(project.summary)}</p>
        </div>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </div>
    `;
    card.addEventListener('click', () => {
      if (idx === state.activeIndex) {
        openProjectModal(project);
      } else {
        state.activeIndex = idx;
        updateStackPositions();
      }
    });
    stackTrack.appendChild(card);
  });
}

function updateStackPositions() {
  const list = getCategoryProjects();
  const cards = Array.from(stackTrack.children);
  const gap = Math.min(window.innerHeight * 0.43, 330);

  cards.forEach((card, idx) => {
    const diff = idx - state.activeIndex;
    const abs = Math.abs(diff);
    card.setAttribute('data-offset', String(diff));

    if (abs > 2) {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      card.style.transform = `translate3d(0, ${diff * gap * 1.1}px, -220px) scale(0.68)`;
      card.style.zIndex = '0';
      return;
    }

    const ty = diff * gap;
    const scale = abs === 0 ? 1 : abs === 1 ? 0.8 : 0.64;
    const opacity = abs === 0 ? 1 : abs === 1 ? 0.62 : 0.24;
    const blur = abs === 0 ? 0 : abs === 1 ? 0.6 : 1.8;
    card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${(-abs * 90).toFixed(0)}px) scale(${scale})`;
    card.style.opacity = String(opacity);
    card.style.filter = blur ? `blur(${blur}px)` : 'none';
    card.style.zIndex = String(20 - abs);
    card.style.pointerEvents = 'auto';
  });

  const curr = String(state.activeIndex + 1).padStart(2, '0');
  const tot = String(list.length).padStart(2, '0');
  stackCounter.textContent = `${curr} / ${tot}`;
  prevCardBtn.disabled = state.activeIndex <= 0;
  nextCardBtn.disabled = state.activeIndex >= list.length - 1;
}

function stepCard(delta) {
  const list = getCategoryProjects();
  const next = Math.max(0, Math.min(list.length - 1, state.activeIndex + delta));
  if (next !== state.activeIndex) {
    state.activeIndex = next;
    updateStackPositions();
  }
}

prevCardBtn.addEventListener('click', () => stepCard(-1));
nextCardBtn.addEventListener('click', () => stepCard(1));

// Wheel & touch swipe inside carousel
stackView.addEventListener('wheel', (e) => {
  if (!modalBackdrop.hidden || state.view !== 'stack') return;
  const now = performance.now();
  if (now - state.wheelLock < 280) return;
  if (Math.abs(e.deltaY) > 16) {
    stepCard(e.deltaY > 0 ? 1 : -1);
    state.wheelLock = now;
  }
}, { passive: true });

let touchStartY = 0;
stackViewport.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });
stackViewport.addEventListener('touchend', (e) => {
  const dy = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(dy) > 42) stepCard(dy > 0 ? 1 : -1);
}, { passive: true });

window.addEventListener('resize', () => {
  if (state.view === 'stack') updateStackPositions();
});

// ==================== MODALS ====================
function hideAllModals() {
  projectModal.hidden = true;
  aboutModal.hidden = true;
  socialsModal.hidden = true;
  talkModal.hidden = true;
}

function openModal(type) {
  hideAllModals();
  modalBackdrop.hidden = false;
  if (type === 'project') projectModal.hidden = false;
  if (type === 'about') aboutModal.hidden = false;
  if (type === 'socials') socialsModal.hidden = false;
  if (type === 'talk') talkModal.hidden = false;
}

function closeModals() {
  modalBackdrop.hidden = true;
  hideAllModals();
}

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop || e.target.closest('[data-close-modal]')) {
    closeModals();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!modalBackdrop.hidden) closeModals();
    else if (state.view === 'stack') returnToOrbit();
  } else if (modalBackdrop.hidden && state.view === 'stack') {
    if (e.key === 'ArrowDown' || e.key === 'j') stepCard(1);
    if (e.key === 'ArrowUp' || e.key === 'k') stepCard(-1);
  }
});

function openProjectModal(project) {
  const cat = CATEGORIES.find((c) => c.id === project.category);
  document.getElementById('pm-visual').innerHTML = renderProjectVisual(project, true);
  document.getElementById('pm-category').textContent = cat ? cat.label : project.category;

  const badgeEl = document.getElementById('pm-badge');
  if (project.badge) {
    badgeEl.textContent = project.badge;
    badgeEl.hidden = false;
  } else {
    badgeEl.hidden = true;
  }

  document.getElementById('pm-title').textContent = project.title;
  document.getElementById('pm-desc').textContent = project.description;

  const hl = document.getElementById('pm-highlights');
  hl.innerHTML = project.highlights.map((item) => `<li>${esc(item)}</li>`).join('');

  const stackEl = document.getElementById('pm-stack');
  stackEl.innerHTML = project.stack.map((t) => `<span class="tag-chip">${esc(t)}</span>`).join('');

  const repoLink = document.getElementById('pm-repo');
  repoLink.href = project.repoUrl;

  const liveLink = document.getElementById('pm-live');
  if (project.liveUrl) {
    liveLink.href = project.liveUrl;
    liveLink.hidden = false;
  } else {
    liveLink.hidden = true;
  }

  openModal('project');
}

function populateAboutAndSocials() {
  document.getElementById('about-stats').innerHTML = PROFILE.stats
    .map((s) => `<div class="stat-box"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join('');

  document.getElementById('about-skills').innerHTML = PROFILE.skills
    .map(
      (g) => `
      <div>
        <span class="skill-group-title">${esc(g.group)}</span>
        <div class="tag-row" style="margin-bottom:0">
          ${g.items.map((item) => `<span class="tag-chip">${esc(item)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  const socialsList = document.getElementById('socials-list');
  socialsList.innerHTML = PROFILE.socials
    .map((s) => `
      <a class="social-card" href="${esc(s.href)}" target="${s.href.startsWith('mailto:') ? '_self' : '_blank'}" rel="noopener noreferrer" data-cursor="hover">
        <div>
          <div class="social-card-top"><span>${esc(s.title)}</span><span>↗</span></div>
          <div class="social-handle">${esc(s.handle)}</div>
        </div>
        <div class="social-desc">${esc(s.desc)}</div>
      </a>`
    )
    .join('');
}

// Let's talk modal
function initTalkModal() {
  const scopesEl = document.getElementById('talk-scopes');
  const timelinesEl = document.getElementById('talk-timelines');

  TALK_SCOPES.forEach((scope) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-pill' + (state.selectedScopes.has(scope) ? ' is-selected' : '');
    btn.setAttribute('data-cursor', 'hover');
    btn.textContent = scope;
    btn.addEventListener('click', () => {
      if (state.selectedScopes.has(scope)) {
        if (state.selectedScopes.size > 1) state.selectedScopes.delete(scope);
      } else {
        state.selectedScopes.add(scope);
      }
      btn.classList.toggle('is-selected', state.selectedScopes.has(scope));
    });
    scopesEl.appendChild(btn);
  });

  TALK_TIMELINES.forEach((tl) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice-pill' + (state.selectedTimeline === tl ? ' is-selected' : '');
    btn.setAttribute('data-cursor', 'hover');
    btn.textContent = tl;
    btn.addEventListener('click', () => {
      state.selectedTimeline = tl;
      Array.from(timelinesEl.children).forEach((el) => {
        el.classList.toggle('is-selected', el.textContent === tl);
      });
    });
    timelinesEl.appendChild(btn);
  });

  talkFab.addEventListener('click', () => openModal('talk'));

  document.getElementById('talk-submit').addEventListener('click', () => {
    const scopes = Array.from(state.selectedScopes).join(', ');
    const note = document.getElementById('talk-note').value.trim();
    const subject = encodeURIComponent(`Let's build: ${scopes}`);
    const body = encodeURIComponent(
      `Hi Vishesh,\n\nI'd love to talk about: ${scopes}\nTimeline: ${state.selectedTimeline}\n` +
      (note ? `\nDetails:\n${note}\n` : '') +
      `\nBest,\n`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    showToast('Opening email draft...');
  });

  document.getElementById('copy-email-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast('Copied vishesh.i.tech@gmail.com');
    } catch {
      showToast(PROFILE.email);
    }
  });
}

// Boot
buildCategoryTabs();
populateAboutAndSocials();
initTalkModal();
initOrbit();
