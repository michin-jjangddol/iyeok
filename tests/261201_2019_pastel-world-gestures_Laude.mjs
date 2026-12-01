// 261201_2019 LAUDE: 인과 8방 (예쁘게, SHANA) — 내용은 원본 그대로, 조작만 아이역 공용 조작과 같게.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const page = read("trigrams/directions/pretty/index.html"), js = read("trigrams/directions/pretty/261201_2019_pretty_Laude.js"), orig = read("trigrams/directions/pretty/261201_1253_pretty_Shana.js");
assert.ok(page.includes('src="261201_2019_pretty_Laude.js"') && page.includes("두 번 누르기나 0으로 처음 보기"), "페이지가 새 판을 씀");
assert.ok(js.includes("touches.TWO=THREE.TOUCH.DOLLY_PAN") && js.includes("zoomToCursor=true"), "두 손가락 확대·이동, 손가락 사이 가운데");
assert.ok(js.includes("t-lastTap.t<350") && js.includes("resetView();return;"), "두 번 누르기 = 처음 보기");
assert.ok(js.includes("controls._pan("), "Shift+방향키 옮기기");
// 조작 말고는 원본과 같다: 추가한 줄을 빼면 원본 줄이 모두 남아 있다
const added = new Set(js.split("\n").filter((l) => !orig.includes(l)));
for (const l of orig.split("\n")) if (!js.includes(l)) assert.ok(/pointerup|down=null|ArrowLeft','ArrowRight|e.key==='0'|let down=null|e.preventDefault\(\);const offset/.test(l), `원본 줄이 바뀜: ${l.slice(0, 80)}`);
assert.ok(added.size < 20, "바꾼 줄은 조작 부분만");
console.log("pastel world gestures ok");
