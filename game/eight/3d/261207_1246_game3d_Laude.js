// 261207_1246 LAUDE: 8괘 게임(3D)(JJDD 구상, SHANA 정리). 2D 게임(../261130_0649_game_Laude.js)의 흐름을 따르고,
//   규칙은 2D 규칙 모듈(../261130_0649_rules_Laude.js)을 그대로 쓴다. 말판만 계단 말판(261207_1246_stair_Laude.js)으로 바꾼다.
//   1단 규칙: 소양 1칸 · 소음 2칸 · 노양 3칸 · 노음 뒤로 3칸, 팔괘 자리에 멈추면 한 번 더(노양 = 반대괘로 점프, 노음 = 상대 3칸 뒤로).
//   반대괘: 건↔곤 · 태↔간 · 리↔감 · 진↔손(세는 순서의 거울 자리). 이 높이 배치에서 기하학적으로 정반대일 필요는 없다.
//   3D: 게임 좌표 x 지 · y 인 · z 천(수직). 카메라를 돌려도 말과 게임 좌표는 바뀌지 않는다. 조작은 아이역 공용 조작.
import { CODE, RESULT_NAME, newGame, play, sideInfo } from "../261130_0649_rules_Laude.js";
import { makeStairBoard, xyzOf } from "./261207_1246_stair_Laude.js";
import { attachGestures } from "../../../assets/261201_0736_view-gestures_Laude.js";

const $ = (id) => document.getElementById(id);
const span = (text, cls = "") => Object.assign(document.createElement("span"), { textContent: text, className: cls });
const NAMES = { kun: ["곤", "땅"], zhen: ["진", "우레"], kan: ["감", "물"], dui: ["태", "못"], gen: ["간", "산"], li: ["리", "불"], xun: ["손", "바람"], qian: ["건", "하늘"] };
const COLORS = { kun: "#c9a36b", zhen: "#e6b422", kan: "#3b6fb6", dui: "#4fb3a9", gen: "#9a7b5b", li: "#e0673f", xun: "#7bbf6a", qian: "#6fa8dc" };
const PLAYER = { 1: "#b04a32", 2: "#2f6fb5" };
const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
const tr = (s) => { const L = window.iyeokLanguage; try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; } };
const BOARD = makeStairBoard();

// ---- 설정(2D 게임과 같은 저장 칸, 누구와 · 규칙 · 말 잡기만 쓴다) ----
const KEY = "iyeok.game8.v1";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify({ ...load(), ...o })); } catch { /* 저장 못 해도 놀이는 된다 */ } };
const form = $("game-setup");
function readSetup() {
  const f = new FormData(form);
  return { mode: f.get("mode") || "cpu", capture: f.get("capture") === "on", rule: f.get("rule") === "flip" ? "flip" : "iyeok" };
}
(function restore() {
  const s = load();
  for (const [name, val] of [["mode", s.mode], ["rule", s.rule]]) if (val) { const r = form.querySelector(`input[name="${name}"][value="${val}"]`); if (r) r.checked = true; }
  if (s.capture === false) form.querySelector('input[name="capture"]').checked = false;
})();
function rulesTable() {
  const flip = readSetup().rule === "flip";
  const put = (id, text) => { const c = document.querySelector(`[data-rt="${id}"]`); if (c && c.textContent !== text) c.textContent = text; };
  put("yy", flip ? "앞으로 2칸" : "앞으로 1칸"); put("yyb", flip ? "앞으로 2칸" : "앞으로 1칸");
  put("yi", flip ? "앞으로 1칸" : "앞으로 2칸"); put("yib", flip ? "앞으로 1칸" : "앞으로 2칸");
  put("oy", flip ? "뒤로 3칸" : "앞으로 3칸"); put("oi", flip ? "앞으로 3칸" : "뒤로 3칸");
  put("oyb", flip ? "상대 말 3칸 뒤로!" : "반대괘로 점프!"); put("oib", flip ? "반대괘로 점프!" : "상대 말 3칸 뒤로!");
  $("rules-now")?.replaceChildren(span("지금 고른 설정:"), " ", span(flip ? "반대 규칙" : "아이역 규칙", "g-result-name"));
}
form.addEventListener("change", rulesTable);
rulesTable();

