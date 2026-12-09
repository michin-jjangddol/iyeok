// 261209_1230 LAUDE: 원본 261207_1938_rules3d_Laude.js. 여러 단(1·2·3단) — 엘리베이터·반대괘는 지금 있는 단 안에서만 찾는다(JJDD·SHANA).
//   목적지 = stations[지금 단 * 8 + 괘 순번]. 다른 단에 같은 가로 자리의 팔괘가 있어도 그 단으로 가지 않는다(단 사이 특수 이동은 없음).
//   예: 2단 곤에서 노양 → 2단 간, 2단 곤에서 노음 → 2단 건. 1단은 지금까지와 같다.
// 261207_1938 LAUDE: 8괘 게임(3D)만의 팔괘 칸 엘리베이터 규칙(JJDD 구상, SHANA 정리). 2D 규칙 모듈(../261130_0649_rules_Laude.js)은 그대로 두고 감싼다.
//   팔괘 칸에서 한 번 더 던질 때만: 노양 = 같은 가로 위치(x·y)의 위쪽 팔괘로 상승, 노음 = 아래쪽 팔괘로 하강.
//   그 방향에 팔괘가 없으면 세 효를 모두 뒤집은 반대괘로 순간이동. (반대 규칙이면 음양을 바꿔 읽은 결과(act)로 정한다.)
//   이 경우에 한해 2D 의 '노양 = 바로 반대괘', '노음 = 상대 말 3칸 뒤로'를 대신한다. 소양·소음과 평소 이동은 2D 규칙 그대로.
//   엘리베이터로 다른 팔괘에 닿아도 또 던지지 않는다(한 번 더 던지기는 한 번뿐). 잡기는 2D 와 같은 방식.
import { CODE, ORDER, SWAP, coinsToResult, sideInfo, play as play2d } from "../261130_0649_rules_Laude.js";
import { STATION_XYZ } from "./261209_1230_stair_Laude.js"; // 한 묶음 안의 상대 자리(단마다 같다)

// 세 효를 모두 뒤집은 반대괘(괘 코드로 — 순번·경로 거리로 찾지 않는다)
const BY_CODE = Object.fromEntries(Object.entries(CODE).map(([k, c]) => [c, k]));
export const oppositeOf = (k) => BY_CODE[[...CODE[k]].map((b) => (b === "1" ? "0" : "1")).join("")];
// 같은 가로 위치(x·y)에서 z 만 다른 팔괘 중 가장 가까운 위(+1)·아래(-1)
export function verticalOf(k, dir) {
  const [x, y, z] = STATION_XYZ[k];
  const c = ORDER.filter((o) => STATION_XYZ[o][0] === x && STATION_XYZ[o][1] === y && (STATION_XYZ[o][2] - z) * dir > 0);
  c.sort((a, b) => Math.abs(STATION_XYZ[a][2] - z) - Math.abs(STATION_XYZ[b][2] - z));
  return c[0] ?? null;
}
// 노양(up) · 노음(down) → { to, kind: "up" | "down" | "opposite" }
export function liftTarget(k, act) {
  const dir = act === "oldYang" ? 1 : -1, v = verticalOf(k, dir);
  return v ? { to: v, kind: dir > 0 ? "up" : "down" } : { to: oppositeOf(k), kind: "opposite" };
}

export function play(state, coins) {
  if (state.winner !== null) return [];
  const result = coinsToResult(coins), act = state.rule === "flip" ? SWAP[result] : result;
  const b = state.board, me = state.players[state.turn], cell = b.cells[me.pos], here = cell?.station;
  if (!(state.phase === "bonus" && here && (act === "oldYang" || act === "oldYin"))) return play2d(state, coins);
  const ev = [{ type: "throw", who: state.turn, coins, result, act, phase: state.phase }];
  me.throws++;
  const { to, kind } = liftTarget(here, act), from = me.pos, toPos = b.stations[(cell.level ?? 0) * 8 + ORDER.indexOf(to)]; // 261209_1230: 같은 단 안에서
  me.pos = toPos;
  ev.push({ type: "lift", who: state.turn, kind, from, to: toPos, fromSt: here, toSt: to, act, level: cell.level ?? 0 });
  if (state.capture) for (const [i, o] of state.players.entries()) { // 잡기(2D 와 같은 방식)
    const start = sideInfo(o.side, b).start;
    if (i !== state.turn && o.pos === me.pos && o.pos !== start) { ev.push({ type: "capture", who: state.turn, victim: i, from: o.pos, to: start }); o.pos = start; }
  }
  state.phase = "normal"; // 엘리베이터 뒤에는 또 던지지 않는다
  state.turn = (state.turn + 1) % state.players.length;
  return ev;
}
