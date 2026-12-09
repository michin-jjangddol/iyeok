// 261209_1230 LAUDE: 원본 261208_1230_stair_Laude.js. 단 수 고르기 1·2·3단(JJDD·SHANA) — 한 묶음(곤 → 건)의 안쪽 모양·칸 수는 그대로,
//   다음 묶음은 통째로 천축 방향으로 LEVEL_RISE(8)만큼 올린다(2단 곤 z 4 · 3단 곤 z 12 — 앞 단 건보다 1 높다).
//   단 사이: 앞 단의 건 → 다음 단의 곤을 연결 계단(대각선과 같은 칸 수, 높이는 1 오른다 — 다른 구간과 같은 계단)으로 잇는다. 갈림길은 없다.
//   인은 전체 길의 양 끝에만: 땅 쪽 인은 1단 곤 아래(그대로), 하늘 쪽 인은 맨 윗단 건 위.
//   칸마다 level(0부터)을 두고, 팔괘 칸은 index(0 곤 … 7 건)와 level 로 구별한다. stations[level * 8 + index].
//   1단은 지금까지와 같은 좌표·칸 수(짧게 36 · 보통 46 · 길게 60칸).
// 261208_1230 LAUDE: 원본 261208_0715_stair_Laude.js. 말판 길이 고르기(JJDD) — 팔괘 자리·곡선 모양·인 자리는 그대로, 구간 가운데 칸 수만 바꾼다.
//   짧게: 곡선 3칸 · 대각선 4칸(모두 36칸) / 보통: 곡선 4칸 · 대각선 6칸(모두 46칸, 지금까지와 같음) / 길게: 곡선 6칸 · 대각선 8칸(모두 60칸).
// 261208_0715 LAUDE: 원본 261207_1843_stair_Laude.js. 출발·도착 인을 천축(x = y = 0) 위로 옮김 — 땅 쪽 인은 곤보다 0.5 낮게(z −4.5), 하늘 쪽 인은 건보다 0.5 높게(z 3.5).
//   인과 곤 사이, 건과 인 사이에 디딤 칸 2개씩(LEAD)을 더한다(높이는 고르게). 팔괘 8 + 사이 34 + 인 쪽 4 = 46칸, 논리 번호 0 … 45(JJDD).
// 261207_1843 LAUDE: 원본 261207_1246_stair_Laude.js. 말판 좌표·42칸은 그대로, 그리기용 계산을 더함 — 수평 디딤판(treadOf)과 말판을 감싸는 투명 구(boundingSphere)(JJDD·SHANA).
// 261207_1246 LAUDE: 8괘 게임(3D)의 계단 말판(JJDD 구상, SHANA 정리). 화면과 떨어진 순수 계산.
//   게임 좌표: x = 지축, y = 인축, z = 천축(수직). 이 게임만의 계단 배치이며 정육면체 꼭짓점·단위벡터 배치가 아니다.
//   팔괘 자리: 가로 ±4, 높이는 곤 −4 → 건 +3 으로 한 칸씩. 길: 곤 → 진 → 감 → 태 → 간 → 리 → 손 → 건 하나로 이어진다.
//   구간별 가운데 칸: 곡선 4칸 · 대각선 6칸(양 끝 팔괘 칸은 빼고 센다). 팔괘 8 + 가운데 34 = 42칸, 곤에서 건까지 41번 이동.
//   논리 칸 번호(0 … 41)와 3D 좌표를 나눈다. 규칙(동전·이동·잡기·반대괘 점프·도착)은 2D 게임의 규칙 모듈을 그대로 쓴다.
import { ORDER, CODE } from "../261130_0649_rules_Laude.js";

export const STATION_XYZ = {
  kun: [-4, -4, -4], zhen: [4, -4, -3], kan: [-4, 4, -2], dui: [4, 4, -1],
  gen: [-4, -4, 0], li: [4, -4, 1], xun: [-4, 4, 2], qian: [4, 4, 3],
};
// 구간: 가로 모양과 가운데 칸 수. curve = 바깥(bulge 쪽 y)으로 휘는 곡선, line = 가로 대각선.
const BULGE = 3.2; // 곡선이 바깥으로 휘는 정도(가로)
export const SEGMENTS = [
  { from: "kun", to: "zhen", shape: "curve", side: -1, mid: 4 },
  { from: "zhen", to: "kan", shape: "line", mid: 6 },
  { from: "kan", to: "dui", shape: "curve", side: 1, mid: 4 },
  { from: "dui", to: "gen", shape: "line", mid: 6 },
  { from: "gen", to: "li", shape: "curve", side: -1, mid: 4 },
  { from: "li", to: "xun", shape: "line", mid: 6 },
  { from: "xun", to: "qian", shape: "curve", side: 1, mid: 4 },
];

