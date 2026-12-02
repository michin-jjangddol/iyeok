// 261202_1155 LAUDE: 첨점 뽑기 배치 — 하나첨점은 본괘 자리 하나만(지괘 빈 자리가 hidden 인데 보이던 문제), 패와 통 사이 띄움.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const page = read("lots/try/index.html"), css = read("lots/try/261202_1155_try_Laude.css");
assert.ok(page.includes('href="261202_1155_try_Laude.css"'), "새 CSS");
assert.ok(/\.lots-slot\[hidden\] \{ display: none; \}/.test(css) && /\.lots-btn\[hidden\] \{ display: none; \}/.test(css), "hidden 이 덮이지 않음");
assert.ok(/\.lots-tube \{ margin-top: 1\.6rem; \}\s*$/.test(css), "패와 통 사이 띄움(마지막 규칙)");
assert.ok(read("lots/try/261202_0755_try_Laude.js").includes('$("slot-changed").hidden = !two;'), "하나첨점이면 지괘 자리 숨김");
console.log("lots layout ok");
