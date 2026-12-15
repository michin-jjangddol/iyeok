// 261215_1956 LAUDE: 원본 261214_0713_ai_Laude.js. 세 팀·네 팀(JJDD): 잡힐 위험을 상대 팀 모두에게서 더한다.
// 261214_0713 LAUDE: 원본 261212_1804_ai_Laude.js. 규칙을 261214_0713_rules_Laude.js로(말 수·지나가야 완주에서도 맞는 수를 고르게)(JJDD).
// 261212_1804 LAUDE: 윷놀이 컴퓨터 상대(JJDD), 수준 초급·중급·고급. 보관한 결과·움직일 말·갈림길 가운데 점수가 가장 높은 것을 고른다.
//   점수: 완주 > 잡기 > 앞으로 간 거리, 업기는 조금 더, 상대가 다음에 잡을 수 있는 자리는 뺀다(업힌 말이 많을수록 크게).
//   규칙은 261212_1715_rules_Laude.js, 말판 길은 261210_1240_board_Laude.js를 그대로 쓴다.
import { firstSteps, HOME, DONE } from "./261210_1240_board_Laude.js";
import { groups, options, backStep } from "./261214_0713_rules_Laude.js";

// 완주까지 남은 칸(갈림길에 멈출 수 있다고 보고 가장 짧은 길)
const memo = new Map();
export function remaining(node, prev) {
  if (node === DONE) return 0;
  if (node === HOME) return 1 + remaining("o1", "o0");
  if (node === "o0") return 1; // 참먹이에 선 말: 앞으로 한 번이면 완주
  const k = `${node}|${prev}`;
  if (memo.has(k)) return memo.get(k);
  memo.set(k, 99); // 돌림 막기
  let best = 99;
  for (const f of firstSteps(node, prev)) best = Math.min(best, f.to === "o0" ? 1 : 1 + remaining(f.to, node));
  memo.set(k, best);
  return best;
}
// 한 번 던져 나올 결과의 확률(16가지 중)
function odds(backdo) {
  return backdo ? [[-1, 1], [1, 3], [2, 6], [3, 4], [4, 1], [5, 1]] : [[1, 4], [2, 6], [3, 4], [4, 1], [5, 1]];
}
// 다른 팀 말이 다음 한 번 던져 node에 올 확률(대략)
function danger(state, team, node) {
  if (node === DONE) return 0;
  let p = 0;
  for (let foe = 0; foe < state.teams.length; foe++) { // 261215_1956: 상대가 여럿이면 모두
    if (foe === team) continue;
    for (const g of groups(state, foe)) {
      for (const [steps, w] of odds(state.backdo)) {
        if (steps < 0) { if (g.node !== HOME && backStep(g.node, g.prev)[0] === node) p += w / 16; continue; }
        const fake = { ...state, turn: foe, results: [{ id: -1, steps }] };
        if (options(fake, -1, g.key).some((o) => !o.finish && o.dest === node)) p += w / 16;
      }
    }
  }
  return Math.min(1, p);
}
// 고를 수 있는 것 하나의 점수. careful = false면 상대가 잡을 자리는 따지지 않는다(중급)
function score(state, r, g, o, careful = true) {
  const team = state.turn, size = g.size;
  const before = remaining(g.node, g.prev);
  const after = o.finish ? 0 : remaining(o.dest, o.prev);
  let s = (before - after) * 3 * size;
  if (o.finish) s += 60 * size;
  if (o.captures.length) {
    s += 45 + 15 * o.captures.length;
    for (const c of o.captures) { const p = state.pieces.find((q) => q.team === c.team && q.n === c.n); s += (22 - remaining(p.node, p.prev)) * 1.5; }
  }
  if (!o.finish) {
    const mates = state.pieces.filter((p) => p.team === team && p.node === o.dest && !g.members.includes(p.n)).length;
    if (mates) s += 10 * mates;
    if (!careful) return s;
    // 잡으면 한 번 더 던지므로 그 자리가 조금 덜 위험하다
    const risk = danger(state, team, o.dest) * (o.captures.length ? 0.6 : 1);
    s -= risk * (25 + 3 * (22 - after)) * (size + mates);
  }
  if (careful && g.node !== HOME) s += danger(state, team, g.node) * (25 + 3 * (22 - before)) * size * 0.8; // 위험한 자리에서 벗어나기
  if (g.node === HOME && r.steps > 0) s += 4; // 판에 말을 늘리기
  if (r.steps < 0) s -= 2;
  return s;
}
// 수준: hard(고급) = 위 점수 그대로, mid(중급) = 상대가 잡을 자리는 안 보고 조금 들쭉날쭉, easy(초급) = 절반은 아무 수나
export const LEVELS = ["easy", "mid", "hard"];
// 지금 차례 팀이 고를 것: { result, key, route } (고를 것이 없으면 null)
export function chooseMove(state, rand = Math.random, level = "hard") {
  if (state.phase !== "move") return null;
  const all = [];
  for (const r of state.results) for (const g of groups(state)) options(state, r.id, g.key).forEach((o, i) => all.push({ r, g, o, result: r.id, key: g.key, route: i }));
  if (!all.length) return null;
  let best;
  if (level === "easy" && rand() < 0.5) best = all[Math.floor(rand() * all.length)];
  else {
    const careful = level === "hard", noise = level === "hard" ? 0.5 : 12;
    for (const c of all) { c.s = score(state, c.r, c.g, c.o, careful) + rand() * noise; if (!best || c.s > best.s) best = c; }
  }
  return { result: best.result, key: best.key, route: best.route };
}
