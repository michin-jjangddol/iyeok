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
  const a = STATION_XYZ[seg.from], b = STATION_XYZ[seg.to];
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
const heightAt = (seg, s) => STATION_XYZ[seg.from][2] + s;

// 칸 목록(논리 번호 0 … 41)과 그리기용 곡선 점
export function makeStair() {
  const cells = [], stations = [], curve = [];
  let p = 0;
  SEGMENTS.forEach((seg, k) => {
    const tab = arcTable(seg), steps = seg.mid + 1, d = [...CODE[seg.from]].filter((c, i) => c !== CODE[seg.to][i]).length;
    if (k === 0) { stations.push(p); cells[p] = { station: seg.from, index: 0, level: 0, xyz: STATION_XYZ[seg.from].slice() }; }
    for (let j = 1; j <= steps; j++) {
      const s = j / steps, [x, y] = atLength(tab, s);
      p++;
      if (j === steps) { stations.push(p); cells[p] = { station: seg.to, index: k + 1, level: 0, xyz: STATION_XYZ[seg.to].slice() }; }
      else cells[p] = { stone: d, level: 0, seg: k, xyz: [x, y, heightAt(seg, s)] };
    }
    // 그리기용: 구간을 촘촘히(높이도 길이 비율로)
    for (let i = 0; i <= 40; i++) { const s = i / 40, [x, y] = atLength(tab, s); curve.push({ seg: k, xyz: [x, y, heightAt(seg, s)] }); }
  });
  return { cells, stations, curve, N: p };
}

// 규칙 모듈이 쓰는 말판 꼴({ len, levels, N, cells, stations })로
export function makeStairBoard() {
  const st = makeStair();
  return { len: "stair", levels: 1, N: st.N, cells: st.cells, stations: st.stations, curve: st.curve };
}
// 출발·도착 인: 땅 쪽 인은 곤 아래, 하늘 쪽 인은 건 위
export const IN_XYZ = { earth: [-4, -4, -5.3], heaven: [4, 4, 4.3] };
export function xyzOf(board, pos) {
  if (pos === -1) return IN_XYZ.earth;
  if (pos === board.N + 1) return IN_XYZ.heaven;
  return board.cells[pos]?.xyz;
}
export { ORDER };
