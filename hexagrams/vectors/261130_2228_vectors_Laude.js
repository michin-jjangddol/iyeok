// 261130_2228 LAUDE: 원본 261130_2157_vectors_Laude.js. 곱하기 규칙 — 효끼리 곱한 좌표(같으면 양, 다르면 음) 표와 3차원 그래프(JJDD).
// 261130_2157 LAUDE: 원본 261130_2150_vectors_Laude.js. 땅 = 녹색, 하늘 = 파랑, 더한 벡터 = 빨강(JJDD).
// 261130_2150 LAUDE: 원본 261130_2137_vectors_Laude.js. 64칸 격자 대신 위 괘 · 아래 괘 8괘 두 줄에서 고르기(JJDD).
// 261130_2137 LAUDE: 원본 261130_2107_vectors_Laude.js. 표 칸을 이진수 배열처럼 천·지·인 천·지·인 차례로(JJDD).
// 261130_2107 LAUDE: 원본 261130_2003_vectors_Laude.js. 이진수를 위 효부터(맨 오른쪽 = 1효)(JJDD).
// 261130_2003 LAUDE: 원본 261130_1938_vectors_Laude.js. 차례를 아래에서 위로 000 000 → 111 111(JJDD).
// 261130_1938 LAUDE: 64괘 단위벡터 좌표 — 000 000 → 111 111 차례, 땅 괘 + 하늘 괘 더한 좌표 표와 3차원 그래프, 8×8 격자(JJDD).
// 261130_1848 LAUDE(바탕): 효 ↔ 축 아래부터 인·지·천. 두 괘 사이 각도(6차원 단위벡터 ±1/√6): cos θ = 1 − d/3.
//   이진수: 1효 → 6효를 왼쪽부터(양 = 1, 음 = 0). 앞 세 자리 = 아래 괘(땅), 뒤 세 자리 = 위 괘(하늘).
//   더한 좌표: (1효 + 4효, 2효 + 5효, 3효 + 6효), 효는 ±1 → 축마다 −2 · 0 · +2. 64괘가 27자리에 모인다.
const $ = (id) => document.getElementById(id);
const tr = (s) => {
  const L = window.iyeokLanguage;
  try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; }
};
const S6 = 1 / Math.sqrt(6);
let HEX = [], order = "binary", pick = [1, 2], SPOT = new Map(), MSPOT = new Map();
export const signs6 = (lines) => lines.map((b) => (b ? 1 : -1)); // 1효 → 6효 그대로
export const unit6 = (lines) => signs6(lines).map((v) => v * S6);
// 261130_2107: 위 효(6효)부터 적는다 — 맨 오른쪽 자리가 1효. 000 001 = 1효만 양(지뢰복). 앞 세 자리 = 위 괘, 뒤 세 자리 = 아래 괘(JJDD)
export const bin6 = (lines) => [...lines].reverse().join("");
export const lower3 = (lines) => signs6(lines).slice(0, 3); // 땅 괘(인·지·천)
export const upper3 = (lines) => signs6(lines).slice(3); // 하늘 괘(인·지·천)
export const sum3 = (lines) => lower3(lines).map((v, i) => v + upper3(lines)[i]);
// 261130_2228: 곱하기 — 효끼리 곱한다. 같은 효 = +1(양), 다른 효 = −1(음). 결과는 다시 8괘 하나(JJDD)
export const prod3 = (lines) => lower3(lines).map((v, i) => v * upper3(lines)[i]);
export const dot3 = (lines) => prod3(lines).reduce((t, v) => t + v, 0); // = 3 − 2 × 다른 효 수
const codeOf = (v) => rev(v).map((x) => (x > 0 ? "1" : "0")).join(""); // 인·지·천 부호 → 위 효부터 세 자리
const key = (v) => v.join(",");
const rev = (v) => [...v].reverse(); // 인·지·천 → 천·지·인(이진수처럼 위에서부터 읽기)
const fmt = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");
const lenTxt = (v) => { const n = v.filter((x) => x).length; return ["0", "2", "2√2", "2√3"][n]; };
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
const binTxt = (lines) => { const b = bin6(lines); return `${b.slice(0, 3)} ${b.slice(3)}`; };
function glyph(lines, cls = "vc-glyph") {
  const g = el("span", cls); g.setAttribute("aria-hidden", "true");
  for (let i = 5; i >= 0; i--) g.append(el("i", lines[i] ? "" : "yin"));
  return g;
}
// 261130_2003: 맨 아래가 000 000(곤), 맨 위가 111 111(건)(JJDD) — 표는 위에서부터 111 111 → 000 000
const sorted = () => (order === "binary" ? [...HEX].sort((a, b) => bin6(b.lines).localeCompare(bin6(a.lines))) : [...HEX].sort((a, b) => a.number - b.number));
const cur = () => HEX.find((h) => h.number === pick[1]);
function table() {
  const body = $("vc-table").querySelector("tbody");
  body.replaceChildren(...sorted().map((h) => {
    const row = document.createElement("tr");
    row.dataset.n = String(h.number);
    const g = el("td"); g.append(glyph(h.lines));
    const name = el("td", "vc-name"); name.append(el("span", "", h.titleKo), " ", el("span", "vc-han", h.title));
    const s = sum3(h.lines);
    row.append(el("td", "vc-bin", binTxt(h.lines)), g, name,
      // 261130_2137: 이진수 배열과 같게 천·지·인 차례(하늘 괘 6·5·4효 → 땅 괘 3·2·1효 → 더한 좌표 천·지·인)(JJDD)
      ...rev(upper3(h.lines)).map((v) => el("td", `vc-up ${v > 0 ? "vc-p" : "vc-m"}`, fmt(v))),
      ...rev(lower3(h.lines)).map((v) => el("td", `vc-lo ${v > 0 ? "vc-p" : "vc-m"}`, fmt(v))),
      ...rev(s).map((v) => el("td", `vc-sum ${v > 0 ? "vc-p" : v < 0 ? "vc-m" : "vc-z"}`, fmt(v))),
      el("td", "vc-len", lenTxt(s)), el("td", "vc-no", String(SPOT.get(key(s)).length)),
      // 261130_2228: 곱한 좌표(천·지·인), 곱 괘, 내적
      ...rev(prod3(h.lines)).map((v) => el("td", `vc-mul ${v > 0 ? "vc-p" : "vc-m"}`, fmt(v))),
      el("td", "vc-mul-name", TRIS[codeOf(prod3(h.lines))] ? `${TRIS[codeOf(prod3(h.lines))].symbol} ${tr(TRIS[codeOf(prod3(h.lines))].nameKo)}` : ""), el("td", "vc-len", fmt(dot3(h.lines))),
      el("td", "vc-no", String(h.number)));
    row.addEventListener("click", () => choose(h.number));
    return row;
  }));
  mark();
}
// 261130_2150: 위 괘(하늘) 8개 · 아래 괘(땅) 8개 두 줄에서 하나씩 고른다(JJDD). 왼쪽부터 000 → 111(곤 진 감 태 간 리 손 건).
const TRI3 = ["000", "001", "010", "011", "100", "101", "110", "111"];
let TRIS = {};
function trigramGlyph(code) { // code = 위 효부터 세 자리
  const g = el("span", "vc-glyph vc-glyph-t"); g.setAttribute("aria-hidden", "true");
  for (const c of code) g.append(el("i", c === "1" ? "" : "yin"));
  return g;
}
function grid() {
  for (const [id, part] of [["vc-up", "up"], ["vc-lo", "lo"]]) {
    $(id).replaceChildren(...TRI3.map((code) => {
      const t = TRIS[code], b = el("button", "vc-t-btn"); b.type = "button"; b.dataset.part = part; b.dataset.code = code;
      b.setAttribute("aria-pressed", "false");
      b.append(trigramGlyph(code), el("span", "vc-t-name", tr(t.nameKo)), el("span", "vc-t-code", code));
      b.addEventListener("click", () => { const h = cur(), s = bin6(h.lines); choose(HEX.find((x) => bin6(x.lines) === (part === "up" ? code + s.slice(3) : s.slice(0, 3) + code)).number); });
      return b;
    }));
  }
  mark();
}
function choose(n) { pick = [pick[1], n]; $("vc-a").value = String(pick[0]); $("vc-b").value = String(pick[1]); angle(); }
function mark() {
  for (const r of document.querySelectorAll("#vc-table tbody tr")) r.classList.toggle("is-pick", pick.includes(Number(r.dataset.n)));
  for (const r of document.querySelectorAll("#vc-table tbody tr")) r.classList.toggle("is-cur", Number(r.dataset.n) === pick[1]);
  const h = cur();
  if (h) {
    const s = bin6(h.lines);
    for (const b of document.querySelectorAll(".vc-t-btn")) b.setAttribute("aria-pressed", String(b.dataset.code === (b.dataset.part === "up" ? s.slice(0, 3) : s.slice(3))));
    const out = $("vc-chosen");
    if (out) { out.replaceChildren(glyph(h.lines, "vc-glyph vc-glyph-big"), el("span", "vc-bin", `${s.slice(0, 3)} ${s.slice(3)}`), " ", el("b", "", h.titleKo), " ", el("span", "vc-han", h.title)); }
  }
}
function options() {
  for (const [id, i] of [["vc-a", 0], ["vc-b", 1]]) {
    const s = $(id);
    s.replaceChildren(...sorted().map((h) => new Option(`${binTxt(h.lines)} · ${tr(h.titleKo)}`, String(h.number))));
    s.value = String(pick[i]);
  }
}
function sumInfo() {
  const h = cur(); if (!h) return;
  const s = sum3(h.lines), same = SPOT.get(key(s)).filter((x) => x !== h);
  const b = document.createElement("b"); b.append(`${binTxt(h.lines)} `, el("span", "", h.titleKo));
  const parts = [b, document.createElement("br"), el("span", "vc-c-up", "하늘"), el("span", "vc-c-up", ` (${rev(upper3(h.lines)).map(fmt).join(", ")})`), " + ", el("span", "vc-c-lo", "땅"), el("span", "vc-c-lo", ` (${rev(lower3(h.lines)).map(fmt).join(", ")})`), " = ", el("span", "vc-c-sum", `(${rev(s).map(fmt).join(", ")})`), " · ", el("span", "", "길이"), ` ${lenTxt(s)}`];
  if (same.length) { parts.push(document.createElement("br"), el("span", "", "같은 자리:"), " "); same.forEach((x, i) => { if (i) parts.push(" · "); parts.push(el("span", "", x.titleKo)); }); }
  $("vc-sum-info").replaceChildren(...parts);
}
function mulInfo() {
  const h = cur(); if (!h) return;
  const p = prod3(h.lines), t = TRIS[codeOf(p)], same = MSPOT.get(key(p)).filter((x) => x !== h);
  const b = document.createElement("b"); b.append(`${binTxt(h.lines)} `, el("span", "", h.titleKo));
  const parts = [b, document.createElement("br"), el("span", "vc-c-up", "하늘"), el("span", "vc-c-up", ` (${rev(upper3(h.lines)).map(fmt).join(", ")})`), " × ", el("span", "vc-c-lo", "땅"), el("span", "vc-c-lo", ` (${rev(lower3(h.lines)).map(fmt).join(", ")})`), " = ", el("span", "vc-c-mul", `(${rev(p).map(fmt).join(", ")})`), " → ", el("span", "vc-c-mul", `${t.symbol} `), el("span", "vc-c-mul", t.nameKo), " · ", el("span", "", "내적"), ` ${fmt(dot3(h.lines))}`];
  parts.push(document.createElement("br"), el("span", "", "곱이 같은 괘:"), " "); same.forEach((x, i) => { if (i) parts.push(" · "); parts.push(el("span", "", x.titleKo)); });
  $("vc-mul-info").replaceChildren(...parts);
}
function angle() {
  pick = [Number($("vc-a").value), Number($("vc-b").value)];
  const a = HEX.find((h) => h.number === pick[0]), b = HEX.find((h) => h.number === pick[1]);
  if (!a || !b) return;
  const ua = unit6(a.lines), ub = unit6(b.lines);
  const dot = ua.reduce((t, v, i) => t + v * ub[i], 0), d = a.lines.filter((v, i) => v !== b.lines[i]).length;
  const deg = (Math.acos(Math.max(-1, Math.min(1, dot))) * 180) / Math.PI;
  const out = $("vc-angle"), bold = document.createElement("b");
  bold.append(`${binTxt(a.lines)} `, el("span", "", a.titleKo), " · ", `${binTxt(b.lines)} `, el("span", "", b.titleKo));
  out.replaceChildren(bold, document.createElement("br"), el("span", "", "다른 효"), ` ${d} · cos θ = ${dot.toFixed(3)} · θ ≈ ${deg.toFixed(1)}°`);
  mark(); sumInfo(); mulInfo(); schedule(); scheduleX();
  document.body.dataset.angle = JSON.stringify({ a: a.number, b: b.number, d, dot: +dot.toFixed(6), deg: +deg.toFixed(3), sum: sum3(b.lines) });
}

