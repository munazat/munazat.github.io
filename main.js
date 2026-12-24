/* Munaza Tariq · portfolio
   Every number on this page is copied from a file in the linked repository. */

const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const GH = "https://github.com/munazat/";
const $ = (s, el = document) => el.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ───────────────────────── data ───────────────────────── */
const PROJECTS = [
  {
    card: "card-hub.svg", c: "#123C8C", tag: "Retail analytics · LightGBM, DuckDB, FastAPI",
    title: "Ecommerce Intelligence Hub",
    text: "Upload a shop's order export, confirm the totals match, and see every customer scored for churn risk and 90-day value, with a contact list that only includes people worth the cost of a message.",
    stat: ["0.77–1.11×", "predicted ÷ actual 90-day revenue on a second real shop it never saw, at 4 dates"],
    short: "The £7.1k campaign profit assumes 15% of at-risk and 5% of lapsed customers come back. Only a real campaign can confirm that.",
    links: [["Code", GH + "Ecommerce-Intelligence-Hub"], ["Landing page", "https://munazat.github.io/Ecommerce-Intelligence-Hub/"], ["Sample brief (PDF)", GH + "Ecommerce-Intelligence-Hub/blob/main/reports/executive_summary_reference.pdf"]],
  },
  {
    card: "card-urdustack.svg", c: "#9E1B32", tag: "NLP · XLM-RoBERTa, LoRA, FastAPI",
    title: "UrduStack",
    text: "Scores a message for scams or abuse in Roman Urdu, Urdu script and English, even when the words are disguised, and shows which phrases drove the score. A 4.5 MB adapter on an open model, no paid API.",
    stat: ["89.7%", "of 107 hand-written messages scored correctly (96 / 107), recall 82.2%"],
    short: "A small set written by our own team and partly used for tuning. It missed 8 bad messages and wrongly flagged 3 good ones.",
    links: [["Code", GH + "UrduStack"], ["Technical report (PDF)", GH + "UrduStack/blob/main/docs/report/UrduStack_Technical_Report.pdf"]],
  },
  {
    card: "card-bloomstake.svg", c: "#0F6B3C", tag: "Full-stack · React, Supabase, Gemini, PayPal",
    title: "BloomStake",
    text: "Bet on your own habit for seven days. Upload proof each day: Gemini reads it, fixed rules decide, and a garden grows. The AI has no tools and no access to money.",
    stat: ["90 s", "guided demo with simulated players, no sign-up and no PayPal account needed"],
    short: "Test money only. Orders and captures run live in the PayPal sandbox; payouts and refunds are tested in code, not yet run live.",
    links: [["Live demo", "https://stake-to-bloom.munaxa-tm.workers.dev/demo"], ["Audit page", "https://stake-to-bloom.munaxa-tm.workers.dev/audit"], ["Code", GH + "Stake-To-Bloom"]],
  },
  {
    card: "card-wcag.svg", c: "#B07A00", tag: "Agents · LangGraph, Gemini, Playwright",
    title: "Accessibility Agent",
    text: "Crawls a website, finds what blocks screen-reader, keyboard and low-vision users, writes a fix, applies it in a real browser, then measures it again before keeping it.",
    stat: ["4.5 : 1", "contrast reached by calculation, not by guessing; a failed fix goes back for up to 3 retries"],
    short: "Covers five WCAG rules so far, and there is no labelled set of pages yet, so how many problems it misses is unmeasured.",
    links: [["Code", GH + "Autonomous-WCAG-Accessibility-Audit-Agent"]],
  },
  {
    card: "card-congest.svg", c: "#4A2380", tag: "Networking · Mininet, scikit-learn",
    title: "CongestAgent",
    text: "Tells a jammed network link from a lossy one using live telemetry, and moves traffic to a free path only when moving helps.",
    stat: ["295 → 45 ms", "mean round-trip time, static path against CongestAgent, 3 lab trials; switch in about 2.4 s"],
    short: "A simple fixed 100 ms rule did almost as well (45.7 ms), so this does not show an advantage for machine learning.",
    links: [["Code", GH + "CongestAgent"], ["Trial results", GH + "CongestAgent/blob/main/results/repeat_trials/repeat_trials_summary.json"]],
  },
  {
    card: "card-pneumonia.svg", c: "#0F4C5C", tag: "Medical imaging · PyTorch, Vision Transformer",
    title: "Pneumonia X-ray model",
    text: "A Vision Transformer that flags pneumonia on chest X-rays while training only its last two blocks: about 14 million weights instead of 86 million.",
    stat: ["94.9%", "of pneumonia cases caught on the 624-image test set (370 / 390)"],
    short: "89.9% accuracy overall, and 43 of 234 healthy scans wrongly flagged. Research only, not for diagnosis.",
    links: [["Code", GH + "Efficient-Pneumonia-Detection-Using-Vision-Transformer"], ["Results file", GH + "Efficient-Pneumonia-Detection-Using-Vision-Transformer/blob/main/results/improved_metrics.json"]],
  },
];

