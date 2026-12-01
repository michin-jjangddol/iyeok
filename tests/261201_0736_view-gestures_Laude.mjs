// 261201_0736 LAUDE: 원본 261201_0718_view-gestures_Laude.mjs. 스크립트 261201_0736.
// 261201_0718 LAUDE: 아이역 3차원 공용 조작 — 두 손가락 사이를 가운데로 확대(그 점 제자리), 함께 끌면 옮기기, 휠, 오른쪽 끌기, 처음 보기. 모든 3차원 그림이 이 조작을 씀.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const { attachGestures } = await import(new URL("assets/261201_0736_view-gestures_Laude.js", R));
// 가짜 캔버스
class Canvas extends EventTarget { clientWidth = 400; clientHeight = 300; getBoundingClientRect() { return { left: 10, top: 20 }; } setPointerCapture() {} }
const c = new Canvas();
let zoom = 1, pan = [0, 0], rot = [0, 0], taps = 0;
const g = attachGestures(c, { rotate: (dx, dy) => { rot[0] += dx; rot[1] += dy; }, getZoom: () => zoom, setZoom: (z) => { zoom = z; }, clamp: (z) => Math.min(4, Math.max(0.5, z)),
  getPan: () => pan, setPan: (p) => { pan = p; }, origin: () => [200, 150], reset: () => { zoom = 1; pan = [0, 0]; rot = [0, 0]; }, tap: () => taps++ });
const ev = (type, o) => { const e = new Event(type, { cancelable: true }); Object.assign(e, { button: 0, shiftKey: false, ...o }); c.dispatchEvent(e); return e; };
const screen = (q) => [200 + pan[0] + q[0] * zoom * 100, 150 + pan[1] - q[1] * zoom * 100]; // 투영(원근 없이)
// 두 손가락 벌리기: 손가락 사이 점은 제자리
const q = [0.7, -0.3], [sx, sy] = screen(q), cx = sx + 10, cy = sy + 20;
ev("pointerdown", { pointerId: 1, clientX: cx - 30, clientY: cy }); ev("pointerdown", { pointerId: 2, clientX: cx + 30, clientY: cy });
for (let i = 1; i <= 5; i++) { ev("pointermove", { pointerId: 1, clientX: cx - 30 - i * 10, clientY: cy }); ev("pointermove", { pointerId: 2, clientX: cx + 30 + i * 10, clientY: cy }); }
assert.ok(Math.abs(zoom - 160 / 60) < 1e-9, "벌린 만큼 확대");
const [ax, ay] = screen(q); assert.ok(Math.hypot(ax - sx, ay - sy) < 1e-9, "손가락 사이 점 제자리");
// 두 손가락 함께 끌기: 그만큼 옮김
const before = screen(q);
ev("pointermove", { pointerId: 1, clientX: cx - 80 + 25, clientY: cy + 15 }); ev("pointermove", { pointerId: 2, clientX: cx + 80 + 25, clientY: cy + 15 });
const after = screen(q); assert.ok(Math.abs(after[0] - before[0] - 25) < 1e-9 && Math.abs(after[1] - before[1] - 15) < 1e-9, "함께 끌면 옮김");
ev("pointerup", { pointerId: 1, clientX: 0, clientY: 0 }); ev("pointerup", { pointerId: 2, clientX: 0, clientY: 0 });
assert.equal(taps, 0, "두 손가락은 고르기 아님");
// 한 손가락 = 돌리기, 짧게 누르면 고르기
ev("pointerdown", { pointerId: 3, clientX: 100, clientY: 100 }); ev("pointermove", { pointerId: 3, clientX: 140, clientY: 90 }); ev("pointerup", { pointerId: 3, clientX: 140, clientY: 90 });
assert.ok(rot[0] > 0 && rot[1] < 0 && taps === 0, "한 손가락 돌리기");
ev("pointerdown", { pointerId: 4, clientX: 50, clientY: 50 }); ev("pointerup", { pointerId: 4, clientX: 50, clientY: 50 }); assert.equal(taps, 1, "누르기 = 고르기");
// 오른쪽 버튼 끌기 = 옮기기
const p0 = pan.slice(), r0 = rot.slice();
ev("pointerdown", { pointerId: 5, clientX: 100, clientY: 100, button: 2 }); ev("pointermove", { pointerId: 5, clientX: 130, clientY: 80 }); ev("pointerup", { pointerId: 5, clientX: 130, clientY: 80 });
assert.deepEqual([pan[0] - p0[0], pan[1] - p0[1]], [30, -20], "오른쪽 끌기 옮김"); assert.deepEqual(rot, r0, "오른쪽 끌기는 돌리지 않음");
// 휠: 마우스 자리 제자리
const w0 = screen([-0.2, 0.4]), wx = w0[0] + 10, wy = w0[1] + 20; ev("wheel", { clientX: wx, clientY: wy, deltaY: -200 });
const w1 = screen([-0.2, 0.4]); assert.ok(Math.hypot(w1[0] - w0[0], w1[1] - w0[1]) < 1e-9, "휠 확대 가운데 = 마우스");
// 두 번 누르기 = 처음 보기
ev("dblclick", {}); assert.deepEqual([zoom, ...pan], [1, 0, 0], "처음 보기");
// 모든 3차원 그림이 공용 조작을 쓴다
const pages = { "trigrams/more/index.html": ["261201_0736_octa_Laude.js"], "trigrams/beads/index.html": ["261201_0736_beads_Laude.js", "261201_0736_rods_Laude.js", "261201_0736_human_Laude.js"], "hexagrams/space/index.html": ["261201_0736_space_Laude.js"], "hexagrams/flower/index.html": ["261201_0736_flower_Laude.js"], "hexagrams/vectors/index.html": ["261201_0736_vectors_Laude.js"], "trigrams/directions/index.html": ["261201_0736_directions_Laude.js"] };
let canvases = 0;
for (const [p, scripts] of Object.entries(pages)) {
  const page = read(p);
  for (const s of scripts) {
    assert.ok(page.includes(`src="${s}"`), `${p}: ${s}`);
    const js = read(p.replace("index.html", s));
    assert.ok(js.includes("261201_0736_view-gestures_Laude.js") && !js.includes("pinch0"), `${s}: 공용 조작`);
    canvases += (js.match(/attachGestures\((canvas|cvx)/g) || []).length;
  }
}
assert.equal(canvases, 9, "3차원 그림 9개");
console.log("view gestures ok");
// 손가락으로 빨리 두 번 누르기 = 처음 보기(휴대폰엔 dblclick이 오지 않음)
globalThis.performance ??= { now: () => Date.now() };
ev("wheel", { clientX: 100, clientY: 100, deltaY: -300 }); assert.ok(zoom > 1);
const t0 = taps;
for (let i = 0; i < 2; i++) { ev("pointerdown", { pointerId: 20 + i, clientX: 120, clientY: 120, pointerType: "touch" }); ev("pointerup", { pointerId: 20 + i, clientX: 121, clientY: 120, pointerType: "touch" }); }
assert.deepEqual([zoom, ...pan], [1, 0, 0], "두 번 누르기 = 처음 보기"); assert.equal(taps, t0 + 1, "두 번째 누르기는 고르기 아님");
console.log("double tap ok");