// ---- 동전 (시험용: window.__iyeokGameRig 에 [앞뒤,앞뒤,앞뒤] 목록을 넣으면 그 순서대로) ----
function throwCoins() {
  const rig = window.__iyeokGameRig;
  if (Array.isArray(rig) && rig.length) return rig.shift();
  return [0, 1, 2].map(() => Math.random() < 0.5);
}

// ---- 화면 단계 ----
const show = (id) => { for (const s of document.querySelectorAll(".g-step")) s.hidden = s.id !== id; if (id === "step-play") schedule(); };
let state = null, players = [], busy = false;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const s = readSetup();
  save(s);
  players = s.mode === "solo" ? [{ name: "나", kind: "human", label: "1" }]
    : s.mode === "cpu" ? [{ name: "나", kind: "human", label: "1" }, { name: "컴퓨터", kind: "cpu", label: "2" }]
    : [{ name: "1번", kind: "human", label: "1" }, { name: "2번", kind: "human", label: "2" }];
  askSide(0);
});
let chooser = 0;
function askSide(who) {
  chooser = who;
  show("step-side");
  $("side-who").replaceChildren(span(players[who].name, "g-name"), " ", span("출발할 곳을 고르세요."));
  if (players[who].kind === "cpu") { $("side-buttons").hidden = true; setTimeout(() => begin(Math.random() < 0.5 ? "earth" : "heaven"), 700); }
  else $("side-buttons").hidden = false;
}
for (const b of document.querySelectorAll("[data-side]")) b.addEventListener("click", () => begin(b.dataset.side));
// 규칙 모듈의 새 판에 계단 말판을 끼운다(출발 자리도 계단 말판 기준으로)
function stairGame(ps, s) {
  const st = newGame({ players: ps, capture: s.capture, rule: s.rule });
  st.board = BOARD;
  for (const p of st.players) p.pos = sideInfo(p.side, BOARD).start;
  return st;
}
function begin(side) {
  const s = readSetup();
  const ordered = [chooser, ...players.keys()].filter((v, i, a) => a.indexOf(v) === i);
  const ps = ordered.map((i, n) => ({ ...players[i], side: n === 0 ? side : side === "earth" ? "heaven" : "earth" }));
  state = stairGame(ps, s);
  $("game-log").replaceChildren();
  show("step-play");
  shown = state.players.map((p) => p.pos);
  arrows = [];
  coinsView(null);
  $("game-result").replaceChildren();
  resetView();
  nextTurn();
}

// ---- 3D 말판 ----
const canvas = $("g3d"), ctx = canvas.getContext("2d");
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
// 화면: 오른쪽 = +x(지) 쪽에서 조금 비켜, 위 = +z(천). 게임 좌표 (x, y, z) → 보기 좌표
const BASE = [[1, 0, 0], [0, 0, 1], [0, -1, 0]];
const START = mul(rotX(0.5), mul(rotY(0.62), BASE));
let M = START, zoom = 1, pan = [0, 0], raf = 0, shown = [], arrows = [], flash = 0;
const CENTER = [0, 0, -0.5]; // 말판 가운데
const view = (v) => M.map((row) => row[0] * (v[0] - CENTER[0]) + row[1] * (v[1] - CENTER[1]) + row[2] * (v[2] - CENTER[2]));
const clampZoom = (z) => Math.min(4, Math.max(0.5, z));
const ORIGIN_Y = 0.5;
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
let project = null;

