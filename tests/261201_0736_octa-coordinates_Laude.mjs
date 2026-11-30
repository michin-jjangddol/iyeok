// 261201_0736 LAUDE: 원본 261201_0718_octa-coordinates_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 원본 261129_0158_octa-coordinates_Laude.mjs. 스크립트 261201_0718(공용 조작).
// 261129_0158 LAUDE: 8면체 면 자리 = 8구슬 좌표(JJDD).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { positionFromCode } from "../trigrams/beads/261128_2101_coordinates_Shana.mjs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const js = read("trigrams/more/261201_0736_octa_Laude.js"), page = read("trigrams/more/index.html");
assert.ok(page.includes("261201_0736_octa_Laude.js"), "페이지가 새 스크립트를 씀");
assert.ok(js.includes("const s = positionFromCode(code);") && js.includes("const BASE = BASE_VIEW;"), "구슬과 같은 좌표·보기");
// 8면체 면 중심 방향 = 그 괘의 구슬 자리(정육면체 꼭짓점). 반대괘 = 마주 보는 면.
for (let n = 0; n < 8; n++) {
  const c = n.toString(2).padStart(3, "0"), p = positionFromCode(c), q = positionFromCode((n ^ 7).toString(2).padStart(3, "0"));
  assert.deepEqual(p.map((v) => -v), q);
}
console.log("octa coordinates (261129_0158): passed");
