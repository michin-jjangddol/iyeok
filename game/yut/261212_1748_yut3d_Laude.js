// 261212_1748 LAUDE: 원본 261212_1742_yut3d_Laude.js. 바닥을 마당에 깐 멍석으로: 흙 마당(잔돌), 짚을 엮은 멍석(빗살 무늬·테두리·두께)(JJDD).
// 261212_1742 LAUDE: 입체 윷가락 네 개(JJDD). 8괘 3D처럼 캔버스에 직접 입체를 계산해 그린다(따로 3D 도구 없음).
//   윷가락 = 반원기둥: 한쪽은 평평한 배, 반대쪽은 둥근 등. 배가 위면 둥근 등으로 바닥에 눕고, 등이 위면 배로 엎드린다.
//   던지면 공중에서 돌고 뒤집히며 떨어져 한 번 튀고, 결과(배·등)에 맞는 면이 위로 오게 멈춘다.
//   장면(scene)은 하나, 보기(view)는 여럿(가운데 작은 판, 크게 보기). 크게 보기는 돌리기·키우기·줄이기·옮기기(조작은 assets의 view-gestures).
//   좌표: 바닥 z = 0, 판은 x·y가 −FLOOR/2 ~ FLOOR/2. 가락 자기 좌표: 길이 x, 너비 y, 배(평평한 면)는 z = 0, 둥근 등은 z < 0.
export const FLOOR = 12, LEN = 4.4, RAD = 0.5;
const ARC = 9; // 둥근 등을 나누는 수

