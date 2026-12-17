// 261217_1827 LAUDE: 원본 261209_1545_game3d_Laude.mjs. 언어 사전 새 판(261217_1827)을 보게만 바꿈.
// 261209_1545 LAUDE: 원본 261209_1530_game3d_Laude.mjs. 화면 스크립트 261209_1545(단마다 구 더 작게·색).
// 261209_1530 LAUDE: 원본 261209_1230_game3d_Laude.mjs. 화면 스크립트 261209_1530(단마다 투명 구).
// 261209_1230 LAUDE: 원본 261208_1250_game3d_Laude.mjs. 화면 스크립트·계단 말판·3D 규칙·언어 사전 261209_1230(단 수 1·2·3단).
// 261208_1250 LAUDE: 원본 261208_1240_game3d_Laude.mjs. 화면 스크립트·언어 사전 261208_1250(혼자는 왼쪽).
// 261208_1240 LAUDE: 원본 261208_1230_game3d_Laude.mjs. 화면 스크립트·언어 사전 261208_1240(던지기 단추 자리).
// 261208_1230 LAUDE: 원본 261208_1212_game3d_Laude.mjs. 화면 스크립트·언어 사전 261208_1230(말판 길이).
// 261208_1212 LAUDE: 원본 261208_1206_game3d_Laude.mjs. 언어 사전 261208_1212(아이소 → 등각도).
// 261208_1206 LAUDE: 원본 261208_1100_game3d_Laude.mjs. 화면 스크립트 261208_1206(보기 방향·원근), 언어 사전 261208_1206.
// 261208_1100 LAUDE: 원본 261208_1050_game3d_Laude.mjs. 화면 스크립트 261208_1100(좌표축·구슬설명 처음엔 꺼짐).
// 261208_1050 LAUDE: 원본 261208_1040_game3d_Laude.mjs. 화면 스크립트 261208_1050(팔괘 이름표 지움).
// 261208_1040 LAUDE: 원본 261208_1030_game3d_Laude.mjs. 화면 스크립트 261208_1040(구슬설명 켜면 팔괘 이름표 숨김).
// 261208_1030 LAUDE: 원본 261208_1020_game3d_Laude.mjs. 화면 스크립트 261208_1030(사이 칸 둥근 접시).
// 261208_1020 LAUDE: 원본 261208_1010_game3d_Laude.mjs. 화면 스크립트 261208_1020(빈 요강 깊이 0.09).
// 261208_1010 LAUDE: 원본 261208_1000_game3d_Laude.mjs. 화면 스크립트 261208_1010(빈 요강 깊이 0.043).
// 261208_1000 LAUDE: 원본 261208_0950_game3d_Laude.mjs. 화면 스크립트 261208_1000(빈 요강 깊이 0.13).
// 261208_0950 LAUDE: 원본 261208_0940_game3d_Laude.mjs. 화면 스크립트 261208_0950(팔괘 빈 요강).
// 261208_0940 LAUDE: 원본 261208_0920_game3d_Laude.mjs. 화면 스크립트 261208_0940(팔괘 파스텔 요강 구슬), 언어 사전 261208_0920 그대로.
// 261208_0920 LAUDE: 원본 261208_0900_game3d_Laude.mjs. 화면 스크립트 261208_0920(요강 구슬 네 방향 글씨 · 구슬설명), 언어 사전 261208_0920.
// 261207_2031 LAUDE: 원본 261207_1938_game3d_Laude.mjs. 화면 스크립트 261207_2031(엘리베이터 캡슐).
// 261207_1938 LAUDE: 원본 261207_1901_game3d_Laude.mjs. 화면 스크립트 261207_1938.
// 261207_1901 LAUDE: 원본 261207_1853_game3d_Laude.mjs. 말 = 입체 구슬.
// 261207_1853 LAUDE: 원본 261207_1843_game3d_Laude.mjs. 팔괘만 보조선, 세 좌표축.
// 261207_1843 LAUDE: 원본 261207_1246_game3d_Laude.mjs. 계단(수평 디딤판)·투명 구.
// 261207_1246 LAUDE: 8괘 게임(3D) — 계단 말판(팔괘 좌표·높이, 구간별 가운데 칸, 42칸·41번 이동, 높이 +1, 교차 구간), 2D 규칙 모듈과의 연결.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const St = await import(new URL("game/eight/3d/261207_1843_stair_Laude.js", R));
const Ru = await import(new URL("game/eight/261130_0649_rules_Laude.js", R));
const B = St.makeStairBoard();
// 팔괘 좌표(x 지 · y 인 · z 천)
const WANT = { kun: [-4, -4, -4], zhen: [4, -4, -3], kan: [-4, 4, -2], dui: [4, 4, -1], gen: [-4, -4, 0], li: [4, -4, 1], xun: [-4, 4, 2], qian: [4, 4, 3] };
assert.deepEqual(St.STATION_XYZ, WANT, "팔괘 좌표");
assert.deepEqual(B.stations.map((p) => B.cells[p].station), Ru.ORDER, "곤 → 진 → 감 → 태 → 간 → 리 → 손 → 건");
for (const p of B.stations) assert.deepEqual(B.cells[p].xyz, WANT[B.cells[p].station]);
// 칸 수
assert.equal(B.cells.length, 42, "42칸"); assert.equal(B.N, 41, "곤에서 건까지 41번 이동");
const mids = B.stations.slice(1).map((p, k) => p - B.stations[k] - 1);
assert.deepEqual(mids, [4, 6, 4, 6, 4, 6, 4], "구간별 가운데 칸(양 끝 팔괘 제외)");
assert.equal(mids.reduce((t, v) => t + v, 0), 34, "가운데 34칸");
// 높이: 구간마다 정확히 +1, 칸마다 올라가기만(역행 없음), 가운데 칸은 진행률대로 고르게
B.stations.slice(1).forEach((p, k) => {
  const a = B.stations[k], za = B.cells[a].xyz[2], zb = B.cells[p].xyz[2];
  assert.equal(zb - za, 1, "구간 높이 +1");
  for (let i = a + 1; i < p; i++) assert.ok(Math.abs(B.cells[i].xyz[2] - (za + (i - a) / (p - a))) < 1e-9, "고른 높이");
});
for (let i = 1; i < 42; i++) assert.ok(B.cells[i].xyz[2] > B.cells[i - 1].xyz[2], "역행 없이 상승");
// 곡선은 바깥(곤→진 y 음수 쪽 · 감→태 y 양수 쪽)으로 휘고, 대각선은 곧다
const segCells = (k) => B.cells.slice(B.stations[k] + 1, B.stations[k + 1]);
for (const [k, side] of [[0, -1], [2, 1], [4, -1], [6, 1]]) for (const c of segCells(k)) assert.ok(side * c.xyz[1] > 4, `곡선 ${k} 바깥으로`);
for (const k of [1, 3, 5]) for (const c of segCells(k)) assert.ok(Math.abs(Math.abs(c.xyz[0]) - Math.abs(c.xyz[1])) < 1e-9, `대각선 ${k}`);
// 곡선의 가운데 칸은 경로 길이를 따라 고르게(이웃 칸 사이 가로 거리가 거의 같다)
for (const k of [0, 2, 4, 6]) {
  const pts = B.cells.slice(B.stations[k], B.stations[k + 1] + 1).map((c) => c.xyz), d = pts.slice(1).map((v, i) => Math.hypot(v[0] - pts[i][0], v[1] - pts[i][1]));
  assert.ok(Math.max(...d) - Math.min(...d) < 0.08, `곡선 ${k} 칸 간격 고름`);
}
// 교차하는 대각선(진→감 · 태→간 · 리→손)은 가로에서 겹쳐도 높이가 다르고, 이어지는 칸은 이웃 번호뿐(갈림길 없음)
for (let i = 0; i < 42; i++) for (let j = i + 2; j < 42; j++) {
  const a = B.cells[i].xyz, b = B.cells[j].xyz;
  assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 0.3, "다른 칸이 한 자리에 겹치지 않음");
}
// 규칙 모듈 연결: 출발·도착 인, 반대괘, 점프·밀기·잡기·되돌아오기·승리
const sides = { earth: Ru.sideInfo("earth", B), heaven: Ru.sideInfo("heaven", B) };
assert.deepEqual(sides.earth, { start: -1, dir: 1, goal: 42 }); assert.deepEqual(sides.heaven, { start: 42, dir: -1, goal: -1 });
const opp = Object.fromEntries(B.stations.map((p) => [B.cells[p].station, B.cells[Ru.oppositeStation(B, p)].station]));
assert.deepEqual(opp, { kun: "qian", zhen: "xun", kan: "li", dui: "gen", gen: "dui", li: "kan", xun: "zhen", qian: "kun" }, "건↔곤 · 태↔간 · 리↔감 · 진↔손");
const game = (ps, opts = {}) => { const st = Ru.newGame({ players: ps, capture: true, rule: "iyeok", ...opts }); st.board = B; for (const p of st.players) p.pos = Ru.sideInfo(p.side, B).start; return st; };
const H = true, T = false, YY = [H, T, T], YI = [H, H, T], OY = [H, H, H], OI = [T, T, T];
{ // 진(5)에 멈춰 한 번 더 → 노양 = 손(36)으로 점프
  const s = game([{ name: "a", side: "earth" }]); s.players[0].pos = 3;
  Ru.play(s, YI); assert.equal(s.players[0].pos, 5); assert.equal(s.phase, "bonus");
  const ev = Ru.play(s, OY); assert.equal(s.players[0].pos, 36, "진 → 손 점프"); assert.ok(ev.some((e) => e.type === "door" && e.good));
}
{ // 하늘 쪽: 출발 42, 앞으로 = 번호가 줄어듦. 손(36)에서 노양 → 진(5) — 앞으로라 인생역전
  const s = game([{ name: "b", side: "heaven" }]); s.players[0].pos = 37;
  Ru.play(s, YY); assert.equal(s.players[0].pos, 36); const ev = Ru.play(s, OY); assert.equal(s.players[0].pos, 5); assert.ok(ev.some((e) => e.type === "door" && e.good));
}
{ // 노음 한 번 더 = 상대 3칸 뒤로, 잡기, 되돌아오기, 승리
  const s = game([{ name: "a", side: "earth" }, { name: "b", side: "heaven" }]);
  s.players[0].pos = 10; s.players[1].pos = 20; Ru.play(s, YI); assert.equal(s.players[0].pos, 12); Ru.play(s, OI); assert.equal(s.players[1].pos, 23, "상대 3칸 뒤로(하늘 쪽은 번호 +3)");
  s.turn = 0; s.players[0].pos = 21; s.players[1].pos = 22; Ru.play(s, YY); assert.equal(s.players[1].pos, 42, "잡힌 말은 출발점으로");
  s.turn = 0; s.players[0].pos = 41; s.phase = "normal"; Ru.play(s, YI); assert.equal(s.players[0].pos, 41, "인 찍고 넘친 만큼 되돌아옴");
  s.turn = 0; s.phase = "normal"; s.players[0].pos = 41; Ru.play(s, YY); assert.equal(s.players[0].pos, 42); assert.equal(s.winner, 0, "도착 = 승리");
}
// 화면 연결
const page = read("game/eight/3d/index.html"), js = read("game/eight/3d/261209_1545_game3d_Laude.js"), home = read("index.html"), g2 = read("game/eight/index.html");
assert.ok(js.includes('from "../261130_0649_rules_Laude.js"') && js.includes("st.board = BOARD"), "2D 규칙 모듈 그대로, 말판만 바꿈(엘리베이터만 3D 규칙)");
assert.ok(js.includes("if (busy || !state || state.winner !== null) return;"), "연속 입력 막기");
assert.ok(js.includes('from "../../../assets/261201_0736_view-gestures_Laude.js"'), "공용 3D 조작");
const iCanvas = page.indexOf('id="g3d"'), iTurn = page.indexOf('id="game-turn"'), iThrow = page.indexOf('id="game-throw"'), iRes = page.indexOf('id="game-result"');
assert.ok(iCanvas < iThrow && iThrow < iTurn && iTurn < iRes, "차례·동전·결과는 그림 바로 아래(261208_1250: 처음 단추는 왼쪽 자리)");
assert.ok(page.includes('name="len"') && page.includes('name="levels"'), "3D는 길이 고르기(261208_1230)와 단 고르기(261209_1230)");
assert.ok(/<a href="game\/eight\/"[^>]*>8괘 게임하기\(2D\) →<\/a><a href="game\/eight\/3d\/"[^>]*>8괘 게임하기\(3D\) →<\/a>/.test(home), "홈 괘 게임 카드");
assert.ok(g2.includes('<a href="3d/">3D 계단 말판으로 하기 →</a>') && page.includes('<a href="../">2D 말판으로 하기 →</a>'), "2D ↔ 3D");
// 261207_1843: 계단(수평 디딤판)·투명 구
const Old = await import(new URL("game/eight/3d/261207_1246_stair_Laude.js", R));
assert.deepEqual(B.cells.map((c) => c.xyz), Old.makeStairBoard().cells.map((c) => c.xyz), "말판 좌표는 그대로");
B.stations.slice(1).forEach((p, k) => { const a = B.stations[k], n = p - a; for (let i = a + 1; i <= p; i++) assert.ok(Math.abs(B.cells[i].xyz[2] - B.cells[i - 1].xyz[2] - 1 / n) < 1e-9, `한 칸에 1/${n}`); });
for (let p = -1; p <= B.N + 1; p++) {
  const t = St.treadOf(B, p);
  assert.ok(t.top.every((v) => v[2] === t.top[0][2]) && t.top[0][2] === St.xyzOf(B, p)[2], "디딤판 윗면 수평, 칸 높이 그대로");
  assert.ok(t.bottom.every((v, i) => Math.abs(t.top[i][2] - v[2] - t.th) < 1e-12) && t.th > 0, "두께");
}
const sp = St.boundingSphere(B);
for (let p = -1; p <= B.N + 1; p++) for (const v of [...St.treadOf(B, p).top, ...St.treadOf(B, p).bottom]) assert.ok(Math.hypot(v[0] - sp.c[0], v[1] - sp.c[1], v[2] - sp.c[2]) < sp.r, "투명 구가 말판 전체를 감쌈");
assert.ok(js.includes('data-view') && page.includes('data-view="sphere" aria-pressed="true">투명 구</button>'), "투명 구 켜기·끄기");
assert.ok(!js.includes("BOARD.curve.filter"), "매끈한 경사 띠 없음");
assert.ok(page.includes('src="261209_1545_game3d_Laude.js"'), "새 화면 스크립트");
// 261207_1853: 수직 보조선은 팔괘 여덟 곳만, 세 좌표축(천인지 약속, 원점, 구 안)
assert.ok(js.includes("for (const pos of BOARD.stations) { // 261207_1853: 수직 보조선은 팔괘 여덟 곳만") && !js.includes("for (let pos = 0; pos <= BOARD.N; pos++) {\n    const c = BOARD.cells[pos], a = P(c.xyz), b = P([c.xyz[0], c.xyz[1], FLOOR]);"), "보조선 팔괘만");
const axBlock = js.slice(js.indexOf("const AXES = ["), js.indexOf("];", js.indexOf("const AXES = [")) + 2);
const AXES = Function(`${axBlock}; return AXES;`)();
assert.deepEqual(AXES.map((a) => [a.name, a.pos, a.neg]), [["지", "앞", "뒤"], ["인", "왼쪽", "오른쪽"], ["천", "위", "아래"]], "x 지 · y 인 · z 천");
const cji = read("cheonjiin/cheoninji/261203_1205_cheoninji_Laude.js"), cjiAx = Function(`${cji.slice(cji.indexOf("export const AXIS = ["), cji.indexOf("];", cji.indexOf("export const AXIS = [")) + 2).replace("export ", "")}; return AXIS;`)();
assert.deepEqual(AXES.map((a) => [a.name, a.pos, a.neg, a.color]), cjiAx.map((a) => [a.name, a.pos, a.neg, a.color]), "천인지 축 이름·방향·색 그대로");
assert.ok(js.includes("const e = [0, 0, 0]; e[k] = AXIS_LEN; const n = [0, 0, 0]; n[k] = -AXIS_LEN;") && js.includes("const O = P([0, 0, 0])"), "원점 (0,0,0)에서 양쪽으로");
const lenLine = js.slice(js.indexOf("export function axisLen"), js.indexOf("\n", js.indexOf("export function axisLen"))); // 261209_1230: 말판마다 재는 함수
const axisLen = Function(`${lenLine.replace("export ", "").replace(/ \/\/ .*$/, "")}; return axisLen;`)(), AXIS_LEN = axisLen(sp);
for (let k = 0; k < 3; k++) for (const sg of [1, -1]) { const v = [0, 0, 0]; v[k] = sg * AXIS_LEN * 1.07; assert.ok(Math.hypot(v[0] - sp.c[0], v[1] - sp.c[1], v[2] - sp.c[2]) < sp.r, "축 끝·이름이 구 안"); }
assert.ok(AXIS_LEN > 6, "축이 충분히 길다");
assert.ok(page.includes('data-view="axes" aria-pressed="false">좌표축</button>'), "좌표축 켜기·끄기");
// 261207_1901: 말 = 입체 구슬(1번 주황 · 2번 파랑), 디딤판 윗면 + 반지름, 디딤판보다 작게
assert.ok(js.includes('const PLAYER = { 1: "#e8843c", 2: "#5b9bd5" };'), "1번 주황 · 2번 파랑");
const BALL_R = Number(js.match(/export const BALL_R = ([\d.]+);/)[1]);
assert.ok(BALL_R * 2 < St.TREAD.stone.wid && BALL_R > 0.2, "구슬은 디딤판보다 작게");
assert.ok(js.includes("const c = [cell[0] + (v[0] / vl) * off, cell[1] + (v[1] / vl) * off, cell[2] + BALL_R]; // 구슬 가운데"), "가운데 = 디딤판 윗면 + 반지름(파묻히거나 뜨지 않게)");
assert.ok(js.includes("const same = shown.filter") || js.includes("same = shown.filter((q) => q === pos).length > 1 && !hop.has(i)"), "같은 칸이면 나란히");
assert.ok(Math.abs(0.27) + BALL_R <= St.TREAD.stone.wid / 2 + 0.15, "나란히 놓아도 디딤판 위");
assert.ok(js.includes("차례인 말: 빛나는 고리") && js.includes("발판에 닿는 그림자"), "차례 고리 · 그림자");
assert.ok(js.includes("구슬을 감싸는 세로로 긴 반투명 캡슐") && js.includes("const up = lift.dir > 0") || js.includes("up = lift.dir > 0"), "캡슐 · 방향");
assert.ok(js.includes("if (!up) ctx.setLineDash([5, 4]);") && js.includes("움직임 줄이기: 출발 자리에 방향 표시를 잠깐 보인 뒤 바로 도착"), "하강 = 끊어진 외곽 + 화살촉, 움직임 줄이기");
assert.ok(js.includes("trails.push({ from: a, to: b, dir, who });") && (js.match(/arrows = \[\]; trails = \[\];/g) || []).length >= 2, "엘리베이터 자국을 남기고 다음 던지기에서 지움");
console.log("game3d ok");