// 구간의 가로 위치(t: 0 → 1). 곡선은 2차 베지어(가운데 조절점을 바깥쪽 y 로).
function flat(seg, t) {
  const a = seg.a ?? STATION_XYZ[seg.from], b = seg.b ?? STATION_XYZ[seg.to]; // 261209_1230: 단 사이 연결은 끝점을 직접 준다
  if (seg.shape === "line") return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const c = [(a[0] + b[0]) / 2, a[1] + seg.side * BULGE * 2]; // 2차 베지어의 꼭대기 = 조절점의 반쯤
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
}
// 경로 길이를 따라 고르게: t 값 표를 만들어 길이 비율 s(0 → 1)에 맞는 t 를 찾는다
function arcTable(seg, n = 240) {
  const pts = Array.from({ length: n + 1 }, (_, i) => flat(seg, i / n)), acc = [0];
  for (let i = 1; i <= n; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, acc, total: acc[n], n };
}
function atLength(tab, s) {
  const want = s * tab.total;
  let i = tab.acc.findIndex((v) => v >= want);
  if (i <= 0) return tab.pts[0];
  const f = (want - tab.acc[i - 1]) / (tab.acc[i] - tab.acc[i - 1] || 1);
  return [tab.pts[i - 1][0] + (tab.pts[i][0] - tab.pts[i - 1][0]) * f, tab.pts[i - 1][1] + (tab.pts[i][1] - tab.pts[i - 1][1]) * f];
}
// 높이: 구간 안에서 진행률(길이 비율)에 따라 고르게 — 출발 괘 높이에서 1 올라 도착 괘 높이
const heightAt = (seg, s) => { const a = seg.a ?? STATION_XYZ[seg.from], b = seg.b ?? STATION_XYZ[seg.to]; return a[2] + (b[2] - a[2]) * s; }; // 261209_1230: 끝점 높이 사이(늘 1 오른다)

// 칸 목록(논리 번호 0 … 41)과 그리기용 곡선 점
export const IN_XYZ = { earth: [0, 0, -4.5], heaven: [0, 0, 3.5] }; // 261208_0715: 천축 위
export const LEAD = 2; // 261208_0715: 인과 곤 · 건과 인 사이의 칸 수
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// 261208_1230: 말판 길이 — 구간 가운데 칸 수(곡선 · 대각선)
export const STAIR_LENGTHS = { short: { curve: 3, line: 4 }, normal: { curve: 4, line: 6 }, long: { curve: 6, line: 8 } };
export const midOf = (seg, len = "normal") => (STAIR_LENGTHS[len] ?? STAIR_LENGTHS.normal)[seg.shape];
// 261209_1230: 단 수 — 묶음마다 천축으로 LEVEL_RISE 만큼 올린다
export const LEVEL_RISE = 8, MAX_LEVELS = 3;
export const stationXYZ = (k, level = 0) => { const v = STATION_XYZ[k]; return [v[0], v[1], v[2] + LEVEL_RISE * level]; };
export const levelsOf = (n) => Math.min(Math.max(1, Math.floor(Number(n)) || 1), MAX_LEVELS);
export const inXYZ = (levels = 1) => ({ earth: IN_XYZ.earth.slice(), heaven: [IN_XYZ.heaven[0], IN_XYZ.heaven[1], IN_XYZ.heaven[2] + LEVEL_RISE * (levelsOf(levels) - 1)] });
// 단 사이 연결 구간: 앞 단 건 → 다음 단 곤(효 셋이 다르다 = 대각선과 같은 칸 수)
export const LINK = { from: "qian", to: "kun", shape: "line" };
export function makeStair(len = "normal", levels = 1) {
  const L = levelsOf(levels), ends = inXYZ(L), cells = [], stations = [], curve = [];
  let p = 0;
  const lift = (seg, l) => ({ ...seg, a: stationXYZ(seg.from, l), b: stationXYZ(seg.to, seg.link ? l + 1 : l) });
  // 261208_0715: 땅 쪽 인 → 곤 사이 칸
  for (let j = 1; j <= LEAD; j++) cells[p++] = { stone: 0, lead: "earth", level: 0, xyz: lerp(ends.earth, STATION_XYZ.kun, j / (LEAD + 1)) };
  stations.push(p); cells[p] = { station: "kun", index: 0, level: 0, xyz: stationXYZ("kun", 0) };
  for (let l = 0; l < L; l++) {
    const segs = SEGMENTS.map((s) => lift(s, l));
    if (l < L - 1) segs.push(lift({ ...LINK, link: true }, l));
    segs.forEach((seg, k) => {
      const tab = arcTable(seg), steps = midOf(seg, len) + 1, d = [...CODE[seg.from]].filter((c, i) => c !== CODE[seg.to][i]).length, toLevel = seg.link ? l + 1 : l;
      for (let j = 1; j <= steps; j++) {
        const s = j / steps, [x, y] = atLength(tab, s);
        p++;
        if (j === steps) { stations.push(p); cells[p] = { station: seg.to, index: seg.link ? 0 : k + 1, level: toLevel, xyz: seg.b.slice() }; }
        else cells[p] = seg.link ? { stone: d, level: l, link: true, xyz: [x, y, heightAt(seg, s)] } : { stone: d, level: l, seg: k, xyz: [x, y, heightAt(seg, s)] };
      }
      // 그리기용: 구간을 촘촘히(높이도 길이 비율로)
      for (let i = 0; i <= 40; i++) { const s = i / 40, [x, y] = atLength(tab, s); curve.push({ seg: k, level: l, link: !!seg.link, xyz: [x, y, heightAt(seg, s)] }); }
    });
  }
  // 261208_0715: 건 → 하늘 쪽 인 사이 칸(맨 윗단)
  const top = stationXYZ("qian", L - 1);
  for (let j = 1; j <= LEAD; j++) cells[++p] = { stone: 0, lead: "heaven", level: L - 1, xyz: lerp(top, ends.heaven, j / (LEAD + 1)) };
  return { cells, stations, curve, N: p, levels: L, inXYZ: ends };
}

