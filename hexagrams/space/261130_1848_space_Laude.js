// 261130_1848 LAUDE: 원본 261130_1314_space_Laude.js. 효 ↔ 축을 아래부터 인·지·천으로(1효 = 인, 2효 = 지, 3효 = 천)(JJDD).
// 261130_1314 LAUDE: 원본 261130_1251_space_Laude.js. 세 축 양 끝 화살표, 진하기 5개(JJDD).
// 261130_1251 LAUDE: 64괘 알아보기 — 단계별 3차원 형상(JJDD 구상, 대화 순서대로).
//   축 약속: x = 인 축(1효·아래 효), y = 지 축(2효·가운데 효), z = 천 축(3효·위 효) — 261130_1848.(이전: 인 = 가운데, 지 = 아래) 기본은 오른손(인 = 앞, 지 = 왼쪽, 천 = 위가 양).
//   1 인지천 축 → 2 땅 8괘 정육면체(꼭짓점 거리 1) → 3 그것을 감싸는 구(반지름 1)와 효 6점
//   → 4 구를 감싸는 하늘 8괘 정육면체(꼭짓점 거리 √3) → 5 하늘 8괘마다 작은 구(반지름 √3 − 1, 가운데 구에 한 점씩 닿음)
//   → 6 작은 구마다 8방향 점 = 64괘(작은 구 = 위 괘, 방향 = 아래 괘).
const $ = (id) => document.getElementById(id);
const canvas = $("sp");
const ctx = canvas.getContext("2d");
const R3 = Math.sqrt(3), SMALL = R3 - 1;
const COLORS = { qian: "#6fa8dc", dui: "#4fb3a9", li: "#e0673f", zhen: "#e6b422", xun: "#7bbf6a", kan: "#3b6fb6", gen: "#9a7b5b", kun: "#c9a36b" };
const AXIS = [ // 세계 축 0 = x(앞), 1 = y(왼쪽), 2 = z(위)
  { name: "인", pos: "앞", neg: "뒤", color: "#2f6fb5" },
  { name: "지", pos: "왼쪽", neg: "오른쪽", color: "#8a6a3c" },
  { name: "천", pos: "위", neg: "아래", color: "#a8432f" },
];
const tr = (s) => {
  const L = window.iyeokLanguage;
  try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; }
};
let data = null, step = 1, flip = [1, 1, 1], sel = null;
// 261130_1314: 진하기 5개 — 세 축 · 안쪽(땅) 정육면체 · 바깥(하늘) 정육면체 · 가운데 구 · 작은 구 8개(JJDD)
const AL = { axes: 0.9, cubeIn: 0.7, cubeOut: 0.45, sphereIn: 0.55, sphereOut: 0.5 };
let TRI = [], HEX = [];

// 괘의 효(아래가 [0]) → 축 부호: 아래부터 인·지·천(261130_1848, JJDD)
const signs = (lines) => [lines[0], lines[1], lines[2]].map((b, a) => (b ? 1 : -1) * flip[a]);
function build() {
  TRI = Object.entries(data.trigrams).map(([k, t]) => ({ k, t, s: signs(t.lines) }));
  const tri = Object.fromEntries(TRI.map((x) => [x.k, x]));
  HEX = data.hexagrams.map((h) => {
    const up = tri[h.upper], lo = tri[h.lower];
    const c = up.s; // 하늘(위 괘) 작은 구 중심 = (±1, ±1, ±1)
    const d = lo.s.map((v) => v / R3); // 아래 괘 방향 단위벡터
    return { h, up, lo, p: c.map((v, a) => v + SMALL * d[a]) };
  });
}

// ---- 보기(돌리기·키우기·옮기기) ----
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
// 사람(인) 뒤에서 앞을 보는 자리: 화면 오른쪽 = 오른쪽(−y), 화면 위 = 위(z), 화면 앞(보는 사람 쪽) = 뒤(−x). 오른손 그대로(거울 아님).
const BASE = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]];
const START = mul(rotX(0.42), mul(rotY(-0.75), BASE));
let M = START, zoom = 1, panX = 0, panY = 0, fit = 1.6;
const FIT = { 1: 1.6, 2: 1.6, 3: 1.6, 4: 2.15, 5: 2.75, 6: 2.75 };
const view = (v) => M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const clampZoom = (z) => Math.min(9, Math.max(0.5, z));
function rotate(dx, dy) { M = mul(rotX(dy), mul(rotY(dx), M)); schedule(); }
function resetView() { M = START; zoom = 1; panX = 0; panY = 0; schedule(); }
let raf = 0;
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }

const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
let shot = [];
function draw() {
  raf = 0;
  if (!data) return;
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  fit += (FIT[step] - fit) * 0.15;
  if (Math.abs(FIT[step] - fit) > 0.005) schedule();
  const css = getComputedStyle(canvas), INK = css.getPropertyValue("--ink").trim() || "#222", SEAL = css.getPropertyValue("--seal").trim() || "#a8432f";
  const S = (Math.min(W, H) * 0.44 * zoom) / fit, D = Math.max(fit, 1.6) * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + panX + q[0] * S * f, y: H / 2 + panY - q[1] * S * f, z: q[2], f }; };
  const items = [];
  const seg = (a, b, style) => { const A = P(a), B = P(b); items.push({ z: (A.z + B.z) / 2, draw: () => line(A, B, style) }); };
  const line = (A, B, { color, width = 1.5, alpha = 1, dash = null }) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore();
  };
  const label = (Q, text, color, size = 11, dy = 0, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `600 ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, Q.x, Q.y + dy); ctx.restore();
  };
  const trig = (Q, lines, w, color, alpha = 1) => { // 괘상(아래 효가 [0]) — 위 효부터 그린다
    const n = lines.length, h = w * (n === 3 ? 0.16 : 0.12), gap = w * (n === 3 ? 0.12 : 0.08), top = Q.y - (n * h + (n - 1) * gap) / 2;
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    for (let i = 0; i < n; i++) {
      const yy = top + i * (h + gap), bit = lines[n - 1 - i];
      if (bit) ctx.fillRect(Q.x - w / 2, yy, w, h); else { ctx.fillRect(Q.x - w / 2, yy, w * 0.42, h); ctx.fillRect(Q.x + w * 0.08, yy, w * 0.42, h); }
    }
    ctx.restore();
  };
  const disc = (c, r, fill, alpha, stroke) => {
    const Q = P(c), R = r * S * Q.f;
    items.push({ z: Q.z, draw: () => {
      ctx.save(); ctx.globalAlpha = alpha;
      const g = ctx.createRadialGradient(Q.x - R * 0.35, Q.y - R * 0.4, R * 0.05, Q.x, Q.y, R);
      g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.6, fill); g.addColorStop(1, fill);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(Q.x, Q.y, R, 0, Math.PI * 2); ctx.fill();
      if (stroke) { ctx.globalAlpha = Math.min(1, alpha * 1.6); ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
      ctx.restore();
    } });
  };
  const L = step >= 4 ? 2.05 : 1.35; // 축 길이
  // 1단계: 인지천 축
  AXIS.forEach((ax, a) => {
    for (const sg of [1, -1]) {
      const e = [0, 0, 0]; e[a] = sg * L;
      const yang = sg * flip[a] > 0;
      seg([0, 0, 0], e, { color: ax.color, width: yang ? 2.6 : 1.6, alpha: AL.axes, dash: yang ? null : [5, 4] });
      if (yang) { // 261130_1314: 양 쪽 끝에 화살표 머리(JJDD)
        const A = P(e.map((v) => v * 0.9)), B = P(e);
        items.push({ z: B.z + 0.005, draw: () => {
          const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, s = 11;
          ctx.save(); ctx.globalAlpha = AL.axes; ctx.fillStyle = ax.color; ctx.beginPath();
          ctx.moveTo(B.x + ux * 4, B.y + uy * 4);
          ctx.lineTo(B.x - ux * s - uy * s * 0.5, B.y - uy * s + ux * s * 0.5);
          ctx.lineTo(B.x - ux * s + uy * s * 0.5, B.y - uy * s - ux * s * 0.5);
          ctx.closePath(); ctx.fill(); ctx.restore();
        } });
      }
      const Q = P(e.map((v) => v * 1.1));
      items.push({ z: Q.z + 0.01, draw: () => label(Q, `${tr(ax.name)} ${tr(yang ? "양" : "음")} · ${tr(sg > 0 ? ax.pos : ax.neg)}`, ax.color, 11, 0, Math.max(0.35, AL.axes)) });
    }
  });
  const O = P([0, 0, 0]);
  items.push({ z: 0.002, draw: () => {
    const R = Math.max(7, 0.1 * S);
    ctx.save(); ctx.fillStyle = "#fbf1dc"; ctx.strokeStyle = "#a8432f"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(O.x, O.y, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a8432f"; ctx.font = `700 ${Math.round(R * 1.1)}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(tr("인"), O.x, O.y + 1); ctx.restore();
  } });
  // 정육면체 모서리(한 효 차이)
  const cubeEdges = (scale, style) => {
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
      const a = TRI[i].s, b = TRI[j].s;
      if (a.filter((v, n) => v !== b[n]).length === 1) seg(a.map((v) => v * scale), b.map((v) => v * scale), style);
    }
  };
  // 2단계: 땅 8괘(안쪽 정육면체)
  if (step >= 2) {
    cubeEdges(1 / R3, { color: "#7a5a2c", width: 1.6, alpha: AL.cubeIn });
    for (const t of TRI) {
      const Q = P(t.s.map((v) => v / R3));
      items.push({ z: Q.z + 0.005, draw: () => {
        ctx.save(); ctx.globalAlpha = Math.max(0.25, AL.cubeIn); ctx.fillStyle = COLORS[t.k]; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(Q.x, Q.y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        if (step <= 3) { trig({ x: Q.x, y: Q.y - 16 }, t.t.lines, 14, INK, Math.max(0.35, AL.cubeIn)); label(Q, `${tr("땅")} ${tr(t.t.nameKo)}`, INK, 10, 13, Math.max(0.35, AL.cubeIn)); }
      } });
    }
  }
  // 3단계: 구(반지름 1)와 효 6점
  if (step >= 3) {
    disc([0, 0, 0], 1, "rgba(214,196,160,0.55)", 0.8 * AL.sphereIn, "#b89a66");
    AXIS.forEach((ax, a) => {
      for (const sg of [1, -1]) {
        const e = [0, 0, 0]; e[a] = sg; const Q = P(e), yang = sg * flip[a] > 0;
        items.push({ z: Q.z + 0.006, draw: () => {
          ctx.save(); ctx.fillStyle = ax.color; ctx.globalAlpha = Math.max(0.3, AL.sphereIn); ctx.beginPath(); ctx.arc(Q.x, Q.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          if (step === 3) label(Q, `${tr(ax.name)}${tr(yang ? "양" : "음")}`, ax.color, 10, -10);
        } });
      }
    });
  }
  // 4단계: 하늘 8괘(바깥 정육면체)
  if (step >= 4) {
    cubeEdges(1, { color: "#5b6f8a", width: 1.4, alpha: AL.cubeOut, dash: [6, 4] });
    if (step === 4) for (const t of TRI) {
      const Q = P(t.s);
      items.push({ z: Q.z + 0.005, draw: () => {
        ctx.save(); ctx.globalAlpha = Math.max(0.35, AL.cubeOut); ctx.fillStyle = COLORS[t.k]; ctx.beginPath(); ctx.arc(Q.x, Q.y, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        trig({ x: Q.x, y: Q.y - 17 }, t.t.lines, 15, INK); label(Q, `${tr("하늘")} ${tr(t.t.nameKo)}`, INK, 10, 14);
      } });
    }
  }
  // 5단계: 작은 구 8개
  if (step >= 5) for (const t of TRI) {
    disc(t.s, SMALL, COLORS[t.k], 0.85 * AL.sphereOut, COLORS[t.k]);
    const Q = P(t.s);
    if (step === 5 || zoom < 1.4) items.push({ z: Q.z + 0.4, draw: () => { label(Q, `${tr("하늘")} ${tr(t.t.nameKo)}`, INK, 11, SMALL * S * Q.f + 9, Q.z < 0 ? 0.35 : 0.9); } }); // 뒤쪽 구 이름은 옅게
  }
  // 6단계: 64괘
  shot = [];
  if (step >= 6) {
    const sh = sel ? HEX.find((x) => x.h.number === sel) : null;
    if (sh) { // 고른 괘가 어디서 왔는지: 인 → 땅(아래 괘), 인 → 하늘(위 괘) 중심, 중심 → 64괘 점
      seg([0, 0, 0], sh.lo.s.map((v) => v / R3), { color: SEAL, width: 2.2, alpha: 0.95, dash: [5, 4] });
      seg([0, 0, 0], sh.up.s, { color: SEAL, width: 2.2, alpha: 0.95, dash: [5, 4] });
      seg(sh.up.s, sh.p, { color: SEAL, width: 3, alpha: 1 });
    }
    for (const x of HEX) {
      const Q = P(x.p), w = Math.min(30, 0.13 * S * Q.f), picked = sel === x.h.number; // 괘상 크기: 키울수록 커지되 30px 까지(서로 덜 겹치게)
      const front = Q.z >= view(x.up.s)[2] - 0.05; // 작은 구 앞쪽 반
      shot.push({ n: x.h.number, x: Q.x, y: Q.y });
      items.push({ z: picked ? 99 : Q.z + 0.01, draw: () => { // 고른 괘는 맨 위에
        const a = picked ? 1 : front ? 0.95 : 0.35;
        if (w >= 11 || picked) {
          const ww = Math.max(w, picked ? 24 : 0);
          ctx.save(); ctx.globalAlpha = a * 0.85; ctx.fillStyle = "#fffaf0"; ctx.strokeStyle = picked ? SEAL : COLORS[x.up.k]; ctx.lineWidth = picked ? 2.5 : 1;
          const bh = ww * 1.05; ctx.beginPath(); ctx.roundRect?.(Q.x - ww * 0.65, Q.y - bh * 0.62, ww * 1.3, bh * 1.24, 4); ctx.fill(); ctx.stroke(); ctx.restore();
          trig(Q, x.h.lines, ww, INK, a);
          if (ww >= 20 || picked) label({ x: Q.x, y: Q.y }, tr(x.h.titleKo), picked ? SEAL : INK, Math.max(9, Math.min(14, ww * 0.38)), bh * 0.62 + 8, a);
        } else {
          ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = COLORS[x.lo.k]; ctx.strokeStyle = COLORS[x.up.k]; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(Q.x, Q.y, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        }
      } });
    }
  }
  items.sort((a, b) => a.z - b.z);
  for (const it of items) it.draw();
  canvas.dataset.state = JSON.stringify({ step, flip, sel, zoom: +zoom.toFixed(2), hex: shot.length, alpha: AL });
}

// ---- 단계 ----
function setStep(n) {
  step = Math.max(1, Math.min(6, n));
  for (const c of document.querySelectorAll(".sp-cap")) c.hidden = Number(c.dataset.step) !== step;
  for (const b of document.querySelectorAll(".sp-step")) b.setAttribute("aria-pressed", String(Number(b.dataset.step) === step));
  $("sp-prev").disabled = step === 1;
  $("sp-next").disabled = step === 6;
  $("sp-pick").hidden = step < 6;
  if (step < 6) { sel = null; syncSel(); }
  schedule();
}
for (const b of document.querySelectorAll(".sp-step")) b.addEventListener("click", () => setStep(Number(b.dataset.step)));
$("sp-prev").addEventListener("click", () => setStep(step - 1));
$("sp-next").addEventListener("click", () => setStep(step + 1));
for (const b of document.querySelectorAll("[data-sp-act]")) b.addEventListener("click", () => {
  const a = b.dataset.spAct;
  if (a === "in") zoom = clampZoom(zoom * 1.4);
  else if (a === "out") zoom = clampZoom(zoom / 1.4);
  else resetView();
  schedule();
});

// ---- 축 약속 ----
function syncFlip() {
  for (const b of document.querySelectorAll("[data-flip]")) b.setAttribute("aria-pressed", String(flip[Number(b.dataset.flip)] < 0));
  const left = flip.filter((v) => v < 0).length % 2 === 1;
  for (const s of document.querySelectorAll("[data-hand]")) s.hidden = (s.dataset.hand === "left") !== left;
  build(); schedule();
}
for (const b of document.querySelectorAll("[data-flip]")) b.addEventListener("click", () => { const a = Number(b.dataset.flip); flip[a] = -flip[a]; syncFlip(); });
$("sp-right").addEventListener("click", () => { flip = [1, 1, 1]; syncFlip(); });
for (const inp of document.querySelectorAll("[data-alpha]")) {
  inp.value = String(Math.round(AL[inp.dataset.alpha] * 100));
  inp.addEventListener("input", () => { AL[inp.dataset.alpha] = Number(inp.value) / 100; schedule(); });
}

// ---- 64괘 고르기 ----
const span = (text, cls = "") => Object.assign(document.createElement("span"), { textContent: text, className: cls });
function syncSel() {
  const s = $("sp-select");
  s.value = sel ? String(sel) : "";
  $("sp-focus").disabled = !sel;
  const info = $("sp-info");
  if (!sel) { info.replaceChildren(span("점을 누르거나 목록에서 고르세요.")); return; }
  const x = HEX.find((h) => h.h.number === sel);
  const name = span(""); name.append(span(`${x.h.number}. `), span(x.h.titleKo), span(` (${x.h.title})`));
  const b = document.createElement("b"); b.append(name);
  info.replaceChildren(b, " — ", span("위 괘(하늘):"), " ", span(`${x.up.t.symbol} `), span(x.up.t.nameKo), " · ", span("아래 괘(땅):"), " ", span(`${x.lo.t.symbol} `), span(x.lo.t.nameKo));
}
function pick(n) { sel = n; syncSel(); schedule(); }
$("sp-select").addEventListener("change", (e) => pick(Number(e.target.value) || null));
$("sp-focus").addEventListener("click", () => { // 고른 괘를 가운데로 옮기고 키운다
  if (!sel) return;
  zoom = Math.max(zoom, 3.2); panX = 0; panY = 0; schedule();
  const x = HEX.find((h) => h.h.number === sel);
  requestAnimationFrame(() => {
    const W = canvas.clientWidth, H = canvas.clientHeight, S = (Math.min(W, H) * 0.44 * zoom) / fit, D = Math.max(fit, 1.6) * 4, q = view(x.p), f = D / (D - q[2]);
    panX = -q[0] * S * f; panY = q[1] * S * f; schedule();
  });
});

// ---- 손가락·마우스·키보드 ----
const pts = new Map();
let moved = 0, pinch0 = null;
const two = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2 }; };
canvas.addEventListener("pointerdown", (e) => {
  try { canvas.setPointerCapture(e.pointerId); } catch { /* 계속 */ }
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) moved = 0;
  if (pts.size === 2) { const t = two(); pinch0 = { ...t, z: zoom, px: panX, py: panY }; moved = 99; }
});
canvas.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId)) return;
  const [px, py] = pts.get(e.pointerId);
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) {
    moved += Math.abs(e.clientX - px) + Math.abs(e.clientY - py);
    if (e.shiftKey || e.buttons === 2) { panX += e.clientX - px; panY += e.clientY - py; schedule(); }
    else rotate((e.clientX - px) * 0.011, (e.clientY - py) * 0.011);
  } else if (pts.size === 2 && pinch0) {
    const t = two(), k = clampZoom((pinch0.z * t.d) / pinch0.d) / pinch0.z;
    const r = canvas.getBoundingClientRect(), ox = pinch0.cx - r.left - r.width / 2, oy = pinch0.cy - r.top - r.height / 2;
    zoom = pinch0.z * k;
    panX = ox + (pinch0.px - ox) * k + (t.cx - pinch0.cx);
    panY = oy + (pinch0.py - oy) * k + (t.cy - pinch0.cy);
    schedule();
  }
});
canvas.addEventListener("pointerup", (e) => {
  if (!pts.has(e.pointerId)) return;
  if (pts.size === 1 && moved < 6) tap(e);
  pts.delete(e.pointerId);
  if (pts.size < 2) pinch0 = null;
});
canvas.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); pinch0 = null; });
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener("dblclick", resetView);
canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0015)); schedule(); }, { passive: false });
canvas.addEventListener("keydown", (e) => {
  const st = 0.18, acts = { ArrowLeft: () => rotate(-st, 0), ArrowRight: () => rotate(st, 0), ArrowUp: () => rotate(0, -st), ArrowDown: () => rotate(0, st), "+": () => { zoom = clampZoom(zoom * 1.2); schedule(); }, "=": () => { zoom = clampZoom(zoom * 1.2); schedule(); }, "-": () => { zoom = clampZoom(zoom / 1.2); schedule(); }, "0": resetView };
  if (!acts[e.key]) return;
  e.preventDefault(); acts[e.key]();
});
function tap(e) {
  if (step < 6) return;
  const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  let best = null, bd = 22;
  for (const s of shot) { const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = s.n; } }
  pick(best && best === sel ? null : best);
}
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", () => { schedule(); syncSel(); });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => {
    data = d;
    build();
    $("sp-select").replaceChildren(new Option(tr("— 괘를 고르세요 —"), ""), ...data.hexagrams.map((h) => new Option(`${h.number}. ${tr(h.titleKo)} (${h.title})`, String(h.number))));
    setStep(1); syncFlip(); syncSel();
  })
  .catch(() => { $("sp-error").hidden = false; });