// 261207_2326: 화살표가 통로·캡슐 가운데 축 위에 있다
assert.ok(js.includes("const R0 = P([x, y, up ? zA : tr.from[2] - 0.34])"), "자국 화살표는 통로 축 위");
assert.ok(js.includes("P([base[0], base[1], cz + (up ? -H : H)])"), "캡슐 화살표는 캡슐 축 위");
console.log("261207_2326 화살표 안쪽 확인 OK");

// 261208_0012: 승리·도착 때 차례 수, 사전에 영어
assert.ok(js.includes('if (state.phase !== "bonus") { const p = state.players[state.turn]; p.turns = (p.turns || 0) + 1; }'), "새 차례만 센다");
assert.ok((js.match(/span\("차례 수"\)/g) || []).length === 2, "도착·승리 모두 차례 수");
const en = JSON.parse(read("assets/i18n/261208_0920_en_Laude.json"));
assert.equal(en.messages["text.dfde87f5"], "Turns", "영어 Turns");
assert.ok(page.includes("261217_1827_language_Laude.js"), "새 사전");
console.log("261208_0012 차례 수 OK");

// 261208_0720: 계단 말판 261208_0715 — 인은 천축 위(곤 −0.5 · 건 +0.5), 인과 곤·건 사이 2칸씩, 가운데 팔괘 길은 그대로
{
  const S2 = await import(new URL("game/eight/3d/261208_0715_stair_Laude.js", R)), B2 = S2.makeStairBoard();
  assert.ok(js.includes('from "./261209_1230_stair_Laude.js"'), "새 계단 말판(261208_1230: 길이 고르기)");
  assert.deepEqual(S2.IN_XYZ, { earth: [0, 0, -4.5], heaven: [0, 0, 3.5] }, "인은 천축 위, 곤보다 0.5 아래 · 건보다 0.5 위");
  assert.equal(S2.LEAD, 2); assert.equal(B2.cells.length, 46, "46칸"); assert.equal(B2.N, 45);
  assert.deepEqual(B2.stations, B.stations.map((p) => p + 2), "팔괘 자리는 2칸씩 뒤로");
  for (let p = 0; p <= B.N; p++) assert.deepEqual(B2.cells[p + 2].xyz, B.cells[p].xyz, "곤 … 건 길은 그대로");
  const z = Array.from({ length: B2.N + 3 }, (_, i) => S2.xyzOf(B2, i - 1)[2]);
  for (let i = 1; i < z.length; i++) assert.ok(z[i] > z[i - 1], "인에서 인까지 올라가기만");
  for (const [a, b] of [[-1, 2], [43, 46]]) { // 인 쪽 칸은 곧은 선 위에 고르게
    const A = S2.xyzOf(B2, a), Bb = S2.xyzOf(B2, b);
    for (let j = 1; j <= 2; j++) { const v = S2.xyzOf(B2, a + j); v.forEach((c, k) => assert.ok(Math.abs(c - (A[k] + (Bb[k] - A[k]) * j / 3)) < 1e-9, "고른 간격")); }
  }
  const d = []; for (let i = -1; i <= B2.N; i++) { const a = S2.xyzOf(B2, i), b = S2.xyzOf(B2, i + 1); d.push(Math.hypot(a[0] - b[0], a[1] - b[1])); }
  assert.ok(Math.min(...d.slice(0, 3)) > 1.6 && Math.max(...d.slice(0, 3)) < 2.2, "인 쪽 칸 간격이 다른 칸과 비슷");
  for (let i = 0; i < 46; i++) for (let j = i + 2; j < 46; j++) { const a = B2.cells[i].xyz, b = B2.cells[j].xyz; assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 0.3, "겹치는 칸 없음"); }
  const sp2 = S2.boundingSphere(B2);
  for (let p = -1; p <= B2.N + 1; p++) for (const v of [...S2.treadOf(B2, p).top, ...S2.treadOf(B2, p).bottom]) assert.ok(Math.hypot(v[0] - sp2.c[0], v[1] - sp2.c[1], v[2] - sp2.c[2]) < sp2.r, "투명 구가 감쌈");
  const g = (ps) => { const st = Ru.newGame({ players: ps, capture: true }); st.board = B2; for (const p of st.players) p.pos = Ru.sideInfo(p.side, B2).start; return st; };
  const s = g([{ name: "a", side: "earth" }, { name: "b", side: "heaven" }]);
  assert.equal(s.players[1].pos, 46, "하늘 쪽 출발 46");
  s.players[0].pos = -1; Ru.play(s, YY); assert.equal(s.players[0].pos, 0, "인 → 첫 칸");
  s.turn = 0; s.phase = "normal"; s.players[0].pos = 43; Ru.play(s, OY); assert.equal(s.players[0].pos, 46); assert.equal(s.winner, 0, "건에서 노양 3칸 = 인 도착");
  assert.ok(page.includes("1단은 짧게 36칸 · 보통 46칸 · 길게 60칸, 2단은 72 · 94 · 124칸, 3단은 108 · 142 · 188칸입니다") /* 261209_1230 */ && page.includes("둘 다 가운데 천축 위에 있습니다.") && page.includes("끝 괘(곤이나 건)에서 인까지는 3칸입니다."), "안내 글");
  const en2 = JSON.parse(read("assets/i18n/261217_1827_en_Laude.json")), ko2 = JSON.parse(read("assets/i18n/261217_1827_ko_Laude.json"));
  for (const k of ["text.76e408b0", "text.b1819b55", "text.751a2273"]) /* 261209_1230: 첫 문단 새 열쇠 */ assert.ok(ko2.messages[k] && en2.messages[k], "영어 안내 " + k);
  console.log("261208_0720 인 천축 · 46칸 OK");
}