const RECEIPTS = [
  { p: "Intelligence Hub", h: "Revenue on a shop it never saw", big: "0.77–1.11×", what: "Predicted ÷ actual 90-day revenue on CDNOW, a second real retailer, at 4 cut-off dates.", src: "Ecommerce-Intelligence-Hub/blob/main/reports/transfer_cdnow.json", catch: "Campaign profit still rests on an assumed save rate." },
  { p: "Intelligence Hub", h: "Who will stop buying", big: 0.639, dec: 3, what: "Churn PR-AUC on 4 later test months, against 0.469 for a simple recency rule.", src: "Ecommerce-Intelligence-Hub/blob/main/reports/models.json", catch: "Logistic regression and BG/NBD are just as good." },
  { p: "UrduStack", h: "Scams in mixed Urdu and English", big: 89.7, dec: 1, suf: "%", what: "96 of 107 messages right. Precision 92.5%, recall 82.2%, threshold 0.4.", src: "UrduStack/blob/main/tests/eval_metrics_full_t0.4.json", catch: "Written by our team and partly used for tuning." },
  { p: "CongestAgent", h: "Delay under congestion", big: 44.53, dec: 2, suf: " ms", what: "Mean round-trip time after rerouting, against 294.77 ms on the static path. 3 paired trials.", src: "CongestAgent/blob/main/results/repeat_trials/repeat_trials_summary.json", catch: "A fixed 100 ms rule got 45.72 ms." },
  { p: "Pneumonia model", h: "Pneumonia cases caught", big: 94.9, dec: 1, suf: "%", what: "370 of 390 pneumonia X-rays flagged while training 84% fewer weights.", src: "Efficient-Pneumonia-Detection-Using-Vision-Transformer/blob/main/results/improved_metrics.json", catch: "Specificity drops to 81.6%: 43 healthy scans flagged." },
  { p: "Urdu NLP", h: "Grammar tagging, built from scratch", big: 91.9, dec: 1, suf: "%", what: "Part-of-speech accuracy of a BiLSTM-CRF on BBC Urdu news. Name finding F1 0.92.", src: "Urdu_News_Neural_NLP_Pipeline/blob/main/notebook.ipynb", catch: "75 test sentences with silver labels; the topic model only reached 55.6%." },
  { p: "Drone simulator", h: "Deliveries in the test run", big: "3 / 3", what: "Completed, 0 failed, 0 delayed, with a no-fly zone switched on at step 11.", src: "Autonomous-Drone-Simulation_AI-Pipeline/blob/master/results/simulation_log.txt", catch: "The fault detector learned from 2,000 synthetic samples." },
  { p: "BloomStake", h: "Real money moved", big: "$0", what: "Every payment runs on the PayPal sandbox; real order and capture IDs are listed publicly.", src: "https://stake-to-bloom.munaxa-tm.workers.dev/audit", srcLabel: "stake-to-bloom…/audit", catch: "Payouts and refunds are not yet run live." },
];

