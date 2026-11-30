// 261130_1848 LAUDE: 원본 261130_1808_flower_Laude.js. 효 ↔ 축을 아래부터 인·지·천으로(1효 = 인, 2효 = 지, 3효 = 천)(JJDD).
// 261130_1808 LAUDE: 64괘 꽃(JJDD) — 가운데 구(반지름 1) + 그 위 8괘 자리(인에서 거리 1)마다 반지름 1인 꽃잎 구 8개 = 구 9개.
//   땅 괘 + 하늘 괘 벡터 더하기: 끝점 = 땅 괘 단위벡터 + 하늘 괘 단위벡터 → 언제나 그 땅 괘 꽃잎 구 위.
//   건 + 곤 = 0(상쇄, 인), 건 + 건 = 2 × 건(중첩). 64괘가 27자리에 겹쳐 모인다.
//   축 약속은 64괘 알아보기와 같다: x = 인 축(1효, 앞), y = 지 축(2효, 왼쪽), z = 천 축(3효, 위) — 261130_1848. 오른손.
const $ = (id) => document.getElementById(id);
const canvas = $("fl");
const ctx = canvas.getContext("2d");
const R3 = Math.sqrt(3);
const COLORS = { qian: "#6fa8dc", dui: "#4fb3a9", li: "#e0673f", zhen: "#e6b422", xun: "#7bbf6a", kan: "#3b6fb6", gen: "#9a7b5b", kun: "#c9a36b" };
const AXIS = [
  { name: "인", pos: "앞", neg: "뒤", color: "#2f6fb5" },
  { name: "지", pos: "왼쪽", neg: "오른쪽", color: "#8a6a3c" },
  { name: "천", pos: "위", neg: "아래", color: "#a8432f" },
];
const tr = (s) => {
  const L = window.iyeokLanguage;
  try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; }
};
const AL = { axes: 0.8, mid: 0.45, petals: 0.35 };
let data = null, TRI = [], earth = "qian", heaven = "kun", showAll = false;
const unit = (lines) => [lines[0], lines[1], lines[2]].map((b) => (b ? 1 : -1) / R3); // 인·지·천 = 1·2·3효(아래부터)
const tri = (k) => TRI.find((t) => t.k === k);
const add = (a, b) => a.map((v, i) => v + b[i]);
const key = (v) => v.map((x) => x.toFixed(4)).join(",");

// ---- 보기 ----
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const BASE = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]]; // 인 뒤에서 앞을 보는 자리(오른손 그대로)
const START = mul(rotX(0.42), mul(rotY(-0.75), BASE));
let M = START, zoom = 1;
const view = (v) => M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
const clampZoom = (z) => Math.min(5, Math.max(0.5, z));
function rotate(dx, dy) { M = mul(rotX(dy), mul(rotY(dx), M)); schedule(); }
function resetView() { M = START; zoom = 1; schedule(); }
let raf = 0;
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";