// 261208_0745: 인 = 요강 받침, 말이 올라타면 오뚝이(입체 8자), 떠나면 태극
{
  const POT = Function(`${js.match(/export const POT = [^;]+;/)[0].replace("export ", "")} return POT;`)();
  const top = Math.sqrt(POT.r ** 2 - POT.drop ** 2), BR = Number(js.match(/export const BALL_R = ([\d.]+);/)[1]);
  assert.ok(POT.r > BR && top > BR * 1.2, "몸통이 구슬보다 크고 윗면에 구슬이 얹힌다(8자)");
  assert.ok(js.includes("if (isIn) { const first = ") && js.includes("put(Q.z, () => drawPot(t.center, shown.includes(pos), pos < 0 ? METAL.silver : METAL.gold, "), "인은 요강 받침");
  assert.ok(js.includes("else taiji(x, y, z - POT.sink, inner, m.edge);") && js.includes("inner = top - POT.wall"), "비면 안쪽 바닥 = 태극(벽 두께만큼 작게)");
  const S2 = await import(new URL("game/eight/3d/261208_0715_stair_Laude.js", R)), B2 = S2.makeStairBoard(), sp = S2.boundingSphere(B2);
  for (const side of ["earth", "heaven"]) { const [x, y, z] = S2.IN_XYZ[side], lowest = z - POT.drop - POT.r; assert.ok(Math.hypot(x - sp.c[0], y - sp.c[1], lowest - sp.c[2]) < sp.r && lowest > -5.6, "받침이 구 안·바닥 위"); }
  console.log("261208_0745 요강 · 태극 OK");
}

