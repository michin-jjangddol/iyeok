// 261201_0705 LAUDE: 원본 261201_0652_directions_Laude.js. 두 손가락 사이를 가운데로 확대, 함께 끌면 옮기기, 휠은 마우스 자리, 오른쪽·Shift 끌기 옮기기(JJDD).
// 261201_0652 LAUDE: 원본 261201_0640_directions_Laude.js. 나무 빼기, 풍경은 3축 뒤 곤진감태 간리손건 차례, 8괘 단추로 그 풍경 확대(JJDD).
// 261201_0640 LAUDE: 원본 261130_2239_directions_Laude.js. 여덟 풍경(JJDD) — 각 괘 영역에 자연 형상 지형, 키우면 괘상 표시.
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
let M = START, zoom = 1, raf = 0, T3 = [0, 0, 0], fly = null; // 261201_0652: T3 = 보는 가운데, fly = 다가가는 중
const view = (v) => M.map((row) => row[0] * (v[0] - T3[0]) + row[1] * (v[1] - T3[1]) + row[2] * (v[2] - T3[2]));
// 8괘 단추로 다가갈 자리(그 괘 풍경의 가운데)
const FOCUS_AT = { kun: [-1.9, -2.4, -0.25], zhen: [2.05, -2.25, -0.45], kan: [-2.3, 2.05, -0.65], dui: [2.05, 2.05, -0.15], gen: [-2.6, -2.6, 0.75], li: [2.05, -2.05, 0.45], xun: [-2.3, 1.9, 1.25], qian: [2.1, 1.9, 1.85] };
let pan = [0, 0]; // 261201_0705: 화면에서 옮긴 만큼(px)
const resetView = () => { M = START; zoom = 1; T3 = [0, 0, 0]; pan = [0, 0]; fly = null; };
// 화면의 한 점(cx, cy: 캔버스 안 좌표)을 그대로 두고 키우거나 줄인다 — 그 점이 확대 가운데
function zoomAt(cx, cy, next) {
  const z = clampZoom(next), k = z / zoom, W = canvas.clientWidth, H = canvas.clientHeight, ox = W / 2, oy = H / 2 + 0.06 * H;
  pan = [cx - ox - (cx - ox - pan[0]) * k, cy - oy - (cy - oy - pan[1]) * k]; zoom = z;
}
const clampZoom = (z) => Math.min(3.5, Math.max(0.5, z));
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
let shot = [];

