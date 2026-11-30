// 261130_2239 LAUDE: 인과 8방(JJDD 구상, SHANA 정리) — 땅에 선 사람이 인·지·천 축을 세우고 8괘 구슬이 하나씩 생기는 단계별 3차원 장면.
//   좌표: x = 인축(앞 +, 아래 효·1효), y = 지축(왼쪽 +, 가운데 효·2효), z = 천축(위 +, 위 효·3효). 오른손. 원점 = 사람의 발밑.
//   이진수(괘 코드)는 위 효부터: 진 001 → 인·지·천 (+1, −1, −1), 간 100 → (−1, −1, +1).
//   구슬은 가운데에서 같은 거리(R)에 둔다: 위치 = R × (부호)/√3. 자연 형상은 등록된 팔괘 아이콘을 쓰고 위치·방향은 바꾸지 않는다.
import { loadTrigramIcons } from "../../assets/261128_1858_trigrams-shared_Shana.js";

const $ = (id) => document.getElementById(id);
const canvas = $("dr"), ctx = canvas.getContext("2d");
const tr = (s) => {
  const L = window.iyeokLanguage;
  try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; }
};
const R3 = Math.sqrt(3), R = 2.05, BEAD = 0.2;
const COLORS = { qian: "#6fa8dc", dui: "#4fb3a9", li: "#e0673f", zhen: "#e6b422", xun: "#7bbf6a", kan: "#3b6fb6", gen: "#9a7b5b", kun: "#c9a36b" };
const AXIS = [
  { name: "인", pos: "앞", neg: "뒤", color: "#2f6fb5" },
  { name: "지", pos: "왼쪽", neg: "오른쪽", color: "#8a6a3c" },
  { name: "천", pos: "위", neg: "아래", color: "#a8432f" },
];
const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
// 단계: 1 ~ 5, 6(구슬 8개를 하나씩: 6.0 ~ 6.7), 7
const STATES = [[1], [2], [3], [4], [5], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => [6, k]), [7]];
let si = 0, data = null, TRI = [], icons = new Map(), imgs = new Map(), focus = null, animStart = 0;

// 괘 코드(위 효부터 세 자리) → 인·지·천 부호
export const signsOf = (code) => [code[2], code[1], code[0]].map((c) => (c === "1" ? 1 : -1));
const posOf = (code) => signsOf(code).map((v) => (v * R) / R3);
const fmt = (v) => (v > 0 ? "+1" : "−1");

// ---- 보기 ----
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const BASE = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]]; // 사람 뒤에서 앞을 보는 자리(화면 오른쪽 = 사람의 오른쪽)
const START = mul(rotX(0.38), mul(rotY(-0.62), BASE));
let M = START, zoom = 1, raf = 0;
const view = (v) => M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const clampZoom = (z) => Math.min(3.5, Math.max(0.5, z));
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
let shot = [];

