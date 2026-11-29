// 261129_1516 LAUDE: 8괘구슬과 인구슬(JJDD). 원본 261128_2101_rods_Shana.js 를 바탕으로 새로 씀.
//   8구슬 한가운데(좌표 0,0,0)에 인(人) 구슬을 놓고, 인에서 여덟 구슬까지 여의봉 8개(살)를 잇는다.
//   살을 골라 늘이면 인이 구슬을 밀어내고, 줄이면 끌어당긴다. 인은 가운데에 붙박이.
//   모서리 막대 12개(한 효 차이끼리)는 넣고 뺄 수 있다. 넣으면 이웃 구슬이 함께 끌려가며 버틴다.
//   좌표: SHANA 261128_2101_coordinates_Shana.mjs (위·가운데·아래 효 = x·y·z, 양 +1 · 음 -1).
import { positionFromCode, BASE_VIEW } from "./261128_2101_coordinates_Shana.mjs";

const $ = (id) => document.getElementById(id);
const canvas = $("hm");
const ctx = canvas.getContext("2d");
let data = null;
const tr = (s) => {
  const L = window.iyeokLanguage;
  try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; }
};
const COLORS = { qian: "#6fa8dc", dui: "#4fb3a9", li: "#e0673f", zhen: "#e6b422", xun: "#7bbf6a", kan: "#3b6fb6", gen: "#9a7b5b", kun: "#c9a36b" };
const KS = 12, EDGE = 2, SPOKE = Math.sqrt(3), RAD = 0.35, HUMAN_R = 0.38, HARD = 150, DT = 0.02, SUB = 8, DAMP = 0.93, MIN = 0.2, MAX = 5;
const H = 8; // 인 구슬 번호
let B = [], RODS = [], sel = new Set(), useEdge = true;
const code = (k) => [...data.trigrams[k].lines].reverse().join("");
const hd = (a, b) => [...a].filter((c, i) => c !== b[i]).length;
const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
const radius = (i) => (i === H ? HUMAN_R : RAD);

function build() {
  B = Object.keys(data.trigrams).map((k, i) => {
    const c = code(k), home = positionFromCode(c);
    return { k, code: c, home, p: [...home], v: [0, 0, 0], f: norm(home), spin: i * 0.7 };
  });
  B.push({ k: "human", code: "", home: [0, 0, 0], p: [0, 0, 0], v: [0, 0, 0], f: [0, 0, 1], spin: 0 }); // 인
  RODS = [];
  for (let i = 0; i < 8; i++) RODS.push({ i: H, j: i, spoke: true, mul: 1, base: SPOKE, id: `human-${B[i].k}` }); // 살: 인 → 구슬
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    if (hd(B[i].code, B[j].code) === 1) RODS.push({ i, j, spoke: false, mul: 1, base: EDGE, id: `${B[i].k}-${B[j].k}` }); // 모서리
  }
}
const len = (r) => Math.hypot(...B[r.j].p.map((c, a) => c - B[r.i].p[a]));
const active = () => RODS.filter((r) => r.spoke || useEdge);

function physics() {
  for (let n = 0; n < SUB; n++) {
    const F = B.map(() => [0, 0, 0]);
    const push = (i, j, f) => { const d = B[j].p.map((c, a) => c - B[i].p[a]), L = Math.hypot(...d) || 1e-9; for (let a = 0; a < 3; a++) { F[i][a] += (f * d[a]) / L; F[j][a] -= (f * d[a]) / L; } };
    for (const r of active()) push(r.i, r.j, KS * (len(r) - r.base * r.mul)); // 늘어나면 당기고, 줄어들면 민다
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const L = Math.hypot(...B[j].p.map((c, a) => c - B[i].p[a])), m = radius(i) + radius(j);
      if (L < m) push(i, j, -HARD * (m - L));
    }
    for (let i = 0; i < 8; i++) for (let a = 0; a < 3; a++) { B[i].v[a] = (B[i].v[a] + F[i][a] * DT) * DAMP; B[i].p[a] += B[i].v[a] * DT; }
    // 인(8번)은 가운데에 붙박이
  }
}
const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function moods() {
  for (let i = 0; i < 8; i++) {
    const b = B[i];
    if (!reduced) b.spin += 0.02;
    const out = norm(b.p), ang = reduced ? 0 : Math.sin(b.spin) * 1.2, cs = Math.cos(ang), sn = Math.sin(ang);
    const target = norm([out[0] * cs - out[1] * sn, out[0] * sn + out[1] * cs, out[2]]);
    b.f = norm(b.f.map((c, a) => c + (target[a] - c) * 0.07));
  }
}

