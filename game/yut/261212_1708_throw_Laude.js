// 261212_1708 LAUDE: 원본 261210_1240_throw_Laude.js. 빽도 추가(설정에서 켤 때만, JJDD).
//   윷가락 네 개 가운데 첫째 가락(sticks[0])에 점을 찍어 둔다. 빽도를 켰을 때,
//   배가 하나만 위로 왔는데 그것이 점 찍은 가락이면 「빽도」: 뒤로 한 칸.
//   이상화한 반반 모형에서 16가지 가운데 빽도 1 · 도 3 · 개 6 · 걸 4 · 윷 1 · 모 1(빽도를 끄면 도 4).
//   배 1 = 도, 2 = 개, 3 = 걸, 4 = 윷, 0(모두 등) = 모. 실제 윷의 확률과 같다고 하지 않는다.
export const RESULTS = {
  do: { name: "도", steps: 1, again: false },
  gae: { name: "개", steps: 2, again: false },
  geol: { name: "걸", steps: 3, again: false },
  yut: { name: "윷", steps: 4, again: true },
  mo: { name: "모", steps: 5, again: true },
  backdo: { name: "빽도", steps: -1, again: false },
};
export const MARKED = 0; // 점 찍은 가락
const BY_FLAT = ["mo", "do", "gae", "geol", "yut"]; // 배가 위인 개수 → 결과

// sticks: 길이 4, true = 배(평평한 면)가 위. backdo: 빽도 규칙을 쓰는지
export function resultOf(sticks, backdo = false) {
  if (!Array.isArray(sticks) || sticks.length !== 4) throw new Error("윷가락은 네 개");
  const flat = sticks.filter(Boolean).length;
  if (backdo && flat === 1 && sticks[MARKED]) return "backdo";
  return BY_FLAT[flat];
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
// 결과의 칸 수 글: "2칸" / 빽도 "뒤로 1칸"
export const stepsText = (r) => (r.steps < 0 ? `뒤로 ${-r.steps}칸` : `${r.steps}칸`);
