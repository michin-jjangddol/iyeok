// 261217_1827 LAUDE: 원본 261209_1230_cheoninji_Laude.mjs. 언어 사전 새 판(261217_1827)을 보게만 바꿈.
// 261209_1230 LAUDE: 원본 261208_1250_cheoninji_Laude.mjs. 화면 스크립트·계단 말판·3D 규칙·언어 사전 261209_1230(단 수 1·2·3단).
// 261208_1250 LAUDE: 원본 261208_1240_cheoninji_Laude.mjs. 화면 스크립트·언어 사전 261208_1250(혼자는 왼쪽).
// 261208_1240 LAUDE: 원본 261208_1230_cheoninji_Laude.mjs. 화면 스크립트·언어 사전 261208_1240(던지기 단추 자리).
// 261208_1230 LAUDE: 원본 261208_1212_cheoninji_Laude.mjs. 화면 스크립트·언어 사전 261208_1230(말판 길이).
// 261208_1212 LAUDE: 원본 261208_1206_cheoninji_Laude.mjs. 언어 사전 261208_1212(아이소 → 등각도).
// 261208_1206 LAUDE: 원본 261208_0920_cheoninji_Laude.mjs. 언어 사전 261208_1206.
// 261208_0920 LAUDE: 원본 261208_0720_cheoninji_Laude.mjs. 언어 사전 261208_0920.
// 261207_1853 LAUDE: 원본 261207_1843_cheoninji_Laude.mjs. 언어 사전 261207_1853.
// 261207_1843 LAUDE: 원본 261207_1246_cheoninji_Laude.mjs. 언어 사전 261207_1843.
// 261207_1246 LAUDE: 원본 261203_1205_cheoninji_Laude.mjs. 언어 사전 261207_1246.
// 261203_1205 LAUDE: 원본 261203_1200_cheoninji_Laude.mjs. 천인지 — 지축 = 앞·뒤(아래 효), 인축 = 왼쪽·오른쪽(가운데 효), 천축 = 위·아래(위 효). 구슬 자리는 천지인과 같고 축 이름만 인·지가 바뀐다.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const js = read("cheonjiin/cheoninji/261203_1205_cheoninji_Laude.js"), page = read("cheonjiin/cheoninji/index.html");
const cj = read("cheonjiin/261202_2206_cheonjiin_Laude.js");
const data = JSON.parse(read("data/hexagrams.json"));
const line = (src, start) => { const a = src.indexOf(start); return src.slice(a, src.indexOf("\n", a)).replace(/^export /, ""); };
const signsOf = Function(`${line(js, "export const signsOf")}; return signsOf;`)(); // 공간 [x 앞, y 왼쪽, z 위]
const block = (src) => { const a = src.indexOf("export const AXIS = ["); return src.slice(a, src.indexOf("];", a) + 2).replace("export ", ""); };
const AXIS = Function(`${block(js)}; return AXIS;`)(), AXIS_CJ = Function(`${block(cj)}; return AXIS;`)();
assert.deepEqual(AXIS.map((a) => [a.name, a.pos, a.neg]), [["지", "앞", "뒤"], ["인", "왼쪽", "오른쪽"], ["천", "위", "아래"]], "천인지: x 지(앞·뒤) · y 인(왼쪽·오른쪽) · z 천");
assert.deepEqual(AXIS_CJ.map((a) => [a.name, a.pos, a.neg]), [["인", "앞", "뒤"], ["지", "왼쪽", "오른쪽"], ["천", "위", "아래"]], "천지인은 그대로");
assert.equal(AXIS[0].color, AXIS_CJ[1].color, "색은 이름을 따라감(지)"); assert.equal(AXIS[1].color, AXIS_CJ[0].color, "색은 이름을 따라감(인)");
assert.equal(line(js, "export const signsOf"), line(cj, "export const signsOf"), "구슬 자리는 천지인과 같음");
const T = Object.entries(data.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") }));
for (const x of T) assert.deepEqual(signsOf(x.code), x.t.lines.map((v) => (v ? 1 : -1)), `${x.id}: 지(아래 효)·인(가운데 효)·천(위 효)`);
const words = (c) => signsOf(c).map((v, i) => (v > 0 ? AXIS[i].pos : AXIS[i].neg)).join("·");
assert.equal(words("001"), "앞·오른쪽·아래", "진 001"); assert.equal(words("100"), "뒤·오른쪽·위", "간 100");
const R0 = 2.0, pos = (c) => signsOf(c).map((v) => (v * R0) / Math.sqrt(3));
for (const x of T) assert.ok(Math.abs(Math.hypot(...pos(x.code)) - R0) < 1e-12, "같은 거리");
for (const x of T) { const o = [...x.code].map((c) => (c === "1" ? "0" : "1")).join(""); pos(x.code).forEach((v, k) => assert.ok(Math.abs(v + pos(o)[k]) < 1e-12, "반대괘 정반대")); }
let edges = 0; for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) if ([0, 1, 2].filter((k) => T[i].code[k] !== T[j].code[k]).length === 1) edges++;
assert.equal(edges, 12, "열두 모서리");
// 축은 AXIS 차례(x → y → z) = 지 → 인 → 천으로 세운다
assert.ok(js.includes("if (step < a + 2) return;"), "세우는 차례 = 지 → 인 → 천");
assert.ok(js.includes('"지·인·천 성분"'), "성분 이름");
// 화면 글
assert.ok(page.includes("<span>2단계</span> · <span>지축 — 앞과 뒤</span>") && page.includes("<span>3단계</span> · <span>인축 — 왼쪽과 오른쪽</span>"), "2단계 지축(앞·뒤), 3단계 인축(왼쪽·오른쪽)");
assert.ok(page.includes('<tr><th scope="row">지</th><td>앞</td><td>뒤</td><td>아래 효</td></tr>') && page.includes('<tr><th scope="row">인</th><td>왼쪽</td><td>오른쪽</td><td>가운데 효</td></tr>'), "좌표 약속 표");
assert.ok(page.includes("곧 앞 · 오른쪽 · 아래") && page.includes("지축(앞·뒤), 인축(왼쪽·오른쪽)"), "예시·작은 발견");
assert.ok(page.includes('src="261203_1205_cheoninji_Laude.js"') && page.includes('src="../../assets/i18n/261217_1827_language_Laude.js"') && page.includes('<a href="../"><span>천지인</span>'), "연결");
assert.ok(read("cheonjiin/index.html").includes('<a href="cheoninji/"><span>천인지</span>'), "천지인 → 천인지");
console.log("cheoninji ok");
