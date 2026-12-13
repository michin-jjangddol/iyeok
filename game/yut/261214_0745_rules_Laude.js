// 261214_0745 LAUDE: 원본 261214_0713_rules_Laude.js. 잡으면 한 번 더를 끌 수 있게(newGame captureBonus, 기본 켬)(JJDD).
// 261214_0713 LAUDE: 원본 261214_0651_rules_Laude.js. 말 수 2·3·4(newGame pieces → state.size), 완주 방법 reach(닿거나 지나가면)·pass(지나가야)(newGame finish)(JJDD).
// 261214_0651 LAUDE: 원본 261212_1715_rules_Laude.js. 낙(설정에서 켤 때만): throwNak — 그 던지기만 무효(JJDD).
// 261212_1715 LAUDE: 원본 261212_1708_rules_Laude.js. 대기 말 가운데 어느 말을 올릴지 고를 수 있게: 무리 열쇠 "home:N"(N번 말). "home"은 예전처럼 가장 앞 번호 말(JJDD).
// 261212_1708 LAUDE: 원본 261210_1240_rules_Laude.js. 빽도(설정에서 켤 때만, JJDD).
//   - 빽도는 뒤로 한 칸. 판 위의 말(업힌 말은 함께)만 움직일 수 있고, 대기 말은 못 쓴다.
//   - 뒤로 간 자리에 상대 말이 있으면 잡고(한 번 더), 자기 말이 있으면 업는다.
//   - 뒤로 가는 길은 들어온 길을 따른다: 방에서는 들어온 대각선으로, 찌모에서는 대각선으로 들어왔으면 대각선으로.
//   - 도 자리(참먹이 바로 다음)에서 빽도면 참먹이에 선다. 참먹이에 선 말은 다음에 앞으로 움직이면 바로 완주.
//   - 남은 결과를 하나도 쓸 수 없으면(예: 판 위에 말이 없는데 빽도만 남음) 그 결과는 버리고 상대 차례.
// 261210_1240 LAUDE: 전통 윷놀이 — 차례·보관한 결과·추가 던지기, 말·업기·잡기·완주(JJDD 요청, SHANA 정리).
//   이 게임의 기본 약속(지역마다 다른 규칙 가운데 이 판에서 쓰는 것):
//   - 팀마다 말 4개. 자기 말 4개를 모두 완주시키면 승리.
//   - 한 차례에 한 번 던진다. 윷이나 모가 나오면 결과를 보관하고 한 번 더 던진다.
//   - 던지기가 끝나면 보관한 결과 가운데 하나와 움직일 말을 고른다. 순서는 마음대로.
//   - 아직 출발하지 않은 말도 골라 판에 올릴 수 있다.
//   - 자기 말이 있는 자리에 멈추면 업는다. 업힌 말은 나누지 않고 함께 움직인다.
//   - 상대 말이 있는 자리에 멈추면 그 자리의 상대 말을 모두 잡아 출발 대기로 돌려보낸다.
//   - 잡으면 바로 한 번 더 던진다(잡기 한 번에 한 번). 윷·모의 한 번 더와는 따로 센다.
//   - 남은 결과와 추가 던지기를 다 쓰면 상대 차례.
//   - 빽도·낙·잡기 고르기 같은 변형 규칙은 이번 판에 없다.
//   말판의 길과 갈림길은 261210_1240_board_Laude.js, 윷 결과는 261210_1240_throw_Laude.js.
import { RESULTS, resultOf } from "./261212_1708_throw_Laude.js";
import { routes, firstSteps, straight, HOME, DONE } from "./261210_1240_board_Laude.js";

export const PIECES = 4; // 기본 말 수(261214_0713부터 2~4 고르기: state.size)

export function newGame({ teams, first = 0, backdo = false, pieces = PIECES, finish = "reach", captureBonus = true }) {
  const size = [2, 3, 4].includes(Number(pieces)) ? Number(pieces) : PIECES;
  const state = {
    teams: teams.map((t, i) => ({ name: t.name, label: i + 1 })),
    pieces: [],
    turn: first,
    phase: "throw", // throw | move | over
    throwsLeft: 1,
    results: [], // { id, key, name, steps }
    nextId: 1,
    winner: null,
    backdo: Boolean(backdo), // 빽도 규칙
    size, // 팀마다 말 수
    captureBonus: captureBonus !== false, // 잡으면 한 번 더(261214_0745: 끌 수 있음)
    finish: finish === "pass" ? "pass" : "reach", // reach: 참먹이에 닿거나 지나가면 완주, pass: 지나가야 완주(딱 서면 판에 남음)
  };
  for (let team = 0; team < teams.length; team++) for (let n = 0; n < size; n++) state.pieces.push({ team, n, node: HOME, prev: null });
  return state;
}

