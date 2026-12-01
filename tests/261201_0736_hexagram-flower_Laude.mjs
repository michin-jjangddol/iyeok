// 261201_0736 LAUDE: 원본 261201_0718_hexagram-flower_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 원본 261130_1848_hexagram-flower_Laude.mjs. 스크립트 261201_0718(공용 조작).
// 261130_1848 LAUDE: 원본 261130_1808_hexagram-flower_Laude.mjs. 효 ↔ 축 아래부터 인·지·천.
// 261130_1808 LAUDE: 64괘 꽃 — 아홉 구와 땅 + 하늘 벡터 더하기.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const data = JSON.parse(read("data/hexagrams.json")), page = read("hexagrams/flower/index.html"), home = read("index.html");
assert.ok(page.includes("261201_0736_flower_Laude.js") && home.includes('href="hexagrams/flower/"') && read("hexagrams/space/index.html").includes('href="../flower/"'), "연결");
const u = (k) => [data.trigrams[k].lines[0], data.trigrams[k].lines[1], data.trigrams[k].lines[2]].map((b) => (b ? 1 : -1) / Math.sqrt(3));
const add = (a, b) => a.map((v, i) => v + b[i]), len = (v) => Math.hypot(...v), close = (a, b) => Math.abs(a - b) < 1e-12;
const ks = Object.keys(data.trigrams);
for (const a of ks) {
  assert.ok(close(len(u(a)), 1), "꽃잎 중심은 인에서 1 → 꽃잎 구(반지름 1)가 인을 지남");
  for (const b of ks) assert.ok(close(len(add(u(a), u(b)).map((v, i) => v - u(a)[i])), 1), "더한 끝은 땅 괘 꽃잎 구 위");
}
assert.ok(close(len(add(u("qian"), u("kun"))), 0), "건 + 곤 = 0");
assert.ok(add(u("qian"), u("qian")).every((v, i) => close(v, 2 * u("qian")[i])), "건 + 건 = 2 × 건");
const spots = new Map();
for (const h of data.hexagrams) { const k = add(u(h.lower), u(h.upper)).map((v) => v.toFixed(6)).join(); spots.set(k, (spots.get(k) || 0) + 1); }
const counts = [...spots.values()].sort((a, b) => a - b);
assert.equal(spots.size, 27, "27자리");
assert.deepEqual([1, 2, 4, 8].map((c) => counts.filter((x) => x === c).length), [8, 12, 6, 1], "두 배 8 · 한 효 12 · 두 효 6 · 상쇄 1");
// 건(1,1,1) + 진(1효만 양) = 인 축 양 방향만 남음
const s = add(u("qian"), u("zhen"));
assert.ok(s[0] > 1 && Math.abs(s[1]) < 1e-12 && Math.abs(s[2]) < 1e-12, "건 + 진 = 인 축");
console.log("hexagram flower (261130_1848): passed");