function draw() {
  raf = 0;
  if (!state) return;
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (!W || !H) return;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const FIT = 8.2, S = (Math.min(W, H) * 0.5 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = D / (D - q[2]); return { x: W / 2 + pan[0] + q[0] * S * f, y: H * ORIGIN_Y + pan[1] - q[1] * S * f, z: q[2], f }; };
  project = P;
  const items = [], labels = [];
  const put = (z, fn) => items.push({ z, draw: fn });
  // 바닥판(옅게)과 칸마다 바닥까지 내린 실선 — 높이를 읽기 쉽게
  const FLOOR = -5.6;
  const fl = [[-6.5, -8.5], [6.5, -8.5], [6.5, 8.5], [-6.5, 8.5]].map(([x, y]) => P([x, y, FLOOR]));
  put(-99, () => { ctx.save(); ctx.fillStyle = "rgba(205,220,190,0.45)"; ctx.strokeStyle = "rgba(160,180,140,0.6)"; ctx.beginPath(); fl.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
  for (let pos = 0; pos <= BOARD.N; pos++) {
    const c = BOARD.cells[pos], a = P(c.xyz), b = P([c.xyz[0], c.xyz[1], FLOOR]);
    put((a.z + b.z) / 2 - 0.2, () => { ctx.save(); ctx.strokeStyle = "rgba(140,125,100,0.28)"; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore(); });
  }
  // 길(구간마다 곡선) — 계단 길
  for (let k = 0; k < 7; k++) {
    const pts = BOARD.curve.filter((c) => c.seg === k);
    for (let i = 1; i < pts.length; i++) {
      const A = P(pts[i - 1].xyz), B = P(pts[i].xyz);
      put((A.z + B.z) / 2 - 0.05, () => { ctx.save(); ctx.strokeStyle = "#d6c9a8"; ctx.lineWidth = Math.max(3, 0.32 * S * A.f); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); });
    }
  }
  // 인(출발·도착)과 끝 괘를 잇는 짧은 기둥
  for (const [inPos, end] of [[-1, 0], [BOARD.N + 1, BOARD.N]]) {
    const A = P(xyzOf(BOARD, inPos)), B = P(xyzOf(BOARD, end));
    put((A.z + B.z) / 2 - 0.05, () => { ctx.save(); ctx.strokeStyle = "#d6c9a8"; ctx.lineWidth = Math.max(3, 0.32 * S * A.f); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); });
  }
  // 발판: 수평 원판(팔괘 칸은 크게)
  const disc = (xyz, r) => Array.from({ length: 20 }, (_, i) => { const t = (i / 20) * Math.PI * 2; return P([xyz[0] + Math.cos(t) * r, xyz[1] + Math.sin(t) * r, xyz[2]]); });
  for (let pos = -1; pos <= BOARD.N + 1; pos++) {
    const xyz = xyzOf(BOARD, pos), c = BOARD.cells[pos], Q = P(xyz), big = pos < 0 || pos > BOARD.N || c.station;
    const ring = disc(xyz, big ? 0.62 : 0.3);
    put(Q.z, () => {
      ctx.save();
      ctx.fillStyle = pos < 0 || pos > BOARD.N ? "#fbf1dc" : c.station ? COLORS[c.station] : "#efe6cf";
      ctx.strokeStyle = pos < 0 || pos > BOARD.N ? "#a8432f" : "rgba(110,90,60,0.55)"; ctx.lineWidth = big ? 2 : 1.2;
      ctx.beginPath(); ring.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); ctx.stroke();
      if (pos < 0 || pos > BOARD.N) { ctx.fillStyle = "#a8432f"; ctx.font = `700 ${Math.max(10, 0.42 * S * Q.f)}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(tr("인"), Q.x, Q.y); }
      else if (c.station) {
        const w = Math.max(14, 0.62 * S * Q.f), h = w * 0.16, gap = w * 0.12, top = Q.y - (3 * h + 2 * gap) / 2; ctx.fillStyle = "#1d1b18";
        for (let i = 0; i < 3; i++) { const yy = top + i * (h + gap); if (CODE[c.station][i] === "1") ctx.fillRect(Q.x - w / 2, yy, w, h); else { ctx.fillRect(Q.x - w / 2, yy, w * 0.42, h); ctx.fillRect(Q.x + w * 0.08, yy, w * 0.42, h); } }
        labels.push({ text: `${tr(NAMES[c.station][0])} ${tr(NAMES[c.station][1])}`, x: Q.x, y: Q.y - w * 0.62, size: Math.max(10, Math.min(14, 0.36 * S * Q.f)) }); // 이름은 맨 위 층에
      }
      ctx.restore();
    });
  }
  // 점프·밀기 화살표(화면에서 휘는 선)
  for (const a of arrows) {
    const A = P(xyzOf(BOARD, a.from)), B = P(xyzOf(BOARD, a.to)), dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, bend = Math.min(70, L * 0.25);
    const cx = (A.x + B.x) / 2 - (dy / L) * bend, cy = (A.y + B.y) / 2 + (dx / L) * bend - bend * 0.4;
    put(50, () => {
      ctx.save(); ctx.strokeStyle = PLAYER[a.label]; ctx.fillStyle = PLAYER[a.label]; ctx.lineWidth = 2.5; if (a.kind === "push") ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo(cx, cy, B.x, B.y); ctx.stroke(); ctx.setLineDash([]);
      const ux = B.x - cx, uy = B.y - cy, l = Math.hypot(ux, uy) || 1, s = 10;
      ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - (ux / l) * s - (uy / l) * s * 0.5, B.y - (uy / l) * s + (ux / l) * s * 0.5); ctx.lineTo(B.x - (ux / l) * s + (uy / l) * s * 0.5, B.y - (uy / l) * s - (ux / l) * s * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
    });
  }
  // 말: 칸 위에 떠 있는 원판(번호), 같은 칸이면 나란히
  const tokenAt = [];
  shown.forEach((pos, i) => {
    const xyz = xyzOf(BOARD, pos), Q = P([xyz[0], xyz[1], xyz[2] + 0.55]), same = shown.filter((q) => q === pos).length > 1, base = P(xyz);
    const dx = same ? (i === 0 ? -1 : 1) * 12 : 0, r = Math.max(9, Math.min(15, 0.34 * S * Q.f)), turn = state.turn === i && state.winner === null, lb = state.players[i].label;
    tokenAt.push([Math.round(Q.x + dx), Math.round(Q.y)]);
    put(Q.z + 10, () => {
      ctx.save();
      ctx.strokeStyle = PLAYER[lb]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(base.x + dx, base.y); ctx.lineTo(Q.x + dx, Q.y + r); ctx.stroke();
      if (turn) { ctx.beginPath(); ctx.arc(Q.x + dx, Q.y, r + 4, 0, Math.PI * 2); ctx.strokeStyle = "rgba(255,210,90,0.95)"; ctx.lineWidth = 3; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(Q.x + dx, Q.y, r, 0, Math.PI * 2); ctx.fillStyle = PLAYER[lb]; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = `800 ${r}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lb, Q.x + dx, Q.y + 0.5);
      ctx.restore();
    });
  });
  items.sort((a, b) => a.z - b.z);
  for (const it of items) it.draw();
  // 팔괘 이름: 길·기둥에 가리지 않게 마지막에(말보다는 아래 층이 아니어도 됨 — 말은 이름보다 위쪽에 떠 있다)
  for (const l of labels) { ctx.save(); ctx.font = `700 ${l.size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(255,252,244,0.95)"; ctx.strokeText(l.text, l.x, l.y); ctx.fillStyle = "#3a3229"; ctx.fillText(l.text, l.x, l.y); ctx.restore(); }
  if (flash) { ctx.save(); ctx.fillStyle = `rgba(255,236,170,${0.35 * flash})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } // 순간이동 번쩍
  canvas.dataset.pos = shown.join(",");
  canvas.dataset.tokens = JSON.stringify(tokenAt);
  canvas.dataset.view = JSON.stringify({ zoom: +zoom.toFixed(2), pan: pan.map(Math.round) });
}
// 말 위치(시험·화면 읽기용)
const syncPos = () => { $("game-board").dataset.pos = shown.join(","); schedule(); };