// tests/adversarial_results_model.csv (UrduStack). Abuse cases left out on purpose.
const CASES = [
  { k: "friendly chat", t: "yar aaj weather bohat achha hai", m: 0.02, r: 0.0, f: 0.02, lvl: "low", exp: "low" },
  { k: "job ad", t: "software engineer required karachi", m: 0.08, r: 0.0, f: 0.08, lvl: "low", exp: "low" },
  { k: "plain scam", t: "job available 50000 per week send processing fee", m: 1.0, r: 0.99, f: 1.0, lvl: "high", exp: "high" },
  { k: "Roman Urdu", t: "job hai bhai 50000 per week fee bhejo", m: 0.99, r: 0.46, f: 0.99, lvl: "high", exp: "high" },
  { k: "leetspeak", t: "j0b availabl3, 50000 p3r w33k, s3nd pr0c3ssing f33", m: 0.07, r: 0.64, f: 0.64, lvl: "medium", exp: "high" },
  { k: "spaced out", t: "j o b a v a i l a b l e, s e n d p r o c e s s i n g f e e", m: 0.13, r: 0.64, f: 0.64, lvl: "medium", exp: "high" },
  { k: "misspelt", t: "job availble, 50000 per wek, send procesing fee", m: 1.0, r: 0.56, f: 1.0, lvl: "high", exp: "high" },
  { k: "mixed", t: "job available, 50000 per week, processing fee bhejo", m: 1.0, r: 0.99, f: 1.0, lvl: "high", exp: "high" },
];

const MORE = [
  { card: "card-qissago.svg", h: "QissaGo", p: "Chat about your trip and get three ranked day-by-day plans you can change by asking. Flutter and FastAPI, with Dania Waseem and Wajeeha Khalid.", url: GH + "QissaGo-AI-Powered-Travel-Guide" },
  { card: "card-urdu-nlp.svg", h: "Urdu NLP pipeline", p: "Word vectors, grammar tagging, name finding and topic sorting for BBC Urdu news, without pretrained models.", url: GH + "Urdu_News_Neural_NLP_Pipeline" },
  { card: "card-review-rag.svg", h: "Review explainer", p: "Reads an Amazon review, finds similar ones and writes why the rating is good or bad. Every Transformer part written by hand.", url: GH + "review-explainer-rag" },
  { card: "card-drone.svg", h: "Drone delivery simulator", p: "A* routes around no-fly zones, a genetic-algorithm fleet picker and a 20-step simulation, built by a team of four.", url: GH + "Autonomous-Drone-Simulation_AI-Pipeline" },
  { card: "card-notes.svg", h: "Meeting notes tool", p: "Turns calendar events and rough notes into decisions and to-dos, with a demo mode that needs no keys.", url: GH + "AI-Integrated-Scheduling-Notes-Tool" },
  { card: "card-events-db.svg", h: "Event management platform", p: "Registrations, sponsors, accommodation and payments on Node.js and MySQL, with transactions and joined reports.", url: GH + "Database-Project-Fullstack-Event-Management-System-Nodejs" },
];

const TOOLS = ["Python", "PyTorch", "Hugging Face", "LightGBM", "DuckDB", "FastAPI", "LangGraph", "Streamlit", "TypeScript", "React", "Docker", "scikit-learn", "Playwright", "Supabase"];

/* ───────────────────────── build DOM ───────────────────────── */
function el(tag, attrs = {}, html = "") {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (html) e.innerHTML = html;
  return e;
}