// ---- 작은 벡터·회전 ----
const rotZ = (a, [x, y, z]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
const rotX = (a, [x, y, z]) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rotY = (a, [x, y, z]) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const LIGHT = (() => { const v = [-0.45, 0.35, 0.82], n = Math.hypot(...v); return v.map((c) => c / n); })();

// 가락 하나의 면들(자기 좌표). 면 = { pts, n, kind }
const MESH = (() => {
  const h = LEN / 2, faces = [];
  const sec = []; // 단면: 배(평평한 선) 양 끝에서 둥근 등으로
  for (let i = 0; i <= ARC; i++) { const a = Math.PI * (i / ARC); sec.push([RAD * Math.cos(a), -RAD * Math.sin(a)]); } // y, z (z ≤ 0)
  faces.push({ pts: [[-h, -RAD, 0], [h, -RAD, 0], [h, RAD, 0], [-h, RAD, 0]], n: [0, 0, 1], kind: "flat" });
  for (let i = 0; i < ARC; i++) {
    const [y1, z1] = sec[i], [y2, z2] = sec[i + 1], my = (y1 + y2) / 2, mz = (z1 + z2) / 2, l = Math.hypot(my, mz);
    faces.push({ pts: [[-h, y1, z1], [h, y1, z1], [h, y2, z2], [-h, y2, z2]], n: [0, my / l, mz / l], kind: "round" });
  }
  for (const s of [-1, 1]) faces.push({ pts: sec.map(([y, z]) => [s * h, y, z]), n: [s, 0, 0], kind: "end" });
  return faces;
})();

// ---- 장면: 네 가락의 자리와 떨어지는 움직임 ----
export function makeScene() {
  const sc = { sticks: null, layout: null, marked: -1, t0: 0, durs: [0, 0, 0, 0], tosses: null };
  // flats: [true=배가 위 …], layout: 261212_1737_toss_Laude.js scatter() 결과(비율), toss: 떨어지는 움직임을 할지
  sc.set = (flats, layout, marked, toss, now = performance.now()) => {
    sc.sticks = flats; sc.layout = layout; sc.marked = marked; sc.t0 = now;
    sc.durs = flats.map((_, i) => (toss ? 900 + i * 90 + Math.random() * 120 : 0));
    sc.tosses = flats.map(() => ({ dx: (Math.random() - 0.5) * 5, dy: (Math.random() - 0.5) * 4 - 3, up: 7 + Math.random() * 3, spin: (Math.random() < 0.5 ? -1 : 1) * (Math.PI * (1 + Math.random() * 2)), flips: 1 + Math.floor(Math.random() * 3), tumble: (Math.random() - 0.5) * 1.6 }));
  };
  sc.busyUntil = () => sc.t0 + Math.max(0, ...sc.durs);
  // 가락 i의 지금 모습: { pos, yaw, roll, tilt }
  sc.pose = (i, now = performance.now()) => {
    const lay = sc.layout ? sc.layout[i] : IDLE3[i];
    const flat = sc.sticks ? sc.sticks[i] : true;
    const x = (lay.x - 0.5) * FLOOR, y = (0.5 - lay.y) * FLOOR, yaw = (-lay.rot * Math.PI) / 180 + Math.PI / 2;
    const roll = flat ? 0 : Math.PI, z0 = flat ? RAD : 0; // 배가 위: 둥근 등으로 누워 배가 RAD 높이 / 등이 위: 배로 엎드려 z = 0
    const d = sc.durs[i];
    if (!d) return { pos: [x, y, z0], yaw, roll, tilt: 0 };
    const t = Math.min(1, Math.max(0, (now - sc.t0) / d)), T = sc.tosses[i];
    const a = Math.min(1, t / 0.78), e = 1 - (1 - a) * (1 - a) * (1 - a); // 떨어지는 동안(돌기·옮기기)
    let z = z0 + T.up * (1 - a * a);
    if (t > 0.78) z = z0 + 0.55 * Math.sin((Math.PI * (t - 0.78)) / 0.22) * (1 - t + 0.1); // 한 번 튐
    return { pos: [x + T.dx * (1 - e), y + T.dy * (1 - e), z], yaw: yaw - T.spin * (1 - e), roll: roll - T.flips * 2 * Math.PI * (1 - e), tilt: T.tumble * Math.sin(Math.PI * a) * (1 - t) };
  };
  return sc;
}
// 마당 잔돌(늘 같은 자리): [x, y, 반지름, 색 0~1], 멍석 밖에만
const PEBBLES = (() => { let sd = 7; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); const out = []; while (out.length < 90) { const x = (r() - 0.5) * FLOOR * 3.1, y = (r() - 0.5) * FLOOR * 3.1; if (Math.abs(x) < FLOOR / 2 + 0.4 && Math.abs(y) < FLOOR / 2 + 0.4) continue; out.push([x, y, 0.05 + r() * 0.12, r()]); } return out; })();
// 던지기 전: 가지런히
const IDLE3 = [0.32, 0.44, 0.56, 0.68].map((x, i) => ({ x, y: 0.5 + (i % 2 ? 0.01 : -0.01), rot: [-4, 2, -1, 3][i] }));

const world = (p, P) => add(rotZ(P.yaw, rotY(P.tilt, rotX(P.roll, p))), P.pos);
const turn = (n, P) => rotZ(P.yaw, rotY(P.tilt, rotX(P.roll, n)));