// 261208_0800: 땅 쪽 은요강 · 하늘 쪽 금요강, 태극기 빨강·파랑
assert.ok(js.includes("drawPot(t.center, shown.includes(pos), pos < 0 ? METAL.silver : METAL.gold, "), "땅 쪽 은 · 하늘 쪽 금");
assert.ok(js.includes('export const TAEGUK = { red: "#cd2e3a", blue: "#0047a0" };'), "태극기 색");
assert.ok(js.includes("sparkle(C.x - R * 0.42, C.y - R * 0.2, R * 0.3);"), "반짝(몸통 안)");
assert.ok(!js.includes("taijiBW"), "옛 흑백 태극 없음");
console.log("261208_0800 은·금 요강 OK");

// 261208_0845: 크기는 0815 그대로, 아가리 벽 두께, 천축은 요강·구슬 속에서 감춤
{
  const POT = Function(`${js.match(/export const POT = [^;]+;/)[0].replace("export ", "")} return POT;`)();
  assert.equal(POT.r, 0.56); assert.equal(POT.drop, 0.34, "요강 크기 그대로");
  assert.ok(POT.wall > 0.04 && POT.wall < 0.12 && POT.sink > 0, "벽 두께 · 안쪽 깊이");
  assert.ok(js.includes('ctx.fill("evenodd")'), "아가리 테두리 띠(바깥 원 − 안쪽 원)");
  assert.ok(js.includes("POT_SPANS.some(") && js.includes("const SEG = 48"), "천축 토막 · 요강 속 감춤");
  assert.ok(!/POT\.(lipR|neckR|neck)\b/.test(js), "목·벌어진 입 시안 없음");
  console.log("261208_0845 요강 두께 OK");
}

// 261208_0900: 요강 몸통 = 위가 잘린 구(아가리 아래만)의 볼록 껍질 — 태극 위로 구 모양이 없다
{
  const hullSrc = js.slice(js.indexOf("function convexHull("), js.indexOf("\n}\n", js.indexOf("function convexHull(")) + 2);
  const convexHull = Function(`${hullSrc}; return convexHull;`)();
  const sq = convexHull([{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 2, y: 2 }, { x: 0, y: 2 }, { x: 1, y: 1 }, { x: 1, y: 0 }]);
  assert.equal(sq.length, 4, "볼록 껍질: 안쪽·변 위 점은 빠진다");
  assert.ok(js.includes("const h = -POT.r + ((POT.r + POT.drop) * i) / 12") && !js.includes("ctx.beginPath(); ctx.arc(C.x, C.y, R, 0, Math.PI * 2); ctx.fillStyle = g;"), "몸통은 아가리 높이(drop)까지만, 구 전체 원 없음");
  console.log("261208_0900 잘린 구 몸통 OK");
}