// 던지기 한 번. sticks: [true=배, …] 네 개
export function throwOnce(state, sticks) {
  if (state.phase !== "throw" || state.throwsLeft < 1) throw new Error("지금은 던질 차례가 아님");
  const key = resultOf(sticks, state.backdo), r = RESULTS[key];
  state.throwsLeft -= 1;
  const result = { id: state.nextId++, key, name: r.name, steps: r.steps };
  state.results.push(result);
  if (r.again) state.throwsLeft += 1; // 윷·모: 한 번 더
  state.phase = state.throwsLeft > 0 ? "throw" : "move";
  const out = { result, again: r.again, discarded: [], nextTurn: false };
  if (state.phase === "move") settle(state, out);
  return out;
}

// 움직일 수 있는 무리: 판 위의 자리마다 하나, 대기 말은 하나로
export function groups(state, team = state.turn) {
  const out = [], seen = new Set();
  for (const p of state.pieces) {
    if (p.team !== team || p.node === DONE) continue;
    const k = p.node === HOME ? "home" : p.node;
    if (seen.has(k)) continue;
    seen.add(k);
    const members = p.node === HOME ? [p] : state.pieces.filter((q) => q.team === team && q.node === p.node);
    out.push({ key: k, node: p.node, prev: p.prev, members: members.map((q) => q.n), size: members.length });
  }
  return out;
}

// 열쇠로 무리 찾기. "home:N"은 대기 중인 N번 말 하나
export function groupFor(state, key) {
  const m = /^home:(\d+)$/.exec(String(key));
  if (m) { const p = state.pieces.find((q) => q.team === state.turn && q.n === Number(m[1]) && q.node === HOME); return p ? { key, node: HOME, prev: null, members: [p.n], size: 1 } : undefined; }
  return groups(state).find((x) => x.key === key);
}
// 결과 하나로 한 무리가 갈 수 있는 곳들
export function options(state, resultId, groupKey) {
  const r = state.results.find((x) => x.id === resultId);
  const g = groupFor(state, groupKey);
  if (!r || !g) return [];
  return routesFor(g.node, g.prev, r.steps, state.finish).map((rt, i) => ({ ...rt, index: i, captures: rt.finish ? [] : opponentsAt(state, rt.dest) }));
}
// 뒤로 한 칸: 지금 자리와 들어온 자리로 앞 자리를 정한다. 돌려주는 것: [간 자리, 그 자리의 '들어온 자리']
export function backStep(cur, prev) {
  const before = (x) => { // x 자리에 '들어온 자리'(앞으로 갈 때 곧은 길이 맞게)
    if (x === "o0") return "o19";
    if (x[0] === "o") return `o${Number(x.slice(1)) - 1}`;
    return { a1: "o5", a2: "a1", b1: "o10", b2: "b1", c1: "C", c2: "c1", d1: "C", d2: "d1" }[x];
  };
  let to;
  if (cur === "o0") to = "o19";
  else if (cur === "o15" && prev === "c2") to = "c2";
  else if (cur[0] === "o") to = `o${Number(cur.slice(1)) - 1}`;
  else if (cur === "C") to = prev === "b2" ? "b2" : "a2";
  else to = { a1: "o5", a2: "a1", b1: "o10", b2: "b1", c1: "C", c2: "c1", d1: "C", d2: "d1" }[cur];
  // 방으로 물러나면: 찌모 쪽(c1)에서 왔으면 모 쪽으로 들어온 셈(다시 고를 수 있음), 참먹이 쪽(d1)에서 왔으면 곧게 참먹이 쪽
  const toPrev = to === "C" ? (cur === "c1" ? "a2" : "b2") : before(to);
  return [to, toPrev];
}
// 한 무리의 길들: 앞으로는 말판 길, 뒤로(빽도)는 한 칸, 참먹이에 선 말은 앞으로 움직이면 완주
function routesFor(node, prev, steps, finish = "reach") {
  if (steps < 0) {
    if (node === HOME) return [];
    const [to, toPrev] = backStep(node, prev);
    return [{ path: [to], dest: to, prev: toPrev, finish: false, label: "뒤로" }];
  }
  if (node === "o0") return [{ path: [], dest: DONE, prev: "o0", finish: true, label: "" }];
  return finish === "pass" ? routesPass(node, prev, steps) : routes(node, prev, steps);
}
// 261214_0713: 지나가야 완주 — 참먹이에 딱 멈추면 그 자리에 서고(잡힐 수 있음), 참먹이를 지나 더 갈 걸음이 남으면 완주.
//   참먹이에 선 말은 다음에 앞으로 움직이면 바로 완주(routesFor 위쪽).
function routesPass(cur, prev, steps) {
  const out = [];
  for (const first of firstSteps(cur, prev)) {
    const path = [first.to];
    let p = cur === HOME ? null : cur, c = first.to;
    while (path.length < steps && c !== "o0") { const nx = straight(c, p); p = c; c = nx; path.push(c); }
    const at0 = c === "o0", finish = at0 && path.length < steps; // 참먹이에 닿고도 걸음이 남으면 지나간 것
    out.push({ path, dest: finish ? DONE : c, prev: path.length > 1 ? path[path.length - 2] : cur, finish, label: first.label });
  }
  const fin = out.filter((r) => r.finish);
  return fin.length > 1 ? [...out.filter((r) => !r.finish), fin.sort((x, y) => x.path.length - y.path.length)[0]] : out;
}
// 남은 결과를 하나도 쓸 수 없으면 버리고 차례를 넘긴다
const usable = (state, r) => groups(state).some((g) => options(state, r.id, g.key).length > 0);
function settle(state, out) {
  if (state.phase !== "move" || state.results.some((r) => usable(state, r))) return;
  out.discarded = state.results.slice();
  endTurn(state); out.nextTurn = true;
}
export const canUse = usable;
// 261214_0651: 낙 — 윷가락이 멍석 밖으로 나가 그 던지기는 무효. 앞서 보관한 결과(윷·모)는 그대로 쓴다.
//   남은 던지기가 있으면 계속 던지고, 없으면 보관한 결과로 말을 움직이고, 보관한 결과도 없으면 상대 차례.
export function throwNak(state) {
  if (state.phase !== "throw" || state.throwsLeft < 1) throw new Error("지금은 던질 차례가 아님");
  state.throwsLeft -= 1;
  const result = { id: state.nextId++, key: "nak", name: "낙", steps: 0 };
  const out = { result, again: false, discarded: [], nextTurn: false, nak: true };
  if (state.throwsLeft > 0) return out;
  if (!state.results.length) { endTurn(state); out.nextTurn = true; return out; }
  state.phase = "move";
  settle(state, out);
  return out;
}
const opponentsAt = (state, node) => state.pieces.filter((p) => p.team !== state.turn && p.node === node).map((p) => ({ team: p.team, n: p.n }));

