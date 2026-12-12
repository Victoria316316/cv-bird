/* THE MAGPIE PAPERS — dossier interactions
   Everything below is plain browser JS; no dependencies. */
(() => {
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

/* ================= content ================= */

const FRAMES = [
  { k: "FRAME 01 · 2022", t: "Enrolled", p: "Guangdong Neusoft University — BFA in Animation.", first: true },
  { k: "FRAME 02 · COURSEWORK", t: "Digital Film &amp; Post-Production", score: "95 / 100" },
  { k: "FRAME 03 · COURSEWORK", t: "Original Animation Design", score: "91 / 100" },
  { k: "FRAME 04 · 2026", t: "Graduation", p: "Expected June 2026 — four years of drawing, editing and storytelling." },
  { k: "FRAME 05 · NOW", t: "Lingnan University", p: "MSc in Arts Technology &amp; Business, in progress." }
];

const LEDGER = [
  { no: "NO.001", what: "ENQUIRIES — handled apparel enquiries from <b>20+ clients</b>", amt: "20+ CLIENTS", hot: false },
  { no: "NO.002", what: "QUOTATIONS — prepared <b>English quotations</b>, compared prices", amt: "EN / CIF", hot: false },
  { no: "NO.003", what: "DOCUMENTS — compiled and checked order files", amt: "30+ ORDERS", hot: true },
  { no: "NO.004", what: "QUALITY — followed up product quality with the factory", amt: "QC PASS", hot: false },
  { no: "NO.005", what: "AFTER-SALES — reported progress; <b>satisfaction &amp; repeat buys</b>", amt: "REPEAT ✓", hot: false }
];

const SHEET = [
  { t: "T-120", task: "Lock the vendor zone — <b>30+ stallholders</b> placed and briefed." },
  { t: "T-90", task: "Brief <b>90+ volunteers</b> — zone map, shifts, radios." },
  { t: "T-30", task: "Campus promo recap on the big screen — China United Airlines tour, <b>2,000+ students</b> reached." },
  { t: "T-0", task: "Content desk — <b>30+ Xiaohongshu notes</b> go live during the show." }
];

const NET = {
  hub: { x: 320, y: 208, r: 46, label: "PRESIDENT" },
  nodes: [
    { label: "COMPETITIONS" }, { label: "FORUMS" }, { label: "PARTNERSHIPS" },
    { label: "POLICY DESK" }, { label: "MEMBERSHIP" }
  ],
  radius: 148, nodeR: 30
};

const POSTCARDS = [
  {
    title: "Zhongxin Community<br>Talent Service Street",
    role: "LAUNCH EVENT · SPEAKER",
    stamp: "FOSHAN<br>2023",
    back: "<p>Spoke as a <b>youth-entrepreneur representative</b> at the street&#39;s opening — introducing talent-policy positioning and startup-support programmes to young residents.</p>"
  },
  {
    title: "Meitao Bay<br>Talent District",
    role: "LAUNCH EVENT · CITYWALK",
    stamp: "FOSHAN<br>2023",
    back: "<p>Joined the district launch and its <b>CityWalk promotion campaign</b>, taking part in the media coverage that carried the story across the city.</p>"
  }
];

const TOOLS = [
  { m: "Ps", n: "Photoshop", p: "DESIGN &amp; PAINT" },
  { m: "Ai", n: "Illustrator", p: "VECTOR ILLUSTRATION" },
  { m: "Ae", n: "After Effects", p: "MOTION &amp; COMPOSITING" },
  { m: "Pc", n: "Procreate", p: "SKETCH &amp; PAINT" },
  { m: "Cc", n: "CapCut", p: "FAST EDITING" }
];

/* ================= build: film strip ================= */

const stripTrack = $("#stripTrack");
if (stripTrack) {
  stripTrack.innerHTML = FRAMES.map((f, i) => `
    <article class="frame${f.first ? " frame-first" : ""}">
      <p class="frame-kicker">${f.k}</p>
      <h3>${f.t}</h3>
      ${f.score ? `<p class="score">★ ${f.score}</p>` : ""}
      ${f.p ? `<p>${f.p}</p>` : ""}
    </article>`).join("");
}

/* drag to scroll the strip */
const stripView = $("#stripView");
if (stripView && stripTrack) {
  let dragging = false, startX = 0, baseX = 0, curX = 0;
  const clampX = v => {
    const max = Math.max(0, stripTrack.scrollWidth - stripView.clientWidth + 40);
    return Math.min(0, Math.max(-max, v));
  };
  stripView.addEventListener("pointerdown", e => {
    dragging = true; startX = e.clientX; baseX = curX;
    stripView.classList.add("grabbing");
    stripView.setPointerCapture(e.pointerId);
  });
  stripView.addEventListener("pointermove", e => {
    if (!dragging) return;
    curX = clampX(baseX + e.clientX - startX);
    stripTrack.style.transform = `translateX(${curX}px)`;
  });
  const stop = () => { dragging = false; stripView.classList.remove("grabbing"); };
  stripView.addEventListener("pointerup", stop);
  stripView.addEventListener("pointercancel", stop);
  window.addEventListener("resize", () => {
    curX = clampX(curX);
    stripTrack.style.transform = `translateX(${curX}px)`;
  });
}

/* ================= build: ledger ================= */

const ledgerRows = $("#ledgerRows");
if (ledgerRows) {
  ledgerRows.innerHTML = LEDGER.map(r => `
    <div class="lrow">
      <span class="no">${r.no}</span>
      <span class="what">${r.what}</span>
      <span class="amt${r.hot ? " hot" : ""}">${r.amt}</span>
    </div>`).join("");
}

/* ================= build: run sheet ================= */

const sheetRows = $("#sheetRows");
if (sheetRows) {
  sheetRows.innerHTML = SHEET.map(r => `
    <button type="button" class="srow" aria-pressed="false">
      <span class="t">${r.t}</span>
      <span class="task">${r.task}</span>
      <span class="box" aria-hidden="true"></span>
    </button>`).join("");
  $$(".srow", sheetRows).forEach(btn => {
    btn.addEventListener("click", () => {
      const done = btn.classList.toggle("done");
      btn.setAttribute("aria-pressed", String(done));
    });
  });
}

/* ================= build: network ================= */

const netLines = $("#netLines");
const netNodes = $("#netNodes");
if (netLines && netNodes) {
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  const pts = NET.nodes.map((_, i) => {
    const a = (-90 + i * 72) * Math.PI / 180;
    return { x: NET.hub.x + NET.radius * Math.cos(a), y: NET.hub.y + NET.radius * Math.sin(a) };
  });
  pts.forEach((p, i) => {
    netLines.appendChild(el("line", { class: "spoke", x1: NET.hub.x, y1: NET.hub.y, x2: p.x, y2: p.y }));
    const q = pts[(i + 1) % pts.length];
    netLines.appendChild(el("line", { class: "spoke", x1: p.x, y1: p.y, x2: q.x, y2: q.y }));
  });
  const makeNode = (x, y, r, label, hub, index) => {
    const g = el("g", { class: "node" + (hub ? " hub" : "") });
    g.appendChild(el("circle", { class: "core", cx: x, cy: y, r: r }));
    const ring = el("circle", { cx: x, cy: y, r: r + 7, fill: "none", stroke: "rgba(34,27,24,.3)", "stroke-width": 1.5 });
    g.appendChild(ring);
    const t = el("text", { x, y: y + r + 22 });
    t.textContent = label;
    g.appendChild(t);
    {
      const inner = el("text", { x, y: y + 5, "text-anchor": "middle", "font-size": 11, "letter-spacing": .12, fill: "#f3ecdd", "font-family": "Courier New, monospace" });
      inner.textContent = hub ? "C.J.Y." : String(index + 1).padStart(2, "0");
      g.appendChild(inner);
    }
    return g;
  };
  netNodes.appendChild(makeNode(NET.hub.x, NET.hub.y, NET.hub.r, NET.hub.label, true));
  pts.forEach((p, i) => netNodes.appendChild(makeNode(p.x, p.y, NET.nodeR, NET.nodes[i].label, false, i)));
  $$(".node:not(.hub)", netNodes).forEach((node, i) => {
    node.addEventListener("pointerenter", () => node.classList.add("lit"));
    node.addEventListener("pointerleave", () => node.classList.remove("lit"));
    node.addEventListener("click", () => node.classList.toggle("lit"));
  });
}

/* ================= build: postcards ================= */

const postcards = $("#postcards");
if (postcards) {
  postcards.innerHTML = POSTCARDS.map(c => `
    <div class="postcard" tabindex="0" role="button" aria-label="Flip postcard: ${c.role}">
      <div class="pc-inner">
        <div class="pc-face pc-front">
          <span class="pc-stamp">${c.stamp}</span>
          <h4>${c.title}</h4>
          <p class="pc-role">${c.role}</p>
          <p class="pc-hint">CLICK TO TURN OVER ✦</p>
        </div>
        <div class="pc-face pc-back">${c.back}</div>
      </div>
    </div>`).join("");
  $$(".postcard", postcards).forEach(card => {
    const flip = () => card.classList.toggle("flip");
    card.addEventListener("click", flip);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });
  $$(".map-pin").forEach(pin => {
    const act = () => {
      const idx = pin.dataset.card;
      const card = $$(".postcard", postcards)[idx];
      $$(".map-pin").forEach(p => p.classList.remove("active"));
      pin.classList.add("active");
      if (card) card.classList.add("flip");
    };
    pin.addEventListener("click", act);
    pin.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); } });
  });
}

