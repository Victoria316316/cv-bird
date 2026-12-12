/* ============================================================
   THE MAGPIE PAPERS — camera work (pure static JS, no build step)
   ------------------------------------------------------------
   1. Scroll-driven dolly-in: every chapter plate settles from
      1.16x close-up back to 1x as it enters the viewport, with a
      small vertical parallax. Mirrors src/film.js camera language.
   2. PULL BACK / PUSH IN button on every chapter: content recedes
      to .82x while the plate pushes to 1.26x, with a diagonal
      shutter sweep. Click again to settle back.
   3. Push-in handles (the little ⤢ on each exhibit): FLIP the
      exhibit to the centre of the screen, darkening everything
      else. Click the backdrop, CLOSE, or ESC to pull back.
   ============================================================ */
(function () {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const chapters = Array.from(document.querySelectorAll('.chapter:not(.cover)'));

  /* ---------- 1. continuous camera ---------- */
  let ticking = false;
  function camera() {
    ticking = false;
    const vh = window.innerHeight;
    for (const ch of chapters) {
      const r = ch.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) continue;
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.95)));
      ch.style.setProperty('--bg-scale', reduced ? '1' : (1.16 - 0.16 * p).toFixed(4));
      ch.style.setProperty('--bg-shift', reduced ? '0px' : ((0.5 - p) * 26).toFixed(1) + 'px');
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(camera); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  camera();

  /* ---------- 2. PULL BACK / PUSH IN buttons ---------- */
  chapters.forEach(ch => {
    const head = ch.querySelector('.chapter-head');
    if (!head) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cam-btn';
    btn.dataset.cam = 'pull';
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span aria-hidden="true">◁</span> PULL BACK';
    head.appendChild(btn);
  });

  /* ---------- 3. push-in handles on each exhibit ---------- */
  const ZOOM_TARGETS = [
    '.filmstrip-zone', '.ledger-zone', '.sheet-wrap', '.receipt-stage',
    '.network-zone', '.pinboard', '.map-zone', '.drawer', '.lang-line', '.env-scene'
  ];
  document.querySelectorAll(ZOOM_TARGETS.join(',')).forEach(el => {
    if (el.closest('.detail-root')) return;
    el.classList.add('zoom-target');
    const h = document.createElement('button');
    h.type = 'button';
    h.className = 'zoom-handle';
    h.title = 'Push in — examine this exhibit up close';
    h.setAttribute('aria-label', 'Push in to examine this exhibit');
    h.textContent = '⤢';
    el.appendChild(h);
  });

  /* ---------- FLIP zoom ---------- */
  let overlay = null, clone = null;

  function openZoom(target) {
    if (overlay || !target) return;
    const r = target.getBoundingClientRect();
    if (!r.width || !r.height) return;

    clone = target.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    clone.querySelectorAll('.zoom-handle').forEach(n => n.remove());
    clone.classList.add('zoom-clone');
    Object.assign(clone.style, {
      left: r.left + 'px', top: r.top + 'px',
      width: r.width + 'px', height: r.height + 'px'
    });

    overlay = document.createElement('div');
    overlay.className = 'zoom-overlay';
    overlay.innerHTML =
      '<div class="zoom-bar"><span>EXHIBIT — PUSHED IN</span>' +
      '<button type="button" class="zoom-close">✕ CLOSE / ESC</button></div>';
    document.body.appendChild(overlay);
    document.body.appendChild(clone);
    document.body.classList.add('zoom-open');

    const vw = window.innerWidth, vh = window.innerHeight;
    const s = Math.min((vw * 0.84) / r.width, (vh * 0.74) / r.height, 2.15);
    const tx = vw / 2 - (r.left + r.width / 2);
    const ty = vh / 2 - (r.top + r.height / 2);
    /* Force a layout so the FLIP transition has a real starting frame.
       Avoids depending on rAF, which some embedded/headless hosts skip. */
    void clone.offsetWidth;
    overlay.classList.add('on');
    clone.classList.add('on');
    clone.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';
  }

  function closeZoom() {
    if (!overlay) return;
    const o = overlay, c = clone;
    o.classList.remove('on');
    c.classList.remove('on');
    c.style.transform = 'none';
    document.body.classList.remove('zoom-open');
    setTimeout(() => { o.remove(); c.remove(); }, reduced ? 0 : 680);
    overlay = null; clone = null;
  }

  /* guard the keyboard while a zoom is open (capture runs first) */
  document.addEventListener('keydown', e => {
    if (!overlay) return;
    if (['Escape', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
         ' ', 'PageUp', 'PageDown', 'Home', 'End'].indexOf(e.key) !== -1) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.key === 'Escape') closeZoom();
    }
  }, true);

  /* ---------- click routing ---------- */
  document.addEventListener('click', e => {
    const hit = sel => (e.target && e.target.closest) ? e.target.closest(sel) : null;

    const pull = hit('[data-cam="pull"]');
    if (pull) {
      const ch = pull.closest('.chapter');
      const on = ch.classList.toggle('pulled');
      pull.setAttribute('aria-pressed', String(on));
      pull.innerHTML = on
        ? '<span aria-hidden="true">▷</span> PUSH IN'
        : '<span aria-hidden="true">◁</span> PULL BACK';
      if (!reduced) {
        ch.classList.remove('cam-flash');
        void ch.offsetWidth;
        ch.classList.add('cam-flash');
        setTimeout(() => ch.classList.remove('cam-flash'), 780);
      }
      return;
    }

    const handle = hit('.zoom-handle');
    if (handle) {
      e.preventDefault();
      e.stopPropagation();
      openZoom(handle.closest('.zoom-target'));
      return;
    }

    if (overlay && (hit('.zoom-close') || e.target === overlay)) closeZoom();
  });
})();
