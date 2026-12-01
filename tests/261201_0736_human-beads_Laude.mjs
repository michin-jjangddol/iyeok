// 261201_0736 LAUDE: 원본 261201_0718_human-beads_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 원본 261129_1516_human-beads_Laude.mjs. 스크립트 261201_0718(공용 조작).
// 261129_1516 LAUDE: 8괘구슬과 인구슬 — 페이지·파일 연결 확인(동작은 브라우저 시험).
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const page = read("trigrams/beads/index.html"), js = read("trigrams/beads/261201_0736_human_Laude.js");
assert.ok(page.includes("261201_0736_human_Laude.js") && page.includes('id="hm"') && page.includes("8괘구슬과 인구슬"), "새 장");
assert.ok(page.indexOf('aria-labelledby="hm-title"') > page.indexOf('aria-labelledby="rods-title"'), "여의봉 장 아래");
assert.ok(js.includes('from "./261128_2101_coordinates_Shana.mjs"') && js.includes("SPOKE = Math.sqrt(3)"), "구슬 좌표, 살 길이 √3");
for (const id of ["hm-len", "hm-count", "hm-mul", "hm-strain", "hm-touch", "hm-touch-names", "hm-chips", "hm-edge", "hm-error"]) assert.ok(page.includes(`id="${id}"`), id);
assert.ok(existsSync(new URL("assets/i18n/261129_1516_language_Laude.js", R)));
console.log("human beads (261129_1516): passed");
