// 261130_0148 LAUDE: 원본 261129_1540_rules_Laude.js. 3단: 노양 = 윗단 반대괘, 노음 = 아랫단 반대괘(JJDD).
// 261129_1540 LAUDE: 원본 261128_1900_rules_Laude.js. 다른 단 점프를 이웃한 단으로(JJDD).
// 261128_1900 LAUDE: 원본 261128_1849_rules_Laude.js. 3단까지(JJDD).
// 261128_1849 LAUDE: 원본 261128_1834_rules_Laude.js. 반대 규칙 = 음양을 통째로 바꿔 읽기(노양·노음 포함)(JJDD).
// 261128_1834 LAUDE: 원본 261128_1823_rules_Laude.js. 규칙 고르기: 아이역 규칙 / 반대 규칙(소양·소음 칸 수 바꿈)(JJDD).
// 261128_1823 LAUDE: 원본 261128_1734_rules_Laude.js. 단 수 고르기(1단·2단): 8괘 띠를 이어 붙임, 2단 보너스: 노양 = 다른 단 반대괘, 노음 = 같은 단 반대괘로 점프(JJDD).
// 261128_1734 LAUDE: 원본 261128_1731_rules_Laude.js. 8괘 자리 한 번 더: 노양 = 반대괘 점프, 노음 = 상대 말 3칸 뒤로(JJDD).
// 261128_1731 LAUDE: 원본 261128_1722_rules_Laude.js. 목표 인에는 딱 맞게 도착, 넘치면 넘친 만큼 되돌아감(JJDD).
// 261128_1722 LAUDE: 원본 261128_1705_rules_Laude.js. 목표를 반대쪽 끝 괘가 아니라 그 너머의 인으로(JJDD).
// 261128_1705 LAUDE: 8괘 1단 게임 규칙(화면과 떨어진 순수 계산). JJDD 구상 · SHANA 게임 문서(docs/261128_1557_eight-trigram-game_Shana.md) 바탕.
//   말판: 8구슬을 세는 순서(곤 000 → 건 111)로 가로로 늘이고, 괘 사이 칸 수 = 8구슬 거리 비(1 : √2 : √3).
//   출발: 곤 아래 인(땅 쪽) 또는 건 위 인(하늘 쪽). 목표: 반대쪽 끝 괘를 지나 그 너머의 인(261128_1722, JJDD: 진짜 인간으로 승리).
//   평소: 소양 1칸 · 소음 2칸 · 노양 3칸 · 노음 뒤로 3칸. 8괘 자리에 딱 멈추면 한 번 더: 소양·소음 1·2칸, 노양·노음 반대괘로 점프.
//   처음 만들어 보는 규칙이라 놀면서 고친다(JJDD).

export const ORDER = ["kun", "zhen", "kan", "dui", "gen", "li", "xun", "qian"]; // 세는 순서 0 → 7
export const CODE = { kun: "000", zhen: "001", kan: "010", dui: "011", gen: "100", li: "101", xun: "110", qian: "111" };
// 괘 사이 칸 수: 효 차이 1 · 2 · 3 → 거리 1 · √2 · √3 를 칸으로
export const LENGTHS = { short: { 1: 2, 2: 3, 3: 4 }, normal: { 1: 3, 2: 4, 3: 5 }, long: { 1: 5, 2: 7, 3: 9 } };
export const STEP = { youngYang: 1, youngYin: 2, oldYang: 3, oldYin: -3 };
// 261128_1834: 규칙 고르기(JJDD). 아이역 규칙 = 소양 1칸 · 소음 2칸, 반대 규칙 = 소음 1칸 · 소양 2칸.
// 261128_1849: 반대 규칙은 노양·노음도 바꾼다(JJDD). 음양을 통째로 바꿔 읽는다(act = 실제로 따르는 결과).
export const SWAP = { youngYang: "youngYin", youngYin: "youngYang", oldYang: "oldYin", oldYin: "oldYang" };
export const RULES = ["iyeok", "flip"];
export const stepsFor = (rule = "iyeok") => Object.fromEntries(Object.keys(STEP).map((k) => [k, STEP[rule === "flip" ? SWAP[k] : k]]));
export const RESULT_NAME = { youngYang: "소양", youngYin: "소음", oldYang: "노양", oldYin: "노음" };

const hd = (a, b) => [...CODE[a]].filter((c, i) => c !== CODE[b][i]).length;

