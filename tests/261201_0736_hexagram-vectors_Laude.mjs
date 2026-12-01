// 261201_0736 LAUDE: 원본 261201_0718_hexagram-vectors_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 원본 261130_2228_hexagram-vectors_Laude.mjs. 스크립트 261201_0718(공용 조작).
// 261130_2228 LAUDE: 원본 261130_2157_hexagram-vectors_Laude.mjs. 곱하기 규칙.
// 261130_2157 LAUDE: 원본 261130_2150_hexagram-vectors_Laude.mjs. 색 약속.
// 261130_2150 LAUDE: 원본 261130_2137_hexagram-vectors_Laude.mjs. 위 괘 · 아래 괘 고르기.
// 261130_2137 LAUDE: 원본 261130_2107_hexagram-vectors_Laude.mjs. 스크립트 261130_2137(칸 천·지·인).
// 261130_2107 LAUDE: 원본 261130_2003_hexagram-vectors_Laude.mjs. 이진수를 위 효부터(맨 오른쪽 = 1효).
// 261130_2003 LAUDE: 원본 261130_1938_hexagram-vectors_Laude.mjs. 스크립트 261130_2003(아래에서 위로).
// 261130_1938 LAUDE: 원본 261130_1848_hexagram-vectors_Laude.mjs. 이진수 차례.
// 261130_1848 LAUDE: 원본 261130_1841_hexagram-vectors_Laude.mjs. 효 ↔ 축 아래부터 인·지·천.
// 261130_1841 LAUDE: 64괘 단위벡터 좌표 — 길이 1, 모두 다름, 각도 = 1 − d/3.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const data = JSON.parse(read("data/hexagrams.json")), page = read("hexagrams/vectors/index.html"), home = read("index.html");
assert.ok(page.includes("261201_0736_vectors_Laude.js") && page.includes('id="vc3dx"') && page.includes("vc-h-lo") && page.includes("하늘 괘 (6~4효)") && page.includes('id="vc-up"') && page.includes('id="vc-lo"') && home.includes('href="hexagrams/vectors/"') && read("hexagrams/flower/index.html").includes('href="../vectors/"'), "연결");
const signs6 = (l) => l.map((b) => (b ? 1 : -1)), unit6 = (l) => signs6(l).map((v) => v / Math.sqrt(6));
const H = data.hexagrams, U = H.map((h) => unit6(h.lines));
for (const u of U) assert.ok(Math.abs(Math.hypot(...u) - 1) < 1e-12, "길이 1");
assert.equal(new Set(U.map((u) => u.map((v) => v.toFixed(6)).join())).size, 64, "64개 모두 다름");
for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) {
  const d = H[i].lines.filter((v, k) => v !== H[j].lines[k]).length, dot = U[i].reduce((t, v, k) => t + v * U[j][k], 0);
  assert.ok(Math.abs(dot - (1 - d / 3)) < 1e-12, "cos θ = 1 − d/3");
}
// 아래 괘 세 성분 = 8괘 단위벡터 ÷ √2
const tri = (k) => { const l = data.trigrams[k].lines; return [l[0], l[1], l[2]].map((b) => (b ? 1 : -1) / Math.sqrt(3)); };
for (const h of H) { const u = unit6(h.lines); tri(h.lower).forEach((v, k) => assert.ok(Math.abs(u[k] - v / Math.SQRT2) < 1e-12)); tri(h.upper).forEach((v, k) => assert.ok(Math.abs(u[3 + k] - v / Math.SQRT2) < 1e-12)); }
assert.deepEqual(signs6(data.hexagrams[2].lines), [1, -1, -1, -1, 1, -1], "수뢰준 = 1효부터 + − − − + −");
const bin = (l) => [...l].reverse().join("");
const bins = H.map((h) => bin(h.lines)).sort();
assert.equal(new Set(bins).size, 64, "이진수 64개 모두 다름");
assert.equal(bins[0], "000000"); assert.equal(bins[63], "111111");
const byBin = (b) => H.find((h) => bin(h.lines) === b);
assert.equal(byBin("000000").titleKo, "중지곤"); assert.equal(byBin("111111").titleKo, "중천건"); assert.equal(byBin("000111").titleKo, "지천태"); assert.equal(byBin("111000").titleKo, "천지비"); assert.equal(byBin("000001").titleKo, "지뢰복", "곤 바로 다음 = 1효만 양");
// 땅 + 하늘 더한 좌표: (1효 + 4효, 2효 + 5효, 3효 + 6효), 축마다 −2 · 0 · +2, 27자리(8 · 12 · 6 · 1 이 아니라 자리 수별 괘 수 1 · 2 · 4 · 8)
const sum3 = (l) => { const s = signs6(l); return [s[0] + s[3], s[1] + s[4], s[2] + s[5]]; };
const spots = new Map(); for (const h of H) { const k = sum3(h.lines).join(); spots.set(k, (spots.get(k) || 0) + 1); }
assert.equal(spots.size, 27);
assert.deepEqual([1, 2, 4, 8].map((c) => [...spots.values()].filter((x) => x === c).length), [8, 12, 6, 1]);
assert.deepEqual(sum3(byBin("111111").lines), [2, 2, 2]); assert.deepEqual(sum3(byBin("111000").lines), [0, 0, 0]); assert.deepEqual(sum3(byBin("001111").lines), [2, 0, 0], "위 진 + 아래 건 = 인 축");
assert.ok(page.includes('id="vc3d"'), "3차원 그래프");
// 곱하기: 효끼리 곱한 좌표(같은 효 = +1, 다른 효 = −1) — 다시 8괘 하나, 8괘 자리마다 8괘씩
const prod3 = (l) => { const s = signs6(l); return [s[0] * s[3], s[1] * s[4], s[2] * s[5]]; };
const mspots = new Map(); for (const h of H) { const k = prod3(h.lines).join(); mspots.set(k, (mspots.get(k) || 0) + 1); }
assert.equal(mspots.size, 8); assert.ok([...mspots.values()].every((c) => c === 8), "8괘 자리마다 8괘");
for (const h of H) { const d = h.lines.slice(0, 3).filter((v, i) => v !== h.lines[3 + i]).length; assert.equal(prod3(h.lines).reduce((t, v) => t + v, 0), 3 - 2 * d, "내적 = 3 − 2d"); }
assert.deepEqual(prod3(byBin("111111").lines), [1, 1, 1], "건 × 건 = 건"); assert.deepEqual(prod3(byBin("111000").lines), [-1, -1, -1], "천지비 곱 = 곤");
console.log("hexagram vectors (261130_2228): passed");
