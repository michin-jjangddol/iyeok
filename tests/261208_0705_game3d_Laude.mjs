// 261208_0705 LAUDE: 원본 261208_0012_game3d_Laude.mjs. 홈 괘 게임 카드 2D·3D 위아래.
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
const page = read("game/eight/3d/index.html"), js = read("game/eight/3d/261208_0012_game3d_Laude.js"), home = read("index.html"), g2 = read("game/eight/index.html");
assert.ok(js.includes('from "../261130_0649_rules_Laude.js"') && js.includes("st.board = BOARD"), "2D 규칙 모듈 그대로, 말판만 바꿈(엘리베이터만 3D 규칙)");
assert.ok(js.includes("if (busy || !state || state.winner !== null) return;"), "연속 입력 막기");
assert.ok(js.includes('from "../../../assets/261201_0736_view-gestures_Laude.js"'), "공용 3D 조작");
const iCanvas = page.indexOf('id="g3d"'), iTurn = page.indexOf('id="game-turn"'), iThrow = page.indexOf('id="game-throw"'), iRes = page.indexOf('id="game-result"');
assert.ok(iCanvas < iTurn && iTurn < iThrow && iThrow < iRes, "차례·동전·결과는 그림 바로 아래");
assert.ok(!page.includes('name="len"') && !page.includes('name="levels"'), "3D는 길이·단 고르기 없음");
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
assert.ok(page.includes('src="261208_0012_game3d_Laude.js"'), "새 화면 스크립트");
// 261207_1853: 수직 보조선은 팔괘 여덟 곳만, 세 좌표축(천인지 약속, 원점, 구 안)
assert.ok(js.includes("for (const pos of BOARD.stations) { // 261207_1853: 수직 보조선은 팔괘 여덟 곳만") && !js.includes("for (let pos = 0; pos <= BOARD.N; pos++) {\n    const c = BOARD.cells[pos], a = P(c.xyz), b = P([c.xyz[0], c.xyz[1], FLOOR]);"), "보조선 팔괘만");
const axBlock = js.slice(js.indexOf("const AXES = ["), js.indexOf("];", js.indexOf("const AXES = [")) + 2);
const AXES = Function(`${axBlock}; return AXES;`)();
assert.deepEqual(AXES.map((a) => [a.name, a.pos, a.neg]), [["지", "앞", "뒤"], ["인", "왼쪽", "오른쪽"], ["천", "위", "아래"]], "x 지 · y 인 · z 천");
const cji = read("cheonjiin/cheoninji/261203_1205_cheoninji_Laude.js"), cjiAx = Function(`${cji.slice(cji.indexOf("export const AXIS = ["), cji.indexOf("];", cji.indexOf("export const AXIS = [")) + 2).replace("export ", "")}; return AXIS;`)();
assert.deepEqual(AXES.map((a) => [a.name, a.pos, a.neg, a.color]), cjiAx.map((a) => [a.name, a.pos, a.neg, a.color]), "천인지 축 이름·방향·색 그대로");
assert.ok(js.includes("const e = [0, 0, 0]; e[k] = AXIS_LEN; const n = [0, 0, 0]; n[k] = -AXIS_LEN;") && js.includes("const O = P([0, 0, 0])"), "원점 (0,0,0)에서 양쪽으로");
const lenLine = js.slice(js.indexOf("export const AXIS_LEN"), js.indexOf("\n", js.indexOf("export const AXIS_LEN")));
const AXIS_LEN = Function("SPHERE", `${lenLine.replace("export ", "")}; return AXIS_LEN;`)(sp);
for (let k = 0; k < 3; k++) for (const sg of [1, -1]) { const v = [0, 0, 0]; v[k] = sg * AXIS_LEN * 1.07; assert.ok(Math.hypot(v[0] - sp.c[0], v[1] - sp.c[1], v[2] - sp.c[2]) < sp.r, "축 끝·이름이 구 안"); }
assert.ok(AXIS_LEN > 6, "축이 충분히 길다");
assert.ok(page.includes('data-view="axes" aria-pressed="true">좌표축</button>'), "좌표축 켜기·끄기");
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
const en = JSON.parse(read("assets/i18n/261208_0012_en_Laude.json"));
assert.equal(en.messages["text.dfde87f5"], "Turns", "영어 Turns");
assert.ok(page.includes("261208_0012_language_Laude.js"), "새 사전");
console.log("261208_0012 차례 수 OK");
