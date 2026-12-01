// 261202_0755 LAUDE: 첨점 계산(화면과 분리). 고르게 뽑기, 둘째 패 후보, 본괘·지괘에서 효 종류 정하기.
//   lines 는 data/hexagrams.json 처럼 아래 효(초효)부터, 1 = 양 · 0 = 음.
//   효 종류는 동전점과 같은 LINE_TYPES(app/iching.js)를 쓴다: 양→양 소양 · 음→음 소음 · 양→음 노양 · 음→양 노음.
import { LINE_TYPES } from "../app/iching.js";

// 0 ~ n-1 을 고르게(암호용 난수, 나머지 치우침 없이). random() 을 주면 그것으로(시험용).
export function randomInt(n, random = null) {
  if (!(n >= 1)) throw new Error("n must be >= 1");
  if (random) return Math.min(n - 1, Math.floor(random() * n));
  const limit = Math.floor(0x100000000 / n) * n, buf = new Uint32Array(1);
  for (;;) { crypto.getRandomValues(buf); if (buf[0] < limit) return buf[0] % n; }
}
// 둘째 패 후보: 다시 넣기 켜기 = 64괘 전체, 끄기 = 본괘를 뺀 63괘
export const secondCandidates = (hexagrams, first, replace) => (replace ? hexagrams.slice() : hexagrams.filter((h) => h.number !== first.number));
export const drawFirst = (hexagrams, random = null) => hexagrams[randomInt(hexagrams.length, random)];
export function drawSecond(hexagrams, first, replace, random = null) {
  const c = secondCandidates(hexagrams, first, replace);
  return c[randomInt(c.length, random)];
}
// 본괘·지괘 같은 자리의 음양으로 효 종류(아래 효부터 6개)
export function lineTypes(primary, changed) {
  return primary.lines.map((p, i) => {
    const c = changed.lines[i];
    if (p && c) return LINE_TYPES[1]; // 소양
    if (!p && !c) return LINE_TYPES[2]; // 소음
    if (p && !c) return LINE_TYPES[3]; // 노양
    return LINE_TYPES[0]; // 노음
  });
}
export const movingPositions = (types) => types.flatMap((t, i) => (t.changing ? [i] : []));
// 효 자리 이름(아래부터): 초효 · 2효 · 3효 · 4효 · 5효 · 상효
export const POSITION_LABELS = ["초효", "2효", "3효", "4효", "5효", "상효"];