function draw(now = performance.now()) {
  raf = 0;
  const [step, sub] = STATES[si];
  let flying = false;
  if (fly) { const k = reduced ? 1 : Math.min(1, (now - fly.t0) / 800), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    T3 = fly.a.map((v, i) => v + (fly.b[i] - v) * e); zoom = fly.za + (fly.zb - fly.za) * e; pan = fly.pa.map((v) => v * (1 - e)); if (k >= 1) fly = null; else flying = true; }
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const css = getComputedStyle(canvas), INK = css.getPropertyValue("--ink").trim() || "#222", SEAL = css.getPropertyValue("--seal").trim() || "#a8432f";
  const FIT = 3.55, S = (Math.min(W, H) * 0.46 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + pan[0] + q[0] * S * f, y: H / 2 + 0.06 * H + pan[1] - q[1] * S * f, z: q[2], f }; };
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
  // ---- 배경(261201_0640, JJDD): 땅과 여덟 풍경 — 풍경마다 그 괘 구슬과 같은 쪽(같은 부호의 영역)에 둔다. 키우면 괘상이 보인다 ----
  //   앞 왼쪽(인+ 지+): 위 건(구름) · 아래 태(오목한 못)   앞 오른쪽(인+ 지−): 위 리(불) · 아래 진(땅속 바람지렁이)
  //   뒤 왼쪽(인− 지+): 위 손(바람 맞는 나무) · 아래 감(땅속 물줄기)   뒤 오른쪽(인− 지−): 위 간(산) · 아래 곤(너른 들과 흙의 층)
  const G = 3.6, groundAlpha = step >= 4 ? 0.3 : 0.8, ph = reduced ? 0 : now / 1000, C = 2.05;
  const ground = poly([[G, G, 0], [-G, G, 0], [-G, -G, 0], [G, -G, 0]], "#b9c79a", groundAlpha);
  const avgZ = (pts) => pts.reduce((t, p) => t + P(p).z, 0) / pts.length;
  const putPoly = (pts, fill, alpha, stroke = null, bump = 0) => put(pts.reduce((t, p) => t + p[2], 0) / pts.length, avgZ(pts) + bump, poly(pts, fill, alpha, stroke));
  const putLine = (pts, color, width, alpha = 1, bump = 0, dash = null, offset = 0) => {
    const Q = pts.map(P);
    put(pts.reduce((t, p) => t + p[2], 0) / pts.length, avgZ(pts) + bump, () => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; ctx.lineJoin = "round";
      if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = offset; }
      ctx.beginPath(); Q.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore();
    });
  };
  const putBlob = (c, fn, bump = 0) => { const Q = P(c); put(c[2], Q.z + bump, () => fn(Q, Q.f * S)); };
  const anchors = {}; // 괘상 이름표 자리
  // 261201_0652(JJDD): 풍경은 세 축을 세운 뒤 구슬과 함께 곤 · 진 · 감 · 태 · 간 · 리 · 손 · 건 차례로 생긴다
  const vis = (id) => step >= 7 || (step === 6 && TRI.findIndex((t) => t.id === id) <= sub);
  // 곤 000 — 뒤 오른쪽 땅: 너른 비옥한 들(고랑)과, 땅 단면에 드러나는 흙의 층
  if (vis("kun")) {
  for (let i = 0; i < 7; i++) { const y0 = -G + 0.12 + i * 0.34; putPoly([[-0.95, y0, 0.004], [-G + 0.1, y0, 0.004], [-G + 0.1, y0 + 0.17, 0.004], [-0.95, y0 + 0.17, 0.004]], i % 2 ? "#7a5a32" : "#5f8a35", step >= 4 ? 0.45 : 0.7, null, -9); }
  [["#a7804f", 0, -0.3], ["#7a5a32", -0.3, -0.6], ["#c9a36b", -0.6, -0.9], ["#5e472b", -0.9, -1.25]].forEach(([c, z0, z1]) => {
    putPoly([[-0.95, -G, z0], [-G, -G, z0], [-G, -G, z1], [-0.95, -G, z1]], c, 0.8);
    putPoly([[-G, -0.95, z0], [-G, -G, z0], [-G, -G, z1], [-G, -0.95, z1]], c, 0.7);
  });
  anchors.kun = [-1.5, -2.9, 0]; }
  // 간 100 — 뒤 오른쪽 하늘: 들 끝에 솟은 산
  if (vis("gen")) { const cx = -2.6, cy = -2.6, h = 1.05, w = 0.55, top = [cx, cy, h], bs = [[cx + w, cy + w, 0], [cx - w, cy + w, 0], [cx - w, cy - w, 0], [cx + w, cy - w, 0]];
    for (let i = 0; i < 4; i++) putPoly([bs[i], bs[(i + 1) % 4], top], ["#9c8a6c", "#8a7a5e", "#a8977a", "#b3a385"][i], step >= 4 ? 0.45 : 0.95, "#7d6d52");
    putPoly([[cx + w * 0.25, cy + w * 0.25, h * 0.75], [cx - w * 0.25, cy + w * 0.25, h * 0.75], top], "#f4f1ea", 0.9, null, 0.01);
    anchors.gen = [cx, cy, h + 0.25]; }
  // 진 001 — 앞 오른쪽 땅속: 꿈틀거리며 다니는 바람지렁이와 그 굴
  if (vis("zhen")) { const pts = [], tun = [];
    for (let i = 0; i <= 26; i++) { const u = i / 26, y = -1.2 - u * 2.1, wig = Math.sin(u * 11 - ph * 3.2) * 0.16; pts.push([C + wig, y, -0.55 + Math.sin(u * 6 - ph * 2) * 0.07]); }
    for (let i = 0; i <= 12; i++) { const u = i / 12; tun.push([C + 0.6 - u * 0.2, -3.4 + u * 0.4, -0.55 - u * 0.25]); }
    putLine(tun, "#6e5535", 3, 0.5, 0, [3, 5]);
    putLine(pts, "#7a4a3a", 9, 0.9); putLine(pts, "#d08a7a", 5, 0.95, 0.001);
    putBlob(pts[0], (Q) => { ctx.save(); ctx.fillStyle = "#b5685a"; ctx.beginPath(); ctx.arc(Q.x, Q.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }, 0.002);
    for (const k of [0.3, 0.75]) { const q = pts[Math.round(k * 26)]; putLine([[q[0] - 0.25, q[1], 0.003], [q[0], q[1] + 0.12, 0.003], [q[0] + 0.25, q[1], 0.003]], "#6e5535", 1.5, 0.35 + 0.35 * Math.abs(Math.sin(ph * 9 + k * 5))); } // 땅이 떨리는 자국
    anchors.zhen = pts[13]; }
  // 리 101 — 앞 오른쪽 하늘: 타오르는 불
  if (vis("li")) {
  putBlob([C, -C, 0], (Q, k) => {
    const s = 0.75 * k, fl = 1 + Math.sin(ph * 9) * 0.07 + Math.sin(ph * 13) * 0.04;
    ctx.save(); ctx.translate(Q.x, Q.y);
    ctx.strokeStyle = "#5e472b"; ctx.lineWidth = Math.max(2, s * 0.1); ctx.beginPath(); ctx.moveTo(-s * 0.35, 0); ctx.lineTo(s * 0.35, -s * 0.08); ctx.moveTo(-s * 0.35, -s * 0.08); ctx.lineTo(s * 0.35, 0); ctx.stroke();
    for (const [w, h, c] of [[0.34, 1.0, "#e0673f"], [0.22, 0.72, "#f2a33a"], [0.11, 0.42, "#ffe08a"]]) {
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-s * w, -s * 0.05); ctx.quadraticCurveTo(-s * w * 1.1, -s * h * fl * 0.55, 0, -s * h * fl); ctx.quadraticCurveTo(s * w * 1.1, -s * h * fl * 0.55, s * w, -s * 0.05); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }, 0.02);
  anchors.li = [C, -C, 0.95]; }
  // 감 010 — 뒤 왼쪽 땅속: 흘러가는 물줄기
  if (vis("kan")) { const pts = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([-1.1 - u * 2.4, C + Math.sin(u * 7) * 0.22, -0.6 - u * 0.2]); }
    putLine(pts, "#2f5f9e", 10, 0.85); putLine(pts, "#9cc8ee", 3, 0.95, 0.001, [6, 10], ph * 30);
    anchors.kan = pts[12]; }
  // 손 110 — 뒤 왼쪽 하늘: 부는 바람(261201_0652: 나무는 뺌, JJDD) — 바람결과 소용돌이
  if (vis("xun")) {
    for (const [z, o, yy] of [[0.6, 0, 0], [0.95, 1.3, 0.3], [1.3, 2.4, -0.2], [1.65, 3.1, 0.15]]) { const pts = []; for (let i = 0; i <= 18; i++) { const u = i / 18; pts.push([-C - 0.3 + Math.sin(u * 6 + ph * 2 + o) * 0.14, C - 1.0 + yy + u * 1.9 + ((ph * 0.4 + o) % 1) * 0.3, z + Math.sin(u * 9 + ph * 2.5 + o) * 0.07]); } putLine(pts, "#5fae58", 2.5, 0.8); }
    for (const [cy, cz, o] of [[C - 0.4, 1.1, 0], [C + 0.5, 1.5, 2]]) { const pts = []; for (let i = 0; i <= 22; i++) { const t = (i / 22) * Math.PI * 3.2 + ph * 2 + o, r = 0.04 + (i / 22) * 0.22; pts.push([-C, cy + Math.cos(t) * r, cz + Math.sin(t) * r]); } putLine(pts, "#4e9a4a", 2, 0.75); }
    anchors.xun = [-C, C + 0.2, 1.45]; }
  // 태 011 — 앞 왼쪽 땅: 바닥이 오목한 잔잔한 못
  if (vis("dui")) { const ring = (r, z) => Array.from({ length: 28 }, (_, i) => { const t = (i / 28) * Math.PI * 2; return [C + Math.cos(t) * r, C + Math.sin(t) * r, z]; });
    const R0 = 0.95, bowl = (r) => -0.5 * (1 - (r / R0) ** 2);
    for (const r of [0.75, 0.5, 0.25]) putLine([...ring(r, bowl(r)), ring(r, bowl(r))[0]], "#3f8f88", 1.5, 0.55);
    for (const t of [0, Math.PI / 2]) { const pts = []; for (let i = -10; i <= 10; i++) { const r = (i / 10) * R0; pts.push([C + Math.cos(t) * r, C + Math.sin(t) * r, bowl(Math.abs(r))]); } putLine(pts, "#3f8f88", 1.2, 0.5); }
    putPoly(ring(R0, 0.004), "#6cc0b8", step >= 4 ? 0.55 : 0.85, "#3f8f88", -9);
    const rr = reduced ? 0.5 : 0.15 + ((ph * 0.35) % 1) * 0.7; putLine([...ring(rr, 0.006), ring(rr, 0.006)[0]], "#ffffff", 1.5, reduced ? 0.6 : 0.8 * (1 - rr / 0.85), -8.9);
    anchors.dui = [C, C, -0.5]; }
  // 건 111 — 앞 왼쪽 하늘: 흘러가는 구름
  if (vis("qian")) {
  for (const [x, y, z, sc, o] of [[1.9, 2.2, 1.95, 1, 0], [2.6, 1.3, 1.6, 0.75, 2]]) {
    const d = reduced ? 0 : Math.sin(ph * 0.35 + o) * 0.3;
    putBlob([x, y + d, z], (Q, k) => { const r = 0.22 * k * sc; ctx.save(); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#9fb7cc"; ctx.lineWidth = 1.2; ctx.globalAlpha = 0.95;
      for (const [dx, dy, rf] of [[-1.3, 0.2, 0.75], [0, 0, 1.1], [1.3, 0.2, 0.8], [0.6, -0.5, 0.8], [-0.6, -0.45, 0.7]]) { ctx.beginPath(); ctx.arc(Q.x + dx * r, Q.y + dy * r, rf * r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.beginPath(); ctx.ellipse(Q.x, Q.y + r * 0.15, r * 1.6, r * 0.55, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }, 0.01);
  }
  anchors.qian = [1.9, 2.2, 2.35]; }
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
  ground();
  for (const it of above) it.draw();
  // 261201_0640: 키우면(×1.4부터) 풍경마다 괘상과 이름
  const laZ = Math.max(0, Math.min(1, (zoom - 1.4) / 0.35));
  if (TRI.length) for (const t of TRI) {
    const at = anchors[t.id], la = t.code === curCode && step >= 6 ? 1 : laZ; if (!at || la <= 0) continue;
    const Q = P(at), w = 26, h = 3.6, gap = 3.4, bw = 62, bh = 40;
    ctx.save(); ctx.globalAlpha = la; ctx.fillStyle = "rgba(255,251,242,0.92)"; ctx.strokeStyle = COLORS[t.id]; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(Q.x - bw / 2, Q.y - bh / 2, bw, bh, 8) : ctx.rect(Q.x - bw / 2, Q.y - bh / 2, bw, bh); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1d1b18"; const top = Q.y - bh / 2 + 6;
    for (let i = 0; i < 3; i++) { const yy = top + i * (h + gap); if (t.code[i] === "1") ctx.fillRect(Q.x - w / 2, yy, w, h); else { ctx.fillRect(Q.x - w / 2, yy, w * 0.42, h); ctx.fillRect(Q.x + w * 0.08, yy, w * 0.42, h); } }
    ctx.restore();
    text({ x: Q.x, y: Q.y }, `${tr(t.t.nameKo)} ${t.code}`, "#1d1b18", 11, 11, la, 800);
  }
  const O = P([0, 0, 0]);
  ctx.save(); ctx.fillStyle = "#a8432f"; ctx.beginPath(); ctx.arc(O.x, O.y, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  canvas.dataset.state = JSON.stringify({ step, sub: sub ?? null, beads: shown, cur: curCode || null, zoom: +zoom.toFixed(2), labels: laZ > 0, pan: pan.map(Math.round), t3: T3.map((v) => +v.toFixed(2)), shown: Object.keys(anchors), anchors: Object.fromEntries(Object.entries(anchors).map(([k, v]) => { const q = P(v); return [k, [Math.round(q.x), Math.round(q.y)]]; })) });
  if (animating || flying || !reduced) schedule(); // 261201_0640: 풍경이 계속 살아 움직임(움직임 줄이기면 멈춤)
}

// ---- 글 ----
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
function glyph(code) { const g = el("span", "dr-glyph"); g.setAttribute("aria-hidden", "true"); for (const c of code) g.append(el("i", c === "1" ? "" : "yin")); return g; }
function info() {
  marks?.();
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
// 261201_0652(JJDD): 8괘 단추 — 곤 · 진 · 감 · 태 · 간 · 리 · 손 · 건. 누르면 완성 단계에서 그 풍경으로 다가가 괘상이 보일 만큼 키운다
function pick(code) {
  const t = TRI.find((x) => x.code === code); if (!t) return;
  if (si !== STATES.length - 1) go(STATES.length - 1);
  focus = code; animStart = performance.now();
  fly = { t0: performance.now(), a: T3.slice(), b: FOCUS_AT[t.id], za: zoom, zb: 2.4, pa: pan.slice() };
  info(); schedule();
}
function marks() { const [step] = STATES[si]; for (const b of document.querySelectorAll("#dr-tris button")) b.setAttribute("aria-pressed", String(step === 7 && b.dataset.code === focus)); }
function buildTris() {
  const box = $("dr-tris"); if (!box) return;
  box.replaceChildren(...TRI.map((t) => { const b = el("button", "beads-chip dr-tri"); b.type = "button"; b.dataset.code = t.code; b.append(glyph(t.code), el("span", "", t.t.nameKo)); b.addEventListener("click", () => pick(t.code)); return b; }));
  marks();
}
function go(i) {
  si = Math.max(0, Math.min(STATES.length - 1, i));
  const [step] = STATES[si];
  if (step !== 7) focus = null;
  animStart = performance.now();
  $("dr-prev").disabled = si === 0; $("dr-next").disabled = si === STATES.length - 1;
  info(); marks(); schedule();
}
$("dr-first").addEventListener("click", () => go(0));
$("dr-prev").addEventListener("click", () => go(si - 1));
$("dr-next").addEventListener("click", () => go(si + 1));
for (const b of document.querySelectorAll("[data-dr-act]")) b.addEventListener("click", () => {
  const a = b.dataset.drAct;
  fly = null;
  const cx = canvas.clientWidth / 2, cy = canvas.clientHeight * 0.56; // 단추는 그림 가운데를 두고
  if (a === "in") zoomAt(cx, cy, zoom * 1.25); else if (a === "out") zoomAt(cx, cy, zoom / 1.25); else resetView();
  schedule();
});

// ---- 손가락·마우스·키보드 (261201_0705, JJDD) ----
//   한 손가락·왼쪽 끌기 = 돌리기. 두 손가락 = 두 손가락 사이를 가운데로 키우기·줄이기 + 함께 끌면 옮기기.
//   컴퓨터: 휠 = 마우스 자리를 가운데로 키우기, 오른쪽 버튼·Shift 끌기 = 옮기기. 키보드: 화살표 = 돌리기, Shift+화살표 = 옮기기.
const pts = new Map(); let moved = 0, two = null, panDrag = false;
const local = (x, y) => { const r = canvas.getBoundingClientRect(); return [x - r.left, y - r.top]; };
const pair = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m: local((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }; };
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
canvas.addEventListener("pointerdown", (e) => {
  try { canvas.setPointerCapture(e.pointerId); } catch { /* 계속 */ }
  pts.set(e.pointerId, [e.clientX, e.clientY]); fly = null;
  if (pts.size === 1) { moved = 0; panDrag = e.button === 2 || e.shiftKey; }
  if (pts.size === 2) { two = pair(); moved = 99; }
});
canvas.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId)) return;
  const [px, py] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  const dx = e.clientX - px, dy = e.clientY - py;
  if (pts.size === 1) {
    moved += Math.abs(dx) + Math.abs(dy);
    if (panDrag) pan = [pan[0] + dx, pan[1] + dy];
    else M = mul(rotX(dy * 0.011), mul(rotY(dx * 0.011), M));
    schedule();
  } else if (pts.size === 2 && two) {
    const now2 = pair();
    zoomAt(two.m[0], two.m[1], (zoom * now2.d) / two.d); // 손가락 사이를 가운데로
    pan = [pan[0] + now2.m[0] - two.m[0], pan[1] + now2.m[1] - two.m[1]]; // 함께 끌면 옮기기
    two = now2; schedule();
  }
});
canvas.addEventListener("pointerup", (e) => {
  if (!pts.has(e.pointerId)) return;
  if (pts.size === 1 && moved < 6 && STATES[si][0] === 7) { // 완성 단계: 구슬을 누르면 그쪽으로
    const [x, y] = local(e.clientX, e.clientY);
    const hit = shot.map((s) => ({ ...s, d: Math.hypot(s.x - x, s.y - y) })).filter((s) => s.d <= Math.max(18, s.r + 6)).sort((a, b) => a.d - b.d)[0];
    if (hit) pick(hit.code);
  }
  pts.delete(e.pointerId);
  if (pts.size === 2) two = pair(); else two = null;
  if (pts.size === 1) { moved = 99; panDrag = false; } // 두 손가락에서 하나를 떼면 남은 손가락은 돌리기
});
canvas.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); two = null; });
canvas.addEventListener("dblclick", () => { resetView(); schedule(); });
canvas.addEventListener("wheel", (e) => { e.preventDefault(); fly = null; const [x, y] = local(e.clientX, e.clientY); zoomAt(x, y, zoom * Math.exp(-e.deltaY * 0.0015)); schedule(); }, { passive: false });
canvas.addEventListener("keydown", (e) => {
  const st = 0.18, sp = 30;
  const acts = e.shiftKey
    ? { ArrowLeft: () => (pan = [pan[0] - sp, pan[1]]), ArrowRight: () => (pan = [pan[0] + sp, pan[1]]), ArrowUp: () => (pan = [pan[0], pan[1] - sp]), ArrowDown: () => (pan = [pan[0], pan[1] + sp]) }
    : { ArrowLeft: () => (M = mul(rotY(-st), M)), ArrowRight: () => (M = mul(rotY(st), M)), ArrowUp: () => (M = mul(rotX(-st), M)), ArrowDown: () => (M = mul(rotX(st), M)), "0": () => resetView() };
  if (!acts[e.key]) return;
  e.preventDefault(); fly = null; acts[e.key](); schedule();
});
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", () => { info(); schedule(); });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => {
    data = d;
    TRI = Object.entries(d.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") })).sort((a, b) => a.code.localeCompare(b.code)); // 000 → 111
    buildTris(); go(0);
    return loadTrigramIcons("../../");
  })
  .then((m) => {
    icons = m || new Map();
    for (const [id, ic] of icons) { const im = new Image(); im.onload = schedule; im.src = ic.src; imgs.set(id, im); }
  })
  .catch(() => { $("dr-error").hidden = false; });