/* ================= build: toolkit drawer ================= */

const drawer = $("#drawer");
if (drawer) {
  drawer.innerHTML = TOOLS.map(t => `
    <div class="tool" tabindex="0">
      <p class="mono-g">${t.m}</p>
      <h4>${t.n}</h4>
      <p>${t.p}</p>
    </div>`).join("");
  $$(".tool", drawer).forEach(t => {
    const lift = () => t.style.transform = "translateY(-9px) rotate(-1.2deg)";
    const drop = () => t.style.transform = "";
    t.addEventListener("pointerenter", lift);
    t.addEventListener("pointerleave", drop);
    t.addEventListener("focus", lift);
    t.addEventListener("blur", drop);
  });
}

/* ================= build: side rail ================= */

const rail = $("#rail");
const chapters = $$(".chapter");
if (rail && chapters.length) {
  rail.innerHTML = chapters.filter(c => c.dataset.rail).map(c => `
    <a href="#${c.id}" data-target="${c.id}"><i aria-hidden="true"></i><span>${c.dataset.rail}</span></a>`).join("");
  const links = Object.fromEntries($$("a", rail).map(a => [a.dataset.target, a]));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        $$("a", rail).forEach(a => a.classList.remove("active"));
        const a = links[en.target.dataset.parent || en.target.id];
        if (a) a.classList.add("active");
      }
    });
  }, { rootMargin: "-42% 0px -42% 0px" });
  chapters.forEach(c => spy.observe(c));
}