// ---- 조작: 공용 조작, 보기 처음으로 · 내 말로 보기 ----
function resetView() { M = START; zoom = 1; pan = [0, 0]; schedule(); }
const gest = attachGestures(canvas, {
  rotate: (dx, dy) => { M = mul(rotX(dy), mul(rotY(dx), M)); }, getZoom: () => zoom, setZoom: (z) => { zoom = z; }, clamp: clampZoom,
  getPan: () => pan, setPan: (p) => { pan = p; }, origin: () => [canvas.clientWidth / 2, canvas.clientHeight * ORIGIN_Y], reset: resetView, redraw: schedule,
});
function focusToken() { // 지금 차례인 말을 그림 가운데로, 조금 키워서
  if (!state || !project) return;
  const who = state.winner ?? state.turn, xyz = xyzOf(BOARD, shown[who]);
  gest.zoomAt(canvas.clientWidth / 2, canvas.clientHeight * ORIGIN_Y, Math.max(zoom, 1.8));
  draw();
  const Q = project(xyz);
  pan = [pan[0] + canvas.clientWidth / 2 - Q.x, pan[1] + canvas.clientHeight * ORIGIN_Y - Q.y];
  schedule();
}
for (const b of document.querySelectorAll("[data-view]")) b.addEventListener("click", () => {
  const a = b.dataset.view;
  if (a === "in") gest.zoomBy(1.25); else if (a === "out") gest.zoomBy(1 / 1.25); else if (a === "me") focusToken(); else resetView();
});
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", schedule);

