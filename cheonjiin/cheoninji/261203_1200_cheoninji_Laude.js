// 261203_1200 LAUDE: 원본 cheonjiin/261202_2206_cheonjiin_Laude.js. 천인지(JJDD) — 축을 지 → 인 → 천 차례로, 효 대응도 아래 효 지 · 가운데 효 인 · 위 효 천.
// 261202_2206 LAUDE: 천지인 입문(JJDD 구상, SHANA 정리) — 사람의 발밑에서 인·지·천 세 축을 세우고 여덟 방향(8괘 구슬)을 만든다.
//   좌표 약속은 인과 8방(trigrams/directions/)과 같다: x = 인(앞 +, 아래 효), y = 지(왼쪽 +, 가운데 효), z = 천(위 +, 위 효). 오른손. 원점 = 발밑.
//   괘 코드(이진수)는 위 효부터: 진 001 → 인·지·천 (+1, −1, −1), 간 100 → (−1, −1, +1). 구슬은 원점에서 같은 거리 R.
//   조작은 아이역 공용 조작(assets/261201_0736_view-gestures_Laude.js). 사람·축·괘 대응은 보는 자리를 바꿔도 그대로다.
import { attachGestures } from "../../assets/261201_0736_view-gestures_Laude.js";

const $ = (id) => document.getElementById(id);
const canvas = $("cj"), ctx = canvas.getContext("2d");
const tr = (s) => { const L = window.iyeokLanguage; try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; } };
const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const R3 = Math.sqrt(3), R = 2.0, BEAD = 0.21, L = 2.6;
// 파스텔 구슬 색(괘 고유 색을 옅게)
const COLORS = { qian: "#a9c8ea", dui: "#9fd6cf", li: "#f2a98d", zhen: "#f1d27a", xun: "#b5dca5", kan: "#8fb0de", gen: "#c9b298", kun: "#e3cb9f" };
// 축 — 색 말고도 이름·부호·실선(+)/점선(−)으로 구분
export const AXIS = [
  { name: "인", pos: "앞", neg: "뒤", color: "#4a7fbf" },
  { name: "지", pos: "왼쪽", neg: "오른쪽", color: "#9a7a46" },
  { name: "천", pos: "위", neg: "아래", color: "#b8573f" },
];
// 단계: 1 사람 · 2 인축 · 3 지축(수평면) · 4 천축 · 5 여덟 방향(구슬 0~7 하나씩) · 6 내가 돌려 보는 공간
export const STATES = [[1], [2], [3], [4], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => [5, k]), [6]];
let si = 0, TRI = [], focus = null;

// 괘 코드(위 효부터 세 자리) → 인·지·천 부호
// 천인지: 아래 효 = 지(왼쪽 +), 가운데 효 = 인(앞 +), 위 효 = 천(위 +). 화면 방향(x 앞 · y 왼쪽 · z 위)은 천지인과 같고 효 대응만 다르다.
//   괘 코드(위 효부터) c → 공간 부호 [인(x), 지(y), 천(z)] = [c[1], c[2], c[0]]
export const signsOf = (code) => [code[1], code[2], code[0]].map((c) => (c === "1" ? 1 : -1));
// 효 차례(아래부터) 성분 — 지 · 인 · 천
export const lineSigns = (code) => [code[2], code[1], code[0]].map((c) => (c === "1" ? 1 : -1));
// 세우는 차례: 지축 → 인축 → 천축 (AXIS 의 번호: 0 인, 1 지, 2 천)
export const BUILD = [1, 0, 2];
export const posOf = (code) => signsOf(code).map((v) => (v * R) / R3);
const fmt = (v) => (v > 0 ? "+1" : "−1");

