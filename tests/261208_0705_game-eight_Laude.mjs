// 261208_0705 LAUDE: 원본 261207_1246_game-eight_Laude.mjs. 홈 괘 게임 카드 2D·3D 위아래.
// 261207_1246 LAUDE: 원본 261130_0649_game-eight_Laude.mjs. 홈 괘 게임 카드에 2D·3D 링크.
// 261130_0649 LAUDE: 원본 261130_0148_game-eight_Laude.mjs. 2단도 윗단·아랫단 점프.
// 261130_0148 LAUDE: 원본 261129_1550_game-eight_Laude.mjs. 3단 윗단·아랫단 점프.
// 261129_1550 LAUDE: 원본 261129_1540_game-eight_Laude.mjs. 페이지 스크립트 261129_1550.
// 261129_1540 LAUDE: 원본 261128_1903_game-eight_Laude.mjs. 이웃 단 점프.
// 261128_1903 LAUDE: 원본 261128_1900_game-eight_Laude.mjs. 페이지 스크립트 261128_1903.
// 261128_1900 LAUDE: 원본 261128_1849_game-eight_Laude.mjs. 3단.
// 261128_1849 LAUDE: 원본 261128_1845_game-eight_Laude.mjs. 반대 규칙 노양·노음.
// 261128_1845 LAUDE: 원본 261128_1834_game-eight_Laude.mjs. 페이지 스크립트 261128_1845.
// 261128_1834 LAUDE: 원본 261128_1823_game-eight_Laude.mjs. 규칙 고르기(아이역 / 반대).
// 261128_1823 LAUDE: 원본 261128_1816_game-eight_Laude.mjs. 2단 말판.
// 261128_1816 LAUDE: 원본 261128_1810_game-eight_Laude.mjs. 페이지 스크립트 261128_1816.
// 261128_1810 LAUDE: 원본 261128_1802_game-eight_Laude.mjs. 페이지 스크립트 261128_1810.
// 261128_1802 LAUDE: 원본 261128_1756_game-eight_Laude.mjs. 페이지 스크립트 261128_1802.
// 261128_1756 LAUDE: 원본 261128_1745_game-eight_Laude.mjs. 페이지 스크립트 261128_1756.
// 261128_1745 LAUDE: 원본 261128_1734_game-eight_Laude.mjs. 페이지 스크립트 261128_1745.
// 261128_1734 LAUDE: 원본 261128_1731_game-eight_Laude.mjs. 노음 보너스 = 상대 말 3칸 뒤로.
// 261128_1731 LAUDE: 원본 261128_1722_game-eight_Laude.mjs. 인에 딱 맞게 도착, 넘치면 되돌아감.
// 261128_1722 LAUDE: 원본 261128_1705_game-eight_Laude.mjs. 목표 = 반대쪽 인, 건 위·곤 아래.
// 261128_1705 LAUDE: 8괘 1단 게임 규칙 확인. 실행: node tests/261128_1705_game-eight_Laude.mjs
import assert from "node:assert";
import { readFileSync } from "node:fs";
import * as R from "../game/eight/261130_0649_rules_Laude.js";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const C = { youngYang: [true, false, false], youngYin: [true, true, false], oldYang: [true, true, true], oldYin: [false, false, false] };

// 동전: 앞 3 · 뒤 2, 합 6 노음 · 7 소양 · 8 소음 · 9 노양, 확률 1/8 · 3/8 · 3/8 · 1/8
const count = {};
for (let m = 0; m < 8; m++) { const r = R.coinsToResult([0, 1, 2].map((i) => !!(m & (1 << i)))); count[r] = (count[r] || 0) + 1; }
assert.deepStrictEqual(count, { oldYin: 1, youngYang: 3, youngYin: 3, oldYang: 1 }, "동전 확률");
for (const [k, c] of Object.entries(C)) assert.strictEqual(R.coinsToResult(c), k);

// 말판: 세는 순서, 칸 수 = 효 차이(거리 비), 거울 대칭, 반대괘 = 거울 자리
for (const [len, steps] of Object.entries(R.LENGTHS)) {
  const b = R.makeBoard(len);
  assert.strictEqual(b.stations.length, 8);
  assert.ok(b.stations.every((p, i) => p + b.stations[7 - i] === b.N), "거울 대칭 " + len);
  assert.ok(R.ORDER.every((k, i) => [...R.CODE[k]].reduce((t, c, j) => t + (c !== R.CODE[R.ORDER[7 - i]][j]), 0) === 3), "거울 자리 = 반대괘");
  assert.ok(steps[1] < steps[2] && steps[2] < steps[3], "칸 수가 거리 순서 " + len);
  assert.strictEqual(R.oppositeStation(b, b.stations[1]), b.stations[6]);
}
assert.strictEqual(R.makeBoard("normal").N, 25);