async function animate(who, from, to, jump) {
  if (jump) { // 순간이동: 번쩍 하고 바로
    for (const f of reduced ? [] : [1, 0.6, 0.3]) { flash = f; schedule(); await sleep(90); }
    shown[who] = to; flash = 0; syncPos(); await sleep(260);
    return;
  }
  const step = to > from ? 1 : -1;
  for (let p = from; p !== to; p += step) { shown[who] = p + step; syncPos(); await sleep(170); } // 계단을 한 칸씩
}

// ---- 동전·결과 보이기(2D 게임과 같은 모양) ----
function coinsView(coins) {
  $("game-coins").replaceChildren(...[0, 1, 2].map((i) => {
    const c = Object.assign(document.createElement("span"), { className: `g-coin${coins ? (coins[i] ? " is-head" : " is-tail") : ""}` });
    c.textContent = coins ? (coins[i] ? "양" : "음") : "?";
    return c;
  }));
}
const ACTION = { youngYang: "앞으로 1칸", youngYin: "앞으로 2칸", oldYang: "앞으로 3칸", oldYin: "뒤로 3칸" };
function logLine(...parts) {
  const li = document.createElement("li");
  li.append(...parts);
  const log = $("game-log");
  log.prepend(li);
  while (log.children.length > 8) log.lastChild.remove();
  return li;
}
const NOTE = { youngYang: "1칸", youngYin: "2칸", oldYang: "3칸", oldYin: "뒤로 3칸" };
const BONUS_NOTE = { youngYang: "1칸", youngYin: "2칸", oldYang: "징 점프", oldYin: "상대 3칸 뒤로" };
const note = (li, text) => li?.append(" · ", span(text, "g-log-note"));
let lastLog = null;

