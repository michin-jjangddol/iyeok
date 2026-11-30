// 261201_0736 LAUDE: 원본 261201_0718_hexagram-space_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 원본 261130_1848_hexagram-space_Laude.mjs. 스크립트 261201_0718(공용 조작).
// 261130_1848 LAUDE: 원본 261130_1314_hexagram-space_Laude.mjs. 효 ↔ 축 아래부터 인·지·천.
// 261130_1314 LAUDE: 원본 261130_1251_hexagram-space_Laude.mjs. 스크립트 261130_1314, 진하기 5개.
// 261130_1251 LAUDE: 64괘 알아보기(3차원 형상) — 형상 수치와 페이지 연결.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const data = JSON.parse(read("data/hexagrams.json")), js = read("hexagrams/space/261201_0736_space_Laude.js"), page = read("hexagrams/space/index.html"), home = read("index.html");
assert.ok(page.includes("261201_0736_space_Laude.js") && ["axes", "cubeIn", "cubeOut", "sphereIn", "sphereOut"].every((k) => page.includes(`data-alpha="${k}"`)) && home.includes('href="hexagrams/space/"'), "페이지와 홈 연결");
for (let n = 1; n <= 6; n++) assert.ok(page.includes(`data-step="${n}"`), "단계 " + n);
// 형상: 땅 점 거리 1, 하늘 점 거리 √3, 작은 구 반지름 √3 − 1 은 가운데 구(반지름 1)에 한 점씩 닿는다
const R3 = Math.sqrt(3), SMALL = R3 - 1;
const sg = (lines) => [lines[0], lines[1], lines[2]].map((b) => (b ? 1 : -1)); // 인·지·천 = 1·2·3효
const tri = data.trigrams;
for (const t of Object.values(tri)) {
  const s = sg(t.lines);
  assert.ok(Math.abs(Math.hypot(...s.map((v) => v / R3)) - 1) < 1e-12 && Math.abs(Math.hypot(...s) - R3) < 1e-12);
  assert.ok(Math.abs(R3 - SMALL - 1) < 1e-12, "작은 구가 가운데 구에 닿음");
}
// 64괘 점: 모두 다르고, 작은 구 위에 있다. 천지비(위 건·아래 곤)는 가운데 구와 닿는 점(거리 1)
const pts = data.hexagrams.map((h) => { const c = sg(tri[h.upper].lines), d = sg(tri[h.lower].lines).map((v) => v / R3); return { h, p: c.map((v, a) => v + SMALL * d[a]), c }; });
assert.equal(new Set(pts.map((x) => x.p.map((v) => v.toFixed(6)).join())).size, 64, "64점 모두 다름");
for (const x of pts) assert.ok(Math.abs(Math.hypot(...x.p.map((v, a) => v - x.c[a])) - SMALL) < 1e-12);
const pi = pts.find((x) => x.h.upper === "qian" && x.h.lower === "kun");
assert.ok(Math.abs(Math.hypot(...pi.p) - 1) < 1e-12 && pi.h.titleKo === "천지비", "천지비 = 맞닿는 점");
assert.ok(js.includes("const BASE = [[0, -1, 0], [0, 0, 1], [-1, 0, 0]]"), "인 뒤에서 앞을 보는 오른손 보기");
assert.ok(js.includes("[lines[0], lines[1], lines[2]]"), "아래부터 인·지·천");
console.log("hexagram space (261130_1848): passed");