// ---- 보기: 캔버스 하나에 장면을 그린다 ----
//   opts: { elev(라디안, 위에서 내려다보는 각), yaw, zoom, dark() }
export function makeView(canvas, scene, opts = {}) {
  const ctx = canvas.getContext("2d");
  const v = { elev: opts.elev ?? 1.0, yaw: opts.yaw ?? 0, zoom: 1, pan: [0, 0] };
  const home = { elev: v.elev, yaw: v.yaw };
  v.reset = () => { v.elev = home.elev; v.yaw = home.yaw; v.zoom = 1; v.pan = [0, 0]; };
  v.rotate = (dx, dy) => { v.yaw += dx; v.elev = Math.min(1.5, Math.max(0.12, v.elev + dy)); };
  v.origin = () => [canvas.clientWidth / 2, canvas.clientHeight / 2];
  v.clamp = (z) => Math.min(6, Math.max(0.5, z));
  v.draw = (now = performance.now()) => {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(3, window.devicePixelRatio || 1);
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const dark = opts.dark ? opts.dark() : false;
    const ce = Math.cos(v.elev), se = Math.sin(v.elev);
    const D = 26, base = (Math.min(w, h) / (FLOOR * 1.05)) * (opts.fit ?? 1) * v.zoom, [ox, oy] = v.origin();
    const view = (p) => { const q = rotZ(-v.yaw, p); return [q[0], q[1] * se + q[2] * ce, -q[1] * ce + q[2] * se]; }; // 오른쪽, 위, 카메라 쪽
    const proj = (p) => { const [sx, sy, dz] = view(p), f = D / (D - dz); return { x: ox + v.pan[0] + sx * f * base, y: oy + v.pan[1] - sy * f * base, dz, f }; };
    const cam = [0, 0, D];
    // 마당(흙)과 잔돌
    const H = FLOOR / 2, Y = FLOOR * 1.6, T = 0.14; // 마당 반너비, 멍석 두께
    const rect = (h, z) => [[-h, -h, z], [h, -h, z], [h, h, z], [-h, h, z]].map(proj);
    poly(rect(Y, -T), dark ? "#3a3128" : "#d2bb95");
    for (const [x, y, r, c] of PEBBLES) { const q = proj([x, y, -T]); ctx.beginPath(); ctx.ellipse(q.x, q.y, Math.max(0.6, r * base * q.f), Math.max(0.4, r * base * q.f * (0.35 + 0.65 * se)), 0, 0, Math.PI * 2); ctx.fillStyle = dark ? `rgba(20,15,10,${0.25 + c * 0.2})` : `rgba(${120 + c * 40},${95 + c * 30},${65 + c * 20},0.45)`; ctx.fill(); }
    // 멍석: 두께(옆면) → 윗면 → 짚 빗살 무늬 → 테두리
    poly(rect(H + 0.08, -T), dark ? "#4a3f2c" : "#a8854d");
    poly(rect(H, 0), dark ? "#6b5a3c" : "#e2c88e", dark ? "#3b3122" : "#9c7a44", 1.2);
    ctx.lineWidth = Math.max(0.5, 0.05 * base); ctx.strokeStyle = dark ? "rgba(20,14,6,0.4)" : "rgba(130,92,36,0.38)";
    const ROW = 0.62, STEP = 0.42, M = 0.42; // 줄 간격, 빗살 간격, 테두리 폭
    ctx.beginPath();
    for (let r = 0, y = -H + M; y < H - M - 0.01; r++, y += ROW) {
      const sgn = r % 2 ? 1 : -1; // 줄마다 빗살 방향을 바꿔 엮은 결처럼
      for (let x = -H + M; x < H - M - STEP + 0.01; x += STEP) {
        const a = proj([x, y, 0.002]), b = proj([x + STEP * 0.9, y + sgn * ROW * 0.0 + ROW * 0.92, 0.002]);
        const c2 = proj([x + STEP * 0.9, y, 0.002]), d = proj([x, y + ROW * 0.92, 0.002]);
        if (sgn > 0) { ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); } else { ctx.moveTo(c2.x, c2.y); ctx.lineTo(d.x, d.y); }
      }
      const l = proj([-H + M, y, 0.002]), rr = proj([H - M, y, 0.002]); ctx.moveTo(l.x, l.y); ctx.lineTo(rr.x, rr.y); // 날줄
    }
    ctx.stroke();
    const rim = rect(H - M * 0.55, 0.003); // 테두리 감친 띠
    ctx.lineWidth = Math.max(1, 0.32 * base * 0.55); ctx.strokeStyle = dark ? "rgba(40,30,16,0.55)" : "rgba(150,112,58,0.55)";
    ctx.beginPath(); rim.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath(); ctx.stroke();
    // 그림자: 가락의 바닥 윤곽을 빛 반대쪽으로 비껴 바닥에
    if (scene) for (let i = 0; i < 4; i++) {
      const P = scene.pose(i, now), k = (z) => [-LIGHT[0] / LIGHT[2] * z, -LIGHT[1] / LIGHT[2] * z];
      const outline = [[-LEN / 2, -RAD, 0], [LEN / 2, -RAD, 0], [LEN / 2, RAD, 0], [-LEN / 2, RAD, 0]].map((p) => { const wp = world(p, P), s = k(Math.max(0, wp[2])); return proj([wp[0] + s[0], wp[1] + s[1], 0]); });
      const lift = Math.max(0, P.pos[2] - RAD);
      poly(outline, `rgba(70, 45, 20, ${Math.max(0.05, 0.26 - lift * 0.025)})`);
    }
    // 가락 면들: 먼 것부터
    const faces = [];
    if (scene) for (let i = 0; i < 4; i++) {
      const P = scene.pose(i, now);
      for (const F of MESH) {
        const wp = F.pts.map((p) => world(p, P)), n = turn(F.n, P);
        const vp = wp.map(view), vn = view(n), c = vp.reduce((a, p) => add(a, p), [0, 0, 0]).map((s) => s / vp.length);
        if (dot(vn, [cam[0] - c[0], cam[1] - c[1], cam[2] - c[2]]) <= 0) continue; // 뒷면
        faces.push({ pts: wp.map(proj), depth: c[2], light: 0.5 + 0.5 * Math.max(0, dot(n, LIGHT)), kind: F.kind, i, n, P });
      }
    }
    faces.sort((a, b) => a.depth - b.depth);
    for (const F of faces) {
      const col = F.kind === "flat" ? [252, 244, 222] : F.kind === "round" ? [196, 148, 92] : [214, 178, 128];
      const l = F.light * (F.kind === "flat" ? 1 : 1.05);
      poly(F.pts, `rgb(${col.map((c) => Math.round(Math.min(255, c * l))).join(",")})`, F.kind === "flat" ? "rgba(105,72,36,0.75)" : "rgba(95,62,30,0.35)", 0.8); // 261212_1748: 멍석 위에서도 가락 윤곽이 보이게
      if (F.kind === "flat") grain(F); // 배: 나뭇결 몇 줄
      if (F.i === scene.marked && (F.kind === "flat" || (F.kind === "round" && Math.abs(F.n[2]) > 0 && isTopArc(F)))) mark(F);
    }
    function isTopArc(F) { return dot(F.n, turn([0, 0, -1], F.P)) > 0.93; } // 둥근 등 한가운데 줄
    function mark(F) { // 빽도 가락 표시: 한쪽 끝 가까이 점
      const p = F.kind === "flat" ? [LEN / 2 - 0.55, 0, 0.01] : [LEN / 2 - 0.55, 0, -RAD - 0.01];
      const q = proj(world(p, F.P));
      ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(1.6, 0.17 * base * q.f), 0, Math.PI * 2); ctx.fillStyle = "#a8432f"; ctx.fill();
    }
    function grain(F) {
      ctx.strokeStyle = "rgba(160,120,70,0.22)"; ctx.lineWidth = 0.6;
      for (const y of [-0.22, 0.05, 0.28]) {
        const a = proj(world([-LEN / 2 + 0.25, y, 0.005], F.P)), b = proj(world([LEN / 2 - 0.25, y + 0.04, 0.005], F.P));
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    function poly(pts, fill, stroke, lw = 1) {
      ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    }
  };
  return v;
}
// 시험용: 가락이 바닥에 놓였을 때 위로 향한 면(배가 위면 true)
export function faceUp(scene, i) { const P = scene.pose(i, Infinity); return turn([0, 0, 1], P)[2] > 0; }
// 시험용: 가락 가장 낮은 점의 높이(바닥에 닿으면 0 가까이)
export function lowest(scene, i) { const P = scene.pose(i, Infinity); let m = Infinity; for (const F of MESH) for (const p of F.pts) m = Math.min(m, world(p, P)[2]); return m; }