// ---- 차례 ----
function nextTurn() {
  const me = state.players[state.turn];
  syncPos();
  $("game-turn").replaceChildren(span("차례:"), " ", span(me.name, `g-name c${me.label}`));
  const btn = $("game-throw");
  btn.textContent = state.phase === "bonus" ? "한 번 더 던지기" : "동전 던지기";
  btn.classList.remove("c1", "c2"); btn.classList.add(`c${me.label}`);
  btn.hidden = state.winner !== null;
  btn.disabled = me.kind === "cpu";
  if (me.kind === "cpu" && state.winner === null) setTimeout(turn, 800);
}
async function turn() {
  if (busy || !state || state.winner !== null) return; // 움직이는 동안 다시 눌러도 한 번만
  busy = true;
  $("game-throw").disabled = true;
  const coins = throwCoins();
  arrows = [];
  const before = state.players.map((p) => p.pos);
  const events = play(state, coins);
  const out = $("game-result");
  out.replaceChildren();
  out.className = `g-result is-c${state.players[state.turn].label}`;
  for (const e of events) {
    const name = span(state.players[e.who]?.name ?? "", `g-name c${state.players[e.who]?.label}`);
    if (e.type === "throw") {
      coinsView(e.coins);
      const bonus = e.phase === "bonus", a = e.act ?? e.result;
      out.append(span(state.players[e.who].name, `g-name c${state.players[e.who].label}`), " ", span(RESULT_NAME[e.result], "g-result-name"), " — ", span(bonus && a === "oldYang" ? "반대괘로 점프!" : bonus && a === "oldYin" ? "상대 말을 3칸 뒤로!" : ACTION[a]));
      lastLog = logLine(name, " ", span(RESULT_NAME[e.result]));
      if (bonus) note(lastLog, "한 번 더");
      note(lastLog, (bonus ? BONUS_NOTE : NOTE)[a]);
      await sleep(350);
    } else if (e.type === "push") {
      const victim = () => span(state.players[e.victim].name, `g-name c${state.players[e.victim].label}`);
      arrows.push({ from: before[e.victim], to: e.to, label: state.players[e.victim].label, kind: "push" });
      await animate(e.victim, before[e.victim], e.to, false);
      before[e.victim] = e.to;
      out.append(" ", victim(), " ", span("말이 뒤로 밀려납니다!", "g-bad"));
      logLine(name, " ", span("노음!"), " ", victim(), " ", span("말이 뒤로 밀려납니다!"));
    } else if (e.type === "push-none") {
      out.append(" ", span("혼자라서 밀 상대가 없어요."));
    } else if (e.type === "bounce") {
      await animate(e.who, before[e.who], e.via, false);
      before[e.who] = e.via;
      out.append(" ", span("인에는 딱 맞게! 넘친 만큼 되돌아갑니다.", "g-bonus"));
      note(lastLog, "인 찍고 되돌아옴");
    } else if (e.type === "move") {
      await animate(e.who, before[e.who], e.to, false);
      before[e.who] = e.to;
    } else if (e.type === "clamp") {
      logLine(name, " ", span("출발점이라 더 뒤로 못 갑니다."));
    } else if (e.type === "door") {
      const msg = e.good ? "징—! 인생역전!" : "징—! 망했다!";
      out.append(" ", span(msg, e.good ? "g-good" : "g-bad"));
      logLine(name, " ", span(msg, e.good ? "g-good" : "g-bad"));
    } else if (e.type === "jump") {
      arrows.push({ from: before[e.who], to: e.to, label: state.players[e.who].label, kind: "jump" });
      await animate(e.who, before[e.who], e.to, true);
      before[e.who] = e.to;
    } else if (e.type === "capture") {
      shown[e.victim] = e.to;
      before[e.victim] = e.to;
      syncPos();
      const victim = () => span(state.players[e.victim].name, `g-name c${state.players[e.victim].label}`);
      out.append(" ", span("잡았다!", "g-good"), " ", victim(), " ", span("출발점으로 돌아갑니다."));
      logLine(name, " ", span("잡았다!", "g-good"), " ", victim(), " ", span("출발점으로 돌아갑니다."));
    } else if (e.type === "bonus") {
      out.append(" ", span("8괘 자리! 한 번 더 던지세요.", "g-bonus"));
      note(lastLog, "다시 던지기");
    } else if (e.type === "win") {
      finish(e.who);
    }
  }
  shown = state.players.map((p) => p.pos); // 연출을 건너뛰어도 결과는 같다
  syncPos();
  busy = false;
  if (state.winner === null) nextTurn();
}
$("game-throw").addEventListener("click", turn);

function finish(who) {
  const p = state.players[who], box = $("game-win");
  box.replaceChildren();
  if (state.players.length === 1) {
    const bkey = state.rule === "flip" ? "stair3d-flip" : "stair3d"; // 계단 말판 최고 기록은 따로
    const best = load().best?.[bkey];
    box.append(span("도착!"), " ", span("던진 횟수"), " ", span(String(p.throws), "g-num"));
    if (!best || p.throws < best) { save({ best: { ...(load().best || {}), [bkey]: p.throws } }); box.append(" · ", span("새 최고 기록!", "g-good")); }
    else box.append(" · ", span("최고 기록"), " ", span(String(best), "g-num"));
  } else box.append(span(p.name, `g-name c${p.label}`), " ", span("승리!"), " 🎉");
  box.hidden = false;
  $("game-throw").hidden = true;
  $("game-turn").replaceChildren(span("끝!"));
  $("game-board").dataset.winner = String(who);
  syncPos();
}
for (const b of document.querySelectorAll("[data-again]")) b.addEventListener("click", () => {
  $("game-win").hidden = true;
  delete $("game-board").dataset.winner;
  if (b.dataset.again === "same" && state) {
    state = stairGame(state.players.map((p) => ({ name: p.name, kind: p.kind, label: p.label, side: p.side })), readSetup());
    shown = state.players.map((p) => p.pos); arrows = [];
    $("game-log").replaceChildren(); $("game-result").replaceChildren(); coinsView(null);
    show("step-play"); resetView(); nextTurn();
  } else { state = null; show("step-setup"); }
});
show("step-setup");