const two = (len = "normal", capture = true) => R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], len, capture });
// 대박: 인 → 소양(곤) → 한 번 더 → 노양 → 건. 아직 끝이 아니고, 한 칸 더 가서 반대쪽 인에 닿아야 승리
let s = two();
assert.deepStrictEqual(R.play(s, C.youngYang).map((e) => e.type), ["throw", "move", "bonus"]);
assert.strictEqual(s.phase, "bonus");
assert.deepStrictEqual(R.play(s, C.oldYang).map((e) => e.type), ["throw", "door", "jump"]);
assert.ok(s.winner === null && s.players[0].pos === s.board.N, "건에 왔지만 아직");
s.turn = 0;
R.play(s, C.youngYang);
assert.ok(s.winner === 0 && s.players[0].pos === s.board.N + 1, "한 칸 더 → 반대쪽 인 = 승리");
s = two(); s.turn = 1;
R.play(s, C.youngYang); R.play(s, C.oldYang);
assert.ok(s.winner === null && s.players[1].pos === 0, "하늘 쪽: 건 → 노양 점프 → 곤");
s.turn = 1; R.play(s, C.youngYang);
assert.ok(s.winner === 1 && s.players[1].pos === -1, "곤에서 소양 = 인에 딱 → 승리");
assert.deepStrictEqual(R.sideInfo("earth", s.board), { start: -1, dir: 1, goal: s.board.N + 1 });

// 출발점 뒤로는 못 감, 차례 넘김
s = two();
const ev = R.play(s, C.oldYin);
assert.ok(ev.some((e) => e.type === "clamp") && s.players[0].pos === -1 && s.turn === 1, "출발점 클램프");

// 한 번 더 던지기의 소양·소음은 그냥 전진, 다시 보너스 없음
s = two("short");
R.play(s, C.youngYang); // 곤(0), 보너스
const e2 = R.play(s, C.youngYin); // 2칸 → 진(2) 이지만 또 던지지 않음
assert.ok(s.players[0].pos === 2 && !e2.some((e) => e.type === "bonus") && s.turn === 1, "보너스 뒤 연쇄 없음");

// 가운데를 넘은 뒤 점프 = 망함(뒤로)
s = two();
s.players[0].pos = s.board.stations[5] - 1; // 리 바로 앞
R.play(s, C.youngYang); // 리에 멈춤 → 보너스
const e3 = R.play(s, C.oldYang);
assert.ok(e3.find((e) => e.type === "door").good === false && s.players[0].pos === s.board.stations[2], "리 → 감, 망함");

// 말 잡기 켬/끔
s = two();
s.players[1].pos = 1;
R.play(s, C.youngYin); // A: -1 → 1
assert.ok(s.players[1].pos === s.board.N + 1, "잡힌 말은 출발점으로");
s = two("normal", false);
s.players[1].pos = 1;
R.play(s, C.youngYin);
assert.strictEqual(s.players[1].pos, 1, "말 잡기 끔");

// 인에는 딱 맞게: 넘치면 넘친 만큼 되돌아감 (JJDD 예시: 끝 괘에서)
s = two();
s.players[0].pos = s.board.N; // 건(끝 괘), 목표 인은 N+1
let evB = R.play(s, C.youngYin); // 2칸: 인 찍고 1칸 되돌아 → 건 → 끝 괘라 한 번 더
assert.ok(evB.some((e) => e.type === "bounce") && s.players[0].pos === s.board.N && s.phase === "bonus" && s.winner === null, "소음: 인 찍고 끝 괘로 되돌아와 한 번 더");
evB = R.play(s, C.youngYin); // 보너스 소음: 또 되돌아 → 건, 차례 넘김(세 번째 던지기 없음)
assert.ok(s.players[0].pos === s.board.N && s.turn === 1 && s.phase === "normal" && !evB.some((e) => e.type === "bonus"), "보너스 소음: 끝 괘에 머물고 차례 넘김");
s.turn = 0;
R.play(s, C.youngYin); R.play(s, C.youngYang);
assert.strictEqual(s.winner, 0, "보너스 소양 = 승리");
s = two(); s.players[0].pos = s.board.N; R.play(s, C.youngYin); R.play(s, C.oldYang);
assert.ok(s.players[0].pos === 0 && s.winner === null, "보너스 노양 = 반대괘(곤)로 점프");
s = two(); s.players[0].pos = s.board.N; R.play(s, C.oldYang);
assert.ok(s.players[0].pos === s.board.N - 1 && s.winner === null, "노양 3칸: 인 찍고 2칸 되돌아옴");
s = two();
s.players[0].pos = s.board.N - 2;
R.play(s, C.youngYin);
assert.ok(s.winner === null && s.players[0].pos === s.board.N, "끝 괘(건)에 멈추면 승리 아님");