// 말판: 자리 0..N. 괘 자리 8개(stations[i] = ORDER[i]의 자리), 사이는 징검돌(효 차이 d 를 기억).
// 261128_1823: 단 수(levels). 2단이면 8괘 구슬 띠를 두 번 이어 붙인다: 인 [곤…건][곤…건] 인(JJDD).
//   양 끝의 인은 그대로, 단과 단 사이(건 → 곤)는 효 셋이 다르니 거리 √3 만큼의 칸.
export const MAX_LEVELS = 3; // 261128_1900: 3단까지(JJDD)
export function makeBoard(len = "normal", levels = 1) {
  const steps = LENGTHS[len] ?? LENGTHS.normal;
  const L = Math.min(Math.max(1, Math.floor(levels) || 1), MAX_LEVELS);
  const cells = [], stations = [];
  let p = 0;
  for (let l = 0; l < L; l++) {
    ORDER.forEach((k, i) => {
      stations.push(p);
      cells[p] = { station: k, index: i, level: l };
      if (i < 7 || l < L - 1) { // 마지막 단의 건이 아니면 다음 괘(다음 단의 곤)까지 잇는다
        const d = hd(k, ORDER[(i + 1) % 8]);
        for (let s = 1; s < steps[d]; s++) cells[p + s] = { stone: d, level: l };
        p += steps[d];
      }
    });
  }
  return { len, levels: L, N: p, cells, stations };
}

// 동전 세 개(앞 = 3, 뒤 = 2) → 합 6 노음 · 7 소양 · 8 소음 · 9 노양
export function coinsToResult(coins) {
  const sum = coins.reduce((t, c) => t + (c ? 3 : 2), 0);
  return { 6: "oldYin", 7: "youngYang", 8: "youngYin", 9: "oldYang" }[sum];
}

// 출발 쪽: 땅(곤 아래 인, 자리 -1 → 앞으로 +) / 하늘(건 아래 인, 자리 N+1 → 앞으로 -)
export function sideInfo(side, board) {
  return side === "earth" ? { start: -1, dir: 1, goal: board.N + 1 } : { start: board.N + 1, dir: -1, goal: -1 };
}
export const stationAt = (board, pos) => (board.cells[pos]?.station ? board.cells[pos] : null);
export const oppositeStation = (board, pos) => {
  const c = stationAt(board, pos);
  return c ? board.stations[(c.level ?? 0) * 8 + 7 - c.index] : null; // 같은 단 안에서, 세는 순서의 거울 자리(7 - i)
};
// 261128_1823: 다른 단의 반대괘 = 말판 전체의 거울 자리(단도 뒤집고 괘도 뒤집는다)
// 261129_1540: 다른 단의 반대괘 = 이웃한 단의 반대괘(JJDD). 가는 쪽(dir)으로 다음 단이 있으면 그 단, 없으면 바로 앞 단.
//   2단에서는 늘 다른 한 단(전과 같음). 3단에서 첫 단 ↔ 셋째 단으로 건너뛰지 않는다.
// 261130_0148: 3단 — 위(+1)·아래(-1) 단의 반대괘. 그 단이 없으면 같은 단의 반대괘(JJDD).
export const shiftLevelOpposite = (board, pos, step) => {
  const c = stationAt(board, pos);
  if (!c) return null;
  const to = (c.level ?? 0) + step;
  if (to < 0 || to >= (board.levels ?? 1)) return { to: oppositeStation(board, pos), kind: "same" };
  return { to: board.stations[to * 8 + 7 - c.index], kind: step > 0 ? "up" : "down" };
};
export const otherLevelOpposite = (board, pos, dir = 1) => {
  const c = stationAt(board, pos);
  if (!c) return null;
  const L = board.levels ?? 1, l = c.level ?? 0;
  if (L < 2) return oppositeStation(board, pos);
  let to = l + (dir > 0 ? 1 : -1);
  if (to < 0 || to >= L) to = l - (dir > 0 ? 1 : -1);
  return board.stations[to * 8 + 7 - c.index];
};

export function newGame({ players, len = "normal", levels = 1, capture = true, rule = "iyeok" }) {
  const board = makeBoard(len, levels);
  return {
    board,
    capture,
    rule: rule === "flip" ? "flip" : "iyeok",
    steps: stepsFor(rule),
    players: players.map((p) => ({ ...p, pos: sideInfo(p.side, board).start, throws: 0 })),
    turn: 0,
    phase: "normal", // normal | bonus
    winner: null,
  };
}