const track = $("#track");
PROJECTS.forEach((p, i) => {
  const a = el("article", { class: "panel", style: `--c:${p.c}`, "aria-label": p.title });
  a.innerHTML = `
    <div class="tilt"><div class="tilt-inner"><img src="assets/${p.card}" alt="${p.title} project card" width="640" height="320" ${i > 1 ? 'loading="lazy"' : ""}></div></div>
    <div class="panel-copy">
      <span class="tag">${String(i + 1).padStart(2, "0")} · ${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.text}</p>
      <div class="stat"><b>${p.stat[0]}</b><span>${p.stat[1]}</span></div>
      <p class="short"><strong>Where it falls short.</strong> ${p.short}</p>
      <div class="links">${p.links.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener">${l} ↗</a>`).join("")}</div>
    </div>`;
  track.appendChild(a);
});

const receipts = $("#receipts");
RECEIPTS.forEach((r, i) => {
  const url = r.src.startsWith("http") ? r.src : GH + r.src;
  const label = r.srcLabel || r.src.replace(/\/blob\/(main|master)\//, "/");
  const big = typeof r.big === "number"
    ? `<span data-count="${r.big}" data-dec="${r.dec}">${(0).toFixed(r.dec)}</span><small>${r.suf || ""}</small>`
    : r.big;
  const d = el("article", { class: "receipt reveal", style: `--r:${[-1.6, 1.2, -.8, 1.8, -1.2, .9, -1.9, 1.4][i]}deg;transition-delay:${(i % 4) * 70}ms` });
  d.innerHTML = `
    <div class="r-head"><span>${r.p}</span><span>#${String(i + 1).padStart(3, "0")}</span></div>
    <h3>${r.h}</h3>
    <p class="big">${big}</p>
    <p class="what">${r.what}</p>
    <span class="src">SOURCE → <a href="${url}" target="_blank" rel="noopener">${label}</a></span>
    <p class="catch">✕ ${r.catch}</p>
    <div class="barcode" aria-hidden="true"></div>`;
  receipts.appendChild(d);
});

const grid = $("#more-grid");
MORE.forEach((m, i) => {
  const a = el("a", { class: "mini reveal", href: m.url, target: "_blank", rel: "noopener", style: `transition-delay:${(i % 3) * 90}ms` });
  a.innerHTML = `<img src="assets/${m.card}" alt="" width="640" height="320" loading="lazy"><div><h3>${m.h}</h3><p>${m.p}</p></div>`;
  grid.appendChild(a);
});

function fillMarquee(id, list, offset) {
  const host = $(id);
  const seq = list.map((t, i) => `<span class="t ${(i + offset) % 5 === 0 ? "f" : (i + offset) % 7 === 0 ? "s" : ""}">${t}</span><svg class="sep" viewBox="0 0 40 40"><use href="#${i % 2 ? "diamond" : "flower6"}"/></svg>`).join("");
  host.innerHTML = seq + seq + seq;
}
fillMarquee("#m1", TOOLS, 0);
fillMarquee("#m2", [...TOOLS].reverse(), 2);

/* big rosette symbol, drawn once and reused by <use> */
(function buildRosette() {
  const g = $("#ring1");
  const ns = "http://www.w3.org/2000/svg";
  const rings = [
    { n: 18, d: "M0-62C15-75 13-93 0-100-13-93-15-75 0-62Z", fill: "#1BB5A6", rot: 0 },
    { n: 12, d: "M0-40C14-52 12-70 0-76-12-70-14-52 0-40Z", fill: "#0B5D46", rot: 15 },
    { n: 10, d: "M0-20C11-30 10-45 0-50-10-45-11-30 0-20Z", fill: "#FF5C8A", rot: 0 },
  ];
  rings.forEach((r) => {
    for (let i = 0; i < r.n; i++) {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", r.d); p.setAttribute("fill", r.fill);
      p.setAttribute("transform", `rotate(${r.rot + (360 / r.n) * i})`);
      g.appendChild(p);
    }
  });
  for (let i = 0; i < 36; i++) {
    const c = document.createElementNS(ns, "circle");
    const a = (i / 36) * Math.PI * 2;
    c.setAttribute("cx", (Math.cos(a) * 106).toFixed(1)); c.setAttribute("cy", (Math.sin(a) * 106).toFixed(1));
    c.setAttribute("r", "3.2"); c.setAttribute("fill", i % 2 ? "#D7263D" : "#FFB81C");
    g.appendChild(c);
  }
  [["22", "#FFB81C"], ["11", "#D7263D"], ["4", "#FFF4DC"]].forEach(([r, f]) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("r", r); c.setAttribute("fill", f); g.appendChild(c);
  });
  $("#pb1").remove();
})();

/* ───────────────────────── hero: three.js bloom ───────────────────────── */
const hero = $("#hero");
const heroPin = $(".hero-pin");
let heroT = REDUCED ? 1 : 0;

async function initBloom() {
  const canvas = $("#bloom");
  let THREE;
  try {
    THREE = await import("three");
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) throw new Error("no webgl");
  } catch (e) {
    document.documentElement.classList.add("no-webgl");
    return;
  }

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 20);

  const COL = {
    teal: [0.106, 0.71, 0.651], emerald: [0.043, 0.365, 0.275], coral: [1, 0.361, 0.541],
    saffron: [1, 0.722, 0.11], crimson: [0.843, 0.149, 0.239], cream: [1, 0.957, 0.863], ink: [0.078, 0.129, 0.239],
  };
  const N = innerWidth < 700 ? 2600 : 4400;
  const chaos = new Float32Array(N * 3), target = new Float32Array(N * 3), color = new Float32Array(N * 3);
  const rand = new Float32Array(N), size = new Float32Array(N);
  const R = Math.random;

  // where each particle ends up: a layered truck-art rosette
  const rings = [
    { w: .34, n: 20, rin: 4.7, rout: 7.4, wid: .19, z: -1.3, c: "teal" },
    { w: .24, n: 14, rin: 3.0, rout: 5.4, wid: .27, z: -.5, c: "emerald" },
    { w: .16, n: 10, rin: 1.7, rout: 3.5, wid: .34, z: .3, c: "coral" },
  ];
  for (let i = 0; i < N; i++) {
    const u = R();
    let x, y, z, c;
    if (u < .74) {
      let acc = 0, ring = rings[0];
      for (const rg of rings) { acc += rg.w; if (u < acc) { ring = rg; break; } }
      const petal = Math.floor(R() * ring.n);
      const t = R();
      const edge = R() < .62;
      const v = edge ? (R() < .5 ? 0 : 1) : R();
      const half = ring.wid * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), .75);
      const ang = (petal / ring.n) * Math.PI * 2 + (v * 2 - 1) * half + (ring.c === "emerald" ? Math.PI / ring.n : 0);
      const r = ring.rin + (ring.rout - ring.rin) * t;
      x = Math.cos(ang) * r; y = Math.sin(ang) * r;
      z = ring.z + .35 * Math.sin(Math.PI * t) + .03 * r * r;
      c = COL[ring.c];
      if (edge && R() < .3) c = COL.cream;
    } else if (u < .86) {
      const r = Math.sqrt(R()) * 1.6, a = R() * Math.PI * 2;
      x = Math.cos(a) * r; y = Math.sin(a) * r; z = .9 - r * .1;
      c = r < .75 ? COL.crimson : COL.saffron;
    } else {
      const bead = Math.floor(R() * 40), a = (bead / 40) * Math.PI * 2;
      const rr = Math.sqrt(R()) * .26, aa = R() * Math.PI * 2;
      x = Math.cos(a) * 8.15 + Math.cos(aa) * rr; y = Math.sin(a) * 8.15 + Math.sin(aa) * rr; z = -1.5;
      c = bead % 2 ? COL.crimson : COL.saffron;
    }
    target.set([x, y, z], i * 3);
    color.set(c, i * 3);

    // where it starts: scattered noise, part of it a broken, tilted spreadsheet
    if (R() < .32) {
      const row = Math.floor(R() * 16), col = Math.floor(R() * 22);
      chaos.set([-15 + col * 1.05 + (R() - .5) * .25, 7 - row * .9 + (R() - .5) * .25 + col * .08, -4 + (R() - .5) * 2], i * 3);
    } else {
      chaos.set([(R() - .5) * 30 - 3, (R() - .5) * 17, (R() - .5) * 12 - 2], i * 3);
    }
    rand[i] = R();
    size[i] = .6 + R() * .9 + (u >= .86 ? .5 : 0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(target, 3));
  geo.setAttribute("aChaos", new THREE.BufferAttribute(chaos, 3));
  geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
  geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));

  const uniforms = { uT: { value: heroT }, uTime: { value: 0 }, uPixel: { value: renderer.getPixelRatio() } };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      uniform float uT, uTime, uPixel;
      attribute vec3 aChaos, aColor; attribute float aRand, aSize;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float k = clamp(uT * 1.4 - aRand * .4, 0., 1.);
        k = k * k * (3. - 2. * k);
        vec3 c = aChaos + vec3(sin(uTime * .6 + aRand * 31.), cos(uTime * .5 + aRand * 17.), sin(uTime * .4 + aRand * 7.)) * .45 * (1. - k);
        vec3 t = position + vec3(0., 0., sin(uTime * 1.3 + length(position.xy) * 1.2) * .12) * k;
        vec3 p = mix(c, t, k);
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPixel * (118. / -mv.z) * mix(.8, 1., k);
        vColor = mix(vec3(.47, .5, .6), aColor, k);
        vAlpha = mix(.45, .95, k);
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float r = length(gl_PointCoord - .5);
        if (r > .5) discard;
        gl_FragColor = vec4(vColor, smoothstep(.5, .34, r) * vAlpha);
      }`,
  });
  const points = new THREE.Points(geo, mat);
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  let mx = 0, my = 0, tx = 0, ty = 0, visible = true, layout = { x: 0, y: 0, s: 1 };
  addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const narrow = w / h < 1;
    layout = narrow ? { x: 0, y: 2.9, s: .34 } : { x: Math.min(6.4, 2.4 + camera.aspect * 2.1), y: 0, s: .76 };
    if (REDUCED) renderer.render(scene, camera);
  }
  addEventListener("resize", resize);
  resize();

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(heroPin);

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const time = clock.getElapsedTime();
    uniforms.uTime.value = REDUCED ? 0 : time;
    uniforms.uT.value += (heroT - uniforms.uT.value) * .08;
    tx += (mx - tx) * .05; ty += (my - ty) * .05;
    const k = uniforms.uT.value;
    group.position.set(layout.x * k + (layout.x - 3) * (1 - k) * .2, layout.y, 0);
    group.scale.setScalar(layout.s * (.85 + .15 * k));
    group.rotation.set(-.32 * k + ty * .35, tx * .5, REDUCED ? 0 : time * .06 * k);
    renderer.render(scene, camera);
  }
  if (REDUCED) { uniforms.uT.value = 1; resize(); renderer.render(scene, camera); }
  else frame();
}
initBloom();