// ---- 3차원 그래프: 27자리와 고른 괘의 땅 + 하늘 ----
const canvas = $("vc3d"), ctx = canvas.getContext("2d");
const AXIS = [{ name: "인", pos: "앞", neg: "뒤", color: "#2f6fb5" }, { name: "지", pos: "왼쪽", neg: "오른쪽", color: "#8a6a3c" }, { name: "천", pos: "위", neg: "아래", color: "#a8432f" }];
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
const BASE = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]]; // 인 뒤에서 앞을 보는 자리(오른손)
const START = mul(rotX(0.42), mul(rotY(-0.75), BASE));
let M = START, zoom = 1, raf = 0;
const view = (v) => M.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
function draw() {
  raf = 0;
  if (!HEX.length) return;
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const css = getComputedStyle(canvas), INK = css.getPropertyValue("--ink").trim() || "#222", SEAL = css.getPropertyValue("--seal").trim() || "#a8432f";
  const FIT = 3.4, S = (Math.min(W, H) * 0.44 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + q[0] * S * f, y: H / 2 - q[1] * S * f, z: q[2], f }; };
  const items = [];
  const text = (Q, t, color, size = 11, dy = 0, alpha = 1, weight = 600) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t, Q.x, Q.y + dy); ctx.restore(); };
  const arrow = (a, b, color, width, z, dash = null, head = true, alpha = 1) => {
    const A = P(a), B = P(b);
    items.push({ z, draw: () => {
      const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy); if (l < 1) return;
      const ux = dx / l, uy = dy / l, s = Math.min(12, l * 0.4);
      ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(head ? B.x - ux * s * 0.8 : B.x, head ? B.y - uy * s * 0.8 : B.y); ctx.stroke(); ctx.setLineDash([]);
      if (head) { ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - ux * s - uy * s * 0.5, B.y - uy * s + ux * s * 0.5); ctx.lineTo(B.x - ux * s + uy * s * 0.5, B.y - uy * s - ux * s * 0.5); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    } });
  };
  // 축(양 끝 화살표, 음 쪽 점선)과 바깥 상자(±2)
  AXIS.forEach((ax, a) => {
    const e = [0, 0, 0]; e[a] = 2.9; const n = [0, 0, 0]; n[a] = -2.9;
    arrow([0, 0, 0], e, ax.color, 2, P(e.map((v) => v / 2)).z, null, true, 0.8);
    arrow([0, 0, 0], n, ax.color, 1.3, P(n.map((v) => v / 2)).z, [5, 4], false, 0.8);
    const Qp = P(e.map((v) => v * 1.08)), Qn = P(n.map((v) => v * 1.08));
    items.push({ z: Qp.z, draw: () => text(Qp, `${tr(ax.name)} ${tr("양")} · ${tr(ax.pos)}`, ax.color, 10) });
    items.push({ z: Qn.z, draw: () => text(Qn, `${tr(ax.name)} ${tr("음")} · ${tr(ax.neg)}`, ax.color, 10) });
  });
  // 바깥 상자(꼭짓점 ±2) 모서리 12개
  const corners = [];
  for (const x of [-2, 2]) for (const y of [-2, 2]) for (const z of [-2, 2]) corners.push([x, y, z]);
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    if (corners[i].filter((v, k) => v !== corners[j][k]).length !== 1) continue;
    const A = P(corners[i]), B = P(corners[j]);
    items.push({ z: (A.z + B.z) / 2 - 0.01, draw: () => { ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = "#8a7d66"; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); } });
  }
  // 27자리(겹친 괘 수)
  const h = cur(), hs = h ? key(sum3(h.lines)) : "";
  for (const [k, list] of SPOT) {
    const v = k.split(",").map(Number), Q = P(v), n = list.length, on = k === hs;
    items.push({ z: Q.z + 0.02, draw: () => {
      const r = 3.2 + n * 0.8;
      ctx.save(); ctx.globalAlpha = on ? 1 : 0.85; ctx.fillStyle = on ? SEAL : "#b49a6a"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(Q.x, Q.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
      text(Q, String(n), "#fff", Math.max(8, r * 1.05), 0.5, 1, 700);
    } });
  }
  // 고른 괘: 인 → 땅, 땅 → 더한 끝(하늘만큼), 인 → 더한 끝
  if (h) {
    const lo = lower3(h.lines), su = sum3(h.lines);
    // 261130_2157: 땅 = 녹색, 하늘 = 파랑, 더한 벡터 = 빨강(JJDD). 하늘 벡터는 인에서도 옅은 점선으로(평행사변형)
    const up = upper3(h.lines);
    arrow([0, 0, 0], up, "#2f6fb5", 2, 49, [5, 4], true, 0.55);
    arrow(lo, su, "#2f6fb5", 4, 51);
    arrow([0, 0, 0], lo, "#2e8b57", 4, 50);
    if (su.some((x) => x)) arrow([0, 0, 0], su, "#c0392b", 4.5, 52);
    const Q = P(su), QL = P(lo);
    items.push({ z: 53, draw: () => {
      ctx.save(); ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(Q.x, Q.y, 11, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      text({ x: Q.x, y: Q.y }, tr(h.titleKo), "#c0392b", 13, -21, 1, 800);
      text(QL, tr("땅"), "#2e8b57", 11, 14, 1, 800);
    } });
  }
  const O = P([0, 0, 0]);
  items.push({ z: 0.03, draw: () => { ctx.save(); ctx.fillStyle = "#fbf1dc"; ctx.strokeStyle = "#a8432f"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(O.x, O.y, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); } });
  items.sort((a, b) => a.z - b.z);
  for (const it of items) it.draw();
  canvas.dataset.state = JSON.stringify({ cur: h?.number, sum: h ? sum3(h.lines) : null, spots: SPOT.size });
}
const pts = new Map(); let pinch0 = null;
const dist = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
canvas.addEventListener("pointerdown", (e) => { try { canvas.setPointerCapture(e.pointerId); } catch { /* 계속 */ } pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) pinch0 = { d: dist(), z: zoom }; });
canvas.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId)) return;
  const [px, py] = pts.get(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]);
  if (pts.size === 1) { M = mul(rotX((e.clientY - py) * 0.011), mul(rotY((e.clientX - px) * 0.011), M)); schedule(); }
  else if (pts.size === 2 && pinch0) { zoom = Math.min(4, Math.max(0.5, (pinch0.z * dist()) / pinch0.d)); schedule(); }
});
const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch0 = null; };
canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
canvas.addEventListener("dblclick", () => { M = START; zoom = 1; schedule(); });
canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoom = Math.min(4, Math.max(0.5, zoom * Math.exp(-e.deltaY * 0.0015))); schedule(); }, { passive: false });
window.addEventListener("resize", schedule);

