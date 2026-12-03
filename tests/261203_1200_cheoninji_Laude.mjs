// 261203_1200 LAUDE: 천인지 — 효 대응(아래 지 · 가운데 인 · 위 천), 세우는 차례(지 → 인 → 천), 같은 거리, 반대괘, 열두 모서리, 천지인과의 차이, 링크.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const js = read("cheonjiin/cheoninji/261203_1200_cheoninji_Laude.js"), page = read("cheonjiin/cheoninji/index.html");
const data = JSON.parse(read("data/hexagrams.json"));
const line = (start) => { const a = js.indexOf(start); return js.slice(a, js.indexOf("\n", a)).replace(/^export /, ""); };
const signsOf = Function(`${line("export const signsOf")}; return signsOf;`)(); // 공간 [인 x(앞), 지 y(왼쪽), 천 z(위)]
const lineSigns = Function(`${line("export const lineSigns")}; return lineSigns;`)(); // 효 차례 [지, 인, 천]
const BUILD = Function(`${line("export const BUILD")}; return BUILD;`)();
const T = Object.entries(data.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") }));
for (const x of T) {
  const b = x.t.lines.map((v) => (v ? 1 : -1)); // 아래 효부터
  assert.deepEqual(lineSigns(x.code), b, `${x.id}: 지·인·천 = 아래·가운데·위 효`);
  assert.deepEqual(signsOf(x.code), [b[1], b[0], b[2]], `${x.id}: 공간 = 인(가운데 효) · 지(아래 효) · 천(위 효)`);
}
assert.deepEqual(lineSigns("001"), [1, -1, -1], "진 001 → 지·인·천 (+1, −1, −1)");
assert.deepEqual(signsOf("001"), [-1, 1, -1], "진 = 뒤 · 왼쪽 · 아래");
assert.deepEqual(lineSigns("100"), [-1, -1, 1], "간 100 → (−1, −1, +1)");
assert.deepEqual(BUILD, [1, 0, 2], "지축 → 인축 → 천축");
const R0 = 2.0, pos = (c) => signsOf(c).map((v) => (v * R0) / Math.sqrt(3));
for (const x of T) assert.ok(Math.abs(Math.hypot(...pos(x.code)) - R0) < 1e-12, "같은 거리");
for (const x of T) { const o = [...x.code].map((c) => (c === "1" ? "0" : "1")).join(""); pos(x.code).forEach((v, k) => assert.ok(Math.abs(v + pos(o)[k]) < 1e-12, "반대괘 정반대")); }
let edges = 0; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const a = T[i].code, b = T[j].code; if ([0, 1, 2].filter((k) => a[k] !== b[k]).length === 1) { edges++; const d = pos(a).map((v, k) => v - pos(b)[k]); assert.ok(Math.abs(Math.hypot(...d) - 2 * R0 / Math.sqrt(3)) < 1e-12); } }
assert.equal(edges, 12, "열두 모서리");
// 천지인과 견주면 아래·가운데 효의 축이 바뀐다
const cj = read("cheonjiin/261202_2206_cheonjiin_Laude.js"), cjLine = cj.slice(cj.indexOf("export const signsOf"), cj.indexOf("\n", cj.indexOf("export const signsOf"))).replace(/^export /, "");
const cjSigns = Function(`${cjLine}; return signsOf;`)();
for (const x of T) { const a = cjSigns(x.code), b = signsOf(x.code); assert.deepEqual([b[0], b[1], b[2]], [a[1], a[0], a[2]], "앞뒤·좌우 성분이 서로 바뀜"); }
// 화면
assert.ok(page.includes('<h2 class="sp-step-title"><span>2단계</span> · <span>지축 — 왼쪽과 오른쪽</span></h2>') && page.includes('<span>3단계</span> · <span>인축 — 앞과 뒤</span>'), "2단계 지축, 3단계 인축");
assert.ok(page.includes('<tr><th scope="row">지</th><td>왼쪽</td><td>오른쪽</td><td>아래 효</td></tr>') && page.includes('<tr><th scope="row">인</th><td>앞</td><td>뒤</td><td>가운데 효</td></tr>'), "좌표 약속 표");
assert.ok(page.includes('src="261203_1200_cheoninji_Laude.js"') && page.includes('src="../../assets/i18n/261203_1200_language_Laude.js"') && page.includes('<a href="../"><span>천지인</span>'), "연결");
assert.ok(js.includes('from "../../assets/261201_0736_view-gestures_Laude.js"') && js.includes('fetch("../../data/hexagrams.json")'), "경로");
assert.ok(read("cheonjiin/index.html").includes('<a href="cheoninji/"><span>천인지</span>'), "천지인 → 천인지");
console.log("cheoninji ok");