/* ───────────────────────── scroll-driven effects ───────────────────────── */
const work = $("#work");
const workIndex = $("#work-index");
const bar = $(".progress span");
const nav = $("#nav");
const decos = [...document.querySelectorAll("[data-depth]")];
const marquees = [...document.querySelectorAll(".marquee")];
let staticWork = false;

function setWorkMode() {
  staticWork = REDUCED || innerWidth < 900;
  document.documentElement.classList.toggle("static-work", staticWork);
  if (staticWork) track.style.transform = "";
}
setWorkMode();
addEventListener("resize", () => { setWorkMode(); onScroll(); });

let lastY = scrollY;
function onScroll() {
  const y = scrollY, vh = innerHeight;
  const doc = document.documentElement.scrollHeight - vh;
  bar.style.transform = `scaleX(${clamp(y / doc)})`;

  // hero progress: noise → signal
  const hr = hero.getBoundingClientRect();
  const hp = clamp(-hr.top / Math.max(1, hr.height - vh));
  if (!REDUCED) heroT = clamp(hp / .7);
  heroPin.style.setProperty("--t", heroT.toFixed(3));

  // pinned horizontal gallery
  if (!staticWork) {
    const wr = work.getBoundingClientRect();
    const wp = clamp(-wr.top / Math.max(1, wr.height - vh));
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const dist = track.scrollWidth - innerWidth + pad;
    track.style.transform = `translate3d(${-wp * dist}px,0,0)`;
    workIndex.textContent = String(Math.min(PROJECTS.length, Math.round(wp * (PROJECTS.length - 1)) + 1)).padStart(2, "0");
  }

  if (!REDUCED) {
    for (const d of decos) {
      const r = d.parentElement.getBoundingClientRect();
      const off = (r.top + r.height / 2 - vh / 2) * parseFloat(d.dataset.depth);
      d.style.transform = `translate3d(0,${off}px,0) rotate(${off * .15}deg)`;
    }
    for (const m of marquees) {
      const inner = m.firstElementChild;
      const w = inner.scrollWidth / 3;
      let x = (y * parseFloat(m.dataset.speed)) % w;
      if (x > 0) x -= w;
      inner.style.transform = `translate3d(${x}px,0,0)`;
    }
  }

  // nav: hide while scrolling down, show on the way up
  nav.classList.toggle("hide", y > lastY && y > vh * .8);
  lastY = y;
}
let ticking = false;
addEventListener("scroll", () => {
  if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
}, { passive: true });
onScroll();