// 말 움직이기. 돌려주는 것: { path, members, stacked, captured, finished, extra, winner }
export function move(state, resultId, groupKey, routeIndex = 0) {
  if (state.phase !== "move") throw new Error("지금은 말을 움직일 차례가 아님");
  const opts = options(state, resultId, groupKey);
  const rt = opts[routeIndex];
  if (!rt) throw new Error("갈 수 없는 길");
  const g = groupFor(state, groupKey);
  state.results = state.results.filter((x) => x.id !== resultId); // 쓴 결과는 다시 못 쓴다
  const movers = state.pieces.filter((p) => p.team === state.turn && g.members.includes(p.n));
  const stacked = rt.finish ? 0 : state.pieces.filter((p) => p.team === state.turn && p.node === rt.dest && !movers.includes(p)).length;
  const captured = [];
  if (!rt.finish) for (const p of state.pieces) if (p.team !== state.turn && p.node === rt.dest) { captured.push({ team: p.team, n: p.n }); p.node = HOME; p.prev = null; }
  for (const p of movers) { p.node = rt.dest; p.prev = rt.finish ? null : rt.prev; }
  if (!rt.finish) for (const p of state.pieces) if (p.team === state.turn && p.node === rt.dest) p.prev = rt.prev; // 업으면 들어온 길을 같이 쓴다
  const extra = captured.length > 0 && state.captureBonus;
  if (extra) state.throwsLeft += 1; // 잡기: 한 번 더(잡은 말 수와 상관없이 한 번)
  const out = { path: rt.path, from: g.node, members: g.members, finished: rt.finish, stacked, captured, extra, winner: null, nextTurn: false, discarded: [] };
  if (state.pieces.filter((p) => p.team === state.turn && p.node === DONE).length === state.size) {
    state.winner = state.turn; state.phase = "over"; out.winner = state.turn;
    return out;
  }
  if (state.throwsLeft > 0) state.phase = "throw";
  else if (state.results.length > 0) { state.phase = "move"; settle(state, out); }
  else { endTurn(state); out.nextTurn = true; }
  return out;
}
function endTurn(state) {
  state.turn = (state.turn + 1) % state.teams.length;
  state.throwsLeft = 1;
  state.results = [];
  state.phase = "throw";
}
export const counts = (state, team) => ({
  home: state.pieces.filter((p) => p.team === team && p.node === HOME).length,
  board: state.pieces.filter((p) => p.team === team && p.node !== HOME && p.node !== DONE).length,
  done: state.pieces.filter((p) => p.team === team && p.node === DONE).length,
});