// 한 번 던진 결과를 적용한다. 돌려주는 값: 사건 목록(화면이 차례대로 보여 줌).
export function play(state, coins) {
  if (state.winner !== null) return [];
  const me = state.players[state.turn], { start, dir, goal } = sideInfo(me.side, state.board);
  const result = coinsToResult(coins), act = state.rule === "flip" ? SWAP[result] : result;
  const ev = [{ type: "throw", who: state.turn, coins, result, act, phase: state.phase }];
  me.throws++;
  const land = (to, how) => {
    const from = me.pos;
    me.pos = to;
    ev.push({ type: how, who: state.turn, from, to });
    if (me.pos === goal) { state.winner = state.turn; ev.push({ type: "win", who: state.turn }); return true; }
    if (state.capture) for (const [i, o] of state.players.entries()) {
      if (i !== state.turn && o.pos === me.pos && o.pos !== sideInfo(o.side, state.board).start) {
        const back = sideInfo(o.side, state.board).start;
        ev.push({ type: "capture", who: state.turn, victim: i, from: o.pos, to: back });
        o.pos = back;
      }
    }
    return false;
  };
  const walk = (n) => {
    let to = me.pos + dir * n;
    if (dir > 0 ? to > goal : to < goal) { // 261128_1731: 인에는 딱 맞게. 넘치면 넘친 만큼 되돌아간다(JJDD)
      const back = (to - goal) * dir;
      to = goal - dir * back;
      ev.push({ type: "bounce", who: state.turn, from: me.pos, via: goal, to, back });
    }
    if (dir > 0 ? to < start : to > start) { to = start; ev.push({ type: "clamp", who: state.turn }); } // 출발점 밖으로는 못 감
    return land(to, "move");
  };
  const endTurn = () => {
    state.phase = "normal";
    if (state.winner === null) state.turn = (state.turn + 1) % state.players.length;
  };
  const jumpTo = (to, kind) => {
    const good = (to - me.pos) * dir > 0; // 앞으로 가면 인생역전, 뒤로 가면 망함
    ev.push({ type: "door", who: state.turn, good, kind });
    land(to, "jump");
  };
  // 261129_1540: 다른 단 = 이웃한 단(가는 쪽 다음 단, 없으면 바로 앞 단). 261128_1900 의 '말판 전체 거울 자리'는 바꿈.
  if (state.phase === "bonus" && state.board.levels > 1 && (act === "oldYang" || act === "oldYin")) {
    // 261128_1823: 2단 규칙(JJDD). 노양 = 다른 단의 반대괘로, 노음 = 같은 단의 반대괘로 점프.
    if (state.board.levels >= 3) { // 261130_0148: 3단 — 노양 = 윗단, 노음 = 아랫단(JJDD)
      const j = shiftLevelOpposite(state.board, me.pos, act === "oldYang" ? 1 : -1);
      jumpTo(j.to, j.kind);
    } else if (act === "oldYang") jumpTo(otherLevelOpposite(state.board, me.pos, dir), "other");
    else jumpTo(oppositeStation(state.board, me.pos), "same");
    endTurn();
    return ev;
  }
  if (state.phase === "bonus") {
    if (act === "oldYin") {
      // 261128_1734: 노음은 내가 아니라 상대 말을 3칸 뒤로(JJDD). 상대 출발점(인)보다 뒤로는 가지 않고, 밀려서는 잡지 않는다.
      const others = [...state.players.keys()].filter((i) => i !== state.turn);
      if (!others.length) ev.push({ type: "push-none", who: state.turn });
      for (const i of others) {
        const o = state.players[i], si = sideInfo(o.side, state.board);
        let to = o.pos - si.dir * 3;
        if (si.dir > 0 ? to < si.start : to > si.start) to = si.start;
        ev.push({ type: "push", who: state.turn, victim: i, from: o.pos, to });
        o.pos = to;
      }
    } else if (act === "oldYang") {
      jumpTo(oppositeStation(state.board, me.pos), "same");
    } else walk(STEP[act]);
    endTurn(); // 보너스 뒤에는 또 던지지 않는다(무한 왕복 방지)
    return ev;
  }
  const won = walk(STEP[act]);
  if (!won && stationAt(state.board, me.pos) && me.pos !== start) {
    state.phase = "bonus";
    ev.push({ type: "bonus", who: state.turn });
  } else endTurn();
  return ev;
}