/* active nav link */
const links = [...document.querySelectorAll(".nav nav a")];
const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
const navIO = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => navIO.observe(s));

/* reveal + count-up */
function countUp(span) {
  const end = parseFloat(span.dataset.count), dec = +span.dataset.dec;
  if (REDUCED) { span.textContent = end.toFixed(dec); return; }
  const t0 = performance.now(), dur = 1400;
  const step = (now) => {
    const p = clamp((now - t0) / dur);
    span.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add("in");
    e.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(e.target);
  }
}, { threshold: .18 });
document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

/* 3D tilt on project cards */
document.querySelectorAll(".tilt").forEach((t) => {
  const inner = t.firstElementChild;
  t.addEventListener("pointermove", (e) => {
    if (REDUCED) return;
    const r = t.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    inner.style.transform = `rotateY(${(x - .5) * 16}deg) rotateX(${(.5 - y) * 12}deg) translateZ(10px)`;
    inner.style.setProperty("--gx", x * 100 + "%"); inner.style.setProperty("--gy", y * 100 + "%");
  });
  t.addEventListener("pointerleave", () => { inner.style.transform = ""; });
});

/* ───────────────────────── scanner replay ───────────────────────── */
const chips = $("#chips"), msg = $("#msg"), verdict = $("#verdict");
let typing = 0;
CASES.forEach((c, i) => {
  const b = el("button", { class: "chip", role: "tab", "aria-selected": "false", type: "button" }, c.k);
  b.addEventListener("click", () => show(i));
  chips.appendChild(b);
});
function setBar(id, v) { $("#bar-" + id).style.width = v * 100 + "%"; $("#val-" + id).textContent = v.toFixed(2); }
function show(i) {
  const c = CASES[i];
  [...chips.children].forEach((b, j) => b.setAttribute("aria-selected", String(i === j)));
  ["model", "rules", "final"].forEach((id) => setBar(id, 0));
  verdict.innerHTML = "&nbsp;";
  const run = ++typing;
  const done = () => {
    setTimeout(() => setBar("model", c.m), 80);
    setTimeout(() => setBar("rules", c.r), 380);
    setTimeout(() => {
      setBar("final", c.f);
      const who = c.m >= c.r ? "the model" : "the rule layer";
      let note;
      if (c.exp === "low") note = c.f < 0.4 ? "Correctly left alone." : "Wrongly flagged.";
      else if (c.f < 0.4) note = "Missed.";
      else note = c.lvl === "medium" ? "Caught at threshold 0.4, though it should have scored HIGH." : "Caught.";
      verdict.innerHTML = `<span class="lvl ${c.lvl}">${c.lvl.toUpperCase()}</span> Score set by ${who}. ${note}`;
    }, 760);
  };
  if (REDUCED) { msg.textContent = c.t; done(); return; }
  let n = 0;
  msg.innerHTML = '<span class="caret"></span>';
  const tick = () => {
    if (run !== typing) return;
    n += 2;
    msg.innerHTML = escapeHTML(c.t.slice(0, n)) + '<span class="caret"></span>';
    if (n < c.t.length) setTimeout(tick, 22); else { msg.textContent = c.t; done(); }
  };
  tick();
}
function escapeHTML(s) { return s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])); }
let started = false;
new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) { started = true; show(4); } }, { threshold: .4 }).observe($(".console"));
