// 261203_1200 LAUDE: 원본 261203_1157_cheonjiin_Laude.mjs. 이어서 살펴보기에 천인지.
// 261203_1157 LAUDE: 원본 261202_2206_cheonjiin_Laude.mjs. '이어서 살펴보기' 없음.
// 261202_2206 LAUDE: 천지인 — 좌표·괘상·부호 대응, 같은 거리, 반대괘, 열두 모서리, 단계, 메뉴 위치·이어 보기 링크.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const js = read("cheonjiin/261202_2206_cheonjiin_Laude.js"), page = read("cheonjiin/index.html"), home = read("index.html");
const data = JSON.parse(read("data/hexagrams.json"));
// 페이지 스크립트의 순수 함수를 꺼내 쓴다(화면 코드는 브라우저에서만)
const pick = (start) => { const a = js.indexOf(start); return js.slice(a, js.indexOf("\n", a)).replace(/^export /, ""); };
const R3 = Math.sqrt(3), Rr = 2.0;
const signsOf = Function(`${pick("export const signsOf")}; return signsOf;`)();
const posOf = (code) => signsOf(code).map((v) => (v * Rr) / R3);
const EDGES = Function(js.slice(js.indexOf("export function EDGES"), js.indexOf("\n}\n", js.indexOf("export function EDGES")) + 2).replace("export ", "") + "return EDGES;")();
const T = Object.entries(data.trigrams).map(([id, t]) => ({ id, t, code: [...t.lines].reverse().join("") }));
for (const x of T) assert.deepEqual(signsOf(x.code), x.t.lines.map((b) => (b ? 1 : -1)), `${x.id}: 인·지·천 = 아래·가운데·위 효`);
assert.deepEqual(signsOf("001"), [1, -1, -1], "진 001"); assert.deepEqual(signsOf("100"), [-1, -1, 1], "간 100");
for (const x of T) assert.ok(Math.abs(Math.hypot(...posOf(x.code)) - Rr) < 1e-12, "같은 거리");
for (const x of T) { const o = [...x.code].map((c) => (c === "1" ? "0" : "1")).join(""); posOf(x.code).forEach((v, k) => assert.ok(Math.abs(v + posOf(o)[k]) < 1e-12, "반대괘 정반대")); }
const E = EDGES(); assert.equal(E.length, 12, "열두 모서리");
for (const [a, b] of E) assert.equal([0, 1, 2].filter((k) => a[k] !== b[k]).length, 1);
// 인과 8방과 같은 부호 규칙
const dr = read("trigrams/directions/261201_0736_directions_Laude.js");
assert.equal(pick("export const signsOf"), dr.slice(dr.indexOf("export const signsOf"), dr.indexOf("\n", dr.indexOf("export const signsOf"))).replace(/^export /, ""), "인과 8방과 같은 부호 규칙");
// 단계: 1~4, 5(구슬 8개), 6
const STATES = Function(`${pick("export const STATES")}; return STATES;`)();
assert.equal(STATES.length, 4 + 8 + 1); assert.deepEqual(STATES.at(-1), [6]); assert.deepEqual(STATES.slice(4, 12).map((s) => s[1]), [0, 1, 2, 3, 4, 5, 6, 7]);
for (let s = 1; s <= 6; s++) assert.ok(page.includes(`data-step="${s}"`), `${s}단계 설명`);
// 화면: 단계 표시·버튼은 그림 바로 아래, 공용 조작, 작은 발견
const c = page.indexOf('id="cj"'), stepno = page.indexOf('id="cj-stepno"'), nav = page.indexOf('id="cj-first"'), cap = page.indexOf('class="sp-cap cj-cap"');
assert.ok(c < stepno && stepno < nav && nav < cap, "단계 표시·버튼은 그림 바로 아래, 설명은 그 아래");
assert.ok(js.includes('from "../assets/261201_0736_view-gestures_Laude.js"'), "공용 조작");
for (const w of ["원점", "축", "평면", "벡터", "8방"]) assert.ok(page.includes(`<summary>${w}</summary>`), `작은 발견: ${w}`);
assert.ok(page.includes("아이역이 공간을 탐구하기 위해 정한 약속"), "전통과 아이역 약속 구분");
// 261203_1157: '이어서 살펴보기'는 뺐다(JJDD)
assert.ok(page.includes('<a href="cheoninji/"><span>천인지</span>') && (page.match(/<li><a href=/g) || []).length === 1, "이어서 살펴보기: 천인지 하나만");
// 홈 메뉴: 하나와 둘 → 천지인 → 8괘 → 64괘
const at = (s) => home.indexOf(`<summary>${s}</summary>`);
assert.ok(at("하나와 둘") < at("천지인") && at("천지인") < at("8괘") && at("8괘") < at("64괘"), "메뉴 순서");
assert.ok(home.includes('<a href="cheonjiin/">천지인 살펴보기 →</a>'), "천지인 살펴보기 →");
console.log("cheonjiin ok");
