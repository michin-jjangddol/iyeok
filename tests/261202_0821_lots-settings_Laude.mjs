// 261202_0821 LAUDE: 원본 261202_0755_lots-settings_Laude.mjs. 아이역 순서 배열은 64부터.
// 261202_0755 LAUDE: 원본 261202_0744_lots-settings_Laude.mjs. [첨점]이 실제 뽑기(try/)로 이어짐.
// 261202_0744 LAUDE: 첨점 맛보기 — 설정 기본값·저장·복원, 순서 번호 계산, 메뉴 연결, 설명 원칙.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
// 가짜 localStorage
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const M = await import(new URL("lots/261202_0744_settings_Laude.js", R));
assert.deepEqual(M.loadSettings(), { method: "one", replace: true, order: "kingwen" }, "기본값: 하나첨점 · 다시 넣기 켜기 · 문왕괘서");
assert.ok(M.saveSettings({ method: "two", replace: false, order: "iyeok" }));
assert.deepEqual(M.loadSettings(), { method: "two", replace: false, order: "iyeok" }, "저장·복원");
store.set(M.STORAGE_KEY, JSON.stringify({ method: "x", replace: "yes", order: 3 }));
assert.deepEqual(M.loadSettings(), { method: "one", replace: true, order: "kingwen" }, "틀린 값은 기본값");
store.set(M.STORAGE_KEY, "{망가진"); assert.deepEqual(M.loadSettings(), M.DEFAULT_SETTINGS, "망가진 저장값");
// 번호
const H = JSON.parse(read("data/hexagrams.json")).hexagrams, by = (n) => H.find((h) => h.number === n);
assert.equal(M.tileLabel(by(1), "kingwen"), "01(문)"); assert.equal(M.tileLabel(by(2), "kingwen"), "02(문)");
assert.equal(M.binOf(by(2).lines), "000000"); assert.equal(M.tileLabel(by(2), "iyeok"), "01(아)");
assert.equal(M.binOf(by(1).lines), "111111"); assert.equal(M.tileLabel(by(1), "iyeok"), "64(아)");
assert.equal(M.binOf(by(24).lines), "000001", "지뢰복 = 1효만 양"); assert.equal(M.tileLabel(by(24), "iyeok"), "02(아)");
for (const order of M.ORDERS) {
  const a = M.arrange(H, order).map((h) => M.numberOf(h, order));
  assert.deepEqual(a, Array.from({ length: 64 }, (_, i) => i + 1), `${order}: 1~64 한 번씩`);
}
assert.equal(new Set(H.map((h) => M.binOf(h.lines))).size, 64, "식별자 64개 모두 다름");
assert.deepEqual(M.summaryParts({ method: "one", replace: false, order: "iyeok" }), ["하나첨점", "아이역 순서"], "하나첨점이면 다시 넣기 안 보임");
assert.deepEqual(M.summaryParts({ method: "two", replace: true, order: "kingwen" }), ["둘첨점", "첫 패 다시 넣기 켜기", "문왕괘서 순서"]);
// 메뉴·페이지
const home = read("index.html"), menu = read("lots/index.html"), opt = read("lots/options/index.html");
const i = (s) => home.indexOf(s);
assert.ok(i('href="app/">동전점 맛보기 →') < i('href="yarrow/">시초점 맛보기 →') && i('href="yarrow/">시초점 맛보기 →') < i('href="lots/">첨점 맛보기 →'), "동전점 → 시초점 → 첨점");
assert.ok(menu.includes('id="lots-start" href="try/"') && menu.includes('href="options/">설정') && !menu.includes("첨점 뽑기 준비 중"), "[첨점]은 뽑기로, [설정]");
assert.ok(menu.includes("아이역에서 정한 첨점 방식") && !/확률 분포가 같|같은 확률/.test(menu + opt), "설명 원칙");
assert.ok(opt.includes('id="lots-replace-set" hidden') && opt.includes("(둘첨점에서만)"), "다시 넣기는 둘첨점에서만");
assert.ok(read("lots/options/261202_0744_lots-options_Laude.js").includes('$("lots-replace-set").hidden = settings.method !== "two"'));
const optJs = read("lots/options/261202_0821_lots-options_Laude.js");
assert.ok(opt.includes('src="261202_0821_lots-options_Laude.js"') && optJs.includes('settings.order === "iyeok" ? list.reverse() : list'), "아이역 배열은 64(아)부터");
console.log("lots settings ok");
