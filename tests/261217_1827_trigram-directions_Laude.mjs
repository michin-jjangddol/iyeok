// 261217_1827 LAUDE: 원본 261209_1230_trigram-directions_Laude.mjs. 언어 사전 새 판(261217_1827)을 보게만 바꿈.
// 261209_1230 LAUDE: 원본 261208_1250_trigram-directions_Laude.mjs. 화면 스크립트·계단 말판·3D 규칙·언어 사전 261209_1230(단 수 1·2·3단).
// 261208_1250 LAUDE: 원본 261208_1240_trigram-directions_Laude.mjs. 화면 스크립트·언어 사전 261208_1250(혼자는 왼쪽).
// 261208_1240 LAUDE: 원본 261208_1230_trigram-directions_Laude.mjs. 화면 스크립트·언어 사전 261208_1240(던지기 단추 자리).
// 261208_1230 LAUDE: 원본 261208_1212_trigram-directions_Laude.mjs. 화면 스크립트·언어 사전 261208_1230(말판 길이).
// 261208_1212 LAUDE: 원본 261208_1206_trigram-directions_Laude.mjs. 언어 사전 261208_1212(아이소 → 등각도).
// 261208_1206 LAUDE: 원본 261208_0920_trigram-directions_Laude.mjs. 언어 사전 261208_1206.
// 261208_0920 LAUDE: 원본 261208_0720_trigram-directions_Laude.mjs. 언어 사전 261208_0920.
// 261207_1853 LAUDE: 원본 261207_1843_trigram-directions_Laude.mjs. 언어 사전 261207_1853.
// 261207_1843 LAUDE: 원본 261207_1246_trigram-directions_Laude.mjs. 언어 사전 261207_1843.
// 261207_1246 LAUDE: 원본 261203_1205_trigram-directions_Laude.mjs. 언어 사전 261207_1246.
// 261203_1205 LAUDE: 원본 261203_1200_trigram-directions_Laude.mjs. 언어 사전 261203_1205.
// 261203_1200 LAUDE: 원본 261202_2206_trigram-directions_Laude.mjs. 언어 사전 261203_1200.
// 261202_2206 LAUDE: 원본 261202_0817_trigram-directions_Laude.mjs. 언어 사전 261202_2206.
// 261202_0817 LAUDE: 원본 261202_0755_trigram-directions_Laude.mjs. 언어 사전 261202_0817.
// 261202_0755 LAUDE: 원본 261202_0744_trigram-directions_Laude.mjs. 언어 사전 261202_0755.
// 261202_0744 LAUDE: 원본 261201_0736_trigram-directions_Laude.mjs. 언어 사전 261202_0744.
// 261201_0736 LAUDE: 원본 261201_0718_trigram-directions_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 원본 261201_0705_trigram-directions_Laude.mjs. 스크립트 261201_0718(공용 조작).
// 261201_0705 LAUDE: 원본 261201_0652_trigram-directions_Laude.mjs. 스크립트 261201_0705(확대 가운데, 옮기기).
// 261201_0652 LAUDE: 원본 261201_0640_trigram-directions_Laude.mjs. 스크립트 261201_0652(8괘 단추, 풍경 차례).
// 261201_0640 LAUDE: 원본 261130_2239_trigram-directions_Laude.mjs. 스크립트 261201_0640(여덟 풍경).
// 261130_2239 LAUDE: 인과 8방 — 부호·괘상 대응, 같은 거리, 반대괘 정반대, 한 효 차이 모서리 12개, 메뉴 연결.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const data = JSON.parse(read("data/hexagrams.json")), page = read("trigrams/directions/index.html"), js = read("trigrams/directions/261201_0736_directions_Laude.js");
assert.ok(page.includes("261201_0736_directions_Laude.js") && page.includes("261217_1827_language_Laude.js") && page.includes('id="dr-first"') && page.includes('id="dr-prev"') && page.includes('id="dr-next"'), "페이지");
assert.ok(read("index.html").includes('href="trigrams/directions/"') && read("trigrams/index.html").includes('href="directions/"') && read("trigrams/more/index.html").includes('href="../directions/"'), "메뉴 연결");
// 페이지 스크립트의 부호 규칙을 그대로 꺼내 쓴다
const line = js.split("\n").find((l) => l.startsWith("export const signsOf"));
const signsOf = new Function(`return ${line.replace("export const signsOf = ", "")}`)();
const T = Object.entries(data.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") }));
assert.deepEqual(T.map((x) => x.code).sort(), ["000", "001", "010", "011", "100", "101", "110", "111"], "코드 8개");
const by = Object.fromEntries(T.map((x) => [x.t.nameKo, x]));
assert.equal(by["건"].code, "111"); assert.equal(by["곤"].code, "000"); assert.equal(by["진"].code, "001"); assert.equal(by["간"].code, "100");
assert.deepEqual(signsOf("001"), [1, -1, -1], "진 001 → (+1, −1, −1)");
assert.deepEqual(signsOf("100"), [-1, -1, 1], "간 100 → (−1, −1, +1)");
assert.deepEqual(signsOf("111"), [1, 1, 1], "건 = 앞·왼쪽·위");
for (const x of T) assert.deepEqual(signsOf(x.code), x.t.lines.map((b) => (b ? 1 : -1)), `${x.id}: 인·지·천 = 1·2·3효`);
const pos = (c) => signsOf(c).map((v) => v / Math.sqrt(3));
for (const x of T) assert.ok(Math.abs(Math.hypot(...pos(x.code)) - 1) < 1e-12, "같은 거리");
for (const x of T) { const opp = [...x.code].map((c) => (c === "1" ? "0" : "1")).join(""); pos(x.code).forEach((v, k) => assert.ok(Math.abs(v + pos(opp)[k]) < 1e-12, "반대괘 정반대")); }
let edges = 0;
for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
  const d = [0, 1, 2].filter((k) => T[i].code[k] !== T[j].code[k]).length;
  if (d === 1) { edges++; const a = pos(T[i].code), b = pos(T[j].code); assert.ok(Math.abs(Math.hypot(...a.map((v, k) => v - b[k])) - 2 / Math.sqrt(3)) < 1e-12, "모서리 길이 같음"); }
}
assert.equal(edges, 12, "정육면체 모서리 12개");
console.log("trigram directions ok");
// 여덟 풍경은 그 괘 구슬과 같은 영역(부호)에 놓는다
const anchorLine = (id) => js.match(new RegExp(`anchors\\.${id} = \\[([^\\]]+)\\]`));
assert.ok(js.includes("const cx = -2.6, cy = -2.6"), "간 산 = 뒤 오른쪽");
for (const id of ["kun", "li", "qian"]) {
  const m = anchorLine(id); const v = m[1].split(",").map((x) => Function(`const C = 2.05; return ${x}`)());
  const code = T.find((x) => x.id === id).code, sg = signsOf(code);
  assert.ok(Math.sign(v[0]) === sg[0] && Math.sign(v[1]) === sg[1], `${id} 풍경 = 구슬과 같은 쪽`);
}
console.log("landscapes ok");
// 8괘 단추가 다가갈 자리도 그 괘 구슬과 같은 영역(인·지·천 부호)
const fa = js.match(/const FOCUS_AT = (\{[^\n]+\});/)[1], FOCUS = Function(`return ${fa}`)();
for (const x of T) assert.deepEqual(FOCUS[x.id].map(Math.sign), signsOf(x.code), `${x.id} 단추 자리 = 구슬과 같은 쪽`);
assert.ok(!js.includes("바람에 휘는 나무와"), "나무 뺌");
console.log("buttons ok");
// 한 점을 가운데로 키워도 그 점은 화면에서 제자리(zoomAt 식)
{ const W = 390, H = 390, ox = W / 2, oy = H / 2 + 0.06 * H; let pan = [12, -7], zoom = 1.3; const S0 = 100;
  const scr = (q, z, p) => [ox + p[0] + q[0] * S0 * z, oy + p[1] - q[1] * S0 * z];
  const q = [0.4, -0.9], before = scr(q, zoom, pan), k = 1.8 / zoom;
  const np = [before[0] - ox - (before[0] - ox - pan[0]) * k, before[1] - oy - (before[1] - oy - pan[1]) * k], after = scr(q, 1.8, np);
  assert.ok(Math.hypot(after[0] - before[0], after[1] - before[1]) < 1e-9, "확대 가운데 고정"); }
assert.ok(js.includes("attachGestures(canvas") && js.includes("function zoomAt(") && read("assets/261201_0736_view-gestures_Laude.js").includes("e.button === 2 || e.shiftKey"), "옮기기");
console.log("pan zoom ok");