// 261208_0920: 요강 구슬 네 방향 글씨(지축 앞 효 · 뒤 人 · 인축 왼쪽 사람 · 오른쪽 인), [구슬설명] 켜고 끄기
assert.ok(js.includes('[[[1, 0, 0], first ? "yang" : "yin"], [[-1, 0, 0], "人"], [[0, 1, 0], tr("사람")], [[0, -1, 0], tr("인")]]'), "네 방향: 지 앞 효 · 지 뒤 人 · 인 왼쪽 사람 · 인 오른쪽 인");
assert.ok(js.includes('state?.players[0]?.side === (pos < 0 ? "earth" : "heaven")'), "1번이 출발한 요강 = 양효, 다른 요강 = 음효");
assert.ok(js.includes("if (showBeadInfo) {") && js.includes('if (a === "beadinfo") { showBeadInfo = !showBeadInfo; save({ beadInfo: showBeadInfo });'), "구슬설명 켜고 끄기(저장)");
assert.ok(page.includes('data-view="beadinfo" aria-pressed="false">구슬설명</button>'), "구슬설명 단추");
{ const ko3 = JSON.parse(read("assets/i18n/261208_0920_ko_Laude.json")), en3 = JSON.parse(read("assets/i18n/261208_0920_en_Laude.json"));
  for (const k of ["text.183f8962", "text.470c9a45", "text.96734cec"]) assert.ok(ko3.messages[k] && en3.messages[k], "영어 " + k);
  assert.equal(en3.messages["text.183f8962"], "Bead labels"); assert.equal(en3.messages["text.470c9a45"], "Person"); }
assert.ok(!js.includes("ctx.fillText(tr(\"인\"), C.x, C.y + R * 0.42)"), "앞쪽 '인' 하나만 쓰던 글씨는 네 방향으로 바뀜");
console.log("261208_0920 구슬설명 OK");

// 261208_0940: 팔괘도 요강 구슬 — 무지개 순서 파스텔 8색, 네 방향 = 괘 모양 · 한자 · 우리말 이름 · 한자 독음
{ const PASTEL = { kun: "#f6a5a5", zhen: "#f8c39b", kan: "#f6e39a", dui: "#b9e4a6", gen: "#a3dccf", li: "#a7c8f0", xun: "#b8b0ec", qian: "#dbb2e8" };
  const hue = (h) => { const [r, g, b] = [16, 8, 0].map((s) => ((parseInt(h.slice(1), 16) >> s) & 255) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let H = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; return H < 0 ? H + 360 : H; };
  const order = ["kun", "zhen", "kan", "dui", "gen", "li", "xun", "qian"], hs = order.map((k) => hue(PASTEL[k]));
  for (let i = 1; i < 8; i++) assert.ok(hs[i] > hs[i - 1], "곤→건 무지개 순서 " + order[i]);
  assert.ok(js.includes("export const PASTEL = { " + order.map((k) => `${k}: "${PASTEL[k]}"`).join(", ") + " };"), "파스텔 8색");
  assert.ok(js.includes('export const HANJA = { qian: "乾", dui: "兌", li: "離", zhen: "震", xun: "巽", kan: "坎", gen: "艮", kun: "坤" };'), "한자");
  assert.ok(js.includes('[[[1, 0, 0], { tri: CODE[k] }], [[-1, 0, 0], HANJA[k]], [[0, 1, 0], tr(NAMES[k][1])], [[0, -1, 0], tr(NAMES[k][0])]], true'), "팔괘 네 방향: 지 앞 괘 · 뒤 한자 · 인 왼쪽 이름 · 오른쪽 독음");
  assert.ok(js.includes("put(Q.z, () => drawPot(t.center, shown.includes(pos), STATION_METAL[k],"), "팔괘 칸 = 요강(말이 있으면 8자, 없으면 태극)");
  assert.ok(js.includes("if (what?.tri) {"), "괘 모양 그리기");
  console.log("261208_0940 팔괘 요강 구슬 OK"); }

// 261208_0950: 팔괘 요강은 속이 빈 요강(태극 없음), 태극은 인 요강에만
assert.ok(js.includes("function drawPot(xyz, occupied, m, marks, hollow = false) {") && js.includes("if (hollow) {") && js.includes("} else if (occupied) poly("), "hollow 이면 태극을 그리지 않음");
assert.ok(js.includes('[[0, -1, 0], tr("인")]])); continue; }'), "인 요강은 hollow 아님(태극)");
assert.ok(/hollow: 0\.09 \}/.test(js), "빈 요강 깊이");
console.log("261208_0950 팔괘 빈 요강 OK");

// 261208_1030: 사이 칸 = 둥근 도자기 접시(무지개 파스텔 테두리 선)
assert.ok(js.includes("put(Q.z, () => drawPlate(t.center, t.th, pos));") && js.includes("function drawPlate(xyz, th, pos) {"), "사이 칸은 접시");
assert.ok(js.includes("export const PLATE = { r: 0.48, well: 0.58, foot: 0.6, dip: 0.025 };"), "접시 크기");
assert.ok(js.includes("(RIM_TINT ??= rimTints())[pos]"), "테두리 색은 앞뒤 팔괘 파스텔을 섞음");
assert.ok(!js.includes("// 옆면 네 개 중 보이는 것"), "네모 디딤판 옆면 그리기 없음");
console.log("261208_1030 접시 OK");

// 261208_1040: 구슬설명이 켜져 있으면 팔괘 요강 위 이름표는 숨김(몸통 글씨가 대신), 끄면 다시 보임
assert.ok(!js.includes("labels.push({ text: `${tr(NAMES[k][0])} ${tr(NAMES[k][1])}`"), "팔괘 요강 위 이름표 없음(261208_1050)");
console.log("261208_1040 이름표 OK");

// 261208_1100: 좌표축·구슬설명은 처음에 꺼짐(켠 것만 저장되어 다음에도 켜짐)
assert.ok(js.includes("showAxes = load().axes === true") && js.includes("let showBeadInfo = load().beadInfo === true,"), "처음엔 꺼짐");
console.log("261208_1100 기본 꺼짐 OK");

// 261208_1206: 보기 방향(평면도·정면도·우측면도·아이소) · [원근] 켜고 끄기
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const lookFrom = (c, u) => { const z = unit(c), x = unit(cross(u, z)); return [x, cross(z, x), z]; };
assert.ok(js.includes("export const lookFrom = (c, u) => { const z = unit(c), x = unit(cross(u, z)); return [x, cross(z, x), z]; };"), "보기 행렬");
assert.ok(js.includes("export const FACES = { top: [[0, 0, 1], [-1, 0, 0]], front: [[1, 0, 0], [0, 0, 1]], right: [[0, -1, 0], [0, 0, 1]], iso: [[1, -1, 1], [0, 0, 1]] };"), "네 기본 보기");
{ const near = (a, b) => a.every((r, i) => r.every((v, j) => Math.abs(v - b[i][j]) < 1e-9));
  assert.ok(near(lookFrom([1, 0, 0], [0, 0, 1]), [[0, 1, 0], [0, 0, 1], [1, 0, 0]]), "정면도: 지축 앞(+x)이 보는 쪽, 천축이 위");
  assert.ok(near(lookFrom([0, 0, 1], [-1, 0, 0]), [[0, 1, 0], [-1, 0, 0], [0, 0, 1]]), "평면도: 위에서, 앞(+x)이 화면 아래 — 정면도와 좌우가 같다");
  assert.ok(near(lookFrom([0, -1, 0], [0, 0, 1]), [[1, 0, 0], [0, 0, 1], [0, -1, 0]]), "우측면도: 인축 오른쪽(−y)에서, 앞(+x)이 화면 오른쪽");
  const I = lookFrom([1, -1, 1], [0, 0, 1]); for (const r of I) assert.ok(Math.abs(Math.hypot(...r) - 1) < 1e-9);
  assert.ok(Math.abs(I[2][0] - I[2][2]) < 1e-9 && Math.abs(I[2][0] + I[2][1]) < 1e-9, "아이소: 세 축과 같은 각(등각)");
  const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  for (const k of [[[1, 0, 0], [0, 0, 1]], [[0, 0, 1], [-1, 0, 0]], [[0, -1, 0], [0, 0, 1]], [[1, -1, 1], [0, 0, 1]]]) assert.ok(Math.abs(det(lookFrom(...k)) - 1) < 1e-9, "뒤집힘(거울상) 없음"); }
