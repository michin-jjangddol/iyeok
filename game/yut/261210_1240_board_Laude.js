// 261210_1240 LAUDE: 전통 윷놀이 — 말판의 자리·길·갈림길(JJDD 요청, SHANA 정리).
//   바깥 네모 20자리(o0 ~ o19)와 두 대각선 8자리, 가운데 방 1자리, 모두 29자리.
//   o0 = 참먹이(출발·도착, 오른쪽 아래), 반시계로 o5 = 모(오른쪽 위), o10 = 뒷모(왼쪽 위), o15 = 찌모(왼쪽 아래).
//   대각선: 모 → a1 → a2 → 방 → c1 → c2 → 찌모,  뒷모 → b1 → b2 → 방 → d1 → d2 → 참먹이.
//   갈림길은 그 자리에 딱 멈춘 말이 다음에 움직일 때만 고른다(지나가기만 하면 곧게 간다).
//     모에 멈춤: 바깥길(o6) / 지름길(a1)
//     뒷모에 멈춤: 바깥길(o11) / 지름길(b1)
//     방에 멈춤(모 쪽 대각선으로 들어옴): 곧게 찌모 쪽(c1) / 참먹이 쪽 지름길(d1)
//     방에 멈춤(뒷모 쪽으로 들어옴): 곧게 참먹이 쪽(d1)뿐. 화면에서 선이 만난다고 아무 쪽으로나 가지 않는다.
//   참먹이에 닿거나 지나가면 완주(정확한 수는 필요 없음). 찌모에서는 갈림길이 없다(대각선은 거꾸로 가는 길).
export const START = "o0";
export const HOME = null; // 아직 판에 오르지 않은 말
export const DONE = "done";
export const NODES = (() => {
  const n = {};
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const C = { o0: [90, 90], o5: [90, 10], o10: [10, 10], o15: [10, 90] };
  const sides = [["o0", "o5"], ["o5", "o10"], ["o10", "o15"], ["o15", "o0"]];
  sides.forEach(([a, b], s) => { for (let i = 0; i < 5; i++) n[`o${s * 5 + i}`] = lerp(C[a], C[b], i / 5); });
  n.C = [50, 50];
  const diag = { a: ["o5", "C"], b: ["o10", "C"], c: ["C", "o15"], d: ["C", "o0"] };
  for (const [k, [p, q]] of Object.entries(diag)) for (const i of [1, 2]) n[`${k}${i}`] = lerp(p === "C" ? n.C : C[p], q === "C" ? n.C : C[q], i / 3);
  return n;
})();
export const NODE_NAMES = { o0: "참먹이", o5: "모", o10: "뒷모", o15: "찌모", C: "방" };
export const LINES = [ // 그릴 선
  ["o0", "o5"], ["o5", "o10"], ["o10", "o15"], ["o15", "o0"], ["o5", "o15"], ["o10", "o0"],
];

// 곧게 한 걸음: 지금 자리와 바로 전 자리로 다음 자리를 정한다
export function straight(cur, prev) {
  if (cur === HOME) return "o1";
  if (cur[0] === "o") { const i = Number(cur.slice(1)); return i === 19 ? "o0" : `o${i + 1}`; }
  switch (cur) {
    case "a1": return "a2";
    case "a2": return "C";
    case "b1": return "b2";
    case "b2": return "C";
    case "C": return prev === "a2" ? "c1" : "d1";
    case "c1": return "c2";
    case "c2": return "o15";
    case "d1": return "d2";
    case "d2": return "o0";
  }
  throw new Error(`모르는 자리 ${cur}`);
}
// 멈춰 있던 자리에서 첫 걸음으로 고를 수 있는 곳들
export function firstSteps(cur, prev) {
  if (cur === "o5") return [{ to: "o6", label: "바깥길" }, { to: "a1", label: "지름길" }];
  if (cur === "o10") return [{ to: "o11", label: "바깥길" }, { to: "b1", label: "지름길" }];
  if (cur === "C" && prev === "a2") return [{ to: "c1", label: "곧게 찌모 쪽" }, { to: "d1", label: "참먹이 쪽 지름길" }];
  return [{ to: straight(cur, prev), label: "" }];
}
// 한 무리(같은 자리의 말들)를 steps만큼 움직이는 길들. 완주하면 finish = true
export function routes(cur, prev, steps) {
  const out = [];
  for (const first of firstSteps(cur, prev)) {
    const path = [first.to];
    let p = cur === HOME ? null : cur, c = first.to;
    while (path.length < steps && c !== "o0") { const nx = straight(c, p); p = c; c = nx; path.push(c); }
    const finish = c === "o0";
    out.push({ path, dest: finish ? DONE : c, prev: path.length > 1 ? path[path.length - 2] : cur, finish, label: first.label });
  }
  // 두 길이 모두 완주면 하나로(어느 쪽이든 결과가 같다)
  const fin = out.filter((r) => r.finish);
  return fin.length > 1 ? [...out.filter((r) => !r.finish), fin.sort((x, y) => x.path.length - y.path.length)[0]] : out;
}