// ---- 보기 ----
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const BASE = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]]; // 사람 뒤에서 앞을 보는 자리(화면 오른쪽 = 사람의 오른쪽)
const START = mul(rotX(0.36), mul(rotY(-0.62), BASE));
let M = START, zoom = 1, pan = [0, 0], raf = 0;
const view = (v) => M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const clampZoom = (z) => Math.min(3.5, Math.max(0.5, z));
const ORIGIN_Y = 0.55; // 원점이 놓이는 화면 높이(비율)
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
let shot = [];

function draw() {
  raf = 0;
  const [step, sub] = STATES[si];
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const INK = getComputedStyle(canvas).getPropertyValue("--ink").trim() || "#2a2520";
  const FIT = 3.3, S = (Math.min(W, H) * 0.46 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + pan[0] + q[0] * S * f, y: H * ORIGIN_Y + pan[1] - q[1] * S * f, z: q[2], f }; };
  const below = [], above = [];
  const put = (worldZ, depth, fn) => (worldZ < -1e-6 ? below : above).push({ z: depth, draw: fn });
  const text = (Q, t, color, size = 11, dy = 0, weight = 700, halo = true) => {
    ctx.save(); ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (halo) { ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(255,253,246,0.9)"; ctx.strokeText(t, Q.x, Q.y + dy); }
    ctx.fillStyle = color; ctx.fillText(t, Q.x, Q.y + dy); ctx.restore();
  };
  const arrow = (a, b, color, width, dash = null, head = true, alpha = 1, bump = 0) => {
    const A = P(a), B = P(b);
    put((a[2] + b[2]) / 2, (A.z + B.z) / 2 + bump, () => {
      const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy); if (l < 1) return;
      const ux = dx / l, uy = dy / l, s = Math.min(12, l * 0.4);
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(head ? B.x - ux * s * 0.8 : B.x, head ? B.y - uy * s * 0.8 : B.y); ctx.stroke(); ctx.setLineDash([]);
      if (head) { ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - ux * s - uy * s * 0.5, B.y - uy * s + ux * s * 0.5); ctx.lineTo(B.x - ux * s + uy * s * 0.5, B.y - uy * s - ux * s * 0.5); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    });
  };
  const poly = (pts, fill, alpha, stroke = null) => { const Q = pts.map(P); return () => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.beginPath(); Q.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } ctx.restore(); }; };

  // ---- 땅: 둥근 들판(4단계부터 옅게 — 땅 아래 화살표·구슬이 보이게) ----
  const disc = (r, z) => Array.from({ length: 48 }, (_, i) => { const t = (i / 48) * Math.PI * 2; return [Math.cos(t) * r, Math.sin(t) * r, z]; });
  const ground = poly(disc(3.1, 0), "#cfe0b8", step >= 4 ? 0.38 : 0.85, "#b5c99c");
  // 3단계: 인축·지축이 펼치는 수평면(옅게, 격자)
  if (step === 3) {
    above.push({ z: -9, draw: poly([[1.9, 1.9, 0.003], [-1.9, 1.9, 0.003], [-1.9, -1.9, 0.003], [1.9, -1.9, 0.003]], "#ffffff", 0.45, "#ffffff") });
    for (let k = -1.5; k <= 1.51; k += 0.75) {
      const a = P([k, -1.9, 0.004]), b = P([k, 1.9, 0.004]), c = P([-1.9, k, 0.004]), d = P([1.9, k, 0.004]);
      above.push({ z: -8.9, draw: () => { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = "#a9b98f"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.moveTo(c.x, c.y); ctx.lineTo(d.x, d.y); ctx.stroke(); ctx.restore(); } });
    }
  }
  // ---- 사람(발밑 = 원점, 앞 = +x). 움직이거나 돌아서지 않는다 ----
  const man = [[[0, 0.07, 0], [0, 0, 0.38]], [[0, -0.07, 0], [0, 0, 0.38]], [[0, 0, 0.38], [0, 0, 0.74]], [[0, 0.17, 0.48], [0, 0, 0.66]], [[0, -0.17, 0.48], [0, 0, 0.66]]];
  for (const [a, b] of man) { const A = P(a), B = P(b); above.push({ z: (A.z + B.z) / 2 + 0.01, draw: () => { ctx.save(); ctx.strokeStyle = "#4a4036"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); } }); }
  const head = P([0, 0, 0.86]), nose = P([0.15, 0, 0.86]);
  above.push({ z: head.z + 0.02, draw: () => {
    const r = Math.max(6, 0.1 * S * head.f);
    ctx.save(); ctx.fillStyle = "#f6e1c8"; ctx.strokeStyle = "#4a4036"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(head.x, head.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#b8573f"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(head.x, head.y); ctx.lineTo(nose.x, nose.y); ctx.stroke(); ctx.restore(); // 바라보는 쪽 = 앞
  } });
  // ---- 세 축: + 실선·화살촉, − 점선 ----
  AXIS.forEach((ax, a) => {
    const k = BUILD.indexOf(a); if (step < k + 2) return;
    const e = [0, 0, 0]; e[a] = L; const n = [0, 0, 0]; n[a] = -L;
    const now = step === k + 2; // 지금 세우는 축은 굵게
    arrow([0, 0, 0], e, ax.color, now ? 4 : 3, null, true, 1, 0.02);
    arrow([0, 0, 0], n, ax.color, now ? 3 : 2, [6, 5], false, 0.9, 0.02);
    const Qp = P(e.map((v) => v * 1.12)), Qn = P(n.map((v) => v * 1.12));
    put(e[2], Qp.z + 0.05, () => text(Qp, `${tr(ax.name)} ${tr("양")}(+) · ${tr(ax.pos)}`, ax.color, 11.5));
    put(n[2], Qn.z + 0.05, () => text(Qn, `${tr(ax.name)} ${tr("음")}(−) · ${tr(ax.neg)}`, ax.color, 11.5));
  });
  // 4단계: 하늘과 땅은 천축 하나의 양쪽 — 천축 옆에 묶음 괄호와 이름
  if (step === 4) { // 천축 오른쪽에 위끝과 아래끝을 묶는 괄호, 이름표는 위쪽 옆(사람·원점을 가리지 않게)
    const t = P([0, 0, L * 0.9]), b = P([0, 0, -L * 0.9]), lab = P([0, 0, L * 0.5]), side = 44;
    above.push({ z: 50, draw: () => {
      ctx.save(); ctx.strokeStyle = AXIS[2].color; ctx.lineWidth = 2; ctx.setLineDash([2, 4]);
      ctx.beginPath(); ctx.moveTo(t.x + 8, t.y); ctx.bezierCurveTo(t.x + side, t.y, b.x + side, b.y, b.x + 8, b.y); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.font = `800 11.5px ${FONT}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(255,253,246,0.9)"; ctx.fillStyle = AXIS[2].color;
      const x = lab.x + side * 0.75 + 4;
      for (const [txt, dy, w] of [[tr("하늘(+) · 땅(−)"), -8, 800], [tr("한 축의 두 방향"), 8, 700]]) { ctx.font = `${w} ${dy < 0 ? 11.5 : 10.5}px ${FONT}`; ctx.strokeText(txt, x, lab.y + dy); ctx.fillText(txt, x, lab.y + dy); }
      ctx.restore();
    } });
  }
  // ---- 구슬 ----
  const shown = step === 5 ? TRI.slice(0, sub + 1).map((t) => t.code) : step >= 6 ? TRI.map((t) => t.code) : [];
  const cur = step === 5 ? TRI[sub]?.code : focus;
  if (step >= 6) { // 한 효만 다른 구슬끼리 — 정육면체 열두 모서리
    for (const [a, b] of EDGES()) { const A = posOf(a), B = posOf(b), QA = P(A), QB = P(B);
      put((A[2] + B[2]) / 2, (QA.z + QB.z) / 2 - 0.02, () => { ctx.save(); ctx.globalAlpha = 0.55; ctx.strokeStyle = "#9b8f7a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(QA.x, QA.y); ctx.lineTo(QB.x, QB.y); ctx.stroke(); ctx.restore(); }); }
  }
  if (cur) { // 원점 → 구슬 벡터와 성분 화살표(지 → 인 → 천, 아래 효부터)
    const p = posOf(cur), a = p[0], b = p[1], c = p[2];
    arrow([0, 0, 0], [0, b, 0], AXIS[1].color, 2.5, [4, 3], true, 0.85, 0.3); arrow([0, b, 0], [a, b, 0], AXIS[0].color, 2.5, [4, 3], true, 0.85, 0.3); arrow([a, b, 0], [a, b, c], AXIS[2].color, 2.5, [4, 3], true, 0.85, 0.3);
    arrow([0, 0, 0], p, "#6b4fa0", 4, null, true, 1, 0.35);
  }
  shot = [];
  for (const code of shown) {
    const t = TRI.find((x) => x.code === code), c = posOf(code), Q = P(c), r = BEAD * S * Q.f, on = code === cur;
    shot.push({ code, x: Q.x, y: Q.y, r });
    put(c[2], Q.z + 0.1, () => {
      const g = ctx.createRadialGradient(Q.x - r * 0.35, Q.y - r * 0.4, r * 0.08, Q.x, Q.y, r);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.6, COLORS[t.id]); g.addColorStop(1, COLORS[t.id]);
      ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(Q.x, Q.y, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = on ? "#6b4fa0" : "rgba(90,75,55,0.35)"; ctx.lineWidth = on ? 3 : 1; ctx.stroke();
      const w = r * 1.1, h = r * 0.18, gap = r * 0.13, top = Q.y - (3 * h + 2 * gap) / 2; ctx.fillStyle = "#2a241b";
      for (let i = 0; i < 3; i++) { const yy = top + i * (h + gap); if (code[i] === "1") ctx.fillRect(Q.x - w / 2, yy, w, h); else { ctx.fillRect(Q.x - w / 2, yy, w * 0.42, h); ctx.fillRect(Q.x + w * 0.08, yy, w * 0.42, h); } }
      ctx.restore();
      text(Q, `${tr(t.t.nameKo)} ${code}`, INK, 11, r + 10);
    });
  }
  // 그리기: 땅 아래 → 땅 → 땅 위
  below.sort((a, b) => a.z - b.z); above.sort((a, b) => a.z - b.z);
  for (const it of below) it.draw();
  ground();
  for (const it of above) it.draw();
  const O = P([0, 0, 0]);
  ctx.save(); ctx.fillStyle = "#b8573f"; ctx.beginPath(); ctx.arc(O.x, O.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  canvas.dataset.state = JSON.stringify({ step, sub: sub ?? null, beads: shown, cur: cur || null, zoom: +zoom.toFixed(2), pan: pan.map(Math.round), origin: [Math.round(O.x), Math.round(O.y)] });
}
// 한 효만 다른 두 괘(정육면체 모서리)
export function EDGES(codes = ["000", "001", "010", "011", "100", "101", "110", "111"]) {
  const out = [];
  for (let i = 0; i < codes.length; i++) for (let j = i + 1; j < codes.length; j++) if ([0, 1, 2].filter((k) => codes[i][k] !== codes[j][k]).length === 1) out.push([codes[i], codes[j]]);
  return out;
}

// ---- 글 ----
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
function glyph(code) { const g = el("span", "cj-glyph"); g.setAttribute("aria-hidden", "true"); for (const c of code) g.append(el("i", c === "1" ? "" : "yin")); return g; }
function info() {
  const [step, sub] = STATES[si];
  $("cj-stepno").textContent = `${step} / 6${step === 5 ? ` · ${sub + 1} / 8` : ""}`;
  for (const c of document.querySelectorAll(".cj-cap")) c.hidden = Number(c.dataset.step) !== step;
  $("cj-tris").hidden = step !== 6;
  for (const b of document.querySelectorAll("#cj-tris button")) b.setAttribute("aria-pressed", String(step === 6 && b.dataset.code === focus));
  const code = step === 5 ? TRI[sub]?.code : step === 6 ? focus : null;
  const box = $("cj-info");
  if (step === 5) box.dataset.count = `${sub + 1} / 8`;
  if (!code) { box.replaceChildren(step === 6 ? el("span", "", "구슬이나 8괘 단추를 눌러 보세요.") : ""); return; }
  const t = TRI.find((x) => x.code === code), s = lineSigns(code), ORDER = [1, 0, 2]; // 지 · 인 · 천
  const name = el("b"); name.append(el("span", "", t.t.nameKo), " (", el("span", "", t.t.natureKo), ")");
  const dirs = s.flatMap((v, i) => { const ax = AXIS[ORDER[i]]; return [...(i ? [" · "] : []), el("span", "", ax.name), " ", el("span", "", v > 0 ? ax.pos : ax.neg)]; });
  box.replaceChildren(glyph(code), name, " · ", el("span", "", "이진수(위 효부터)"), " ", el("span", "cj-bin", code), document.createElement("br"),
    el("span", "", "지·인·천 성분"), ` (${s.map(fmt).join(", ")})`, document.createElement("br"), el("span", "", "방향:"), " ", ...dirs);
}
function go(i) {
  si = Math.max(0, Math.min(STATES.length - 1, i));
  if (STATES[si][0] !== 6) focus = null;
  $("cj-prev").disabled = si === 0; $("cj-next").disabled = si === STATES.length - 1;
  info(); schedule();
}
function pick(code) { if (STATES[si][0] !== 6) return; focus = focus === code ? null : code; info(); schedule(); }
$("cj-first").addEventListener("click", () => go(0));
$("cj-prev").addEventListener("click", () => go(si - 1));
$("cj-next").addEventListener("click", () => go(si + 1));

// ---- 조작: 아이역 공용 조작 ----
const resetView = () => { M = START; zoom = 1; pan = [0, 0]; };
const gest = attachGestures(canvas, {
  rotate: (dx, dy) => { M = mul(rotX(dy), mul(rotY(dx), M)); }, getZoom: () => zoom, setZoom: (z) => { zoom = z; }, clamp: clampZoom,
  getPan: () => pan, setPan: (p) => { pan = p; }, origin: () => [canvas.clientWidth / 2, canvas.clientHeight * ORIGIN_Y],
  reset: resetView, redraw: schedule,
  tap: (e) => {
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const hit = shot.map((s) => ({ ...s, d: Math.hypot(s.x - x, s.y - y) })).filter((s) => s.d <= Math.max(18, s.r + 6)).sort((a, b) => a.d - b.d)[0];
    if (hit) pick(hit.code);
  },
});
for (const b of document.querySelectorAll("[data-cj-act]")) b.addEventListener("click", () => {
  const a = b.dataset.cjAct;
  if (a === "in") gest.zoomBy(1.25); else if (a === "out") gest.zoomBy(1 / 1.25); else { resetView(); schedule(); }
});
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", () => { info(); schedule(); });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => {
    TRI = Object.entries(d.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") })).sort((a, b) => a.code.localeCompare(b.code)); // 000 → 111
    $("cj-tris").replaceChildren(...TRI.map((t) => { const b = el("button", "beads-chip"); b.type = "button"; b.dataset.code = t.code; b.append(glyph(t.code), el("span", "", t.t.nameKo)); b.addEventListener("click", () => pick(t.code)); return b; }));
    go(0);
  })
  .catch(() => { $("cj-error").hidden = false; });
if (reduced) canvas.dataset.reduced = "true"; // 이 페이지는 저절로 움직이는 연출이 없다