assert.ok(js.includes("f = ortho ? 1 : D / (D - q[2]);") && js.includes("ortho = load().ortho === true"), "원근 끄면 평행 투영(저장)");
assert.ok(js.includes('if (a === "persp") { ortho = !ortho; save({ ortho });'), "원근 단추");
for (const [f, t] of [["top", "평면도"], ["front", "정면도"], ["right", "우측면도"], ["iso", "등각도"]]) assert.ok(page.includes(`data-face="${f}" aria-pressed="false">${t}</button>`), "단추 " + t);
assert.ok(page.includes('data-view="persp" aria-pressed="true">원근</button>') && page.includes('<link rel="stylesheet" href="261209_1230_game3d_Laude.css">'), "원근 단추 · 새 스타일");
{ const ko4 = JSON.parse(read("assets/i18n/261217_1827_ko_Laude.json")), en4 = JSON.parse(read("assets/i18n/261217_1827_en_Laude.json"));
  const want = { "text.046aca79": "View", "text.cbeafb9c": "Top", "text.c25c5118": "Front", "text.e4e446ba": "Right", "text.763cff19": "Isometric", "text.30e05b89": "Perspective" };
  for (const [k, v] of Object.entries(want)) { assert.ok(ko4.messages[k], "한국어 " + k); assert.equal(en4.messages[k], v); }
  assert.ok(en4.messages["text.4d53c65a"]?.startsWith("The [View] buttons") && !ko4.messages["text.0498970b"], "안내 영어"); }
console.log("261208_1206 보기 방향 OK");

// 261208_1212: [아이소] → [등각도](등각 투상도)
assert.ok(page.includes("등각도(앞·오른쪽·위 대각선에서 본 등각 투상도)") && !page.includes(">아이소<"), "등각도");
console.log("261208_1212 등각도 OK");

// 261208_1230: 말판 길이 — 짧게 36 · 보통 46 · 길게 60칸, 팔괘·인 자리는 그대로
{ const S3 = await import(new URL("game/eight/3d/261208_1230_stair_Laude.js", R)), S0 = await import(new URL("game/eight/3d/261208_0715_stair_Laude.js", R));
  assert.deepEqual(S3.STAIR_LENGTHS, { short: { curve: 3, line: 4 }, normal: { curve: 4, line: 6 }, long: { curve: 6, line: 8 } });
  const want = { short: [36, [2, 6, 11, 15, 20, 24, 29, 33]], normal: [46, [2, 7, 14, 19, 26, 31, 38, 43]], long: [60, [2, 9, 18, 25, 34, 41, 50, 57]] };
  for (const [len, [n, st]] of Object.entries(want)) {
    const b = S3.makeStairBoard(len); assert.equal(b.cells.length, n, len + " 칸 수"); assert.equal(b.N, n - 1); assert.deepEqual(b.stations, st, len + " 팔괘 자리"); assert.equal(b.size, len);
    for (const [i, p] of st.entries()) assert.deepEqual(b.cells[p].xyz, S3.STATION_XYZ[b.cells[p].station], "팔괘 좌표 그대로");
    let gap = 9; for (let p = 0; p < b.N; p++) gap = Math.min(gap, Math.hypot(...b.cells[p + 1].xyz.map((v, i) => v - b.cells[p].xyz[i]))); assert.ok(gap > 1.2, len + " 칸 사이가 접시보다 넓다");
  }
  const a = S3.makeStairBoard("normal"), o = S0.makeStairBoard(); assert.deepEqual(a.cells, o.cells, "보통 = 지금까지의 46칸 그대로");
  assert.equal(S3.makeStairBoard("이상한값").size, "normal", "모르는 값은 보통");
  assert.ok(js.includes('len: ["short", "long"].includes(len) ? len : "normal",') && js.includes('["len", s.len]'), "설정 읽기·되살리기");
  assert.ok(js.includes("function stairGame(ps, s) {\n  setBoard(s.len, s.levels);"), "시작할 때 고른 길이(261209_1230: 와 단 수)로 말판");
  assert.ok(js.includes('`stair3d-${state.board.size}`'), "최고 기록은 길이마다");
  for (const [v, t] of [["short", "곡선 3칸 · 대각선 4칸 · 모두 36칸"], ["normal", "곡선 4칸 · 대각선 6칸 · 모두 46칸"], ["long", "곡선 6칸 · 대각선 8칸 · 모두 60칸"]]) assert.ok(page.includes(`value="${v}"`) && page.includes(`<small>${t}</small>`), "길이 단추 " + v);
  const en5 = JSON.parse(read("assets/i18n/261217_1827_en_Laude.json"));
  for (const k of ["text.f1466423", "text.8ba409f3", "text.ccae976b", "text.76e408b0"]) assert.ok(en5.messages[k], "영어 " + k); }
console.log("261208_1230 말판 길이 OK");

// 261208_1240: 던지기 줄 — 동전 위 가운데, 아래 줄 [왼쪽] 차례 [오른쪽], 단추는 차례인 사람 쪽, 설정에서 좌우 바꾸기
{ const i = (t) => page.indexOf(t);
  assert.ok(i('id="g3d"') < i('id="game-coins"') && i('id="game-coins"') < i('data-slot="left"') && i('data-slot="left"') < i('id="game-throw"') && i('id="game-throw"') < i('id="game-turn"') && i('id="game-turn"') < i('data-slot="right"'), "동전 위, 아래 줄 왼쪽·차례·오른쪽");
  assert.ok(page.includes('name="btnside" value="basic" checked') && page.includes('name="btnside" value="swap"'), "설정: 던지기 단추 자리");
  const body = js.match(/export const throwSlot = (\(count, turn, swap\) => \{.*?\};)/)[1], throwSlot = new Function("return " + body.replace(/;$/, ""))();
  assert.equal(throwSlot(1, 0, false), "left", "혼자 = 왼쪽(261208_1250)"); assert.equal(throwSlot(1, 0, true), "right", "혼자 바꾸면 오른쪽");
  assert.equal(throwSlot(2, 0, false), "left", "첫째(1번·나) 왼쪽"); assert.equal(throwSlot(2, 1, false), "right", "둘째(2번·컴퓨터) 오른쪽");
  assert.equal(throwSlot(2, 0, true), "right"); assert.equal(throwSlot(2, 1, true), "left");
  assert.ok(js.includes('side: f.get("btnside") === "swap" ? "swap" : "basic"') && js.includes('["btnside", s.side]'), "설정 저장·되살리기");
  const en6 = JSON.parse(read("assets/i18n/261217_1827_en_Laude.json"));
  for (const k of ["text.2b18bcaf", "text.d2b94af5", "text.37b0431c", "text.15cc69f5", "text.f8fe9f1f"]) assert.ok(en6.messages[k], "영어 " + k); }
console.log("261208_1240 던지기 줄 OK");