// 혼자: 차례가 그대로
s = R.newGame({ players: [{ name: "나", side: "heaven" }] });
R.play(s, C.youngYin);
assert.strictEqual(s.turn, 0);

// 페이지·홈 연결
const home = read("index.html"), page = read("game/eight/index.html");
assert.ok(/<strong>소통<\/strong>[^\n]*\n[^]*?<strong>괘 게임<\/strong>[^<]*(<!--[^>]*-->)?<span class="plans-links"[^>]*><a href="game\/eight\/"/.test(home) && home.includes('<a href="game/eight/3d/"'), "홈: 소통 아래 괘 게임(2D·3D)");
assert.ok(page.includes("261130_0649_game_Laude.js") && ["solo", "cpu", "two"].every((m) => page.includes(`value="${m}"`)), "모드 선택");
// 노음 보너스: 내가 아니라 상대 말이 3칸 뒤로(상대 출발점에서 멈춤, 밀려서는 잡지 않음)
s = two();
s.players[1].pos = 10; // 하늘 쪽(아래로 가는) 말
R.play(s, C.youngYang); // 땅 쪽: 곤에 멈춤 → 보너스
let evP = R.play(s, C.oldYin);
assert.ok(evP.some((e) => e.type === "push" && e.victim === 1) && s.players[1].pos === 13 && s.players[0].pos === 0, "상대 말 3칸 뒤로(하늘 쪽 말은 위로)");
s = two(); s.players[1].pos = s.board.N; s.turn = 0;
R.play(s, C.youngYang); R.play(s, C.oldYin);
assert.strictEqual(s.players[1].pos, s.board.N + 1, "상대 출발점(인)보다 뒤로는 안 감");
s = R.newGame({ players: [{ name: "나", side: "earth" }] });
R.play(s, C.youngYang);
evP = R.play(s, C.oldYin);
assert.ok(evP.some((e) => e.type === "push-none") && s.players[0].pos === 0, "혼자: 밀 상대 없음, 내 말 그대로");
// 261128_1823: 2단 = 8괘 띠 두 개를 이어 붙임(JJDD)
for (const len of Object.keys(R.LENGTHS)) {
  const b1 = R.makeBoard(len), b2 = R.makeBoard(len, 2);
  assert.strictEqual(b2.stations.length, 16);
  assert.strictEqual(b2.N, 2 * b1.N + R.LENGTHS[len][3], "건 → 곤 이음은 √3 칸 " + len);
  assert.ok(b2.stations.every((p, i) => p + b2.stations[15 - i] === b2.N), "2단도 거울 대칭 " + len);
  assert.ok(!b2.cells.some((c) => c?.human), "가운데 인 없음");
  assert.strictEqual(R.oppositeStation(b2, b2.stations[8]), b2.stations[15], "둘째 띠 곤 → 같은 띠 건");
  assert.strictEqual(R.oppositeStation(b2, b2.stations[3]), b2.stations[4], "첫 띠 태 → 같은 띠 간");
}
assert.strictEqual(R.makeBoard("normal", 9).levels, 3, "지금은 3단까지");
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 2 });
assert.ok(s.players[0].pos === -1 && s.players[1].pos === s.board.N + 1 && s.board.levels === 2, "2단 출발 인은 양 끝");
s.players[0].pos = s.board.N; R.play(s, C.youngYang);
assert.strictEqual(s.winner, 0, "2단: 둘째 띠 건에서 소양 = 끝 인 도착");
// (2단 옛 규칙 시험은 261130_0649 에서 새 규칙 시험으로 옮김)
s = two(); s.players[0].pos = 0; s.phase = "bonus"; R.play(s, C.oldYin);
assert.ok(s.players[0].pos === 0 && s.players[1].pos === s.board.N + 1, "1단 노음은 그대로 밀기(상대는 출발점이라 그대로)");
// 261128_1834: 반대 규칙(소음 1칸 · 소양 2칸)(JJDD)
s = R.newGame({ players: [{ name: "A", side: "earth" }], rule: "flip" });
R.play(s, C.youngYin);
assert.ok(s.players[0].pos === 0 && s.phase === "bonus", "반대: 소음 1칸 → 곤, 한 번 더");
R.play(s, C.youngYang);
assert.strictEqual(s.players[0].pos, 2, "반대: 보너스 소양 2칸");
R.play(s, C.youngYang);
assert.strictEqual(s.players[0].pos, 4, "반대: 소양 2칸");
s = R.newGame({ players: [{ name: "A", side: "earth" }] });
R.play(s, C.youngYang);
assert.ok(s.players[0].pos === 0 && s.rule === "iyeok", "기본은 아이역 규칙: 소양 1칸");
assert.deepStrictEqual(R.STEP, { youngYang: 1, youngYin: 2, oldYang: 3, oldYin: -3 }, "STEP 원본은 안 바뀜");
// 261128_1849: 반대 규칙은 노양·노음도 바뀜(JJDD)
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], rule: "flip" });
s.players[0].pos = 5; let ef = R.play(s, C.oldYin);
assert.ok(s.players[0].pos === 8 && ef[0].result === "oldYin" && ef[0].act === "oldYang", "반대: 노음 = 앞으로 3칸");
s.turn = 0; s.players[0].pos = 5; R.play(s, C.oldYang);
assert.strictEqual(s.players[0].pos, 2, "반대: 노양 = 뒤로 3칸");
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], rule: "flip" });
R.play(s, C.youngYin); // 1칸 → 곤, 한 번 더
R.play(s, C.oldYin); // 반대: 노음 = 반대괘 점프
assert.strictEqual(s.players[0].pos, s.board.N, "반대 1단: 보너스 노음 = 반대괘 점프(곤 → 건)");
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], rule: "flip" });
R.play(s, C.youngYin); ef = R.play(s, C.oldYang);
assert.ok(ef.some((e) => e.type === "push") && s.players[0].pos === 0, "반대 1단: 보너스 노양 = 상대 말 밀기");
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], rule: "flip", levels: 2 });
R.play(s, C.youngYin); R.play(s, C.oldYin);
assert.strictEqual(s.players[0].pos, s.board.stations[15], "반대 2단: 보너스 노음 = 윗단 반대괘");
assert.deepStrictEqual(R.stepsFor("flip"), { youngYang: 2, youngYin: 1, oldYang: -3, oldYin: 3 });
// 261128_1900: 3단(JJDD)
for (const len of Object.keys(R.LENGTHS)) {
  const b1 = R.makeBoard(len), b3 = R.makeBoard(len, 3);
  assert.strictEqual(b3.stations.length, 24);
  assert.strictEqual(b3.N, 3 * b1.N + 2 * R.LENGTHS[len][3], "3단 길이 " + len);
  assert.ok(b3.stations.every((p, i) => p + b3.stations[23 - i] === b3.N), "3단 거울 대칭 " + len);
}
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 3 });
R.play(s, C.youngYang); R.play(s, C.oldYang);
assert.strictEqual(s.players[0].pos, s.board.stations[15], "3단: 첫 단 곤 노양 → 윗단(둘째 단) 건");
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 3 });
s.players[0].pos = s.board.stations[8] - 1; R.play(s, C.youngYang); R.play(s, C.oldYang);
assert.strictEqual(s.players[0].pos, s.board.stations[23], "3단 가운데 단: 곤 노양 → 윗단(셋째 단) 건");
// 261129_1540: 이웃 단 점프(JJDD)
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 3 });
s.players[0].pos = s.board.stations[16] - 1; R.play(s, C.youngYang); R.play(s, C.oldYang); // 셋째 단 곤(마지막 단)
assert.strictEqual(s.players[0].pos, s.board.stations[23], "3단: 셋째 단(맨 위) 곤 노양 → 윗단 없음 → 같은 단 건");
s = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 3 }); s.turn = 1;
s.players[1].pos = s.board.stations[23] + 1; R.play(s, C.youngYang); R.play(s, C.oldYang); // 하늘 쪽: 셋째 단 건(첫 단)
assert.strictEqual(s.players[1].pos, s.board.stations[16], "하늘 쪽 3단: 맨 위 단 건 노양 → 같은 단 곤");
for (let k = 0; k < 24; k++) {
  const b = R.makeBoard("normal", 3), to = R.otherLevelOpposite(b, b.stations[k], 1), lv = Math.floor(k / 8), tl = Math.floor(b.stations.indexOf(to) / 8);
  assert.ok(Math.abs(tl - lv) === 1 && b.stations.indexOf(to) % 8 === 7 - (k % 8), "늘 이웃 단의 반대괘 " + k);
}
const b2 = R.makeBoard("normal", 2);
for (let k = 0; k < 16; k++) assert.strictEqual(R.otherLevelOpposite(b2, b2.stations[k], 1), b2.stations[15 - k], "2단은 전과 같음 " + k);
// 261130_0148: 3단 노양 = 윗단, 노음 = 아랫단(JJDD). 반대 규칙은 거꾸로.
const at = (rule, k, coin) => { const g = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 3, rule }); g.players[0].pos = g.board.stations[k] - 1; R.play(g, rule === "flip" ? C.youngYin : C.youngYang); const ev = R.play(g, coin); return [g.board.stations.indexOf(g.players[0].pos), ev.find((e) => e.type === "door")?.kind]; };
for (let k = 1; k < 24; k++) {
  const lv = Math.floor(k / 8), i = k % 8, up = lv < 2 ? (lv + 1) * 8 + 7 - i : lv * 8 + 7 - i, down = lv > 0 ? (lv - 1) * 8 + 7 - i : lv * 8 + 7 - i;
  if (k % 8 === 0) continue; // 곤 바로 앞에서 소양으로 들어가는 시험이라, 단의 곤은 앞 단 건에서 √3 칸이라 건너뜀
  assert.deepEqual(at("iyeok", k, C.oldYang)[0], up, "노양 윗단 " + k);
  assert.deepEqual(at("iyeok", k, C.oldYin)[0], down, "노음 아랫단 " + k);
  assert.deepEqual(at("flip", k, C.oldYin)[0], up, "반대: 노음 윗단 " + k);
  assert.deepEqual(at("flip", k, C.oldYang)[0], down, "반대: 노양 아랫단 " + k);
}
assert.equal(at("iyeok", 9, C.oldYin)[1], "down"); assert.equal(at("iyeok", 17, C.oldYang)[1], "same"); assert.equal(at("iyeok", 1, C.oldYin)[1], "same");
const g2 = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 2 }); g2.players[0].pos = g2.board.stations[1] - 1; R.play(g2, C.youngYang); R.play(g2, C.oldYin);
assert.strictEqual(g2.players[0].pos, g2.board.stations[6], "2단 첫 단(맨 아래) 노음: 아랫단 없음 → 같은 단");
// 261130_0649: 2단도 노양 = 윗단, 노음 = 아랫단(JJDD). 마지막(맨 위) 단: 노음 → 아랫단, 노양 → 같은 단.
const at2 = (rule, k, coin) => { const g = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }], levels: 2, rule }); g.players[0].pos = g.board.stations[k] - 1; R.play(g, rule === "flip" ? C.youngYin : C.youngYang); R.play(g, coin); return g.board.stations.indexOf(g.players[0].pos); };
for (let k = 1; k < 16; k++) {
  if (k % 8 === 0) continue;
  const lv = Math.floor(k / 8), i = k % 8, up = (lv < 1 ? lv + 1 : lv) * 8 + 7 - i, down = (lv > 0 ? lv - 1 : lv) * 8 + 7 - i;
  assert.equal(at2("iyeok", k, C.oldYang), up, "2단 노양 윗단 " + k);
  assert.equal(at2("iyeok", k, C.oldYin), down, "2단 노음 아랫단 " + k);
  assert.equal(at2("flip", k, C.oldYin), up, "2단 반대: 노음 윗단 " + k);
  assert.equal(at2("flip", k, C.oldYang), down, "2단 반대: 노양 아랫단 " + k);
}
assert.equal(at2("iyeok", 9, C.oldYang), 14, "마지막 단 노양 = 같은 단 반대괘(진 → 손)");
assert.equal(at2("iyeok", 9, C.oldYin), 6, "마지막 단 노음 = 아랫단 반대괘(진 → 첫 단 손)");
// 1단은 그대로: 노양 = 반대괘, 노음 = 상대 밀기
const g1 = R.newGame({ players: [{ name: "A", side: "earth" }, { name: "B", side: "heaven" }] }); g1.players[1].pos = 20; R.play(g1, C.youngYang); const e1 = R.play(g1, C.oldYin);
assert.ok(e1.some((e) => e.type === "push") && g1.players[1].pos === 23, "1단 노음 = 상대 3칸 뒤로");
console.log("game eight (0649): passed");