function draw() {
  raf = 0;
  if (!data) return;
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const css = getComputedStyle(canvas), INK = css.getPropertyValue("--ink").trim() || "#222", SEAL = css.getPropertyValue("--seal").trim() || "#a8432f";
  const FIT = 2.3, S = (Math.min(W, H) * 0.44 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + q[0] * S * f, y: H / 2 - q[1] * S * f, z: q[2], f }; };
  const items = [];
  const label = (Q, text, color, size = 11, dy = 0, alpha = 1, weight = 600) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text, Q.x, Q.y + dy); ctx.restore();
  };
  const arrow = (a, b, color, width, alpha, z, dash = null, head = true) => {
    const A = P(a), B = P(b);
    items.push({ z, draw: () => {
      const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy); if (l < 1) return;
      const ux = dx / l, uy = dy / l, s = Math.min(12, l * 0.4);
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = "round";
      if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(head ? B.x - ux * s * 0.8 : B.x, head ? B.y - uy * s * 0.8 : B.y); ctx.stroke(); ctx.setLineDash([]);
      if (head) { ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - ux * s - uy * s * 0.5, B.y - uy * s + ux * s * 0.5); ctx.lineTo(B.x - ux * s + uy * s * 0.5, B.y - uy * s - ux * s * 0.5); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    } });
  };
  const disc = (c, r, fill, alpha, stroke) => {
    const Q = P(c), R = r * S * Q.f;
    items.push({ z: Q.z, draw: () => {
      ctx.save(); ctx.globalAlpha = alpha;
      const g = ctx.createRadialGradient(Q.x - R * 0.35, Q.y - R * 0.4, R * 0.05, Q.x, Q.y, R);
      g.addColorStop(0, "rgba(255,255,255,0.85)"); g.addColorStop(0.65, fill); g.addColorStop(1, fill);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(Q.x, Q.y, R, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = Math.min(1, alpha * 1.8 + 0.1); ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    } });
  };
  const trig = (Q, lines, w, color, alpha = 1) => {
    const h = w * 0.16, gap = w * 0.12, top = Q.y - (3 * h + 2 * gap) / 2;
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color;
    for (let i = 0; i < 3; i++) { const yy = top + i * (h + gap), bit = lines[2 - i]; if (bit) ctx.fillRect(Q.x - w / 2, yy, w, h); else { ctx.fillRect(Q.x - w / 2, yy, w * 0.42, h); ctx.fillRect(Q.x + w * 0.08, yy, w * 0.42, h); } }
    ctx.restore();
  };
  // 세 축(양 끝 화살표, 음 쪽 점선)
  const L = 2.15;
  AXIS.forEach((ax, a) => {
    const e = [0, 0, 0]; e[a] = L; const n = [0, 0, 0]; n[a] = -L;
    arrow([0, 0, 0], e, ax.color, 2.4, AL.axes, P(e.map((v) => v / 2)).z, null, true);
    arrow([0, 0, 0], n, ax.color, 1.5, AL.axes, P(n.map((v) => v / 2)).z, [5, 4], false);
    const Qp = P(e.map((v) => v * 1.1)), Qn = P(n.map((v) => v * 1.1));
    items.push({ z: Qp.z + 0.01, draw: () => label(Qp, `${tr(ax.name)} ${tr("양")} · ${tr(ax.pos)}`, ax.color, 11, 0, Math.max(0.35, AL.axes)) });
    items.push({ z: Qn.z + 0.01, draw: () => label(Qn, `${tr(ax.name)} ${tr("음")} · ${tr(ax.neg)}`, ax.color, 11, 0, Math.max(0.35, AL.axes)) });
  });
  // 가운데 구와 꽃잎 구 8개
  disc([0, 0, 0], 1, "rgba(214,196,160,0.6)", 0.8 * AL.mid, "#b89a66");
  for (const t of TRI) {
    const on = t.k === earth;
    disc(t.u, 1, COLORS[t.k], (on ? 1.4 : 1) * 0.6 * AL.petals, COLORS[t.k]);
    const Q = P(t.u);
    items.push({ z: Q.z + 0.02, draw: () => {
      ctx.save(); ctx.fillStyle = COLORS[t.k]; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(Q.x, Q.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      trig({ x: Q.x, y: Q.y - 15 }, t.t.lines, 14, INK, 0.9);
      label(Q, tr(t.t.nameKo), INK, 10, 12, 0.9);
    } });
  }
  // 인
  const O = P([0, 0, 0]);
  items.push({ z: 0.03, draw: () => {
    const R = Math.max(7, 0.09 * S);
    ctx.save(); ctx.fillStyle = "#fbf1dc"; ctx.strokeStyle = "#a8432f"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(O.x, O.y, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a8432f"; ctx.font = `700 ${Math.round(R * 1.1)}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(tr("인"), O.x, O.y + 1); ctx.restore();
  } });
  // 64괘 자리 27곳(같은 자리에 겹친 괘 수만큼 크게)
  if (showAll) {
    const spots = new Map();
    for (const h of data.hexagrams) { const p = add(tri(h.lower).u, tri(h.upper).u), k = key(p); spots.set(k, { p, n: (spots.get(k)?.n || 0) + 1 }); }
    for (const { p, n } of spots.values()) {
      const Q = P(p);
      items.push({ z: Q.z + 0.04, draw: () => {
        const r = 3 + n * 0.9;
        ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = SEAL; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(Q.x, Q.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
        if (zoom >= 1.4 || n > 1) label(Q, String(n), "#fff", Math.max(8, r * 1.1), 0.5, 1, 700);
      } });
    }
  }
  // 땅 괘 + 하늘 괘
  const ue = tri(earth).u, uh = tri(heaven).u, sum = add(ue, uh);
  arrow([0, 0, 0], ue, "#7a5a2c", 3, 1, 50);
  arrow(ue, sum, "#5b6f8a", 3, 1, 51);
  arrow([0, 0, 0], uh, "#5b6f8a", 1.6, 0.6, 49, [4, 4], true);
  if (Math.hypot(...sum) > 1e-6) arrow([0, 0, 0], sum, SEAL, 3.5, 1, 52);
  const Qs = P(sum);
  items.push({ z: 53, draw: () => { ctx.save(); ctx.strokeStyle = SEAL; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(Qs.x, Qs.y, 9, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } });
  items.sort((a, b) => a.z - b.z);
  for (const it of items) it.draw();
  canvas.dataset.state = JSON.stringify({ earth, heaven, sum: sum.map((v) => +v.toFixed(4)), len: +Math.hypot(...sum).toFixed(4), showAll, zoom: +zoom.toFixed(2) });
}

// ---- 더하기 글 ----
const span = (text, cls = "") => Object.assign(document.createElement("span"), { textContent: text, className: cls });
function info() {
  const e = tri(earth), h = tri(heaven), d = [0, 1, 2].filter((i) => e.t.lines[i] !== h.t.lines[i]).length;
  const hex = data.hexagrams.find((x) => x.lower === earth && x.upper === heaven);
  const len = Math.hypot(...add(e.u, h.u));
  const same = data.hexagrams.filter((x) => key(add(tri(x.lower).u, tri(x.upper).u)) === key(add(e.u, h.u)) && x !== hex);
  const b = document.createElement("b"); b.append(span(tr("땅")), " ", span(e.t.nameKo), " + ", span(tr("하늘")), " ", span(h.t.nameKo), " → ", span(hex.titleKo), span(` (${hex.title})`));
  const what = d === 0 ? "같은 괘라 두 배가 됩니다(중첩)." : d === 3 ? "반대괘라 서로 지워져 인으로 돌아옵니다(상쇄)." : d === 1 ? "한 효만 달라, 두 괘 사이 모서리 가운데 쪽으로 갑니다." : "두 효가 달라, 같은 효 하나가 가리키는 축 방향으로 갑니다.";
  const parts = [b, document.createElement("br"), span(what), " ", span("길이"), ` ${len.toFixed(3)}`];
  if (same.length) {
    parts.push(document.createElement("br"), span("같은 자리:"), " ");
    same.forEach((x, i) => { if (i) parts.push(" · "); parts.push(span(x.titleKo)); });
  }
  $("fl-info").replaceChildren(...parts);
}
// 고르기 목록 글(언어가 바뀌면 다시 채운다)
function fillOptions() {
  for (const id of ["fl-earth", "fl-heaven"]) {
    const sel = $(id), v = sel.value;
    sel.replaceChildren(...TRI.map((t) => new Option(`${t.t.symbol} ${tr(t.t.nameKo)} (${tr(t.t.natureKo)})`, t.k)));
    if (v) sel.value = v;
  }
}
function setPair(a, b) { earth = a; heaven = b; $("fl-earth").value = a; $("fl-heaven").value = b; info(); schedule(); }

// ---- 손가락·마우스·키보드 ----
const pts = new Map();
let pinch0 = null;
const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
canvas.addEventListener("pointerdown", (e) => { try { canvas.setPointerCapture(e.pointerId); } catch { /* 계속 */ } pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) pinch0 = { d: dist(), z: zoom }; });
canvas.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId)) return;
  const [px, py] = pts.get(e.pointerId);
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) rotate((e.clientX - px) * 0.011, (e.clientY - py) * 0.011);
  else if (pts.size === 2 && pinch0) { zoom = clampZoom((pinch0.z * dist()) / pinch0.d); schedule(); }
});
const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch0 = null; };
canvas.addEventListener("pointerup", up);
canvas.addEventListener("pointercancel", up);
canvas.addEventListener("dblclick", resetView);
canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.0015)); schedule(); }, { passive: false });
canvas.addEventListener("keydown", (e) => {
  const st = 0.18, acts = { ArrowLeft: () => rotate(-st, 0), ArrowRight: () => rotate(st, 0), ArrowUp: () => rotate(0, -st), ArrowDown: () => rotate(0, st), "0": resetView };
  if (!acts[e.key]) return;
  e.preventDefault(); acts[e.key]();
});
for (const b of document.querySelectorAll("[data-fl-act]")) b.addEventListener("click", () => {
  const a = b.dataset.flAct;
  if (a === "in") zoom = clampZoom(zoom * 1.3); else if (a === "out") zoom = clampZoom(zoom / 1.3); else resetView();
  schedule();
});
for (const inp of document.querySelectorAll("[data-alpha]")) {
  inp.value = String(Math.round(AL[inp.dataset.alpha] * 100));
  inp.addEventListener("input", () => { AL[inp.dataset.alpha] = Number(inp.value) / 100; schedule(); });
}
$("fl-earth").addEventListener("change", (e) => setPair(e.target.value, heaven));
$("fl-heaven").addEventListener("change", (e) => setPair(earth, e.target.value));
for (const b of document.querySelectorAll("[data-fl-ex]")) b.addEventListener("click", () => (b.dataset.flEx === "cancel" ? setPair("qian", "kun") : setPair("qian", "qian")));
$("fl-points").addEventListener("click", (e) => { showAll = !showAll; e.currentTarget.setAttribute("aria-pressed", String(showAll)); schedule(); });
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", () => { schedule(); if (data) { fillOptions(); info(); } });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => {
    data = d;
    const order = ["qian", "dui", "li", "zhen", "xun", "kan", "gen", "kun"];
    TRI = order.map((k) => ({ k, t: d.trigrams[k], u: unit(d.trigrams[k].lines) }));
    fillOptions();
    setPair("qian", "kun");
  })
  .catch(() => { $("fl-error").hidden = false; });
