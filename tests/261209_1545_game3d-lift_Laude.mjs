// 261209_1545 LAUDE: 원본 261209_1530_game3d-lift_Laude.mjs. 화면 스크립트 261209_1545(단마다 구 더 작게·색).
// 261209_1530 LAUDE: 원본 261209_1230_game3d-lift_Laude.mjs. 화면 스크립트 261209_1530(단마다 투명 구).
// 261209_1230 LAUDE: 원본 261208_1250_game3d-lift_Laude.mjs. 화면 스크립트·계단 말판·3D 규칙·언어 사전 261209_1230(단 수 1·2·3단).
// 261208_1250 LAUDE: 원본 261208_1240_game3d-lift_Laude.mjs. 화면 스크립트·언어 사전 261208_1250(혼자는 왼쪽).
// 261208_1240 LAUDE: 원본 261208_1230_game3d-lift_Laude.mjs. 화면 스크립트·언어 사전 261208_1240(던지기 단추 자리).
// 261208_1230 LAUDE: 원본 261208_1212_game3d-lift_Laude.mjs. 화면 스크립트·언어 사전 261208_1230(말판 길이).
// 261208_1212 LAUDE: 원본 261208_1206_game3d-lift_Laude.mjs. 언어 사전 261208_1212(아이소 → 등각도).
// 261208_1206 LAUDE: 원본 261208_1100_game3d-lift_Laude.mjs. 화면 스크립트 261208_1206(보기 방향·원근), 언어 사전 261208_1206.
// 261208_1100 LAUDE: 원본 261208_1050_game3d-lift_Laude.mjs. 화면 스크립트 261208_1100(좌표축·구슬설명 처음엔 꺼짐).
// 261208_1050 LAUDE: 원본 261208_1040_game3d-lift_Laude.mjs. 화면 스크립트 261208_1050(팔괘 이름표 지움).
// 261208_1040 LAUDE: 원본 261208_1030_game3d-lift_Laude.mjs. 화면 스크립트 261208_1040(구슬설명 켜면 팔괘 이름표 숨김).
// 261208_1030 LAUDE: 원본 261208_1020_game3d-lift_Laude.mjs. 화면 스크립트 261208_1030(사이 칸 둥근 접시).
// 261208_1020 LAUDE: 원본 261208_1010_game3d-lift_Laude.mjs. 화면 스크립트 261208_1020(빈 요강 깊이 0.09).
// 261208_1010 LAUDE: 원본 261208_1000_game3d-lift_Laude.mjs. 화면 스크립트 261208_1010(빈 요강 깊이 0.043).
// 261208_1000 LAUDE: 원본 261208_0950_game3d-lift_Laude.mjs. 화면 스크립트 261208_1000(빈 요강 깊이 0.13).
// 261208_0950 LAUDE: 원본 261208_0940_game3d-lift_Laude.mjs. 화면 스크립트 261208_0950(팔괘 빈 요강).
// 261208_0940 LAUDE: 원본 261208_0920_game3d-lift_Laude.mjs. 화면 스크립트 261208_0940.
// 261208_0920 LAUDE: 원본 261208_0900_game3d-lift_Laude.mjs. 화면 스크립트 261208_0920(요강 구슬 네 방향 글씨 · 구슬설명), 언어 사전 261208_0920.
// 261207_2031 LAUDE: 원본 261207_1938_game3d-lift_Laude.mjs. 화면 스크립트 261207_2031(엘리베이터 캡슐).
// 261207_1938 LAUDE: 8괘 게임(3D) 팔괘 엘리베이터 — 8괘 × 노양·노음 16가지, 수직 이동(x·y 유지), 반대괘(세 효 뒤집기), 한 번 더는 한 번뿐, 잡기·차례, 반대 규칙, 2D 규칙 그대로.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const L = await import(new URL("game/eight/3d/261209_1230_rules3d_Laude.js", R));
const St = await import(new URL("game/eight/3d/261208_0715_stair_Laude.js", R));
const Ru = await import(new URL("game/eight/261130_0649_rules_Laude.js", R));
const B = St.makeStairBoard();
const N = { kun: "곤", zhen: "진", kan: "감", dui: "태", gen: "간", li: "리", xun: "손", qian: "건" }, K = { up: "상승", down: "하강", opposite: "반대괘" };
const WANT = { 곤: ["간 상승", "건 반대괘"], 진: ["리 상승", "손 반대괘"], 감: ["손 상승", "리 반대괘"], 태: ["건 상승", "간 반대괘"], 간: ["태 반대괘", "곤 하강"], 리: ["감 반대괘", "진 하강"], 손: ["진 반대괘", "감 하강"], 건: ["곤 반대괘", "태 하강"] };
for (const k of Object.keys(N)) {
  const a = L.liftTarget(k, "oldYang"), b = L.liftTarget(k, "oldYin");
  assert.deepEqual([`${N[a.to]} ${K[a.kind]}`, `${N[b.to]} ${K[b.kind]}`], WANT[N[k]], `${N[k]}: 표대로`);
  for (const t of [a, b]) {
    const p = St.STATION_XYZ[k], q = St.STATION_XYZ[t.to];
    if (t.kind !== "opposite") { assert.equal(p[0], q[0]); assert.equal(p[1], q[1]); assert.equal(Math.abs(q[2] - p[2]), 4, "수직 쌍은 높이 차 4"); assert.ok((q[2] - p[2]) * (t.kind === "up" ? 1 : -1) > 0); }
    else assert.equal([...Ru.CODE[k]].map((c, i) => c !== Ru.CODE[t.to][i]).filter(Boolean).length, 3, "반대괘 = 세 효 모두 뒤집기");
  }
}
const H = true, T = false, YY = [H, T, T], YI = [H, H, T], OY = [H, H, H], OI = [T, T, T];
const game = (ps, opts = {}) => { const st = Ru.newGame({ players: ps, capture: true, rule: "iyeok", ...opts }); st.board = B; for (const p of st.players) p.pos = Ru.sideInfo(p.side, B).start; return st; };
const at = (k) => B.stations[Ru.ORDER.indexOf(k)];
// 16가지를 실제 진행으로: 팔괘 칸에서 한 번 더(bonus) → 노양·노음
for (const k of Object.keys(N)) for (const [coins, act] of [[OY, "oldYang"], [OI, "oldYin"]]) {
  const s = game([{ name: "a", side: "earth" }, { name: "b", side: "heaven" }]);
  s.players[0].pos = at(k); s.phase = "bonus"; s.players[1].pos = 46;
  const ev = L.play(s, coins), t = L.liftTarget(k, act);
  assert.equal(s.players[0].pos, at(t.to), `${N[k]} ${act}`);
  assert.ok(ev.some((e) => e.type === "lift" && e.kind === t.kind && e.toSt === t.to));
  assert.equal(s.phase, "normal", "한 번 더는 한 번뿐(엘리베이터 뒤 또 던지지 않음)"); assert.equal(s.turn, 1, "차례 넘김");
  assert.ok(!ev.some((e) => e.type === "push"), "상대 밀기 대신 엘리베이터");
}
// 평소(팔괘 칸이 아닌 곳·한 번 더가 아닐 때)는 2D 규칙 그대로: 노양 3칸, 노음 뒤로 3칸
{ const s = game([{ name: "a", side: "earth" }]); s.players[0].pos = 7; L.play(s, OY); assert.equal(s.players[0].pos, 10); s.phase = "normal"; s.players[0].pos = 7; L.play(s, OI); assert.equal(s.players[0].pos, 4); }
// 팔괘 칸에서 한 번 더의 소양·소음은 2D 그대로
{ const s = game([{ name: "a", side: "earth" }]); s.players[0].pos = at("zhen"); s.phase = "bonus"; L.play(s, YI); assert.equal(s.players[0].pos, at("zhen") + 2); assert.equal(s.phase, "normal"); }
// 평소 이동으로 팔괘 칸에 멈추면 한 번 더(2D 그대로)
{ const s = game([{ name: "a", side: "earth" }]); s.players[0].pos = at("zhen") - 2; L.play(s, YI); assert.equal(s.players[0].pos, at("zhen")); assert.equal(s.phase, "bonus"); }
// 잡기: 엘리베이터로 상대가 있는 팔괘에 내리면 상대는 출발점으로
{ const s = game([{ name: "a", side: "earth" }, { name: "b", side: "heaven" }]); s.players[0].pos = at("kun"); s.phase = "bonus"; s.players[1].pos = at("gen");
  const ev = L.play(s, OY); assert.equal(s.players[0].pos, at("gen")); assert.equal(s.players[1].pos, 46, "잡힌 말은 출발점"); assert.ok(ev.some((e) => e.type === "capture")); }