function draw(now = performance.now()) {
  raf = 0;
  const [step, sub] = STATES[si];
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const css = getComputedStyle(canvas), INK = css.getPropertyValue("--ink").trim() || "#222", SEAL = css.getPropertyValue("--seal").trim() || "#a8432f";
  const FIT = 3.3, S = (Math.min(W, H) * 0.46 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + q[0] * S * f, y: H / 2 + 0.06 * H - q[1] * S * f, z: q[2], f }; };
  const below = [], above = []; // 땅 아래(z < 0)와 위를 따로 그린 뒤 사이에 땅을 깐다
  const put = (worldZ, depth, fn) => (worldZ < -1e-6 ? below : above).push({ z: depth, draw: fn });
  const text = (Q, t, color, size = 11, dy = 0, alpha = 1, weight = 600) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, Q.x, Q.y + dy); ctx.restore(); };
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
  const poly = (pts, fill, alpha, stroke = null) => {
    const Q = pts.map(P);
    return () => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.beginPath(); Q.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } ctx.restore(); };
  };
  // ---- 배경: 땅, 바다, 산 ----
  const G = 3.6, groundAlpha = step >= 4 ? 0.32 : 0.75;
  const ground = poly([[G, G, 0], [-G, G, 0], [-G, -G, 0], [G, -G, 0]], "#b9c79a", groundAlpha);
  const sea = poly([[G, -1.9, 0], [-G, -1.9, 0], [-G, -G, 0], [G, -G, 0]], "#7fb2cf", step >= 4 ? 0.4 : 0.85);
  const peaks = [[-3.0, 2.4, 1.2, 0.8], [-3.0, 1.0, 0.85, 0.6], [-2.95, -0.2, 0.6, 0.45]]; // 뒤 왼쪽 먼 곳
  for (const [cx, cy, h, w] of peaks) {
    const top = [cx, cy, h], b = [[cx + w, cy + w, 0], [cx - w, cy + w, 0], [cx - w, cy - w, 0], [cx + w, cy - w, 0]];
    for (let i = 0; i < 4; i++) {
      const f = [b[i], b[(i + 1) % 4], top], dz = f.reduce((t, p) => t + P(p).z, 0) / 3;
      above.push({ z: dz - 0.5, draw: poly(f, ["#9c8a6c", "#8a7a5e", "#a8977a", "#b3a385"][i], step >= 4 ? 0.35 : 0.9, "#7d6d52") }); // 4단계부터 옅게(구슬·글자가 가리지 않게)
    }
  }
  // 바다 물결 몇 줄(움직임 줄이기면 그대로)
  const wave = reduced ? 0 : Math.sin(now / 700) * 0.08;
  for (const x of [-2.4, -1.2, 0, 1.2, 2.4]) {
    const a = P([x - 0.35 + wave, -2.5, 0.001]), b = P([x + 0.35 + wave, -2.5, 0.001]);
    above.push({ z: -9, draw: () => { ctx.save(); ctx.globalAlpha = step >= 4 ? 0.4 : 0.8; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - 3, b.x, b.y); ctx.stroke(); ctx.restore(); } });
  }
  // ---- 사람(발밑 = 원점, 앞 = +x) ----
  const man = [[[0, 0.07, 0], [0, 0, 0.38]], [[0, -0.07, 0], [0, 0, 0.38]], [[0, 0, 0.38], [0, 0, 0.74]], [[0, 0.17, 0.48], [0, 0, 0.66]], [[0, -0.17, 0.48], [0, 0, 0.66]]];
  for (const [a, b] of man) { const A = P(a), B = P(b); above.push({ z: (A.z + B.z) / 2 + 0.01, draw: () => { ctx.save(); ctx.strokeStyle = "#3a3229"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); } }); }
  const head = P([0, 0, 0.86]), nose = P([0.14, 0, 0.86]);
  above.push({ z: head.z + 0.02, draw: () => {
    const r = Math.max(6, 0.1 * S * head.f);
    ctx.save(); ctx.fillStyle = "#f3dcc0"; ctx.strokeStyle = "#3a3229"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(head.x, head.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a8432f"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(head.x, head.y); ctx.lineTo(nose.x, nose.y); ctx.stroke(); ctx.restore(); // 바라보는 쪽 = 앞
  } });
  // ---- 축 ----
  const L = 2.7;
  AXIS.forEach((ax, a) => {
    if (step < a + 2) return;
    const e = [0, 0, 0]; e[a] = L; const n = [0, 0, 0]; n[a] = -L;
    arrow([0, 0, 0], e, ax.color, 3, null, true, 0.95, 0.02);
    arrow([0, 0, 0], n, ax.color, 2, [6, 5], false, 0.85, 0.02);
    const Qp = P(e.map((v) => v * 1.1)), Qn = P(n.map((v) => v * 1.1));
    put(e[2], Qp.z + 0.05, () => text(Qp, `${tr(ax.name)} ${tr("양")}(+) · ${tr(ax.pos)}`, ax.color, 11, 0, 1, 700));
    put(n[2], Qn.z + 0.05, () => text(Qn, `${tr(ax.name)} ${tr("음")}(−) · ${tr(ax.neg)}`, ax.color, 11, 0, 1, 700));
  });
  // 3단계부터: 인·지 평면(옅게)
  if (step === 3) { const pl = poly([[1.6, 1.6, 0.002], [-1.6, 1.6, 0.002], [-1.6, -1.6, 0.002], [1.6, -1.6, 0.002]], "#ffffff", 0.35, "#ffffff"); above.push({ z: -8, draw: pl }); }
  // ---- 구슬 ----
  const shown = step === 5 ? ["111"] : step === 6 ? TRI.slice(0, sub + 1).map((t) => t.code) : step >= 7 ? TRI.map((t) => t.code) : [];
  const curCode = step === 5 ? "111" : step === 6 ? TRI[sub]?.code : focus;
  if (step >= 7) { // 한 효만 다른 구슬끼리 선(정육면체)
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
      const a = TRI[i].code, b = TRI[j].code;
      if ([0, 1, 2].filter((k) => a[k] !== b[k]).length !== 1) continue;
      const A = posOf(a), B = posOf(b), QA = P(A), QB = P(B);
      put((A[2] + B[2]) / 2, (QA.z + QB.z) / 2 - 0.02, () => { ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = "#8a7d66"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(QA.x, QA.y); ctx.lineTo(QB.x, QB.y); ctx.stroke(); ctx.restore(); });
    }
  }
  if (step === 5) { // 앞(+) → 왼쪽(+) → 위(+)를 이어 붙이고, 합친 화살표
    const a = R / R3, p1 = [a, 0, 0], p2 = [a, a, 0], p3 = [a, a, a];
    arrow([0, 0, 0], p1, AXIS[0].color, 3.5, null, true, 1, 0.3); arrow(p1, p2, AXIS[1].color, 3.5, null, true, 1, 0.3); arrow(p2, p3, AXIS[2].color, 3.5, null, true, 1, 0.3);
  }
  if (curCode && step >= 5) arrow([0, 0, 0], posOf(curCode), SEAL, 4, null, true, 1, 0.35); // 원점 → 구슬 벡터
  shot = [];
  for (const code of shown) {
    const t = TRI.find((x) => x.code === code), c = posOf(code), Q = P(c), r = BEAD * S * Q.f, on = code === curCode;
    shot.push({ code, x: Q.x, y: Q.y, r });
    put(c[2], Q.z + 0.1, () => {
      const g = ctx.createRadialGradient(Q.x - r * 0.35, Q.y - r * 0.4, r * 0.08, Q.x, Q.y, r);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.55, COLORS[t.id]); g.addColorStop(1, COLORS[t.id]);
      ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(Q.x, Q.y, r, 0, Math.PI * 2); ctx.fill();
      if (on) { ctx.strokeStyle = SEAL; ctx.lineWidth = 3; ctx.stroke(); }
      const w = r * 1.1, h = r * 0.18, gap = r * 0.13, top = Q.y - (3 * h + 2 * gap) / 2; ctx.fillStyle = "#1d1b18";
      for (let i = 0; i < 3; i++) { const yy = top + i * (h + gap); if (code[i] === "1") ctx.fillRect(Q.x - w / 2, yy, w, h); else { ctx.fillRect(Q.x - w / 2, yy, w * 0.42, h); ctx.fillRect(Q.x + w * 0.08, yy, w * 0.42, h); } }
      ctx.restore();
      text(Q, `${tr(t.t.nameKo)} ${code}`, INK, 11, r + 10, 1, 700);
    });
  }
  // ---- 자연 형상(등록된 팔괘 아이콘) — 구슬 곁에 잠깐, 구슬 위치는 그대로 ----
  let animating = false;
  if (curCode && step >= 6) {
    const t = TRI.find((x) => x.code === curCode), img = imgs.get(t.id), c = posOf(curCode), Q = P(c), O = P([0, 0, 0]);
    if (img?.complete && img.naturalWidth) {
      const el = reduced ? 99 : (now - animStart) / 1000, k = Math.min(1, el / 0.5), dx = Q.x - O.x, dy = Q.y - O.y, l = Math.hypot(dx, dy) || 1;
      const size = 58, cx0 = Q.x + (dx / l) * (BEAD * S * Q.f + size * 0.62), cy0 = Q.y + (dy / l) * (BEAD * S * Q.f + size * 0.62);
      if (!reduced && el < 3.2) animating = true;
      above.push({ z: 99, draw: () => {
        const ph = reduced ? 0 : el;
        let ox = 0, oy = 0, sx = 1, sy = 1, rot = 0, clip = 1;
        switch (t.id) {
          case "qian": ox = Math.sin(ph * 1.2) * 4; break; // 구름이 천천히 흐름
          case "kun": clip = Math.min(1, 0.25 + ph * 0.6); break; // 땅의 층이 차분히 드러남
          case "kan": oy = (ph * 14) % 8; break; // 물줄기가 흘러내림
          case "li": sy = 1 + Math.sin(ph * 9) * 0.06; break; // 불끝이 흔들림
          case "xun": rot = Math.sin(ph * 2.2) * 0.07; ox = Math.sin(ph * 1.6) * 3; break; // 바람결
          case "zhen": ox = Math.sin(ph * 37) * 1.4; oy = Math.cos(ph * 29) * 1.0; break; // 땅속 진동
          case "gen": sy = Math.min(1, 0.55 + ph * 0.5); break; // 봉우리가 솟음
          case "dui": break; // 잔잔한 수면(아래 물결 고리)
        }
        ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * k;
        ctx.translate(cx0 + ox, cy0 + oy + size / 2); ctx.rotate(rot); ctx.scale(sx, sy);
        if (clip < 1) { ctx.beginPath(); ctx.rect(-size / 2, -size * clip, size, size * clip); ctx.clip(); }
        ctx.drawImage(img, -size / 2, -size, size, size);
        ctx.restore();
        if (t.id === "dui" && !reduced) { const rr = 8 + ((ph * 12) % 18); ctx.save(); ctx.globalAlpha = Math.max(0, 0.6 - rr / 40); ctx.strokeStyle = "#4fb3a9"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx0, cy0 + size * 0.42, rr, rr * 0.35, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
      } });
    }
  }
  // 그리기: 땅 아래 → 땅·바다 → 땅 위
  below.sort((a, b) => a.z - b.z); above.sort((a, b) => a.z - b.z);
  for (const it of below) it.draw();
  ground(); sea();
  for (const it of above) it.draw();
  const O = P([0, 0, 0]);
  ctx.save(); ctx.fillStyle = "#a8432f"; ctx.beginPath(); ctx.arc(O.x, O.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  canvas.dataset.state = JSON.stringify({ step, sub: sub ?? null, beads: shown, cur: curCode || null, zoom: +zoom.toFixed(2) });
  if (animating) schedule();
}

// ---- 글 ----
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
function glyph(code) { const g = el("span", "dr-glyph"); g.setAttribute("aria-hidden", "true"); for (const c of code) g.append(el("i", c === "1" ? "" : "yin")); return g; }
function info() {
  const [step, sub] = STATES[si];
  $("dr-stepno").textContent = `${step} / 7${step === 6 ? ` · ${sub + 1} / 8` : ""}`;
  for (const c of document.querySelectorAll(".dr-cap")) c.hidden = Number(c.dataset.step) !== step;
  const code = step === 5 ? "111" : step === 6 ? TRI[sub]?.code : step === 7 ? focus : null;
  const box = $("dr-info");
  if (!code || !data) { box.replaceChildren(); return; }
  const t = TRI.find((x) => x.code === code), s = signsOf(code);
  const name = el("b"); name.append(el("span", "", t.t.nameKo), " (", el("span", "", t.t.natureKo), ")");
  box.replaceChildren(glyph(code), name, " · ", el("span", "", "이진수(위 효부터)"), " ", el("span", "dr-bin", code), document.createElement("br"),
    el("span", "", "인·지·천 성분"), ` (${s.map(fmt).join(", ")}) · `, el("span", "", "단위벡터"), ` ≈ (${s.map((v) => (v > 0 ? "+0.58" : "−0.58")).join(", ")})`);
}
function go(i) {
  si = Math.max(0, Math.min(STATES.length - 1, i));
  const [step] = STATES[si];
  if (step !== 7) focus = null;
  animStart = performance.now();
  $("dr-prev").disabled = si === 0; $("dr-next").disabled = si === STATES.length - 1;
  info(); schedule();
}
$("dr-first").addEventListener("click", () => go(0));
$("dr-prev").addEventListener("click", () => go(si - 1));
$("dr-next").addEventListener("click", () => go(si + 1));
for (const b of document.querySelectorAll("[data-dr-act]")) b.addEventListener("click", () => {
  const a = b.dataset.drAct;
  if (a === "in") zoom = clampZoom(zoom * 1.25); else if (a === "out") zoom = clampZoom(zoom / 1.25); else { M = START; zoom = 1; }
  schedule();
});

// ---- 손가락·마우스·키보드 ----
const pts = new Map(); let moved = 0, pinch0 = null;
const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
canvas.addEventListener("pointerdown", (e) => { try { canvas.setPointerCapture(e.pointerId); } catch { /* 계속 */ } pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; if (pts.size === 2) { pinch0 = { d: dist(), z: zoom }; moved = 99; } });
canvas.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId)) return;
  const [px, py] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) { moved += Math.abs(e.clientX - px) + Math.abs(e.clientY - py); M = mul(rotX((e.clientY - py) * 0.011), mul(rotY((e.clientX - px) * 0.011), M)); schedule(); }
  else if (pts.size === 2 && pinch0) { zoom = clampZoom((pinch0.z * dist()) / pinch0.d); schedule(); }
});
canvas.addEventListener("pointerup", (e) => {
  if (!pts.has(e.pointerId)) return;
  if (pts.size === 1 && moved < 6 && STATES[si][0] === 7) { // 완성 단계: 구슬을 누르면 자연 형상을 다시
    const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const hit = shot.map((s) => ({ ...s, d: Math.hypot(s.x - x, s.y - y) })).filter((s) => s.d <= Math.max(18, s.r + 6)).sort((a, b) => a.d - b.d)[0];
    if (hit) { focus = hit.code; animStart = performance.now(); info(); schedule(); }
  }
  pts.delete(e.pointerId); if (pts.size < 2) pinch0 = null;
});
canvas.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); pinch0 = null; });
canvas.addEventListener("dblclick", () => { M = START; zoom = 1; schedule(); });
canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0015)); schedule(); }, { passive: false });
canvas.addEventListener("keydown", (e) => {
  const st = 0.18, acts = { ArrowLeft: () => (M = mul(rotY(-st), M)), ArrowRight: () => (M = mul(rotY(st), M)), ArrowUp: () => (M = mul(rotX(-st), M)), ArrowDown: () => (M = mul(rotX(st), M)), "0": () => { M = START; zoom = 1; } };
  if (!acts[e.key]) return;
  e.preventDefault(); acts[e.key](); schedule();
});
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", () => { info(); schedule(); });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => {
    data = d;
    TRI = Object.entries(d.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") })).sort((a, b) => a.code.localeCompare(b.code)); // 000 → 111
    go(0);
    return loadTrigramIcons("../../");
  })
  .then((m) => {
    icons = m || new Map();
    for (const [id, ic] of icons) { const im = new Image(); im.onload = schedule; im.src = ic.src; imgs.set(id, im); }
  })
  .catch(() => { $("dr-error").hidden = false; });
