/* ============================================================
   THE MAGPIE PAPERS · exhibit navigation & camera transitions
   ------------------------------------------------------------
   纯浏览器 JS，无依赖、无构建。改文字请去 dossier-pages.js。

   两种「缩进」转场：
     pull  = 后拉就位：新页从 1.18× 缩回 1×（复刻 film.js 的开镜）
     push  = 推近穿入：被点中的证物放大成整页（FLIP 共享元素）
   两者都会叠一层 0.95s 的斜向黑幕，斜边带高光。

   网址： #/exhibit/film | #/exhibit/receipt | #/exhibit/postcard
   返回： ESC、页内返回按钮、浏览器后退键，都会倒放并还原滚动位置。
   ============================================================ */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const pages = window.DOSSIER_PAGES || {};
  const order = (window.EXHIBIT_ORDER || Object.keys(pages)).filter(k => pages[k]);
  const root = $("#detailRoot");
  const shutter = $("#shutter");
  if (!root || !order.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HASH = /^#\/exhibit\/([a-z0-9-]+)$/i;
  const keyFromHash = () => {
    const m = location.hash.match(HASH);
    return (m && pages[m[1]]) ? m[1] : null;
  };

  let activeKey = null;
  let savedScroll = 0;
  let returnFocus = null;
  let ghost = null;

  /* ---------------- demo markup (the playable exhibit) ---------------- */

  const demoHTML = kind => {
    if (kind === "film") {
      const frames = [
        ["FRAME 01 · 2022", "Enrolled", "Guangdong Neusoft University — BFA in Animation."],
        ["FRAME 02 · COURSEWORK", "Digital Film & Post-Production", "95 / 100"],
        ["FRAME 03 · COURSEWORK", "Original Animation Design", "91 / 100"],
        ["FRAME 04 · 2026", "Graduated", "BFA in Animation completed in June 2026."],
        ["FRAME 05 · NOW", "Lingnan University", "MSc in Arts Technology & Business, in progress."]
      ];
      return `<div class="filmstrip-viewport" id="dlStripView"><div class="filmstrip" id="dlStripTrack">` +
        frames.map((f, i) => `<article class="frame${i === 0 ? " frame-first" : ""}">
          <p class="frame-kicker">${f[0]}</p><h3>${f[1]}</h3><p>${f[2]}</p>
        </article>`).join("") +
        `</div></div><div class="strip-hint"><i>←</i> DRAG <i>→</i></div>`;
    }
    if (kind === "receipt") {
      return `<div class="receipt-stage" id="dlReceiptStage">
        <div class="receipt">
          <header class="rc-head"><b>CAT ISLAND CAFÉ</b><span>CAMPUS CREATIVE SPACE · FOUNDER</span><span class="rc-dash">* * * *</span></header>
          <div class="rc-lines">
            <p><span>COMMUNITY MEMBERS</span><i></i><b>~600</b></p>
            <p><span>THEMED EVENTS</span><i></i><b>8+</b></p>
            <p><span>SIGNATURE DRINKS</span><i></i><b>~12</b></p>
          </div>
          <p class="rc-secret">ALL PROFITS TO ANIMAL RESCUE ..... 100%</p>
          <div class="tear-line" id="dlTear"><span>— — — PULL TO TEAR — — —</span></div>
        </div>
        <div class="receipt-stub">
          <p><span>ADOPTIONS SUPPORTED</span><i></i><b>YES</b></p>
          <p><span>PET-FRIENDLY COMMUNITY</span><i></i><b>BUILT</b></p>
          <div class="barcode"></div>
          <p class="rc-thanks">EVERY CUP FEEDS A CAT</p>
        </div>
      </div>`;
    }
    if (kind === "postcard") {
      const cards = [
        ["Zhongxin Community<br>Talent Service Street", "LAUNCH EVENT · SPEAKER",
          "Spoke as a <b>youth-entrepreneur representative</b> at the street's opening — introducing talent-policy positioning and startup-support programmes."],
        ["Meitao Bay<br>Talent District", "LAUNCH EVENT · CITYWALK",
          "Joined the district launch and its <b>CityWalk promotion campaign</b>, taking part in the media coverage that carried the story across the city."]
      ];
      return `<div class="postcards" id="dlPostcards">` + cards.map(c => `
        <div class="postcard" tabindex="0" role="button" aria-label="Flip postcard">
          <div class="pc-inner">
            <div class="pc-face pc-front"><span class="pc-stamp">FOSHAN<br>2023</span>
              <h4>${c[0]}</h4><p class="pc-role">${c[1]}</p><p class="pc-hint">CLICK TO TURN OVER ✦</p></div>
            <div class="pc-face pc-back"><p>${c[2]}</p></div>
          </div>
        </div>`).join("") + `</div>`;
    }
    if (kind === "creative") {
      const projects = [
        ["2025 · DOCUMENTARY", "Super School Leader System", "POST-PRODUCTION LEAD", "Final edit, sound design, narrative restructuring, visual effects and subtitles."],
        ["2024 · ADVERTISING", "National College Advertising Art Competition", "PROJECT LEAD · PROVINCIAL THIRD PRIZE", "Campaign concept, copywriting, poster design, proposal and final submission."],
        ["2023 · CAMPUS EVENT", "Campus Welcome Carnival", "PLANNING TEAM", "Eight clubs coordinated, 88 club displays organised and a stamp-collection reward mechanic designed."]
      ];
      return '<div class="project-demo-grid">' + projects.map((p, i) => `
        <article class="project-demo-card">
          <span class="project-demo-no">0${i + 1} / ${p[0]}</span>
          <h4>${p[1]}</h4>
          <p class="project-demo-role">${p[2]}</p>
          <p>${p[3]}</p>
        </article>`).join("") + '</div>';
    }
    return "";
  };

  const demoLabel = { film: "DRAG THE FILM STRIP", receipt: "TEAR THE RECEIPT", postcard: "TURN THE POSTCARDS", creative: "PROJECT INDEX" };

  /* ---------------- build one detail page ---------------- */

  function build(key) {
    const p = pages[key];
    const i = order.indexOf(key);
    const prev = order[(i - 1 + order.length) % order.length];
    const next = order[(i + 1) % order.length];
    const d = n => `--d:${n}s`;
    return `
      <div class="detail-page" id="dlPage">
        <div class="dl-plate" style="background-image:url('assets/${p.plate}')"></div>
        <div class="dl-bar">
          <button type="button" data-dl="back">← BACK TO THE DOSSIER</button>
          <span class="dl-bar-mark">EXHIBIT ${String(i + 1).padStart(2, "0")} / ${String(order.length).padStart(2, "0")}</span>
          <div class="dl-bar-group">
            <button type="button" data-dl="go" data-key="${prev}">← PREV</button>
            <button type="button" data-dl="go" data-key="${next}">NEXT →</button>
          </div>
        </div>
        <div class="dl-wrap">
          <p class="dl-kicker dl-rise" style="${d(.18)}">${p.eyebrow}</p>
          <h2 class="dl-title dl-rise" style="${d(.28)}">${p.title}</h2>
          <p class="dl-sub dl-rise" style="${d(.38)}">${p.subtitle}</p>
          <div class="dl-rule dl-rise" style="${d(.44)}"></div>
          <ul class="dl-notes dl-rise" style="${d(.50)}">${p.notes.map(n => `<li>${n}</li>`).join("")}</ul>
          <p class="dl-meta dl-rise" style="${d(.58)}">${p.org} · ${p.date}</p>
          <div class="dl-facts dl-rise" style="${d(.64)}">${p.facts.map(f => `<div><b>${f.n}</b><span>${f.l}</span></div>`).join("")}</div>
          <div class="dl-demo dl-rise" style="${d(.72)}">
            <p class="dl-demo-label">INTERACTIVE EXHIBIT — ${demoLabel[p.demo] || "EXPLORE"}</p>
            ${demoHTML(p.demo)}
          </div>
          <p class="dl-caption">${p.caption}</p>
        </div>
      </div>`;
  }

  /* ---------------- push-in: shared-element FLIP ---------------- */

  function runFlip(sourceEl, p) {
    const r = sourceEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    ghost = document.createElement("div");
    ghost.className = "flip-ghost";
    ghost.style.setProperty("--ghost-plate", `url("assets/${p.plate}")`);
    ghost.style.left = r.left + "px";
    ghost.style.top = r.top + "px";
    ghost.style.width = r.width + "px";
    ghost.style.height = r.height + "px";
    document.body.appendChild(ghost);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!ghost) return;
      ghost.style.left = "0px";
      ghost.style.top = "0px";
      ghost.style.width = "100vw";
      ghost.style.height = "100vh";
      ghost.style.borderRadius = "0px";
    }));
    setTimeout(() => { if (ghost) ghost.style.opacity = "0"; }, 640);
    setTimeout(() => { if (ghost) { ghost.remove(); ghost = null; } }, 900);
  }

  function sweepShutter() {
    if (reduced) return;
    shutter.classList.remove("sweep");
    void shutter.offsetWidth;
    shutter.classList.add("sweep");
    setTimeout(() => shutter.classList.remove("sweep"), 1000);
  }

  /* ---------------- open / swap / close ---------------- */

  function bindDemo() {
    const view = $("#dlStripView", root), track = $("#dlStripTrack", root);
    if (view && track) {
      let dragging = false, startX = 0, baseX = 0, curX = 0;
      const clamp = v => Math.min(0, Math.max(-Math.max(0, track.scrollWidth - view.clientWidth + 30), v));
      view.addEventListener("pointerdown", e => {
        dragging = true; startX = e.clientX; baseX = curX;
        view.classList.add("grabbing"); view.setPointerCapture(e.pointerId);
      });
      view.addEventListener("pointermove", e => {
        if (!dragging) return;
        curX = clamp(baseX + e.clientX - startX);
        track.style.transform = `translateX(${curX}px)`;
      });
      const stop = () => { dragging = false; view.classList.remove("grabbing"); };
      view.addEventListener("pointerup", stop);
      view.addEventListener("pointercancel", stop);
    }

    const stage = $("#dlReceiptStage", root), tear = $("#dlTear", root);
    if (stage && tear) {
      tear.setAttribute("tabindex", "0");
      tear.setAttribute("role", "button");
      const doTear = () => stage.classList.add("torn");
      tear.addEventListener("click", doTear);
      tear.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); doTear(); } });
    }

    $$("#dlPostcards .postcard", root).forEach(card => {
      const flip = () => card.classList.toggle("flip");
      card.addEventListener("click", flip);
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    });
  }

  function render(key, mode, sourceEl) {
    const p = pages[key];
    const swapping = !!activeKey;
    if (!swapping) {
      savedScroll = window.scrollY;
      returnFocus = document.activeElement;
    }
    activeKey = key;
    root.innerHTML = build(key);
    root.classList.remove("leaving");
    root.classList.add("open");
    document.body.classList.add("detail-open");
    const pageEl = $("#dlPage", root);

    const usePush = mode === "push" && sourceEl && !reduced && !swapping;
    if (usePush) runFlip(sourceEl, p);
    sweepShutter();

    const delay = swapping ? 60 : (usePush ? 300 : 170);
    setTimeout(() => pageEl && pageEl.classList.add("settled"), delay);
    bindDemo();
    const backBtn = $('[data-dl="back"]', root);
    if (backBtn) backBtn.focus({ preventScroll: true });
  }

  function go(key, mode = "pull", sourceEl = null) {
    if (!pages[key]) return;
    if (key === activeKey && root.classList.contains("open")) return;
    /* file:// 下 pushState 偶尔受限，退回 hash 赋值 */
    try { history.pushState({ exhibit: key }, "", "#/exhibit/" + key); }
    catch (err) { location.hash = "#/exhibit/" + key; }
    render(key, mode, sourceEl);
  }

  function close() {
    if (!activeKey) return;
    activeKey = null;
    root.classList.add("leaving");
    const done = () => {
      root.classList.remove("open", "leaving");
      root.innerHTML = "";
      document.body.classList.remove("detail-open");
      window.scrollTo(0, savedScroll);
      if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
    };
    if (reduced) done(); else setTimeout(done, 560);
  }

  function back() {
    /* 直接回到卷宗：把当前历史条目改回无 hash 并倒放关闭。
       浏览器后退键仍由 popstate 逐页回退，不走这个按钮。 */
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
    close();
  }

  /* ---------------- routing ---------------- */

  window.addEventListener("popstate", () => {
    const k = keyFromHash();
    if (k) { if (k !== activeKey) render(k, "pull"); }
    else close();
  });
  window.addEventListener("hashchange", () => {
    const k = keyFromHash();
    if (k && k !== activeKey) render(k, "pull");
  });

  /* 捕获阶段：详情页打开时接管按键，避免与总览页的上下翻章冲突 */
  document.addEventListener("keydown", e => {
    if (activeKey) {
      if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); back(); return; }
      if (e.target.matches && e.target.matches("input,textarea,select")) return;
      const i = order.indexOf(activeKey);
      if (e.key === "ArrowRight") { e.preventDefault(); e.stopImmediatePropagation(); go(order[(i + 1) % order.length]); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); e.stopImmediatePropagation(); go(order[(i - 1 + order.length) % order.length]); return; }
      if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.stopImmediatePropagation(); return; }
    }
    const hit = e.target.closest && e.target.closest("[data-exhibit]");
    if (hit && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      go(hit.dataset.exhibit, hit.dataset.mode || "push", hit);
    }
  }, true);

  /* ---------------- click delegation ---------------- */

  document.addEventListener("click", e => {
    const dl = e.target.closest("[data-dl]");
    if (dl) {
      e.preventDefault();
      if (dl.dataset.dl === "back") back();
      else if (dl.dataset.dl === "go") go(dl.dataset.key);
      return;
    }
    const hit = e.target.closest("[data-exhibit]");
    if (hit) {
      e.preventDefault();
      go(hit.dataset.exhibit, hit.dataset.mode || "push", hit);
    }
  });

  /* ---------------- L0 pull-back settle on chapter navigation ---------------- */

  const settleTo = sel => {
    const sec = document.querySelector(sel);
    if (!sec) return;
    sec.classList.remove("settling");
    void sec.offsetWidth;
    sec.classList.add("settling");
    setTimeout(() => sec.classList.remove("settling"), 1000);
  };
  $$('.rail a[href^="#exhibit"], .scroll-cue[href^="#exhibit"]').forEach(a => {
    a.addEventListener("click", () => settleTo(a.getAttribute("href")));
  });

  /* ---------------- deep link on load ---------------- */

  const initial = keyFromHash();
  if (initial) render(initial, "pull");
})();
