// 261214_1940 LAUDE: 원본 261212_1708_throw_Laude.js를 그대로 다시 내보내고, 배가 나올 확률을 고를 수 있는 던지기를 더한다(JJDD).
//   「반반」: 윷가락마다 배 0.5(예전과 같음). 「실제 윷처럼」: 배 0.6 — 등이 둥글어 배가 조금 더 잘 나온다는 흔한 설명을 따른 값.
//   배 0.6일 때(빽도 끔): 도 15.4% · 개 34.6% · 걸 34.6% · 윷 13.0% · 모 2.6%. 실제 확률은 윷 모양과 던지는 법에 따라 다르다.
export * from "./261212_1708_throw_Laude.js";
export const FLAT = { half: 0.5, real: 0.6 };
export function throwSticksP(rng = Math.random, flat = FLAT.half) {
  return [0, 1, 2, 3].map(() => rng() < flat);
}