/* ================= reveal on scroll ================= */

const reveal = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      reveal.unobserve(en.target);
    }
  });
}, { threshold: 0.16 });
$$("[data-reveal], .ledger, .network-zone").forEach(elm => {
  if (!elm.hasAttribute("data-reveal") && (elm.classList.contains("ledger") || elm.classList.contains("network-zone"))) {
    elm.setAttribute("data-reveal", "");
  }
  reveal.observe(elm);
});

/* The cover remains scrollable even without the opening sequence. */
const release = $(".release");
const about = $("#about");
const cover = $("#prologue");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
release.addEventListener("click", event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (cover.classList.contains("opening")) return;
  const start = scrollY;
  function unfold() {
    if (Math.abs(scrollY - start) > 12) return;
    about.focus({preventScroll:true});
    about.scrollIntoView({behavior:reducedMotion.matches ? "instant" : "smooth"});
  }
  if (reducedMotion.matches) return unfold();
  cover.classList.add("opening");
  setTimeout(unfold, 850);
  setTimeout(() => cover.classList.remove("opening"), 1850);
});

/* ================= topbar ================= */

const topbar = $("#topbar");
const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 60);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* keyboard chapter jumping */
document.addEventListener("keydown", e => {
  if (e.target.matches("input,textarea,select")) return;
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  e.preventDefault();
  const mid = window.scrollY + window.innerHeight / 2;
  let idx = chapters.findIndex(c => mid >= c.offsetTop && mid < c.offsetTop + c.offsetHeight);
  if (idx === -1) idx = e.key === "ArrowDown" ? -1 : 0;
  const next = chapters[Math.min(chapters.length - 1, Math.max(0, e.key === "ArrowDown" ? idx + 1 : idx - 1))];
  if (next) next.scrollIntoView({ behavior: "smooth" });
});

/* ================= receipt tear ================= */

const stage = $(".receipt-stage");
const tear = $("#tearLine");
if (stage && tear) {
  tear.setAttribute("tabindex", "0");
  tear.setAttribute("role", "button");
  tear.setAttribute("aria-label", "Tear off the receipt stub");
  const doTear = () => stage.classList.add("torn");
  tear.addEventListener("click", doTear);
  tear.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); doTear(); } });
}

/* ================= envelope ================= */

const envScene = $("#envScene");
const envelope = $("#envelope");
if (envScene && envelope) {
  const open = () => {
    envScene.classList.add("opened");
    envelope.classList.add("open");
    envelope.setAttribute("aria-label", "Envelope opened");
  };
  envelope.addEventListener("click", open);
  envelope.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
}

/* ================= ambient score ================= */

const soundBtn = $("#soundBtn");
const music = $("#music");
const soundLabel = $("#soundLabel");
if (soundBtn && music) {
  soundBtn.addEventListener("click", () => {
    if (music.paused) {
      music.volume = 0.45;
      music.play().then(() => {
        soundBtn.setAttribute("aria-pressed", "true");
        soundLabel.textContent = "SCORE ON";
      }).catch(() => {});
    } else {
      music.pause();
      soundBtn.setAttribute("aria-pressed", "false");
      soundLabel.textContent = "SCORE";
    }
  });
}

})();