// 규칙 모듈이 쓰는 말판 꼴({ len, levels, N, cells, stations })로
export function makeStairBoard(len = "normal", levels = 1) {
  const S = STAIR_LENGTHS[len] ? len : "normal", st = makeStair(S, levels);
  return { len: "stair", size: S, levels: st.levels, N: st.N, cells: st.cells, stations: st.stations, curve: st.curve, inXYZ: st.inXYZ };
}
// 261209_1230: 칸 수 풀이 — 한 단(팔괘 8 + 사이) · 단 사이 연결 · 인 쪽 · 모두
export function stairCounts(len = "normal", levels = 1) {
  const S = STAIR_LENGTHS[len] ? len : "normal", L = levelsOf(levels);
  const per = 8 + SEGMENTS.reduce((t, s) => t + midOf(s, S), 0), link = midOf(LINK, S);
  return { per, link, lead: 2 * LEAD, levels: L, total: per * L + link * (L - 1) + 2 * LEAD };
}
// 출발·도착 인: 261208_0715부터 천축 위(IN_XYZ는 위에서 정한다)
export function xyzOf(board, pos) {
  if (pos === -1) return (board.inXYZ ?? IN_XYZ).earth;
  if (pos === board.N + 1) return (board.inXYZ ?? IN_XYZ).heaven; // 261209_1230: 단 수에 따라 하늘 쪽 인 높이
  return board.cells[pos]?.xyz;
}
export { ORDER };

// ---- 261207_1843: 계단 그리기 — 칸마다 수평 디딤판(윗면은 그 칸 높이 그대로, 기울이지 않는다) ----
// 디딤판은 이동 방향(가로)을 따라 놓은 직사각형. 팔괘 칸은 크게. 두께는 그리기용(좌표는 바꾸지 않는다).
export const TREAD = { stone: { len: 0.95, wid: 0.95, th: 0.16 }, station: { len: 1.35, wid: 1.35, th: 0.24 }, in: { len: 1.0, wid: 1.0, th: 0.2 } };
function flatDir(board, pos) { // 앞뒤 칸을 잇는 가로 방향(단위벡터)
  const at = (p) => xyzOf(board, Math.min(board.N + 1, Math.max(-1, p)));
  const a = at(pos - 1), b = at(pos + 1), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  return l > 1e-9 ? [dx / l, dy / l] : [1, 0];
}
export function treadOf(board, pos) {
  const xyz = xyzOf(board, pos), kind = pos < 0 || pos > board.N ? "in" : board.cells[pos].station ? "station" : "stone";
  const { len, wid, th } = TREAD[kind], [ux, uy] = flatDir(board, pos), [vx, vy] = [-uy, ux];
  const corner = (a, b) => [xyz[0] + ux * a * len / 2 + vx * b * wid / 2, xyz[1] + uy * a * len / 2 + vy * b * wid / 2, xyz[2]];
  const top = [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)]; // 윗면: 네 꼭짓점 높이가 모두 같다(수평)
  return { kind, top, bottom: top.map((p) => [p[0], p[1], p[2] - th]), th, center: xyz };
}
// 말판(모든 디딤판·인)을 감싸는 구: 가운데 = 칸 좌표 상자의 가운데, 반지름 = 가장 먼 디딤판 꼭짓점까지 + 여유
export function boundingSphere(board, margin = 0.8) {
  const pts = [];
  for (let p = -1; p <= board.N + 1; p++) { const t = treadOf(board, p); pts.push(...t.top, ...t.bottom); }
  const lo = [0, 1, 2].map((k) => Math.min(...pts.map((v) => v[k]))), hi = [0, 1, 2].map((k) => Math.max(...pts.map((v) => v[k])));
  const c = lo.map((v, k) => (v + hi[k]) / 2), r = Math.max(...pts.map((v) => Math.hypot(v[0] - c[0], v[1] - c[1], v[2] - c[2])));
  return { c, r: r + margin };
}
