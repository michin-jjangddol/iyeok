// 261130_1848 LAUDE: 원본 261130_1841_hexagram-vectors_Laude.mjs. 효 ↔ 축 아래부터 인·지·천.
// 261130_1841 LAUDE: 64괘 단위벡터 좌표 — 길이 1, 모두 다름, 각도 = 1 − d/3.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const data = JSON.parse(read("data/hexagrams.json")), page = read("hexagrams/vectors/index.html"), home = read("index.html");
assert.ok(page.includes("261130_1848_vectors_Laude.js") && home.includes('href="hexagrams/vectors/"') && read("hexagrams/flower/index.html").includes('href="../vectors/"'), "연결");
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
console.log("hexagram vectors (261130_1848): passed");
