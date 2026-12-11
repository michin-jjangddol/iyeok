// 261210_1240 LAUDE: 전통 윷놀이 — 윷 결과 계산(JJDD 요청, SHANA 정리).
//   윷가락 네 개는 둥근 등과 평평한 배가 있다. 배가 위로 온 개수로 결과를 정한다.
//   배 1 = 도, 2 = 개, 3 = 걸, 4 = 윷, 0(모두 등) = 모.
//   첫 판은 윷가락마다 배·등이 반반인 이상화한 모형이다. 실제 윷의 확률과 같다고 하지 않는다.
//   이 모형에서 16가지 앞뒤 조합은 도 4 · 개 6 · 걸 4 · 윷 1 · 모 1 이다.
export const RESULTS = {
  do: { name: "도", steps: 1, again: false },
  gae: { name: "개", steps: 2, again: false },
  geol: { name: "걸", steps: 3, again: false },
  yut: { name: "윷", steps: 4, again: true },
  mo: { name: "모", steps: 5, again: true },
};
const BY_FLAT = ["mo", "do", "gae", "geol", "yut"]; // 배가 위인 개수 → 결과

// sticks: 길이 4, true = 배(평평한 면)가 위
export function resultOf(sticks) {
  if (!Array.isArray(sticks) || sticks.length !== 4) throw new Error("윷가락은 네 개");
  return BY_FLAT[sticks.filter(Boolean).length];
}
export function throwSticks(rng = Math.random) {
  return [0, 1, 2, 3].map(() => rng() < 0.5);
}
// 16가지 조합 전부(시험·설명용)
export function allCombos() {
  const out = [];
  for (let m = 0; m < 16; m++) out.push([0, 1, 2, 3].map((i) => Boolean(m & (1 << i))));
  return out;
}
