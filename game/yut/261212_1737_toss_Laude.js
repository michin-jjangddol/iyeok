// 261212_1737 LAUDE: 던진 윷가락이 바닥 판에 흩어져 떨어지는 자리(JJDD).
//   윷가락 네 개를 판 안 아무 데나 비스듬히 놓는다. 서로 떨어지기도 하고 겹치기도 한다.
//   모양(배·등)은 던지기 결과(261212_1708_throw_Laude.js)가 정하고, 여기서는 놓이는 자리와 각도만 정한다.
//   돌려주는 값: [{ x, y, rot, z }] — x·y는 판 안의 비율(0~1, 가락 가운데), rot는 도(°), z는 쌓이는 순서.

// 기울어진 가락(길이 L, 너비 W)이 차지하는 반너비·반높이
export function halfExtent(L, W, rotDeg) {
  const a = (rotDeg * Math.PI) / 180, s = Math.abs(Math.sin(a)), c = Math.abs(Math.cos(a));
  return { hx: (L / 2) * s + (W / 2) * c, hy: (L / 2) * c + (W / 2) * s };
}

// 판 크기 w×h(px), 가락 길이 L·너비 W(px)
export function scatter(rng, w, h, L, W, n = 4) {
  const out = [];
  // 한가운데 둘레에 모이되 퍼짐은 던질 때마다 다르게(가끔 멀리 튄 가락)
  const spread = 0.35 + rng() * 0.65;
  for (let i = 0; i < n; i++) {
    const rot = Math.round(rng() * 180 - 90);
    const { hx, hy } = halfExtent(L, W, rot);
    const minX = hx + 2, maxX = Math.max(minX, w - hx - 2), minY = hy + 2, maxY = Math.max(minY, h - hy - 2);
    const far = rng() < 0.2 ? 1 : spread; // 다섯에 하나쯤은 멀리
    // 겹쳐도 되지만 한 가락이 다른 가락에 통째로 가리지 않게: 가운데끼리 너비의 1.3배보다 가까우면 다시 고른다(몇 번만)
    let cx, cy;
    for (let t = 0; t < 12; t++) {
      const f = t < 4 ? far : 1; // 몇 번 안 되면 판 전체에서
      cx = clamp((minX + maxX) / 2 + (rng() - 0.5) * (maxX - minX) * f, minX, maxX);
      cy = clamp((minY + maxY) / 2 + (rng() - 0.5) * (maxY - minY) * f, minY, maxY);
      if (out.every((o) => Math.hypot(o.x * w - cx, o.y * h - cy) >= W * 1.3)) break;
    }
    out.push({ x: cx / w, y: cy / h, rot, z: 0 });
  }
  // 쌓이는 순서도 섞는다(나중에 떨어진 가락이 위)
  const order = out.map((_, i) => i).sort(() => rng() - 0.5);
  order.forEach((i, k) => { out[i].z = k + 1; });
  return out;
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// 던지기 전: 가지런히 놓인 윷가락(조금씩 비뚤게)
export const IDLE = [
  { x: 0.2, y: 0.5, rot: -6, z: 1 },
  { x: 0.4, y: 0.52, rot: 3, z: 2 },
  { x: 0.6, y: 0.49, rot: -2, z: 3 },
  { x: 0.8, y: 0.51, rot: 5, z: 4 },
];