// 261208_1250: 혼자 할 때 기본 자리 왼쪽(처음 단추도 왼쪽 자리에)
assert.ok(page.includes("<small>혼자는 왼쪽 · 둘이면 1번(나) 왼쪽, 2번(컴퓨터) 오른쪽</small>") && page.includes('data-at="left"'), "혼자는 왼쪽");
console.log("261208_1250 혼자 왼쪽 OK");

// 261209_1230: 단 수(1·2·3단) — 묶음을 천축으로 8씩 올리고, 건 → 다음 단 곤 연결 계단, 인은 양 끝에만, 엘리베이터는 지금 단 안에서
{ const S4 = await import(new URL("game/eight/3d/261209_1230_stair_Laude.js", R)), S3 = await import(new URL("game/eight/3d/261208_1230_stair_Laude.js", R));
  const L3 = await import(new URL("game/eight/3d/261209_1230_rules3d_Laude.js", R));
  // 1단 = 지금까지 그대로(칸·좌표·팔괘 자리·투명 구)
  for (const len of ["short", "normal", "long"]) { const a = S4.makeStairBoard(len, 1), b = S3.makeStairBoard(len);
    assert.deepEqual(a.cells, b.cells, len + " 1단 칸 그대로"); assert.deepEqual(a.stations, b.stations); assert.equal(a.N, b.N); assert.deepEqual(S4.boundingSphere(a), S3.boundingSphere(b), "1단 투명 구 그대로"); assert.equal(a.levels, 1); }
  const want = { short: [36, 72, 108], normal: [46, 94, 142], long: [60, 124, 188] }, link = { short: 4, normal: 6, long: 8 };
  for (const [len, ns] of Object.entries(want)) for (const L of [1, 2, 3]) {
    const b = S4.makeStairBoard(len, L), c = S4.stairCounts(len, L);
    assert.equal(b.N + 1, ns[L - 1], `${len} ${L}단 칸 수`); assert.equal(c.total, ns[L - 1], "칸 수 풀이"); assert.equal(c.link, link[len]); assert.equal(b.levels, L);
    assert.equal(b.stations.length, 8 * L, "팔괘 8 × 단");
    b.stations.forEach((p, i) => { const c = b.cells[p]; assert.equal(c.station, Ru.ORDER[i % 8]); assert.equal(c.index, i % 8); assert.equal(c.level, Math.floor(i / 8));
      const w = S4.STATION_XYZ[c.station]; assert.deepEqual(c.xyz, [w[0], w[1], w[2] + 8 * c.level], "단마다 천축으로 8 올림"); });
    const ids = b.cells.map((c, p) => (c.station ? `${c.level}:${c.station}` : `cell${p}`)); assert.equal(new Set(ids).size, b.N + 1, "칸마다 다른 식별자(단 + 괘)");
    for (let l = 0; l + 1 < L; l++) { const q = b.stations[l * 8 + 7], k = b.stations[(l + 1) * 8];
      assert.equal(k - q - 1, link[len], "건 → 다음 단 곤 연결 칸 수(대각선과 같다)");
      for (let p = q + 1; p < k; p++) { assert.ok(b.cells[p].link && !b.cells[p].station && b.cells[p].level === l, "연결 칸 = 팔괘 아님"); assert.ok(Math.abs(b.cells[p].xyz[2] - (b.cells[q].xyz[2] + (p - q) / (k - q))) < 1e-9, "연결 높이 고르게(1 오름)"); }
      assert.ok(b.cells[k].xyz[2] > b.cells[q].xyz[2], "다음 단 곤이 앞 단 건보다 높다"); }
    for (let p = 1; p <= b.N; p++) assert.ok(b.cells[p].xyz[2] > b.cells[p - 1].xyz[2], "역행 없이 상승");
    assert.deepEqual(S4.xyzOf(b, -1), [0, 0, -4.5]); assert.deepEqual(S4.xyzOf(b, b.N + 1), [0, 0, 3.5 + 8 * (L - 1)], "하늘 쪽 인은 맨 윗단 건 위");
    const pts = []; for (let p = -1; p <= b.N + 1; p++) pts.push(S4.xyzOf(b, p));
    for (let i = 0; i < pts.length; i++) for (let j = i + 2; j < pts.length; j++) assert.ok(Math.hypot(...pts[i].map((v, k) => v - pts[j][k])) > 1.2, "이웃 아닌 칸끼리 겹치지 않음(갈림길 없음)");
    const sp = S4.boundingSphere(b); for (let p = -1; p <= b.N + 1; p++) for (const v of [...S4.treadOf(b, p).top, ...S4.treadOf(b, p).bottom]) assert.ok(Math.hypot(v[0] - sp.c[0], v[1] - sp.c[1], v[2] - sp.c[2]) < sp.r, "투명 구가 전체를 감쌈");
  }
  // 규칙: 전체 경로 번호로 이동, 경계 통과·후퇴, 잡기, 정확한 도착·되돌아옴, 승리 — 2D 규칙 그대로
  const b2 = S4.makeStairBoard("normal", 2), q1 = b2.stations[7], k2 = b2.stations[8];
  const g = (ps, b = b2) => { const st = Ru.newGame({ players: ps, capture: true }); st.board = b; for (const p of st.players) p.pos = Ru.sideInfo(p.side, b).start; return st; };
  { const s = g([{ name: "a", side: "earth" }, { name: "b", side: "heaven" }]); assert.equal(s.players[1].pos, 94, "하늘 쪽 출발 = 전체 끝");
    s.players[0].pos = k2 - 2; s.players[1].pos = 80; L3.play(s, YY); assert.equal(s.players[0].pos, k2 - 1, "연결 칸에서 한 칸");
    s.turn = 0; s.players[0].pos = k2 - 1; L3.play(s, OY); assert.equal(s.players[0].pos, k2 + 2, "단 경계를 넘어 남은 수만큼 다음 단으로"); assert.equal(s.phase, "normal", "사이 칸 = 한 번 더 없음");
    s.turn = 0; s.players[0].pos = k2 + 1; L3.play(s, OI); assert.equal(s.players[0].pos, k2 - 2, "뒤로 3칸도 경계를 넘어 앞 단으로");
    s.turn = 0; s.players[0].pos = q1 + 1; s.phase = "normal"; L3.play(s, YY); assert.equal(s.players[0].pos, q1 + 2); assert.equal(s.phase, "normal", "연결 칸에선 팔괘 효과 없음");
    s.turn = 1; s.players[1].pos = k2 + 1; s.players[0].pos = k2; s.phase = "normal"; L3.play(s, YY); assert.equal(s.players[1].pos, k2); assert.equal(s.players[0].pos, -1, "잡기 = 전체 출발점으로");
    s.turn = 1; s.phase = "normal"; s.players[1].pos = 0; L3.play(s, YI); assert.equal(s.players[1].pos, 0, "넘치면 인 찍고 되돌아옴");
    s.turn = 1; s.phase = "normal"; s.players[1].pos = 0; L3.play(s, YY); assert.equal(s.players[1].pos, -1); assert.equal(s.winner, 1, "전체 끝 인 = 승리"); }
  { const s = g([{ name: "a", side: "earth" }]); s.players[0].pos = q1 - 1; L3.play(s, YY); assert.equal(s.players[0].pos, q1, "1단 건"); assert.equal(s.phase, "bonus");
    assert.equal(s.winner, null, "중간 단 끝(건)은 도착이 아니다"); }
  // 엘리베이터·반대괘: 단마다 그 단 안에서(다른 단의 같은 가로 자리 팔괘로 가지 않음)
  const b3 = S4.makeStairBoard("normal", 3), LIFT = { up: { kun: "gen", zhen: "li", kan: "xun", dui: "qian", gen: "dui", li: "kan", xun: "zhen", qian: "kun" }, down: { kun: "qian", zhen: "xun", kan: "li", dui: "gen", gen: "kun", li: "zhen", xun: "kan", qian: "dui" } };
  for (let l = 0; l < 3; l++) for (const k of Ru.ORDER) for (const [coin, dir] of [[OY, "up"], [OI, "down"]]) {
    const s = g([{ name: "a", side: "earth" }], b3), at = b3.stations[l * 8 + Ru.ORDER.indexOf(k)]; s.players[0].pos = at; s.phase = "bonus";
    const ev = L3.play(s, coin), to = b3.cells[s.players[0].pos];
    assert.equal(to.station, LIFT[dir][k], `${l + 1}단 ${k} ${dir}`); assert.equal(to.level, l, `${l + 1}단 ${k} ${dir}: 같은 단`); assert.ok(ev.some((e) => e.type === "lift" && e.level === l));
  }
  { const s = g([{ name: "a", side: "earth" }], b3); s.players[0].pos = b3.stations[8]; s.phase = "bonus"; L3.play(s, OY); assert.equal(s.players[0].pos, b3.stations[8 + 4], "2단 곤 노양 → 2단 간");
    const t = g([{ name: "a", side: "earth" }], b3); t.players[0].pos = b3.stations[8]; t.phase = "bonus"; L3.play(t, OI); assert.equal(t.players[0].pos, b3.stations[8 + 7], "2단 곤 노음 → 2단 건"); }
  { const s = g([{ name: "a", side: "earth" }], b2); s.rule = "flip"; s.players[0].pos = b2.stations[8]; s.phase = "bonus"; L3.play(s, OI); assert.equal(s.players[0].pos, b2.stations[12], "반대 규칙: 노음 = 위로(2단 간)"); }
  // 화면: 설정 단 고르기, 칸 수 풀이, 지금 자리, 최고 기록 키, 내 말 보기 확대, 단 표시
  for (const [v, t] of [["1", "팔괘 길 한 묶음"], ["2", "팔괘 길 두 묶음을 이어서"], ["3", "팔괘 길 세 묶음을 이어서"]]) assert.ok(page.includes(`name="levels" value="${v}"`) && page.includes(`<small>${t}</small>`), "단 단추 " + v);
  assert.ok(page.includes('name="levels" value="1" checked') && page.includes('id="board-count"') && page.includes('<p class="g3d-where" id="game-where" hidden></p>'), "기본 1단 · 칸 수 풀이 · 지금 자리 줄");
  assert.ok(page.indexOf('id="game-throw-row"') < page.indexOf('id="game-where"') && page.indexOf('id="game-where"') < page.indexOf('id="game-result"'), "지금 자리는 던지기 줄 아래, 결과 위");
  assert.ok(js.includes('levels: levelsOf(f.get("levels"))') && js.includes('["levels", s.levels]'), "단 수 설정 읽기·되살리기(2D 와 같은 저장 칸)");
  assert.ok(js.includes('(state.board.levels > 1 ? `-${state.board.levels}` : "")'), "최고 기록은 단 수마다(1단은 예전 키)");
  assert.ok(js.includes("1.8 * FIT_R / BASE_R") /* 261209_1530 */ && js.includes("SPHERE = boundingSphere(BOARD); CENTER = SPHERE.c;") && js.includes("AXIS_LEN = axisLen(SPHERE);"), "투명 구·가운데·축 길이·내 말 보기 확대를 말판마다");
  assert.ok(js.includes('import { play } from "./261209_1230_rules3d_Laude.js";'), "3D 규칙 새 판");
  const lvName = Function(`return ${js.match(/export const levelName = (\(n, ko = isKo\(\)\) => \(ko \? `\$\{n\}단` : `Level \$\{n\}`\));/)[1].replace("ko = isKo()", "ko")}`)();
  assert.equal(lvName(2, true), "2단"); assert.equal(lvName(2, false), "Level 2");
  const ko7 = JSON.parse(read("assets/i18n/261217_1827_ko_Laude.json")), en7 = JSON.parse(read("assets/i18n/261217_1827_en_Laude.json"));
  for (const k of ["text.f3e85f92", "text.76e408b0", "game3d.count", "game3d.count1"]) assert.ok(en7.messages[k], "영어 " + k);
  assert.ok(ko7.templates["game3d.count"].source === "한 단 {per}칸 × {n} · 단 사이 연결 {link}칸 × {m} · 인 쪽 {lead}칸 · 모두 {total}칸", "칸 수 풀이 틀");
  assert.ok(!ko7.messages["text.9c17553d"], "옛 첫 문단 열쇠 지움");
  console.log("261209_1230 단 수 1·2·3단 OK"); }

