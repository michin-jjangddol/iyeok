// 261130_2239 LAUDE: 인과 8방 — 부호·괘상 대응, 같은 거리, 반대괘 정반대, 한 효 차이 모서리 12개, 메뉴 연결.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const data = JSON.parse(read("data/hexagrams.json")), page = read("trigrams/directions/index.html"), js = read("trigrams/directions/261130_2239_directions_Laude.js");
assert.ok(page.includes("261130_2239_directions_Laude.js") && page.includes("261130_2239_language_Laude.js") && page.includes('id="dr-first"') && page.includes('id="dr-prev"') && page.includes('id="dr-next"'), "페이지");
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