// 반대 규칙: 동전 노음 = 노양처럼(위로)
{ const s = game([{ name: "a", side: "earth" }], { rule: "flip" }); s.players[0].pos = at("kun"); s.phase = "bonus"; L.play(s, OI); assert.equal(s.players[0].pos, at("gen"), "반대 규칙: 노음 → 위로"); }
// 화면 연결
const page = read("game/eight/3d/index.html"), js = read("game/eight/3d/261209_1545_game3d_Laude.js");
assert.ok(js.includes('import { play } from "./261209_1230_rules3d_Laude.js";') && !/import \{[^}]*\bplay\b[^}]*\} from "\.\.\/261130_0649_rules_Laude\.js"/.test(js), "3D 규칙으로 진행");
assert.ok(page.includes('<b data-rt="oyb">위쪽 팔괘로 상승!(없으면 반대괘)</b>') && page.includes('<b data-rt="oib">아래쪽 팔괘로 하강!(없으면 반대괘)</b>') && page.includes("팔괘 엘리베이터"), "설명표");
const msg = Function("NAMES", js.slice(js.indexOf("const ro = "), js.indexOf("\n}\n", js.indexOf("export function liftMessage")) + 3).replace("export ", "") + "return liftMessage;")({ gen: ["간"], kun: ["곤"], qian: ["건"], dui: ["태"], li: ["리"] });
assert.equal(msg({ kind: "up", toSt: "gen" }), "노양 — 간으로 상승!"); assert.equal(msg({ kind: "down", toSt: "kun" }), "노음 — 곤으로 하강!");
assert.equal(msg({ kind: "opposite", act: "oldYin", toSt: "qian" }), "아래쪽 팔괘가 없어 반대괘 건으로 이동!"); assert.equal(msg({ kind: "up", toSt: "li" }), "노양 — 리로 상승!");
assert.ok(read("game/eight/index.html").includes("261130_0649_game_Laude.js"), "2D 게임 그대로");
console.log("game3d lift ok");
