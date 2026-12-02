
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth < 700) { mobileReveal(); return; }

  function mobileReveal() {
    if (!('IntersectionObserver' in window)) return;
    const items = Array.from(document.querySelectorAll('.build-box'));
    items.forEach((el) => el.classList.add('m-reveal'));

    const io = new IntersectionObserver((entries) => {
      const vis = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (a.boundingClientRect.top - b.boundingClientRect.top) || (a.boundingClientRect.left - b.boundingClientRect.left));

      vis.forEach((entry, i) => {
        const el = entry.target;
        const delay = Math.min(i, 4) * 80;
        io.unobserve(el);
        el.style.transitionDelay = delay + 'ms';
        requestAnimationFrame(() => el.classList.add('m-in'));
        setTimeout(() => {
          el.classList.remove('m-reveal', 'm-in');
          el.classList.add('build-settled');
          el.style.transitionDelay = '';
        }, 700 + delay);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    items.forEach((el) => io.observe(el));
  }

  const COLORS = [
    { id: 'PTR-1', color: '#FF9E00' },
    { id: 'PTR-2', color: '#FFFFFF' },
    { id: 'PTR-3', color: '#FF684E' }
  ];

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  window.addEventListener('resize', () => { vw = window.innerWidth; vh = window.innerHeight; }, { passive: true });

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  // ---------- LEITURA de layout (tudo junto, antes de escrever estilos) ----------
  const navBox = document.querySelector('.nav-slide-box');
  const scroll0 = window.scrollY;
  const tasks = [];
  document.querySelectorAll('.build-box').forEach((box) => {
    const r = box.getBoundingClientRect();
    if (r.width > 0 && r.bottom > 0 && r.top < vh) {
      tasks.push({ box, left: r.left, top: r.top + scroll0, w: r.width, h: r.height });
    }
  });
  // ordem de leitura: de cima para baixo, esquerda para direita
  tasks.sort((a, b) => (Math.round(a.top / 60) - Math.round(b.top / 60)) || (a.left - b.left));

  // ---------- ESCRITA ----------
  const stage = document.createElement('div');
  stage.className = 'build-stage-layer';
  stage.setAttribute('aria-hidden', 'true');
  document.body.appendChild(stage);

  if (navBox) { navBox.style.opacity = '0'; }
  tasks.forEach((t) => { t.box.style.opacity = '0'; });

  function makeCursor(id, color) {
    const el = document.createElement('div');
    el.className = 'live-pointer';
    el.style.setProperty('--ptr-color', color);
    el.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2L20 11L12 13.5L9.5 21L3 2Z" fill="' + color +
      '" stroke="#12001F" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
      '<span class="live-pointer-label">' + id + '</span>';
    stage.appendChild(el);
    return el;
  }

  function makeGhost(color) {
    const g = document.createElement('div');
    g.className = 'wire-ghost';
    g.style.setProperty('--ghost-color', color);
    stage.appendChild(g);
    return g;
  }

  function setCursor(a, alpha, pressed) {
    const x = clamp(a.x, 4, vw - 30);
    const y = clamp(a.y, 4, vh - 30);
    a.el.style.opacity = alpha.toFixed(3);
    a.el.style.transform = 'translate3d(' + (x - 3).toFixed(1) + 'px,' + (y - 2).toFixed(1) + 'px,0) scale(' + (pressed ? 0.88 : 1) + ')';
  }

  const starts = [
    [-40, vh * 0.5],
    [vw * 0.5, -40],
    [vw + 40, vh * 0.65]
  ];

  const agents = COLORS.map((c, k) => ({
    el: makeCursor(c.id, c.color),
    ghost: makeGhost(c.color),
    queue: tasks.filter((_, i) => i % COLORS.length === k),
    i: 0,
    phase: 'wait',
    t0: 0,
    wait: 280 + k * 170,
    x: starts[k][0],
    y: starts[k][1],
    fx: 0, fy: 0, bend: 0, dur: 1
  }));

  function settle(task) {
    task.done = true;
    task.box.style.clipPath = '';
    task.box.style.opacity = '';
    task.box.style.transform = '';
    task.box.classList.add('build-settled');
  }

  let ended = false;
  function finishAll() {
    if (ended) return;
    ended = true;
    tasks.forEach((t) => { if (!t.done) settle(t); });
    if (navBox) {
      navBox.style.opacity = '';
      navBox.style.transform = '';
      navBox.classList.add('build-settled');
    }
    stage.remove();
    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.removeEventListener(ev, finishAll));
    initCardTilt();
  }
  // qualquer interação do usuário pula a intro
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, finishAll, { passive: true, once: true }));
  setTimeout(finishAll, 8000); // trava de segurança

  function startTravel(a, now) {
    const t = a.queue[a.i];
    a.phase = 'travel';
    a.t0 = now;
    a.fx = a.x;
    a.fy = a.y;
    const dist = Math.hypot(t.left - a.x, t.top - scroll0 - a.y);
    a.dur = 300 + Math.min(420, dist * 0.32);
    a.bend = (Math.random() - 0.5) * 180;
    a.ghost.style.opacity = '0';
  }

  function startLeave(a, now) {
    a.phase = 'leave';
    a.t0 = now;
    a.fx = a.x;
    a.fy = a.y;
    a.dur = 380;
  }

  const startTime = performance.now();

  function tick(now) {
    if (ended) return;
    const elapsed = now - startTime;
    const sy = window.scrollY;
    let running = false;

    // cabeçalho: desce suavemente
    if (navBox && !navBox.classList.contains('build-settled')) {
      const p = clamp(elapsed / 520, 0, 1);
      navBox.style.opacity = easeOut(p).toFixed(3);
      navBox.style.transform = 'translate3d(0,' + (-28 * (1 - easeOut(p))).toFixed(1) + 'px,0)';
      if (p >= 1) {
        navBox.style.opacity = '';
        navBox.style.transform = '';
        navBox.classList.add('build-settled');
      } else {
        running = true;
      }
    }

    for (let k = 0; k < agents.length; k++) {
      const a = agents[k];
      if (a.phase === 'done') continue;
      running = true;

      if (a.phase === 'wait') {
        if (elapsed < a.wait) continue;
        if (!a.queue.length) { a.phase = 'done'; a.el.style.opacity = '0'; continue; }
        startTravel(a, now);
      }

      const task = a.queue[a.i];

      if (a.phase === 'travel') {
        const p = clamp((now - a.t0) / a.dur, 0, 1);
        const e = easeInOut(p);
        const tx = task.left;
        const ty = task.top - sy;
        const cx = (a.fx + tx) / 2 + a.bend;
        const cy = (a.fy + ty) / 2 - Math.abs(a.bend) * 0.5;
        const q = 1 - e;
        a.x = q * q * a.fx + 2 * q * e * cx + e * e * tx;
        a.y = q * q * a.fy + 2 * q * e * cy + e * e * ty;
        setCursor(a, clamp((now - a.t0) / 160, 0, 1), false);
        if (p >= 1) {
          a.phase = 'drag';
          a.t0 = now;
          a.dur = 360 + Math.min(340, (task.w + task.h) * 0.22);
          a.ghost.style.opacity = '0.9';
          task.box.style.opacity = '1';
          task.box.style.clipPath = 'inset(0 100% 100% 0)';
        }
      } else if (a.phase === 'drag') {
        const p = clamp((now - a.t0) / a.dur, 0, 1);
        const qx = easeInOut(p);
        const qy = easeInOut(clamp((p - 0.1) / 0.9, 0, 1));
        const left = task.left;
        const top = task.top - sy;
        a.ghost.style.transform = 'translate3d(' + left.toFixed(1) + 'px,' + top.toFixed(1) + 'px,0)';
        a.ghost.style.width = (task.w * qx).toFixed(1) + 'px';
        a.ghost.style.height = (task.h * qy).toFixed(1) + 'px';
        task.box.style.clipPath = 'inset(0 ' + ((1 - qx) * 100).toFixed(2) + '% ' + ((1 - qy) * 100).toFixed(2) + '% 0)';
        a.x = left + task.w * qx;
        a.y = top + task.h * qy;
        setCursor(a, 1, true);
        if (p >= 1) {
          settle(task);
          a.phase = 'settle';
          a.t0 = now;
        }
      } else if (a.phase === 'settle') {
        const p = clamp((now - a.t0) / 240, 0, 1);
        a.ghost.style.opacity = (0.9 * (1 - p)).toFixed(3);
        setCursor(a, 1, p < 0.35);
        if (p >= 1) {
          a.i++;
          if (a.i < a.queue.length) startTravel(a, now);
          else startLeave(a, now);
        }
      } else if (a.phase === 'leave') {
        const p = clamp((now - a.t0) / a.dur, 0, 1);
        const e = easeInOut(p);
        const tx = a.fx < vw / 2 ? -60 : vw + 60;
        a.x = a.fx + (tx - a.fx) * e;
        a.y = a.fy - 40 * e;
        setCursor(a, 1 - p, false);
        if (p >= 1) { a.phase = 'done'; a.el.style.opacity = '0'; }
      }
    }

    if (running) requestAnimationFrame(tick);
    else finishAll();
  }

  let tiltReady = false;
  function initCardTilt() {
    if (tiltReady) return;
    tiltReady = true;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    document.querySelectorAll('.tilt-3d').forEach((el) => {
      let rect = null;
      let rafId = 0;
      let rotX = 0;
      let rotY = 0;

      const apply = () => {
        rafId = 0;
        el.style.transform = 'perspective(950px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-4px)';
      };

      el.addEventListener('mouseenter', () => { rect = el.getBoundingClientRect(); });

      el.addEventListener('mousemove', (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rotY = (nx * 14).toFixed(2);
        rotX = (-ny * 12).toFixed(2);
        if (!rafId) rafId = requestAnimationFrame(apply);
      });

      el.addEventListener('mouseleave', () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        rect = null;
        el.style.transform = '';
      });

      window.addEventListener('scroll', () => { rect = null; }, { passive: true });
    });
  }

  requestAnimationFrame(tick);
})();