// 261209_1530: 투명 구를 단마다 하나씩(2단 2개 · 3단 3개), 1단은 지금 구 그대로
// 261209_1545: 칸 가운데 점만 가장 작게 감싸는 구(여유 0) — 더 작게, 단마다 색(1단 장밋빛 · 2단 민트 · 3단 라벤더)
{ const S4 = await import(new URL("game/eight/3d/261209_1230_stair_Laude.js", R));
  const src = js.slice(js.indexOf("export function levelSpheres"), js.indexOf("\nfunction setBoard"));
  const levelSpheres = Function(`const BALL_MARGIN = 0; ${src.replace("export ", "")}; return levelSpheres;`)();
  for (const len of ["short", "normal", "long"]) for (const L of [2, 3]) {
    const b = S4.makeStairBoard(len, L), T = new Map(Array.from({ length: b.N + 3 }, (_, i) => [i - 1, S4.treadOf(b, i - 1)])), balls = levelSpheres(b, T);
    assert.equal(balls.length, L, `${len} ${L}단: 구 ${L}개`);
    for (let p = -1; p <= b.N + 1; p++) { const lv = p < 0 ? 0 : p > b.N ? L - 1 : b.cells[p].link ? -1 : b.cells[p].level; if (lv < 0) continue;
      const v = S4.xyzOf(b, p), bl = balls[lv]; assert.ok(Math.hypot(v[0] - bl.c[0], v[1] - bl.c[1], v[2] - bl.c[2]) <= bl.r + 1e-9, "그 단의 칸 가운데를 감쌈"); }
    for (const bl of balls) assert.ok(bl.r > 7.4 && bl.r < 8, `${len} 구 반지름 약 7.7(더 작게): ${bl.r.toFixed(2)}`);
    for (let l = 1; l < L; l++) assert.ok(Math.abs(balls[l].c[2] - balls[l - 1].c[2] - 8) < 0.3, "구 가운데는 단마다 8씩 위로");
  }
  assert.ok(js.includes("export const BALL_MARGIN = 0;") && js.includes("export const BALL_TINT = [[240, 150, 178], [96, 196, 164], [138, 146, 236]];"), "여유 0 · 단마다 색");
  assert.ok(js.includes("BALLS = BOARD.levels > 1 ? levelSpheres(BOARD, TREADS) : [SPHERE];"), "1단은 지금 구 그대로(색도)");
  assert.ok(js.includes("const FIT = FIT_R * 1.02,") && js.includes("if (showSphere) for (const { x: cx, y: cy, R, tint } of BS)"), "전체 보기는 구들이 다 들어오게 · 구마다 그림");
  console.log("261209_1545 단마다 투명 구(작게·색) OK"); }