const mul = (A, Bm) => A.map((r) => [0, 1, 2].map((j) => r[0] * Bm[0][j] + r[1] * Bm[1][j] + r[2] * Bm[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const START = mul(rotX(0.25), mul(rotY(-0.4), BASE_VIEW)); // 8구슬 여의봉과 같은 첫 보기
let M = START, zoom = 1, fit = 1.9;
const view = (v) => M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const clampZoom = (z) => Math.min(2.4, Math.max(0.5, z));
function rotate(dx, dy) { M = mul(rotX(dy), mul(rotY(dx), M)); }

const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
let shot = { beads: [], rods: [] };
function draw() {
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, Hh = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(Hh * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(Hh * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, Hh);
  const css = getComputedStyle(canvas), C = { ink: css.getPropertyValue("--ink").trim(), seal: css.getPropertyValue("--seal").trim() };
  const maxR = Math.max(1.75, ...B.map((b) => Math.hypot(...b.p) + RAD));
  fit += (maxR - fit) * 0.08;
  const S = (Math.min(W, Hh) * 0.42 * zoom) / fit, D = fit * 3.6;
  const project = (v) => { const q = view(v), f = D / (D - q[2]); return [W / 2 + q[0] * S * f, Hh / 2 - q[1] * S * f, q[2], f]; };
  // 막대와 구슬을 깊이 순서로 함께 그린다(가운데 인이 살 사이에 끼어 보이도록)
  const things = [];
  // 막대는 양 끝 구슬 가운데 먼 쪽보다 조금 더 뒤에 그린다 → 양 끝 구슬이 막대 끝을 덮는다
  for (const r of active()) { const a = project(B[r.i].p), b = project(B[r.j].p); things.push({ kind: "rod", r, a, b, z: Math.min(a[2], b[2]) - 0.01 }); }
  B.forEach((b, i) => { const P = project(b.p); things.push({ kind: "bead", b, i, P, z: P[2] }); });
  things.sort((x, y) => x.z - y.z);
  shot = { beads: [], rods: [] };
  for (const t of things) {
    if (t.kind === "rod") {
      const { r, a, b } = t, w = Math.max(2.5, (r.spoke ? 0.1 : 0.08) * S * (a[3] + b[3]) / 2), picked = sel.has(r.id);
      shot.rods.push({ id: r.id, a: [a[0], a[1]], b: [b[0], b[1]] });
      ctx.lineCap = "round";
      if (picked) { ctx.strokeStyle = C.seal; ctx.globalAlpha = 0.55; ctx.lineWidth = w + 7; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.globalAlpha = r.spoke ? 1 : 0.55; // 모서리 막대는 옅게, 인의 살은 진하게
      const g = ctx.createLinearGradient(a[0], a[1] - w, a[0], a[1] + w);
      g.addColorStop(0, "#f6dc7a"); g.addColorStop(0.5, "#d4a62a"); g.addColorStop(1, "#9c7414");
      ctx.strokeStyle = g; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      const ux = b[0] - a[0], uy = b[1] - a[1], L = Math.hypot(ux, uy) || 1, cap = Math.min(0.14 * L, 14);
      ctx.strokeStyle = "#b8322a"; ctx.lineWidth = w + 0.5;
      for (const [s, e] of [[a, [a[0] + (ux / L) * cap, a[1] + (uy / L) * cap]], [b, [b[0] - (ux / L) * cap, b[1] - (uy / L) * cap]]]) { ctx.beginPath(); ctx.moveTo(s[0], s[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }
      ctx.globalAlpha = 1;
      continue;
    }
    const { b, i, P } = t, [x, y, , f] = P, R = radius(i) * S * f;
    shot.beads.push({ k: b.k, x, y, r: R });
    if (i === H) {
      // 인 구슬: 상아빛, 붉은 테, 가운데 "인"
      const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.08, x, y, R);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.6, "#fbf1dc"); g.addColorStop(1, "#e2cfa6");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#a8432f"; ctx.lineWidth = Math.max(2, R * 0.12); ctx.stroke();
      ctx.fillStyle = "#a8432f"; ctx.font = `700 ${Math.max(11, Math.round(R * 0.9))}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(tr("인"), x, y + 1);
      continue;
    }
    const base = COLORS[b.k];
    const g = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.08, x, y, R);
    g.addColorStop(0, mix("#ffffff", base, 0.25)); g.addColorStop(0.55, base); g.addColorStop(1, mix(base, "#000000", 0.35));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill();
    if (sel.has(`human-${b.k}`)) { ctx.strokeStyle = C.seal; ctx.lineWidth = 3; ctx.stroke(); }
    const fv = view(b.f), alpha = Math.max(0, Math.min(1, (fv[2] + 0.1) * 1.7));
    if (alpha > 0.02) {
      const cx = x + fv[0] * R * 0.5, cy = y - fv[1] * R * 0.5, sx = Math.sqrt(Math.max(0.05, 1 - fv[0] ** 2)), sy = Math.sqrt(Math.max(0.05, 1 - fv[1] ** 2));
      const w = R * 1.05 * sx, h = R * 0.17 * sy, gap = R * 0.12 * sy, top = cy - (3 * h + 2 * gap) / 2;
      ctx.globalAlpha = alpha; ctx.fillStyle = "#1d1b18";
      [...b.code].forEach((bit, n) => { const yy = top + n * (h + gap); if (bit === "1") ctx.fillRect(cx - w / 2, yy, w, h); else { ctx.fillRect(cx - w / 2, yy, w * 0.42, h); ctx.fillRect(cx + w * 0.08, yy, w * 0.42, h); } });
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = C.ink; ctx.font = `600 ${Math.max(10, Math.round(R * 0.42))}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "top";
    const tg = data.trigrams[b.k];
    ctx.fillText(`${tr(tg.nameKo)} ${tr(tg.natureKo)}`, x, y + R + 3);
  }
}
function mix(a, b, t) {
  const p = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const A = p(a), Bc = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (Bc[i] - v) * t)).join(",")})`;
}

// ---- 고르기 ----
const slider = $("hm-len");
const span = (cls, text) => Object.assign(document.createElement("span"), { className: cls, textContent: text });
function drawChips() {
  const box = document.createElement("div");
  box.className = "rods-chip-group";
  for (const r of RODS.filter((x) => x.spoke)) {
    const t = data.trigrams[B[r.j].k];
    const b = Object.assign(document.createElement("button"), { type: "button", className: "beads-chip rods-chip hm-chip" });
    b.dataset.rod = r.id;
    b.setAttribute("aria-pressed", "false");
    const s = span("rods-rod", "");
    s.append(span("", "인"), "–", span("", t.nameKo));
    b.append(s);
    b.addEventListener("click", () => toggle(r.id));
    box.append(b);
  }
  $("hm-chips").replaceChildren(box);
}
function toggle(id) { sel.has(id) ? sel.delete(id) : sel.add(id); syncSel(); }
function setSel(ids) { sel = new Set(ids); syncSel(); }
function syncSel() {
  for (const b of document.querySelectorAll(".hm-chip")) b.setAttribute("aria-pressed", String(sel.has(b.dataset.rod)));
  const first = RODS.find((r) => sel.has(r.id));
  slider.disabled = !first;
  for (const b of document.querySelectorAll("[data-hm-act]")) b.disabled = !first && b.dataset.hmAct !== "all-reset";
  slider.value = String(first ? Math.log(first.mul) : 0);
  slider.setAttribute("aria-valuetext", `×${(first ? first.mul : 1).toFixed(2)}`);
  lastText = 0;
}
function setMul(v) {
  v = Math.max(MIN, Math.min(MAX, v));
  for (const r of RODS) if (sel.has(r.id)) r.mul = v;
  slider.value = String(Math.log(v));
  slider.setAttribute("aria-valuetext", `×${v.toFixed(2)}`);
  lastText = 0;
}
slider.addEventListener("input", () => setMul(Math.round(Math.exp(Number(slider.value)) * 100) / 100)); // 눈금 = ln(배율)
for (const b of document.querySelectorAll("[data-hm-act]")) b.addEventListener("click", () => {
  const a = b.dataset.hmAct, first = RODS.find((r) => sel.has(r.id));
  if (a === "grow" && first) setMul(Math.round(first.mul * 1.18 * 100) / 100);
  else if (a === "shrink" && first) setMul(Math.round((first.mul / 1.18) * 100) / 100);
  else if (a === "reset" && first) setMul(1);
  else if (a === "all-reset") { for (const r of RODS) r.mul = 1; for (const x of B) { x.p = [...x.home]; x.v = [0, 0, 0]; } setSel([]); }
});
// 한꺼번에: "all" / "none" / "선-값" (예: "0-1" = 위 효가 양인 넷)
for (const b of document.querySelectorAll("[data-hm-group]")) b.addEventListener("click", () => {
  const g = b.dataset.hmGroup;
  if (g === "none") return setSel([]);
  const spokes = RODS.filter((r) => r.spoke);
  if (g === "all") return setSel(spokes.map((r) => r.id));
  const [line, bit] = g.split("-");
  setSel(spokes.filter((r) => B[r.j].code[Number(line)] === bit).map((r) => r.id));
});
const edgeBtn = $("hm-edge");
edgeBtn.addEventListener("click", () => {
  useEdge = !useEdge;
  edgeBtn.setAttribute("aria-pressed", String(useEdge));
  for (const s of edgeBtn.querySelectorAll("[data-edge]")) s.hidden = s.dataset.edge !== String(useEdge);
  lastText = 0;
});

// ---- 글 ----
let lastText = 0;
function texts(now) {
  if (now - lastText < 250) return;
  lastText = now;
  const first = RODS.find((r) => sel.has(r.id));
  $("hm-count").textContent = String(sel.size);
  $("hm-mul").textContent = first ? `×${first.mul.toFixed(2)}` : "—";
  const others = active().filter((r) => !sel.has(r.id));
  const strain = others.length ? Math.max(...others.map((r) => Math.abs(len(r) / (r.base * r.mul) - 1))) : 0;
  $("hm-strain").textContent = `${(strain * 100).toFixed(1)}%`;
  // 인에 맞닿은 구슬
  const touch = B.slice(0, 8).filter((b) => Math.hypot(...b.p) < RAD + HUMAN_R + 0.06);
  const box = $("hm-touch");
  box.hidden = !touch.length;
  const key = touch.map((b) => b.k).join(",");
  if (box.dataset.keys !== key) {
    box.dataset.keys = key;
    const names = [];
    touch.forEach((b, n) => { if (n) names.push(" · "); names.push(span("", data.trigrams[b.k].nameKo)); });
    $("hm-touch-names").replaceChildren(...names);
  }
  canvas.dataset.screen = JSON.stringify({ beads: shot.beads.map((b) => [b.k, Math.round(b.x), Math.round(b.y)]), rods: shot.rods.map((r) => [r.id, Math.round((r.a[0] + r.b[0]) / 2), Math.round((r.a[1] + r.b[1]) / 2)]) });
  canvas.dataset.state = JSON.stringify({ useEdge, sel: [...sel].sort(), strain: +strain.toFixed(4), touch: touch.map((b) => b.k), mul: Object.fromEntries(RODS.map((r) => [r.id, r.mul])), dist: Object.fromEntries(B.slice(0, 8).map((b) => [b.k, +Math.hypot(...b.p).toFixed(3)])), pos: Object.fromEntries(B.map((b) => [b.k, b.p.map((c) => +c.toFixed(3))])) });
}
function frame(now) { physics(); moods(); draw(); texts(now); requestAnimationFrame(frame); }

// ---- 손가락·마우스·키보드 ----
const pts = new Map();
let moved = 0, pinch0 = null;
const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
canvas.addEventListener("pointerdown", (e) => {
  try { canvas.setPointerCapture(e.pointerId); } catch { /* 계속 */ }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) moved = 0;
  if (pts.size === 2) { pinch0 = { d: dist(), z: zoom }; moved = 99; }
});
canvas.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId)) return;
  const [px, py] = pts.get(e.pointerId);
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) { moved += Math.abs(e.clientX - px) + Math.abs(e.clientY - py); rotate((e.clientX - px) * 0.011, (e.clientY - py) * 0.011); }
  else if (pts.size === 2 && pinch0) zoom = clampZoom((pinch0.z * dist()) / pinch0.d);
});
canvas.addEventListener("pointerup", (e) => {
  if (!pts.has(e.pointerId)) return;
  if (pts.size === 1 && moved < 6) pick(e);
  pts.delete(e.pointerId);
  if (pts.size < 2) pinch0 = null;
});
canvas.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); pinch0 = null; });
canvas.addEventListener("dblclick", () => { M = START; zoom = 1; });
canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
canvas.addEventListener("keydown", (e) => {
  const st = 0.18, acts = { ArrowLeft: () => rotate(-st, 0), ArrowRight: () => rotate(st, 0), ArrowUp: () => rotate(0, -st), ArrowDown: () => rotate(0, st), "+": () => (zoom = clampZoom(zoom * 1.15)), "=": () => (zoom = clampZoom(zoom * 1.15)), "-": () => (zoom = clampZoom(zoom / 1.15)), "0": () => { M = START; zoom = 1; } };
  if (!acts[e.key]) return;
  e.preventDefault(); acts[e.key]();
});
// 화면에서 누르기: 8괘 구슬을 누르면 그 구슬의 살을, 아니면 가까운 살을 고른다(모서리 막대는 고르지 않음)
function pick(e) {
  const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const hit = [...shot.beads].reverse().find((b) => Math.hypot(b.x - x, b.y - y) <= b.r);
  if (hit) { if (hit.k !== "human") toggle(`human-${hit.k}`); return; }
  let best = null, bd = 14;
  for (const s of shot.rods) {
    if (!s.id.startsWith("human-")) continue;
    const [ax, ay] = s.a, [bx, by] = s.b, dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(ax + t * dx - x, ay + t * dy - y);
    if (d < bd) { bd = d; best = s.id; }
  }
  if (best) toggle(best);
}

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => { data = d; build(); drawChips(); syncSel(); requestAnimationFrame(frame); })
  .catch(() => { $("hm-error").hidden = false; });