// ---- 261130_2228: 3차원 곱 그래프 — 8괘 자리(±1)마다 8괘씩, 인 → 땅(녹색) · 인 → 하늘(파랑) · 인 → 곱(보라) ----
const cvx = $("vc3dx"), cx = cvx.getContext("2d");
let MX = START, zoomX = 1, rafX = 0;
const viewX = (v) => MX.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
function scheduleX() { if (!rafX) rafX = requestAnimationFrame(drawX); }
function drawX() {
  rafX = 0;
  if (!HEX.length) return;
  const dpr = window.devicePixelRatio || 1, W = cvx.clientWidth, H = cvx.clientHeight;
  if (cvx.width !== Math.round(W * dpr) || cvx.height !== Math.round(H * dpr)) { cvx.width = Math.round(W * dpr); cvx.height = Math.round(H * dpr); }
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const FIT = 2.1, S = (Math.min(W, H) * 0.44 * zoomX) / FIT, D = FIT * 4;
  const P = (v) => { const q = viewX(v), f = D / (D - q[2]); return { x: W / 2 + q[0] * S * f, y: H / 2 - q[1] * S * f, z: q[2], f }; };
  const items = [];
  const text = (Q, t, color, size = 11, dy = 0, alpha = 1, weight = 600) => { cx.save(); cx.globalAlpha = alpha; cx.fillStyle = color; cx.font = `${weight} ${size}px ${FONT}`; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(t, Q.x, Q.y + dy); cx.restore(); };
  const arrow = (a, b, color, width, z, dash = null, head = true, alpha = 1) => {
    const A = P(a), B = P(b);
    items.push({ z, draw: () => {
      const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy); if (l < 1) return;
      const ux = dx / l, uy = dy / l, s = Math.min(12, l * 0.4);
      cx.save(); cx.globalAlpha = alpha; cx.strokeStyle = color; cx.fillStyle = color; cx.lineWidth = width; cx.lineCap = "round"; if (dash) cx.setLineDash(dash);
      cx.beginPath(); cx.moveTo(A.x, A.y); cx.lineTo(head ? B.x - ux * s * 0.8 : B.x, head ? B.y - uy * s * 0.8 : B.y); cx.stroke(); cx.setLineDash([]);
      if (head) { cx.beginPath(); cx.moveTo(B.x, B.y); cx.lineTo(B.x - ux * s - uy * s * 0.5, B.y - uy * s + ux * s * 0.5); cx.lineTo(B.x - ux * s + uy * s * 0.5, B.y - uy * s - ux * s * 0.5); cx.closePath(); cx.fill(); }
      cx.restore();
    } });
  };
  AXIS.forEach((ax, a) => {
    const e = [0, 0, 0]; e[a] = 1.75; const n = [0, 0, 0]; n[a] = -1.75;
    arrow([0, 0, 0], e, ax.color, 2, P(e.map((v) => v / 2)).z, null, true, 0.7);
    arrow([0, 0, 0], n, ax.color, 1.3, P(n.map((v) => v / 2)).z, [5, 4], false, 0.7);
    const Qp = P(e.map((v) => v * 1.12)), Qn = P(n.map((v) => v * 1.12));
    items.push({ z: Qp.z, draw: () => text(Qp, `${tr(ax.name)} ${tr("양")} · ${tr(ax.pos)}`, ax.color, 10) });
    items.push({ z: Qn.z, draw: () => text(Qn, `${tr(ax.name)} ${tr("음")} · ${tr(ax.neg)}`, ax.color, 10) });
  });
  const corners = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) corners.push([x, y, z]);
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    if (corners[i].filter((v, k) => v !== corners[j][k]).length !== 1) continue;
    const A = P(corners[i]), B = P(corners[j]);
    items.push({ z: (A.z + B.z) / 2 - 0.01, draw: () => { cx.save(); cx.globalAlpha = 0.35; cx.strokeStyle = "#8a7d66"; cx.setLineDash([3, 4]); cx.beginPath(); cx.moveTo(A.x, A.y); cx.lineTo(B.x, B.y); cx.stroke(); cx.restore(); } });
  }
  const h = cur(), hp = h ? key(prod3(h.lines)) : "";
  for (const c of corners) {
    const Q = P(c), t = TRIS[codeOf(c)], on = key(c) === hp;
    items.push({ z: Q.z + 0.02, draw: () => {
      cx.save(); cx.globalAlpha = on ? 1 : 0.85; cx.fillStyle = on ? "#8e44ad" : "#b49a6a"; cx.strokeStyle = "#fff"; cx.lineWidth = 1.2;
      cx.beginPath(); cx.arc(Q.x, Q.y, 9, 0, Math.PI * 2); cx.fill(); cx.stroke(); cx.restore();
      text(Q, "8", "#fff", 10, 0.5, 1, 700);
      text(Q, `${t.symbol} ${tr(t.nameKo)}`, on ? "#8e44ad" : "#6b5d45", 11, 17, 1, 700);
    } });
  }
  if (h) {
    const lo = lower3(h.lines), upv = upper3(h.lines), p = prod3(h.lines);
    arrow([0, 0, 0], lo, "#2e8b57", 3.5, 50);
    arrow([0, 0, 0], upv, "#2f6fb5", 3.5, 50.5);
    arrow([0, 0, 0], p, "#8e44ad", 4.5, 52);
    const Q = P(p);
    items.push({ z: 53, draw: () => { cx.save(); cx.strokeStyle = "#8e44ad"; cx.lineWidth = 3; cx.beginPath(); cx.arc(Q.x, Q.y, 13, 0, Math.PI * 2); cx.stroke(); cx.restore(); text({ x: Q.x, y: Q.y }, tr(h.titleKo), "#8e44ad", 12, -22, 1, 800); } });
  }
  const O = P([0, 0, 0]);
  items.push({ z: 0.03, draw: () => { cx.save(); cx.fillStyle = "#fbf1dc"; cx.strokeStyle = "#a8432f"; cx.lineWidth = 2; cx.beginPath(); cx.arc(O.x, O.y, 7, 0, Math.PI * 2); cx.fill(); cx.stroke(); cx.restore(); } });
  items.sort((a, b) => a.z - b.z);
  for (const it of items) it.draw();
  cvx.dataset.state = JSON.stringify({ cur: h?.number, prod: h ? prod3(h.lines) : null, dot: h ? dot3(h.lines) : null });
}
{
  const ptsX = new Map(); let pinchX = null;
  const distX = () => { const [a, b] = [...ptsX.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
  cvx.addEventListener("pointerdown", (e) => { try { cvx.setPointerCapture(e.pointerId); } catch { /* 계속 */ } ptsX.set(e.pointerId, [e.clientX, e.clientY]); if (ptsX.size === 2) pinchX = { d: distX(), z: zoomX }; });
  cvx.addEventListener("pointermove", (e) => {
    if (!ptsX.has(e.pointerId)) return;
    const [px, py] = ptsX.get(e.pointerId); ptsX.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptsX.size === 1) { MX = mul(rotX((e.clientY - py) * 0.011), mul(rotY((e.clientX - px) * 0.011), MX)); scheduleX(); }
    else if (ptsX.size === 2 && pinchX) { zoomX = Math.min(4, Math.max(0.5, (pinchX.z * distX()) / pinchX.d)); scheduleX(); }
  });
  const upX = (e) => { ptsX.delete(e.pointerId); if (ptsX.size < 2) pinchX = null; };
  cvx.addEventListener("pointerup", upX); cvx.addEventListener("pointercancel", upX);
  cvx.addEventListener("dblclick", () => { MX = START; zoomX = 1; scheduleX(); });
  cvx.addEventListener("wheel", (e) => { e.preventDefault(); zoomX = Math.min(4, Math.max(0.5, zoomX * Math.exp(-e.deltaY * 0.0015))); scheduleX(); }, { passive: false });
  window.addEventListener("resize", scheduleX);
}

$("vc-a").addEventListener("change", angle);
$("vc-b").addEventListener("change", angle);
for (const b of document.querySelectorAll("[data-order]")) b.addEventListener("click", () => {
  order = b.dataset.order;
  for (const x of document.querySelectorAll("[data-order]")) x.setAttribute("aria-pressed", String(x.dataset.order === order));
  table(); options(); angle();
});
window.addEventListener("iyeok:languagechange", () => { if (HEX.length) { table(); options(); grid(); angle(); } });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => {
    HEX = d.hexagrams;
    TRIS = Object.fromEntries(Object.values(d.trigrams).map((t) => [[...t.lines].reverse().join(""), t]));
    SPOT = new Map();
    for (const h of HEX) { const k = key(sum3(h.lines)); SPOT.set(k, [...(SPOT.get(k) || []), h]); }
    MSPOT = new Map();
    for (const h of HEX) { const k = key(prod3(h.lines)); MSPOT.set(k, [...(MSPOT.get(k) || []), h]); }
    pick = [11, 12];
    table(); grid(); options(); angle();
  })
  .catch(() => { $("vc-error").hidden = false; });
