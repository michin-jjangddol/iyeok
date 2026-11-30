// 261201_0736 LAUDE: 원본 261201_0718_view-gestures_Laude.js. 휴대폰에서도 두 번 누르기로 처음 보기(JJDD).
// 261201_0718 LAUDE: 아이역 3차원 그림의 같은 조작법(JJDD). 인과 8방(261201_0705)에서 쓰던 조작을 함께 쓰도록 뺐다.
//   한 손가락·왼쪽 끌기 = 돌리기
//   두 손가락 = 두 손가락 사이를 가운데로 키우기·줄이기(그 점은 화면에서 제자리) + 함께 끌면 옮기기
//   컴퓨터: 휠 = 마우스 자리를 가운데로 키우기, 오른쪽 버튼·Shift 끌기 = 옮기기
//   키보드: 화살표 = 돌리기, Shift+화살표 = 옮기기, + − = 키우기·줄이기, 0·Home = 처음 보기
//   두 번 누르기 = 처음 보기(옮긴 것까지)
//
// 쓰는 쪽은 화면 투영에 옮긴 만큼(pan, px)을 더한다: x = ox + pan[0] + …, y = oy + pan[1] − …
//   o.rotate(dx, dy)   돌리기(라디안)
//   o.getZoom() / o.setZoom(z) / o.clamp(z)
//   o.getPan() / o.setPan([x, y])
//   o.origin()         확대가 0일 때 그림 가운데(캔버스 안 px) — 투영식의 ox, oy
//   o.reset()          처음 보기(돌림·크기·옮김)
//   o.redraw()         다시 그리기를 부탁(계속 그리는 그림이면 생략)
//   o.tap(e)           거의 움직이지 않고 뗀 한 손가락(고르기)
//   o.start()          조작이 시작될 때(저절로 돌기 멈추기 등)
export function attachGestures(canvas, o) {
  const redraw = o.redraw || (() => {}), start = o.start || (() => {}), speed = o.speed ?? 0.011;
  const pts = new Map();
  let moved = 0, two = null, panDrag = false, lastTap = null;
  const local = (x, y) => { const r = canvas.getBoundingClientRect(); return [x - r.left, y - r.top]; };
  const pair = () => { const [a, b] = [...pts.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m: local((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) }; };
  function zoomAt(cx, cy, next) {
    const z0 = o.getZoom(), z = o.clamp(next);
    if (!(z > 0) || !(z0 > 0)) return;
    const k = z / z0, [ox, oy] = o.origin(), p = o.getPan();
    o.setPan([cx - ox - (cx - ox - p[0]) * k, cy - oy - (cy - oy - p[1]) * k]);
    o.setZoom(z);
  }
  const zoomBy = (f) => { zoomAt(canvas.clientWidth / 2, canvas.clientHeight / 2, o.getZoom() * f); redraw(); };
  const panBy = (dx, dy) => { const p = o.getPan(); o.setPan([p[0] + dx, p[1] + dy]); };
  const reset = () => { o.reset(); redraw(); };

  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("pointerdown", (e) => {
    start();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* 붙잡지 못해도 계속 */ }
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    if (pts.size === 1) { moved = 0; panDrag = e.button === 2 || e.shiftKey; }
    if (pts.size === 2) { two = pair(); moved = 99; }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pts.has(e.pointerId)) return;
    const [px, py] = pts.get(e.pointerId);
    pts.set(e.pointerId, [e.clientX, e.clientY]);
    const dx = e.clientX - px, dy = e.clientY - py;
    if (pts.size === 1) {
      moved += Math.abs(dx) + Math.abs(dy);
      if (panDrag) panBy(dx, dy); else o.rotate(dx * speed, dy * speed);
      redraw();
    } else if (pts.size === 2 && two) {
      const now2 = pair();
      zoomAt(two.m[0], two.m[1], (o.getZoom() * now2.d) / two.d); // 손가락 사이를 가운데로
      panBy(now2.m[0] - two.m[0], now2.m[1] - two.m[1]); // 함께 끌면 옮기기
      two = now2;
      redraw();
    }
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!pts.has(e.pointerId)) return;
    if (pts.size === 1 && moved < 6) {
      // 261201_0736: 손가락 두 번 누르기 = 처음 보기. 휴대폰은 touch-action: none이라 dblclick이 오지 않아 직접 센다
      const t = performance.now(), dbl = lastTap && t - lastTap.t < 350 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30;
      if (dbl && e.pointerType !== "mouse") { lastTap = null; start(); reset(); }
      else { lastTap = { t, x: e.clientX, y: e.clientY }; if (o.tap) o.tap(e); }
    } else lastTap = null;
    pts.delete(e.pointerId);
    two = pts.size === 2 ? pair() : null;
    if (pts.size === 1) { moved = 99; panDrag = false; } // 두 손가락에서 하나를 떼면 남은 손가락은 돌리기
  });
  canvas.addEventListener("pointercancel", (e) => { pts.delete(e.pointerId); two = null; });
  canvas.addEventListener("dblclick", () => { start(); reset(); });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault(); start();
    const [x, y] = local(e.clientX, e.clientY);
    zoomAt(x, y, o.getZoom() * Math.exp(-e.deltaY * 0.0015));
    redraw();
  }, { passive: false });
  canvas.addEventListener("keydown", (e) => {
    const st = 0.18, sp = 30;
    const acts = e.shiftKey
      ? { ArrowLeft: () => panBy(-sp, 0), ArrowRight: () => panBy(sp, 0), ArrowUp: () => panBy(0, -sp), ArrowDown: () => panBy(0, sp) }
      : { ArrowLeft: () => o.rotate(-st, 0), ArrowRight: () => o.rotate(st, 0), ArrowUp: () => o.rotate(0, -st), ArrowDown: () => o.rotate(0, st) };
    Object.assign(acts, { "+": () => zoomBy(1.15), "=": () => zoomBy(1.15), "-": () => zoomBy(1 / 1.15), "0": () => o.reset(), Home: () => o.reset() });
    if (!acts[e.key]) return;
    e.preventDefault(); start(); acts[e.key](); redraw();
  });
  return { zoomAt, zoomBy, panBy, reset };
}
