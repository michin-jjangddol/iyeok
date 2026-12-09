// 261209_1545 LAUDE: 원본 261209_1530_game3d_Laude.js. 단마다 투명 구를 더 작게(JJDD) — 칸 가운데 점들만 가장 작게 감싸는 구(여유 없음, 반지름 약 8.8 → 7.7),
//   구 색을 단마다 다르게: 1단 장밋빛 · 2단 민트 · 3단 라벤더(BALL_TINT). 단 표시 글씨도 그 단 구 색. 1단만 고르면 지금까지의 구·색 그대로.
// 261209_1530 LAUDE: 원본 261209_1230_game3d_Laude.js. 투명 구를 단마다 하나씩(JJDD) — 2단은 2개, 3단은 3개. 구마다 그 단의 칸·요강·구슬을 알맞게 감싼다
//   (가장 작게 감싸는 구 + 여유 0.5, 단 사이 연결 칸은 두 구 사이). 1단은 지금까지의 구 그대로. 전체 보기는 구들이 모두 들어오게 맞춘다.
// 261209_1230 LAUDE: 원본 261208_1250_game3d_Laude.js. 설정에 단 수(1단·2단·3단) — 계단 말판 261209_1230, 규칙 261209_1230(JJDD·SHANA).
//   다음 단은 통째로 천축 방향으로 8 올리고, 앞 단 건 → 다음 단 곤을 연결 계단으로 잇는다. 인은 전체 길의 양 끝에만.
//   엘리베이터·반대괘는 지금 단 안에서만. 투명 구·좌표축 길이·내 말 보기 확대는 고른 말판에 맞춰 다시 잰다.
//   여러 단이면 각 단 곤 옆에 작은 단 표시(1단·2단·3단), 그림 아래에 말마다 지금 자리(예: 2단 · 감). 최고 기록은 길이·단·규칙마다 따로.
// 261208_1250 LAUDE: 원본 261208_1240_game3d_Laude.js. 혼자 할 때 던지기 단추 기본 자리를 왼쪽으로(좌우 바꾸기면 오른쪽)(JJDD).
// 261208_1240 LAUDE: 원본 261208_1230_game3d_Laude.js. 던지기 줄 배치(JJDD) — 동전 세 개는 위 가운데, 그 아래 줄에 [왼쪽 자리] 차례 [오른쪽 자리].
//   동전 던지기 단추는 지금 차례인 사람 쪽 자리로 옮겨 간다: 혼자 = 오른쪽, 둘이서 = 1번(선) 왼쪽·2번(후) 오른쪽, 컴퓨터와 = 나 왼쪽·컴퓨터 오른쪽.
//   설정 [던지기 단추 자리]에서 '좌우 바꾸기'를 고르면 반대로(이 기기에 저장).
// 261208_1230 LAUDE: 원본 261208_1206_game3d_Laude.js. 설정에 말판 길이(짧게 36칸 · 보통 46칸 · 길게 60칸) — 계단 말판 261208_1230(JJDD).
//   팔괘 자리·인 자리·투명 구·좌표축은 길이와 상관없이 같다(보통 말판 기준). 최고 기록은 길이·규칙마다 따로.
// 261208_1206 LAUDE: 원본 261208_1100_game3d_Laude.js. 3차원 모델링 기본 보기 단추(JJDD) — 평면도(위에서), 정면도(지축 앞에서), 우측면도(인축 오른쪽에서), 아이소(앞·오른쪽·위 대각선, 등각).
//   [원근] 켜고 끄기: 끄면 평행 투영(도면 보기) — 멀고 가까운 것이 같은 크기, 평면도에서 위아래 층이 정확히 포개진다. 원근 설정은 이 기기에 저장.
// 261208_1100 LAUDE: 원본 261208_1050_game3d_Laude.js. 좌표축·구슬설명은 처음에 꺼진 채로(JJDD) — 단추로 켜면 이 기기에 저장된다.
// 261208_1050 LAUDE: 원본 261208_1040_game3d_Laude.js. 팔괘 요강 위 이름표(예: 간 산)를 늘 지움 — 요강 몸통 글씨가 대신한다(JJDD).
// 261208_1040 LAUDE: 원본 261208_1030_game3d_Laude.js. 팔괘 요강 위 이름표(예: 간 산)는 구슬설명을 켜면 숨김 — 요강 몸통 글씨가 대신한다(JJDD). 구슬설명을 끄면 이름표가 다시 보인다.
// 261208_1030 LAUDE: 원본 261208_1020_game3d_Laude.js. 사이 칸(디딤판)을 네모 판에서 둥근 도자기 접시로 — 크림색 유약, 오목한 가운데, 좁은 굽, 테두리 선은 앞뒤 팔괘 파스텔을 섞은 무지개(JJDD).
// 261208_1020 LAUDE: 원본 261208_1010_game3d_Laude.js. 팔괘 빈 요강 안쪽 깊이 0.043 → 0.09(JJDD).
// 261208_1010 LAUDE: 원본 261208_1000_game3d_Laude.js. 팔괘 빈 요강 안쪽 깊이를 2/3 더 줄임 0.13 → 0.043(JJDD).
// 261208_1000 LAUDE: 원본 261208_0950_game3d_Laude.js. 팔괘 빈 요강 안쪽 깊이(그림자 띠)를 1/3 줄임 0.2 → 0.13(JJDD).
// 261208_0950 LAUDE: 원본 261208_0940_game3d_Laude.js. 팔괘 요강 윗면은 태극 없이 속이 빈 요강(깊은 안쪽 벽과 그늘진 바닥) — 태극 무늬는 인 요강에만(JJDD).
// 261208_0940 LAUDE: 원본 261208_0920_game3d_Laude.js. 팔괘 8칸도 인처럼 요강 구슬로(JJDD) — 곤→건 순서로 무지개 파스텔 8색(PASTEL).
//   네 방향 글씨도 인 구슬과 같은 약속: 지축 앞(+) = 괘 모양(세 효), 지축 뒤(−) = 한자(乾·兌…), 인축 왼쪽(+) = 우리말 이름(하늘…), 인축 오른쪽(−) = 한자 독음(건…).
//   말이 없으면 아가리 안쪽에 태극, 말이 올라타면 입체 8자. 괘 이름표는 그대로 위에.
// 261208_0920 LAUDE: 원본 261208_0900_game3d_Laude.js. 요강 구슬 몸통 네 방향에 글씨(JJDD) — 지축 앞(+): 1번 출발 요강은 양효 ⚊, 다른 요강은 음효 ⚋ · 지축 뒤(−): 人 · 인축 왼쪽(+): 사람 · 인축 오른쪽(−): 인.
//   글씨는 몸통 겉면(가운데 높이)의 접평면에 붙여 그려 돌리면 함께 돌아가고, 뒤쪽은 보이지 않는다. [구슬설명] 단추로 켜고 끈다(이 기기에 저장).
// 261208_0900 LAUDE: 원본 261208_0845_game3d_Laude.js. 요강 몸통을 둥근 구 전체가 아니라 아가리(윗면) 아래만 — 위가 잘린 구의 외곽(투영한 점들의 볼록 껍질)으로 그려, 태극 위로 구슬 모양이 보이지 않게(JJDD).
// 261208_0845 LAUDE: 원본 261208_0830_game3d_Laude.js. 요강 크기는 261208_0815 그대로(목·벌어진 입 시안은 뺌). 아가리에 벽 두께 — 금속 테두리 띠와 안쪽 벽이 보이고, 태극은 그 안쪽에 조금 작게·조금 낮게(JJDD). 천축 토막 깊이 순서는 유지.
// 261208_0830 LAUDE: 원본 261208_0815_game3d_Laude.js. 요강에 두께 — 둥근 몸통 위에 목(좁은 원통)과 밖으로 벌어진 입(윗면)을 세워 옆면 띠가 보이게, 윗면(태극)은 그 위에(JJDD). 천축이 요강 속을 지나며 태극 위에 그려지지 않게 축을 토막으로 나눠 깊이 순서대로.
// 261208_0815 LAUDE: 원본 261208_0800_game3d_Laude.js. 요강 윗면의 뚜껑처럼 보이던 테두리 고리를 없앰 — 윗면 동그라미 그 자체에 태극만(JJDD).
// 261208_0800 LAUDE: 원본 261208_0745_game3d_Laude.js. 땅 쪽 인 = 반짝이는 은요강, 하늘 쪽 인 = 금요강. 태극은 요강 윗면 동그라미 안쪽으로 작게, 태극기 빨강(위)·파랑(아래)(JJDD).
// 261208_0745 LAUDE: 원본 261208_0715_game3d_Laude.js. 출발·도착 인 = 요강 모양 받침(둥근 몸통 + 입술). 말 구슬이 올라타면 오뚝이처럼 입체 8자, 말이 떠나면 위 뚜껑에 태극 무늬가 보인다(JJDD). 규칙·좌표는 그대로.
// 261208_0715 LAUDE: 원본 261208_0012_game3d_Laude.js. 계단 말판 261208_0715(인을 천축 위로, 인과 곤·건 사이 2칸씩, 46칸)(JJDD). 그리기·규칙은 그대로.
// 261208_0012 LAUDE: 원본 261207_2326_game3d_Laude.js. 승리·도착 때 몇 번째 차례에 끝났는지(차례 수)와 던진 횟수를 함께 보여 줌(JJDD). 한 번 더 던지기는 같은 차례로 센다.
// 261207_2326 LAUDE: 원본 261207_2131_game3d_Laude.js. 엘리베이터 방향 화살표를 투명 캡슐·통로 안(가운데 축)으로(JJDD).
// 261207_2131 LAUDE: 원본 261207_2031_game3d_Laude.js. 엘리베이터가 지나간 자리를 투명 통로 + 방향 화살표로 남기고 다음 던지기에서 지움(JJDD).
// 261207_2031 LAUDE: 원본 261207_1938_game3d_Laude.js. 엘리베이터 연출 — 구슬을 감싸는 세로 반투명 캡슐, 상승 = 실선 + 위쪽 입체 화살표, 하강 = 끊어진 외곽 + 아래쪽 화살촉(JJDD·SHANA). 규칙·도착은 그대로.
// 261207_1938 LAUDE: 원본 261207_1901_game3d_Laude.js. 팔괘 칸 엘리베이터 규칙(노양 위 · 노음 아래, 없으면 반대괘)과 승강 발판 연출(JJDD·SHANA).
// 261207_1901 LAUDE: 원본 261207_1853_game3d_Laude.js. 말을 발판 위에 놓인 입체 구슬로(1번 주황 · 2번 파랑, 하이라이트·명암·그림자, 차례 고리)(JJDD·SHANA). 규칙·좌표·논리 위치는 그대로.
// 261207_1853 LAUDE: 원본 261207_1843_game3d_Laude.js. 수직 보조선은 팔괘 여덟 곳만, 투명 구 안에 세 좌표축(천인지 약속, 원점 (0,0,0)), [좌표축] 켜기·끄기(JJDD·SHANA).
// 261207_1843 LAUDE: 원본 261207_1246_game3d_Laude.js. 경사 대신 계단 — 수평 디딤판(두께·옆면 명암), 받침 구조물, 디딤판 사이를 올라서는 이동, 말판을 감싸는 투명 구(켜기·끄기)(JJDD·SHANA).
// 261207_1246 LAUDE: 8괘 게임(3D)(JJDD 구상, SHANA 정리). 2D 게임(../261130_0649_game_Laude.js)의 흐름을 따르고,
//   규칙은 2D 규칙 모듈(../261130_0649_rules_Laude.js)을 그대로 쓴다. 말판만 계단 말판(261207_1246_stair_Laude.js)으로 바꾼다.
//   1단 규칙: 소양 1칸 · 소음 2칸 · 노양 3칸 · 노음 뒤로 3칸, 팔괘 자리에 멈추면 한 번 더(노양 = 반대괘로 점프, 노음 = 상대 3칸 뒤로).
//   반대괘: 건↔곤 · 태↔간 · 리↔감 · 진↔손(세는 순서의 거울 자리). 이 높이 배치에서 기하학적으로 정반대일 필요는 없다.
//   3D: 게임 좌표 x 지 · y 인 · z 천(수직). 카메라를 돌려도 말과 게임 좌표는 바뀌지 않는다. 조작은 아이역 공용 조작.
import { CODE, RESULT_NAME, newGame, sideInfo } from "../261130_0649_rules_Laude.js";
import { play } from "./261209_1230_rules3d_Laude.js"; // 261207_1938: 팔괘 칸 엘리베이터(3D만). 그 밖은 2D 규칙 그대로 // 261209_1230: 지금 단 안에서
import { makeStairBoard, xyzOf, treadOf, boundingSphere, stairCounts, levelsOf } from "./261209_1230_stair_Laude.js";
import { attachGestures } from "../../../assets/261201_0736_view-gestures_Laude.js";

const $ = (id) => document.getElementById(id);
const span = (text, cls = "") => Object.assign(document.createElement("span"), { textContent: text, className: cls });
const NAMES = { kun: ["곤", "땅"], zhen: ["진", "우레"], kan: ["감", "물"], dui: ["태", "못"], gen: ["간", "산"], li: ["리", "불"], xun: ["손", "바람"], qian: ["건", "하늘"] };
// 261208_0940: 팔괘 요강 색 — 곤에서 건까지 무지개 순서의 파스텔(빨·주·노·초·청록·파·남·보)
export const PASTEL = { kun: "#f6a5a5", zhen: "#f8c39b", kan: "#f6e39a", dui: "#b9e4a6", gen: "#a3dccf", li: "#a7c8f0", xun: "#b8b0ec", qian: "#dbb2e8" };
const COLORS = PASTEL;
export const HANJA = { qian: "乾", dui: "兌", li: "離", zhen: "震", xun: "巽", kan: "坎", gen: "艮", kun: "坤" };
const PLAYER = { 1: "#e8843c", 2: "#5b9bd5" }; // 261207_1901: 1번 따뜻한 주황, 2번 부드러운 파랑(JJDD·SHANA)
export const BALL_R = 0.3; // 말 구슬 반지름(게임 좌표). 디딤판(0.95)보다 작게
const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms));
const tr = (s) => { const L = window.iyeokLanguage; try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; } };
// 261208_1230: 말판 길이를 고르면 begin() 에서 다시 만든다 // 261209_1230: 단 수도. 투명 구·가운데·좌표축 길이·천축 가림 구간도 말판마다 다시 잰다
let BOARD = null, TREADS = null, SPHERE = null, CENTER = [0, 0, 0], AXIS_LEN = 0, POT_SPANS = [], BALLS = [], FIT_R = 1; // 261209_1530: BALLS = 단마다 투명 구, FIT_R = 전체 보기 반지름
const BASE_R = boundingSphere(makeStairBoard("normal", 1)).r; // 1단 보통 말판의 구 — 내 말 보기 확대 기준
// 261209_1530: 단마다 투명 구 — 가장 작게 감싸는 구(바두이우–클락슨 반복) + 여유. 261209_1545: 칸 가운데 점만 감싸고 여유 0(더 작게, JJDD).
//   땅 쪽 인은 첫 단, 하늘 쪽 인은 맨 윗단에 넣고, 단 사이 연결 칸은 어느 구에도 넣지 않는다.
export const BALL_MARGIN = 0; // 261209_1545: 0.5 → 0
// 261209_1545: 단마다 구 색(파스텔) — 1단 장밋빛 · 2단 민트 · 3단 라벤더
export const BALL_TINT = [[240, 150, 178], [96, 196, 164], [138, 146, 236]];
export function levelSpheres(board, treads, margin = BALL_MARGIN) {
  const L = board.levels ?? 1;
  return Array.from({ length: L }, (_, l) => {
    const pts = [];
    for (let p = -1; p <= board.N + 1; p++) {
      const lv = p < 0 ? 0 : p > board.N ? L - 1 : board.cells[p].link ? -1 : board.cells[p].level;
      if (lv !== l) continue;
      pts.push(treads.get(p).center); // 261209_1545: 칸 가운데만
    }
    let c = pts[0].slice();
    for (let i = 1; i < 1500; i++) { let far = pts[0], d = -1; for (const q of pts) { const e = Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]); if (e > d) { d = e; far = q; } } c = c.map((v, k) => v + (far[k] - v) / (i + 1)); }
    return { c, r: Math.max(...pts.map((q) => Math.hypot(q[0] - c[0], q[1] - c[1], q[2] - c[2]))) + margin, level: l };
  });
}
function setBoard(len, levels = 1) { // 261208_1230
  BOARD = makeStairBoard(len, levels);
  TREADS = new Map(Array.from({ length: BOARD.N + 3 }, (_, i) => [i - 1, treadOf(BOARD, i - 1)])); // 칸마다 수평 디딤판
  RIM_TINT = null;
  SPHERE = boundingSphere(BOARD); CENTER = SPHERE.c; // 말판을 감싸는 투명 구(1단은 지금까지와 같다)
  AXIS_LEN = axisLen(SPHERE);
  BALLS = BOARD.levels > 1 ? levelSpheres(BOARD, TREADS) : [SPHERE]; // 261209_1530
  FIT_R = Math.max(...BALLS.map((b) => Math.hypot(b.c[0] - CENTER[0], b.c[1] - CENTER[1], b.c[2] - CENTER[2]) + b.r));
  POT_SPANS = [-1, BOARD.N + 1].map((p) => { const z = xyzOf(BOARD, p)[2]; return [z - POT.drop - POT.r, z + BALL_R * 2 + 0.05]; }); // 261208_0845: 천축을 가리는 요강·구슬 높이 구간
}

// ---- 설정(2D 게임과 같은 저장 칸, 누구와 · 규칙 · 말 잡기만 쓴다) ----
const KEY = "iyeok.game8.v1";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify({ ...load(), ...o })); } catch { /* 저장 못 해도 놀이는 된다 */ } };
let showSphere = load().sphere !== false, showAxes = load().axes === true, hop = new Map();
let showBeadInfo = load().beadInfo === true, ortho = load().ortho === true, face = null, faceAnim = 0; // 261208_1206: ortho = 평행 투영 · face = 고른 기본 보기 // 261208_0920: 요강 구슬 네 방향 글씨
// 261207_1853: 세 좌표축(천인지와 같은 이름·색). 길이는 투명 구 안(원점에서 축 끝·이름까지 구 반지름보다 짧게)
const AXES = [
  { name: "지", pos: "앞", neg: "뒤", color: "#9a7a46" },
  { name: "인", pos: "왼쪽", neg: "오른쪽", color: "#4a7fbf" },
  { name: "천", pos: "위", neg: "아래", color: "#b8573f" },
]; // 투명 구 켜기(이 기기 저장) · hop: 말이 디딤판 사이를 올라서는 중인 자리(그리기용)
const form = $("game-setup");
function readSetup() {
  const f = new FormData(form);
  const len = f.get("len");
  return { mode: f.get("mode") || "cpu", side: f.get("btnside") === "swap" ? "swap" : "basic", len: ["short", "long"].includes(len) ? len : "normal", levels: levelsOf(f.get("levels")), capture: f.get("capture") === "on", rule: f.get("rule") === "flip" ? "flip" : "iyeok" };
}
(function restore() {
  const s = load();
  for (const [name, val] of [["mode", s.mode], ["len", s.len], ["levels", s.levels], ["btnside", s.side], ["rule", s.rule]]) if (val) { const r = form.querySelector(`input[name="${name}"][value="${val}"]`); if (r) r.checked = true; }
  if (s.capture === false) form.querySelector('input[name="capture"]').checked = false;
})();
function rulesTable() {
  const flip = readSetup().rule === "flip";
  const put = (id, text) => { const c = document.querySelector(`[data-rt="${id}"]`); if (c && c.textContent !== text) c.textContent = text; };
  put("yy", flip ? "앞으로 2칸" : "앞으로 1칸"); put("yyb", flip ? "앞으로 2칸" : "앞으로 1칸");
  put("yi", flip ? "앞으로 1칸" : "앞으로 2칸"); put("yib", flip ? "앞으로 1칸" : "앞으로 2칸");
  put("oy", flip ? "뒤로 3칸" : "앞으로 3칸"); put("oi", flip ? "앞으로 3칸" : "뒤로 3칸");
  put("oyb", flip ? "아래쪽 팔괘로 하강!(없으면 반대괘)" : "위쪽 팔괘로 상승!(없으면 반대괘)"); put("oib", flip ? "위쪽 팔괘로 상승!(없으면 반대괘)" : "아래쪽 팔괘로 하강!(없으면 반대괘)"); // 261207_1938
  const s = readSetup(), c = stairCounts(s.len, s.levels);
  $("rules-now")?.replaceChildren(span("지금 고른 설정:"), " ", span(`${c.levels}단`, "g-result-name"), " · ", span(flip ? "반대 규칙" : "아이역 규칙", "g-result-name"));
  // 261209_1230: 고른 길이·단 수의 칸 수 풀이(한 단 · 단 사이 연결 · 인 쪽 · 모두)
  $("board-count")?.replaceChildren(c.levels > 1 ? `한 단 ${c.per}칸 × ${c.levels} · 단 사이 연결 ${c.link}칸 × ${c.levels - 1} · 인 쪽 ${c.lead}칸 · 모두 ${c.total}칸` : `한 단 ${c.per}칸 · 인 쪽 ${c.lead}칸 · 모두 ${c.total}칸`);
}
form.addEventListener("change", rulesTable);
rulesTable();

// ---- 동전 (시험용: window.__iyeokGameRig 에 [앞뒤,앞뒤,앞뒤] 목록을 넣으면 그 순서대로) ----
function throwCoins() {
  const rig = window.__iyeokGameRig;
  if (Array.isArray(rig) && rig.length) return rig.shift();
  return [0, 1, 2].map(() => Math.random() < 0.5);
}

// ---- 화면 단계 ----
const show = (id) => { for (const s of document.querySelectorAll(".g-step")) s.hidden = s.id !== id; if (id === "step-play") schedule(); };
let state = null, players = [], busy = false;
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const s = readSetup();
  save(s);
  players = s.mode === "solo" ? [{ name: "나", kind: "human", label: "1" }]
    : s.mode === "cpu" ? [{ name: "나", kind: "human", label: "1" }, { name: "컴퓨터", kind: "cpu", label: "2" }]
    : [{ name: "1번", kind: "human", label: "1" }, { name: "2번", kind: "human", label: "2" }];
  askSide(0);
});
let chooser = 0;
function askSide(who) {
  chooser = who;
  show("step-side");
  $("side-who").replaceChildren(span(players[who].name, "g-name"), " ", span("출발할 곳을 고르세요."));
  if (players[who].kind === "cpu") { $("side-buttons").hidden = true; setTimeout(() => begin(Math.random() < 0.5 ? "earth" : "heaven"), 700); }
  else $("side-buttons").hidden = false;
}
for (const b of document.querySelectorAll("[data-side]")) b.addEventListener("click", () => begin(b.dataset.side));
// 규칙 모듈의 새 판에 계단 말판을 끼운다(출발 자리도 계단 말판 기준으로)
function stairGame(ps, s) {
  setBoard(s.len, s.levels); // 261209_1230: 단 수도
  const st = newGame({ players: ps, capture: s.capture, rule: s.rule });
  st.board = BOARD;
  for (const p of st.players) p.pos = sideInfo(p.side, BOARD).start;
  return st;
}
function begin(side) {
  const s = readSetup();
  const ordered = [chooser, ...players.keys()].filter((v, i, a) => a.indexOf(v) === i);
  const ps = ordered.map((i, n) => ({ ...players[i], side: n === 0 ? side : side === "earth" ? "heaven" : "earth" }));
  state = stairGame(ps, s);
  $("game-log").replaceChildren();
  show("step-play");
  shown = state.players.map((p) => p.pos);
  arrows = []; trails = [];
  coinsView(null);
  $("game-result").replaceChildren();
  resetView();
  nextTurn();
}

// ---- 3D 말판 ----
const canvas = $("g3d"), ctx = canvas.getContext("2d");
const mul = (A, B) => A.map((r) => [0, 1, 2].map((j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
// 화면: 오른쪽 = +x(지) 쪽에서 조금 비켜, 위 = +z(천). 게임 좌표 (x, y, z) → 보기 좌표
const BASE = [[1, 0, 0], [0, 0, 1], [0, -1, 0]];
const START = mul(rotX(0.5), mul(rotY(0.62), BASE));
// 261208_1206: 기본 보기 — 카메라가 있는 쪽 c(게임 좌표)와 화면 위쪽 u 로 보기 행렬(행 = 화면 오른쪽·위·보는 쪽)을 만든다
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
export const lookFrom = (c, u) => { const z = unit(c), x = unit(cross(u, z)); return [x, cross(z, x), z]; };
export const FACES = { top: [[0, 0, 1], [-1, 0, 0]], front: [[1, 0, 0], [0, 0, 1]], right: [[0, -1, 0], [0, 0, 1]], iso: [[1, -1, 1], [0, 0, 1]] }; // 평면도 · 정면도 · 우측면도 · 아이소
let M = START, zoom = 1, pan = [0, 0], raf = 0, shown = [], arrows = [], flash = 0, lift = null, trails = []; // lift: 승강 캡슐(그리기용) · trails: 지나간 엘리베이터 자국(다음 던지기에서 지움)
// 261209_1230: CENTER(말판·투명 구 가운데)는 setBoard 에서
// 축 끝(이름표 자리 ×1.07 포함)이 구 안에 들도록: 원점에서 ±축 방향으로 갈 때 구 중심까지 거리 < 반지름
export function axisLen(SPHERE) { let L = SPHERE.r; const inside = (L) => [0, 1, 2].every((k) => [1, -1].every((sg) => { const v = [0, 0, 0]; v[k] = sg * L * 1.07; return Math.hypot(v[0] - SPHERE.c[0], v[1] - SPHERE.c[1], v[2] - SPHERE.c[2]) < SPHERE.r * 0.96; })); while (!inside(L)) L -= 0.05; return +L.toFixed(2); } // 261209_1230: 말판마다
const view = (v) => M.map((row) => row[0] * (v[0] - CENTER[0]) + row[1] * (v[1] - CENTER[1]) + row[2] * (v[2] - CENTER[2]));
const clampZoom = (z) => Math.min(4, Math.max(0.5, z));
const ORIGIN_Y = 0.5;
function schedule() { if (!raf) raf = requestAnimationFrame(draw); }
const FONT = getComputedStyle(document.body).fontFamily || "sans-serif";
export const TAEGUK = { red: "#cd2e3a", blue: "#0047a0" }; // 261208_0800: 태극기 빨강·파랑
// 261208_0800: 은요강(땅 쪽) · 금요강(하늘 쪽) — 몸통 광택 단계, 입술·안쪽·굽·테두리·되비침
export const METAL = {
  silver: { body: [[0, "#ffffff"], [0.18, "#f4f6f9"], [0.5, "#c3c9d2"], [0.82, "#8a929d"], [1, "#5d646e"]], lip: "#e9edf2", inside: "#9aa2ad", foot: "#8a929d", edge: "rgba(70,76,86,0.6)", glow: "rgba(235,242,250,0.55)" },
  gold: { body: [[0, "#fffdf0"], [0.18, "#fff0b3"], [0.5, "#e8bd45"], [0.82, "#b98a1c"], [1, "#7c5a0c"]], lip: "#f7e08a", inside: "#c99a2a", foot: "#b98a1c", edge: "rgba(110,78,10,0.6)", glow: "rgba(255,240,180,0.55)" },
};
// 261208_0845: 요강 받침 — 크기는 261208_0745·0815 그대로(몸통 구 반지름 r, 가운데는 윗면에서 drop 아래, 굽). wall = 아가리 벽 두께, sink = 안쪽 바닥(태극)이 윗면보다 낮은 깊이
export const POT = { r: 0.56, drop: 0.34, foot: 0.24, wall: 0.075, sink: 0.06, hollow: 0.09 }; // 261208_1020: hollow = 팔괘 빈 요강 안쪽 깊이(JJDD 0.09)
// 261208_0940: 파스텔 한 색으로 METAL 과 같은 모양의 광택 묶음을 만든다
const toHex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const rgbOf = (h) => [16, 8, 0].map((s) => (parseInt(h.slice(1), 16) >> s) & 255);
const tint = (h, k) => toHex(rgbOf(h).map((v) => (k >= 0 ? v + (255 - v) * k : v * (1 + k)))); // k>0 밝게, k<0 어둡게
export const pastelMetal = (h) => ({ body: [[0, "#ffffff"], [0.18, tint(h, 0.6)], [0.5, h], [0.82, tint(h, -0.22)], [1, tint(h, -0.4)]], lip: tint(h, 0.45), inside: tint(h, -0.15), foot: tint(h, -0.22), edge: `rgba(${rgbOf(tint(h, -0.55)).join(",")},0.6)`, glow: "rgba(255,255,255,0.55)", ink: tint(h, -0.68) });
export const STATION_METAL = Object.fromEntries(Object.entries(PASTEL).map(([k, h]) => [k, pastelMetal(h)]));
// 261208_1030: 사이 칸 접시 — 반지름(디딤판 0.95 의 반), 가운데 오목 자리·굽 비율, 오목 깊이
export const PLATE = { r: 0.48, well: 0.58, foot: 0.6, dip: 0.025 };
// 칸마다 테두리 색: 앞뒤 팔괘의 파스텔을 칸 순서대로 섞는다(곤 앞은 곤, 건 뒤는 건)
let RIM_TINT = null; // 처음 그릴 때 만든다(mixHex 가 아래에 정의됨)
const rimTints = () => { const st = BOARD.cells.map((c, p) => (c.station ? p : -1)).filter((p) => p >= 0), out = {};
  for (let p = 0; p <= BOARD.N; p++) { const a = [...st].reverse().find((s) => s <= p), b = st.find((s) => s >= p);
    if (a === undefined) out[p] = PASTEL[BOARD.cells[b].station]; else if (b === undefined) out[p] = PASTEL[BOARD.cells[a].station];
    else out[p] = a === b ? PASTEL[BOARD.cells[a].station] : mixHex(PASTEL[BOARD.cells[a].station], PASTEL[BOARD.cells[b].station], (p - a) / (b - a)); }
  return out; };
// 261208_0900: 화면 점들의 볼록 껍질(단조 사슬)
function convexHull(ps) {
  const p = ps.map((q) => ({ x: q.x, y: q.y })).sort((a, b) => a.x - b.x || a.y - b.y), cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo = [], hi = [];
  for (const q of p) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}
const mixHex = (a, b, t) => { const p = (h) => [16, 8, 0].map((s) => (parseInt(h.slice(1), 16) >> s) & 255), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; }; // 261208_0830
const shadeHex = (hex, k) => { const n = parseInt(hex.slice(1), 16); return `rgb(${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)).join(",")})`; };
let project = null;
setBoard("normal", 1); // 261209_1230: 처음 그림용(시작하면 고른 말판으로)

function draw() {
  raf = 0;
  if (!state) return;
  const dpr = window.devicePixelRatio || 1, W = canvas.clientWidth, H = canvas.clientHeight;
  if (!W || !H) return;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const FIT = FIT_R * 1.02, S = (Math.min(W, H) * 0.5 * zoom) / FIT, D = FIT * 4;
  const P = (v) => { const q = view(v), f = ortho ? 1 : D / (D - q[2]); return { x: W / 2 + pan[0] + q[0] * S * f, y: H * ORIGIN_Y + pan[1] - q[1] * S * f, z: q[2], f }; };
  project = P;
  const items = [], labels = [], axisLabels = [];
  const put = (z, fn) => items.push({ z, draw: fn });
  // 261207_1843: 말판을 감싸는 투명 구 — 아주 옅은 면을 맨 뒤에 깔고, 둥근 테두리와 하이라이트는 맨 나중에 옅게(안쪽이 가려지지 않게)
  const BS = BALLS.map((b) => { const C = P(b.c); return { x: C.x, y: C.y, R: b.r * S * C.f, tint: b.level === undefined ? null : BALL_TINT[b.level % 3] }; }), SR = BS[0].R; // 261209_1530: 단마다 투명 구 // 261209_1545: 단마다 색
  if (showSphere) for (const { x: cx, y: cy, R, tint } of BS) {
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.1, cx, cy, R), tc = tint?.join(",");
    g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(0.75, tint ? `rgba(${tc},0.10)` : "rgba(196,220,232,0.10)"); g.addColorStop(1, tint ? `rgba(${tc},0.26)` : "rgba(170,200,220,0.20)");
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // 바닥판(옅게)과 칸마다 바닥까지 내린 실선 — 높이를 읽기 쉽게
  const FLOOR = -5.6;
  const fl = [[-6.5, -8.5], [6.5, -8.5], [6.5, 8.5], [-6.5, 8.5]].map(([x, y]) => P([x, y, FLOOR]));
  put(-99, () => { ctx.save(); ctx.fillStyle = "rgba(205,220,190,0.45)"; ctx.strokeStyle = "rgba(160,180,140,0.6)"; ctx.beginPath(); fl.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); });
  for (const pos of BOARD.stations) { // 261207_1853: 수직 보조선은 팔괘 여덟 곳만(JJDD·SHANA)
    const c = BOARD.cells[pos], a = P(c.xyz), b = P([c.xyz[0], c.xyz[1], FLOOR]);
    put((a.z + b.z) / 2 - 0.2, () => { ctx.save(); ctx.strokeStyle = "rgba(140,125,100,0.28)"; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.restore(); });
  }
  // 261207_1853: 세 좌표축 — 천인지 약속(x 지 앞·뒤 · y 인 왼쪽·오른쪽 · z 천 위·아래), 게임 좌표 원점 (0,0,0)에서 직각으로. 투명 구 안에 들어가는 길이.
  if (showAxes) {
    for (const [k, ax] of AXES.entries()) {
      const e = [0, 0, 0]; e[k] = AXIS_LEN; const n = [0, 0, 0]; n[k] = -AXIS_LEN;
      for (const [end, pos] of [[e, true], [n, false]]) {
        const O = P([0, 0, 0]), E = P(end), Lb = P(end.map((v) => v * 1.07));
        // 261208_0830: 축을 짧은 토막으로 나눠 토막마다 깊이 순서에 넣는다 — 축이 지나가는 요강(인) 속은 요강에 가려진다. 음(−) 쪽은 토막을 하나 걸러 그려 점선.
        const SEG = 48, dx = E.x - O.x, dy = E.y - O.y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, h = 9, cut = pos ? 1 - (h * 0.8) / l : 1;
        for (let i = 0; i < SEG; i++) {
          if (!pos && i % 2) continue;
          const t0 = (i / SEG) * cut, t1 = ((i + 1) / SEG) * cut, A = P(end.map((v) => v * t0)), B = P(end.map((v) => v * t1));
          if (k === 2 && POT_SPANS.some(([lo, hi]) => Math.max(end[2] * t0, end[2] * t1) > lo && Math.min(end[2] * t0, end[2] * t1) < hi)) continue; // 261208_0845: 천축이 요강·구슬 속을 지나는 토막은 그리지 않는다
          put((A.z + B.z) / 2 - 0.05, () => { ctx.save(); ctx.strokeStyle = ax.color; ctx.lineCap = "butt"; ctx.globalAlpha = pos ? 0.8 : 0.5; ctx.lineWidth = pos ? 1.8 : 1.3; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); });
        }
        if (pos) put(E.z, () => { ctx.save(); ctx.fillStyle = ax.color; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.moveTo(E.x, E.y); ctx.lineTo(E.x - ux * h - uy * h * 0.45, E.y - uy * h + ux * h * 0.45); ctx.lineTo(E.x - ux * h + uy * h * 0.45, E.y - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fill(); ctx.restore(); });
        axisLabels.push({ text: `${tr(ax.name)} ${tr(pos ? "양" : "음")}(${pos ? "+" : "−"}) · ${tr(pos ? ax.pos : ax.neg)}`, x: Lb.x, y: Lb.y, color: ax.color, alpha: pos ? 0.95 : 0.7 });
      }
    }
    const O = P([0, 0, 0]);
    put(O.z - 0.3, () => { ctx.save(); ctx.fillStyle = "#b8573f"; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(O.x, O.y, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }); // 원점
  }
  // 261207_1843: 매끈한 경사 띠 대신, 디딤판 아래를 잇는 가는 받침 구조물(이웃한 칸끼리만)
  for (let pos = -1; pos <= BOARD.N; pos++) {
    const a = TREADS.get(pos), b = TREADS.get(pos + 1);
    const A = P([a.center[0], a.center[1], a.center[2] - a.th]), B = P([b.center[0], b.center[1], b.center[2] - b.th]);
    put(Math.min(A.z, B.z) - 0.4, () => { ctx.save(); ctx.strokeStyle = "rgba(150,130,95,0.55)"; ctx.lineWidth = Math.max(1.5, 0.06 * S * A.f); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); ctx.restore(); });
  }
  // 261207_1843: 디딤판 — 윗면은 수평(칸 높이 그대로), 두께와 옆면 명암으로 단차를 보인다
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k)); return `rgb(${c.join(",")})`; };
  const facing = (n) => M[2][0] * n[0] + M[2][1] * n[1] + M[2][2] * n[2]; // 보기 쪽(+)을 향하면 보인다
  for (let pos = -1; pos <= BOARD.N + 1; pos++) {
    const t = TREADS.get(pos), c = BOARD.cells[pos], Q = P(t.center), isIn = t.kind === "in";
    const base = isIn ? "#fbf1dc" : c.station ? COLORS[c.station] : "#efe6cf";
    const T = t.top.map(P), Bt = t.bottom.map(P);
    if (isIn) { const first = state?.players[0]?.side === (pos < 0 ? "earth" : "heaven"); put(Q.z, () => drawPot(t.center, shown.includes(pos), pos < 0 ? METAL.silver : METAL.gold, [[[1, 0, 0], first ? "yang" : "yin"], [[-1, 0, 0], "人"], [[0, 1, 0], tr("사람")], [[0, -1, 0], tr("인")]])); continue; } // 261208_0745: 인 = 요강 받침
    if (c.station) { // 261208_0940: 팔괘 = 파스텔 요강 구슬(인과 같은 약속의 네 방향 글씨), 이름표는 맨 위 층에
      const k = c.station;
      put(Q.z, () => drawPot(t.center, shown.includes(pos), STATION_METAL[k], [[[1, 0, 0], { tri: CODE[k] }], [[-1, 0, 0], HANJA[k]], [[0, 1, 0], tr(NAMES[k][1])], [[0, -1, 0], tr(NAMES[k][0])]], true));
      continue;
    }
    put(Q.z, () => drawPlate(t.center, t.th, pos)); // 261208_1030: 사이 칸 = 둥근 접시
  }
  // 261208_1030: 사이 칸 접시 — 위가 넓고 굽이 좁은 도자기 접시, 안쪽은 살짝 오목, 테두리 선은 앞뒤 팔괘 파스텔을 이어 무지개로
  function drawPlate(xyz, th, pos) {
    const [x, y, z] = xyz, rTop = PLATE.r, rWell = PLATE.r * PLATE.well, rFoot = PLATE.r * PLATE.foot;
    const ring = (rad, zz, n = 36) => Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return P([x + Math.cos(a) * rad, y + Math.sin(a) * rad, zz]); });
    const path = (pts) => { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); };
    const C = P([x, y, z]), R = rTop * S * C.f, rimCol = (RIM_TINT ??= rimTints())[pos] || PASTEL.kun;
    ctx.save(); ctx.lineJoin = "round";
    const top = ring(rTop, z), foot = ring(rFoot, z - th), hull = convexHull([...top, ...ring(rTop * 0.93, z - th * 0.45), ...foot]);
    const sg = ctx.createLinearGradient(C.x - R, C.y, C.x + R, C.y); // 옆면(배): 도자기 명암
    sg.addColorStop(0, "#d9ccb0"); sg.addColorStop(0.35, "#f6efde"); sg.addColorStop(1, "#b9a98a");
    path(hull); ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = "rgba(110,92,62,0.55)"; ctx.lineWidth = 1; ctx.stroke();
    if (facing([0, 0, 1]) > 0) {
      const tg = ctx.createRadialGradient(C.x - R * 0.3, C.y - R * 0.3, R * 0.05, C.x, C.y, R); // 윗면: 크림색 유약
      tg.addColorStop(0, "#fffdf6"); tg.addColorStop(0.7, "#f5ecd8"); tg.addColorStop(1, "#e6d8ba");
      path(top); ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = "rgba(110,92,62,0.6)"; ctx.stroke();
      path(ring(PLATE.r * 0.86, z)); ctx.strokeStyle = rimCol; ctx.lineWidth = Math.max(1.2, 0.05 * S * C.f); ctx.stroke(); // 테두리 색 선
      const wg = ctx.createRadialGradient(C.x, C.y, 0, C.x, C.y, rWell * S * C.f); // 가운데 오목한 자리
      wg.addColorStop(0, "#fbf6ea"); wg.addColorStop(1, "#ece0c6");
      path(ring(rWell, z - PLATE.dip)); ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = "rgba(150,128,92,0.35)"; ctx.lineWidth = 1; ctx.stroke();
    } else { path(foot); ctx.fillStyle = "#cbbd9f"; ctx.fill(); ctx.strokeStyle = "rgba(110,92,62,0.5)"; ctx.stroke(); } // 아래에서 볼 때 굽
    ctx.restore();
  }
  // 점프·밀기 화살표(화면에서 휘는 선)
  for (const a of arrows) {
    const A = P(xyzOf(BOARD, a.from)), B = P(xyzOf(BOARD, a.to)), dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, bend = Math.min(70, L * 0.25);
    const cx = (A.x + B.x) / 2 - (dy / L) * bend, cy = (A.y + B.y) / 2 + (dx / L) * bend - bend * 0.4;
    put(50, () => {
      ctx.save(); ctx.strokeStyle = PLAYER[a.label]; ctx.fillStyle = PLAYER[a.label]; ctx.lineWidth = 2.5; if (a.kind === "push") ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo(cx, cy, B.x, B.y); ctx.stroke(); ctx.setLineDash([]);
      const ux = B.x - cx, uy = B.y - cy, l = Math.hypot(ux, uy) || 1, s = 10;
      ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - (ux / l) * s - (uy / l) * s * 0.5, B.y - (uy / l) * s + (ux / l) * s * 0.5); ctx.lineTo(B.x - (ux / l) * s + (uy / l) * s * 0.5, B.y - (uy / l) * s - (ux / l) * s * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
    });
  }
  // 261207_2131: 지나간 엘리베이터 자국 — 출발과 도착을 잇는 투명한 세로 통로(상승 = 실선 외곽 · 하강 = 끊어진 외곽)와 도착 쪽 화살촉. 다음 던지기에서 지운다.
  for (const tr of trails) {
    const zA = tr.from[2] + BALL_R, zB = tr.to[2] + BALL_R, x = tr.from[0], y = tr.from[1], CR = 0.36, up = tr.dir > 0;
    const A = P([x, y, zA]), B = P([x, y, zB]), mid = P([x, y, (zA + zB) / 2]), w = CR * S * mid.f;
    // 261207_2326: 화살표는 투명 통로 안(가운데 축)에. 화살촉이 도착 구슬·발판에 가리지 않게 도착 발판 바로 앞에서 멈춘다
    const R0 = P([x, y, up ? zA : tr.from[2] - 0.34]), R1 = P([x, y, up ? tr.to[2] - 0.34 : zB + BALL_R + 0.22]);
    put(mid.z - 0.6, () => {
      ctx.save();
      const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, ang = Math.atan2(dy, dx);
      ctx.lineCap = "round"; ctx.strokeStyle = "rgba(185,215,236,0.28)"; ctx.lineWidth = Math.max(2, w * 2); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke(); // 통로 면(옅게)
      ctx.strokeStyle = "rgba(70,130,175,0.7)"; ctx.lineWidth = 1.4; if (!up) ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(A.x + nx * w, A.y + ny * w); ctx.lineTo(B.x + nx * w, B.y + ny * w); ctx.arc(B.x, B.y, w, ang + Math.PI / 2, ang - Math.PI / 2, true); ctx.lineTo(A.x - nx * w, A.y - ny * w); ctx.arc(A.x, A.y, w, ang - Math.PI / 2, ang + Math.PI / 2, true); ctx.stroke(); ctx.setLineDash([]);
      // 통로 안 화살표(방향): 상승 = 실선, 하강 = 끊어진 몸통 — 둘 다 화살촉
      const ux = R1.x - R0.x, uy = R1.y - R0.y, ul = Math.hypot(ux, uy) || 1, ex = ux / ul, ey = uy / ul, hs = Math.max(9, 0.26 * S * mid.f);
      ctx.strokeStyle = PLAYER[state.players[tr.who]?.label] || "#3f86c4"; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = Math.max(2.5, 0.07 * S * mid.f); if (!up) ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(R0.x, R0.y); ctx.lineTo(R1.x - ex * hs * 0.7, R1.y - ey * hs * 0.7); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(R1.x, R1.y); ctx.lineTo(R1.x - ex * hs - ey * hs * 0.5, R1.y - ey * hs + ex * hs * 0.5); ctx.lineTo(R1.x - ex * hs + ey * hs * 0.5, R1.y - ey * hs - ex * hs * 0.5); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
  }
  // 261207_2031: 엘리베이터 — 구슬을 감싸는 세로로 긴 반투명 캡슐(위아래가 둥근 유리 승강기). 실제 공간의 천축(z)을 따라 선다.
  //   상승: 실선 외곽 + 옆에 위쪽 입체 화살표 · 하강: 끊어진(분절) 외곽 + 아래쪽 화살촉. 번호가 가리지 않게 캡슐 면은 아주 옅게, 외곽은 구슬 뒤·앞으로 나눠 그린다.
  if (lift) {
    const cz = lift.xyz[2] + BALL_R, base = [lift.xyz[0], lift.xyz[1]], H = 0.52, CR = 0.42;
    const top = P([base[0], base[1], cz + H]), bot = P([base[0], base[1], cz - H]), mid = P([base[0], base[1], cz]), w = CR * S * mid.f;
    const right = [M[0][0], M[0][1], 0], rl = Math.hypot(right[0], right[1]) || 1; // 화면 오른쪽(가로)으로 비켜서 화살표
    const up = lift.dir > 0;
    const A0 = P([base[0], base[1], cz + (up ? -H : H)]), A1 = P([base[0], base[1], cz + (up ? H + 0.18 : -H - 0.18)]); // 261207_2326: 화살표는 캡슐 안(가운데 축)에
    const outline = (dashed) => { ctx.lineWidth = Math.max(2, w * 2) ; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(bot.x, bot.y); };
    const capsule = (front) => () => {
      ctx.save(); ctx.globalAlpha = lift.alpha;
      if (!front) { outline(); ctx.strokeStyle = "rgba(185,215,236,0.32)"; ctx.stroke(); // 캡슐 면(아주 옅게, 구슬 뒤)
        // 방향 화살표(입체: 굵은 몸통 + 명암 화살촉) — 캡슐 안, 구슬 뒤 층이라 번호를 가리지 않는다
        const ux = A1.x - A0.x, uy = A1.y - A0.y, ul = Math.hypot(ux, uy) || 1, ex = ux / ul, ey = uy / ul, hs = Math.max(9, 0.28 * S * mid.f);
        ctx.strokeStyle = up ? "#3f86c4" : "#3f86c4"; ctx.lineWidth = Math.max(3, 0.09 * S * mid.f); ctx.lineCap = "round"; if (!up) ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(A0.x, A0.y); ctx.lineTo(A1.x - ex * hs * 0.7, A1.y - ey * hs * 0.7); ctx.stroke(); ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(A1.x, A1.y); ctx.lineTo(A1.x - ex * hs - ey * hs * 0.55, A1.y - ey * hs + ex * hs * 0.55); ctx.lineTo(A1.x - ex * hs * 0.75, A1.y - ey * hs * 0.75); ctx.closePath(); ctx.fillStyle = "#2f6ea8"; ctx.fill();
        ctx.beginPath(); ctx.moveTo(A1.x, A1.y); ctx.lineTo(A1.x - ex * hs + ey * hs * 0.55, A1.y - ey * hs - ex * hs * 0.55); ctx.lineTo(A1.x - ex * hs * 0.75, A1.y - ey * hs * 0.75); ctx.closePath(); ctx.fillStyle = "#6fa9da"; ctx.fill();
      }
      // 외곽: 둥근 막대의 테두리(가는 선) — 상승은 실선, 하강은 끊어진 고리
      ctx.lineWidth = 1.6; ctx.strokeStyle = up ? "rgba(70,130,175,0.9)" : "rgba(70,130,175,0.85)"; if (!up) ctx.setLineDash([5, 4]);
      const dx = top.x - bot.x, dy = top.y - bot.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, ang = Math.atan2(dy, dx);
      ctx.beginPath();
      if (front) { ctx.moveTo(bot.x + nx * w, bot.y + ny * w); ctx.lineTo(top.x + nx * w, top.y + ny * w); ctx.arc(top.x, top.y, w, ang + Math.PI / 2, ang - Math.PI / 2, true); ctx.lineTo(bot.x - nx * w, bot.y - ny * w); ctx.arc(bot.x, bot.y, w, ang - Math.PI / 2, ang + Math.PI / 2, true); }
      ctx.stroke(); ctx.setLineDash([]);
      if (front) { // 하이라이트 한 줄
        ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bot.x - nx * w * 0.55, bot.y - ny * w * 0.55); ctx.lineTo(top.x - nx * w * 0.55, top.y - ny * w * 0.55); ctx.stroke();
      }
      ctx.restore();
    };
    put(mid.z - 0.01 + 0.05, capsule(false)); // 구슬보다 먼저(뒤)
    put(mid.z + 0.5, capsule(true)); // 구슬 다음(앞) — 외곽선·화살표만이라 번호를 가리지 않는다
  }
  // 261208_0745: 인 = 요강 모양 받침. 몸통은 둥근 구(윗면 아래로 POT.drop), 윗면은 수평 원판(입술 테두리).
  //   말 구슬이 올라타면 몸통과 구슬이 위아래로 붙어 오뚝이 같은 입체 8자. 아무도 없으면 윗면에 태극 무늬.
  function drawPot(xyz, occupied, m, marks, hollow = false) { // 261208_0950: hollow = 태극 없이 속이 빈 요강(팔괘) // 261208_0940: marks = [[방향, 글씨 | "yang" | "yin" | { tri }], …]
    const [x, y, z] = xyz, C = P([x, y, z - POT.drop]), R = POT.r * S * C.f, top = Math.sqrt(POT.r ** 2 - POT.drop ** 2), inner = top - POT.wall;
    const ring = (rad, zz, n = 40) => Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2; return P([x + Math.cos(a) * rad, y + Math.sin(a) * rad, zz]); });
    const poly = (pts, fill, stroke, lw = 1) => { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); } };
    ctx.save(); ctx.lineJoin = "round";
    poly(ring(POT.foot, z - POT.drop - POT.r * 0.92, 28), m.foot, m.edge); // 굽(받침 발)
    const g = ctx.createRadialGradient(C.x - R * 0.35, C.y - R * 0.42, R * 0.04, C.x, C.y, R); // 몸통: 금속 광택
    m.body.forEach(([at, col]) => g.addColorStop(at, col));
    // 261208_0900: 몸통 외곽 = 아가리 아래만 남긴 구(위가 잘린 구)의 점들을 투영한 볼록 껍질
    const pts = [];
    for (let i = 0; i <= 12; i++) { const h = -POT.r + ((POT.r + POT.drop) * i) / 12, rr = Math.sqrt(Math.max(0, POT.r ** 2 - h * h)); pts.push(...ring(rr, z - POT.drop + h, 36)); }
    const hull = convexHull(pts), body = () => { ctx.beginPath(); hull.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); };
    body(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = m.edge; ctx.lineWidth = 1; ctx.stroke();
    ctx.save(); body(); ctx.clip();
    const rim = ctx.createRadialGradient(C.x + R * 0.3, C.y + R * 0.35, R * 0.5, C.x, C.y, R); // 아래쪽 반사광(되비침)
    rim.addColorStop(0, "rgba(255,255,255,0)"); rim.addColorStop(0.85, "rgba(255,255,255,0)"); rim.addColorStop(1, m.glow);
    ctx.fillStyle = rim; ctx.fillRect(C.x - R, C.y - R, R * 2, R * 2);
    sparkle(C.x - R * 0.42, C.y - R * 0.2, R * 0.3); // 반짝(몸통 안에서만)
    ctx.restore();
    if (facing([0, 0, 1]) > 0) { // 위에서 보일 때만 아가리
      const n = 40, deep = hollow ? POT.hollow : POT.sink, rimIn = ring(inner, z, n), floor = ring(inner, z - deep, n);
      for (let k = 0; k < n; k++) { // 안쪽 벽: 건너편(안쪽을 향한 면이 보는 쪽을 향한 조각)만 어둡게
        const j = (k + 1) % n, a = ((k + 0.5) / n) * Math.PI * 2;
        if (facing([-Math.cos(a), -Math.sin(a), 0]) <= 0) continue;
        poly([rimIn[k], rimIn[j], floor[j], floor[k]], mixHex(m.foot, m.inside, 0.5), null);
      }
      if (hollow) { // 261208_0950: 빈 요강 — 깊은 바닥은 가운데로 갈수록 그늘
        const F = P([x, y, z - deep]), fr = inner * S * F.f, sh = ctx.createRadialGradient(F.x, F.y, fr * 0.1, F.x, F.y, fr * 1.1);
        sh.addColorStop(0, shadeHex(m.foot.length === 7 ? m.foot : "#888888", 0.55)); sh.addColorStop(1, m.inside);
        poly(floor, sh, null);
      } else if (occupied) poly(ring(inner, z - POT.sink, n), m.inside, null); // 말이 있을 때: 안쪽 바닥만
      else taiji(x, y, z - POT.sink, inner, m.edge); // 말이 떠나면 안쪽 바닥 = 태극(조금 작게·조금 낮게)
      const out = ring(top, z, n); // 아가리 테두리 띠(벽 두께): 바깥 원 − 안쪽 원, 몸통과 같은 금속색
      ctx.beginPath(); out.forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath();
      [...rimIn].reverse().forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath();
      const rg = ctx.createLinearGradient(C.x - R, C.y - R, C.x + R, C.y + R); rg.addColorStop(0, m.lip); rg.addColorStop(0.5, mixHex(m.foot, m.lip, 0.75)); rg.addColorStop(1, m.foot);
      ctx.fillStyle = rg; ctx.fill("evenodd"); ctx.strokeStyle = m.edge; ctx.lineWidth = 1; ctx.stroke();
    }
    if (showBeadInfo) { // 261208_0920: 네 방향 글씨 — 지축 앞 효, 지축 뒤 人, 인축 왼쪽 사람, 인축 오른쪽 인
      ctx.save(); body(); ctx.clip();
      for (const [d, what] of marks) {
        const f = facing(d); if (f < 0.12) continue;
        const c = [x + d[0] * POT.r, y + d[1] * POT.r, z - POT.drop], tg = [-d[1], d[0], 0], O = P(c), A = P(c.map((v, i) => v + tg[i] * 0.01)), B = P([c[0], c[1], c[2] - 0.01]);
        ctx.save(); ctx.globalAlpha = Math.min(1, (f - 0.12) * 3); ctx.transform(A.x - O.x, A.y - O.y, B.x - O.x, B.y - O.y, O.x, O.y); // 1 = 게임 좌표 0.01, 몸통 겉면에 붙임
        if (what?.tri) { // 261208_0940: 괘 모양 — 세 효(맨 앞 글자가 맨 위), 음효는 가운데가 끊김
          ctx.fillStyle = m.ink || "#2b2521"; const w = 40, h = 7.5, gap = 5, top = -(3 * h + 2 * gap) / 2;
          for (let i = 0; i < 3; i++) { const yy = top + i * (h + gap); if (what.tri[i] === "1") ctx.fillRect(-w / 2, yy, w, h); else { ctx.fillRect(-w / 2, yy, w * 0.42, h); ctx.fillRect(w * 0.08, yy, w * 0.42, h); } }
        } else if (what === "yang" || what === "yin") { // 효: 굵은 막대(양) · 가운데가 끊긴 막대(음)
          ctx.fillStyle = "#2b2521"; const w = 46, h = 11;
          if (what === "yang") ctx.fillRect(-w / 2, -h / 2, w, h); else { ctx.fillRect(-w / 2, -h / 2, w * 0.4, h); ctx.fillRect(w * 0.1, -h / 2, w * 0.4, h); }
        } else {
          ctx.font = `800 ${what.length > 1 ? 22 : 30}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = m.ink || "#a8432f"; ctx.fillText(what, 0, 1);
        }
        ctx.restore();
      }
      ctx.restore();
    }
    ctx.restore();
  }
  // 반짝: 작은 네 갈래 빛
  function sparkle(cx, cy, r) {
    ctx.save(); ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.shadowColor = "rgba(255,255,255,0.9)"; ctx.shadowBlur = r * 0.8;
    ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, rr = k % 2 ? r * 0.16 : r; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // 태극(261208_0800: 태극기 빨강 위 · 파랑 아래, 점 없음): 윗면(수평)에 놓인 무늬. 점마다 3D 로 투영해 눕힌 모양 그대로.
  function taiji(x, y, z, Rr, edge = "rgba(0,0,0,0.3)") {
    const pt = (u, v) => P([x + u, y + v, z]);
    const arc = (cu, cv, r, a0, a1, n = 24) => Array.from({ length: n + 1 }, (_, k) => { const a = a0 + ((a1 - a0) * k) / n; return pt(cu + r * Math.cos(a), cv + r * Math.sin(a)); });
    const fill = (pts, c) => { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
    const PI = Math.PI;
    fill(arc(0, 0, Rr, 0, 2 * PI, 48), TAEGUK.blue);
    fill([...arc(0, 0, Rr, PI, 0, 32), ...arc(Rr / 2, 0, Rr / 2, 0, -PI, 20), ...arc(-Rr / 2, 0, Rr / 2, 0, PI, 20)], TAEGUK.red); // 위 반원 + 오른쪽 아래 물결 − 왼쪽 위 물결
    const o = arc(0, 0, Rr, 0, 2 * PI, 48); ctx.beginPath(); o.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.strokeStyle = edge; ctx.lineWidth = 1; ctx.stroke(); // 요강 몸통과 같은 테두리선
  }

  // 261207_1901: 말 = 발판 위에 놓인 입체 구슬. 가운데는 디딤판 윗면에서 반지름만큼 위(파묻히거나 뜨지 않게).
  //   같은 칸이면 디딤판 폭 방향으로 나란히. 번호는 화면 쪽에서 늘 읽히게. 앞뒤 가림은 깊이 순서대로(다른 디딤판이 앞이면 가린다).
  const tokenAt = [];
  shown.forEach((pos, i) => {
    const cell = hop.get(i) || xyzOf(BOARD, pos), t = TREADS.get(pos), same = shown.filter((q) => q === pos).length > 1 && !hop.has(i);
    const v = [t.top[0][0] - t.top[3][0], t.top[0][1] - t.top[3][1]], vl = Math.hypot(v[0], v[1]) || 1, off = same ? (i === 0 ? -1 : 1) * 0.27 : 0;
    const c = [cell[0] + (v[0] / vl) * off, cell[1] + (v[1] / vl) * off, cell[2] + BALL_R]; // 구슬 가운데
    const Q = P(c), r = Math.max(11, BALL_R * S * Q.f), turn = state.turn === i && state.winner === null, lb = state.players[i].label, col = PLAYER[lb];
    const shadow = Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2; return P([c[0] + Math.cos(a) * BALL_R * 0.85, c[1] + Math.sin(a) * BALL_R * 0.85, cell[2] + 0.002]); });
    tokenAt.push([Math.round(Q.x), Math.round(Q.y)]);
    put(Math.max(Q.z, P(cell).z) + 0.05, () => {
      ctx.save();
      ctx.fillStyle = "rgba(40,30,20,0.28)"; ctx.beginPath(); shadow.forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); ctx.fill(); // 발판에 닿는 그림자
      if (turn) { ctx.beginPath(); ctx.arc(Q.x, Q.y, r + 3.5, 0, Math.PI * 2); ctx.strokeStyle = "rgba(255,214,102,0.95)"; ctx.lineWidth = 2.5; ctx.shadowColor = "rgba(255,200,80,0.9)"; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0; } // 차례인 말: 빛나는 고리
      const g = ctx.createRadialGradient(Q.x - r * 0.38, Q.y - r * 0.42, r * 0.08, Q.x, Q.y, r);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.28, col); g.addColorStop(1, shadeHex(col, 0.74));
      ctx.beginPath(); ctx.arc(Q.x, Q.y, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(60,45,30,0.35)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.font = `800 ${Math.round(r * 1.05)}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 3; ctx.strokeStyle = "rgba(40,28,15,0.55)"; ctx.strokeText(lb, Q.x, Q.y + 1); ctx.fillStyle = "#fff"; ctx.fillText(lb, Q.x, Q.y + 1);
      ctx.restore();
    });
  });
  // 261209_1230: 여러 단이면 각 단 곤 바깥쪽에 작은 단 표시(팔괘 색은 그대로)
  if (BOARD.levels > 1) for (let l = 0; l < BOARD.levels; l++) {
    const k = BOARD.cells[BOARD.stations[l * 8]].xyz, Q = P([k[0] - 1.25, k[1] - 1.25, k[2] - 0.35]);
    labels.push({ text: levelName(l + 1), x: Q.x, y: Q.y, size: Math.round(Math.max(10, Math.min(14, 0.34 * S * Q.f))), level: true, color: `rgb(${BALL_TINT[l % 3].map((v) => Math.round(v * 0.55)).join(",")})` }); // 261209_1545: 그 단 구 색
  }
  items.sort((a, b) => a.z - b.z);
  for (const it of items) it.draw();
  for (const l of axisLabels) { ctx.save(); ctx.globalAlpha = l.alpha; ctx.font = `700 10.5px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,252,244,0.9)"; ctx.strokeText(l.text, l.x, l.y); ctx.fillStyle = l.color; ctx.fillText(l.text, l.x, l.y); ctx.restore(); } // 축 이름(작게)
  // 팔괘 이름: 길·기둥에 가리지 않게 마지막에(말보다는 아래 층이 아니어도 됨 — 말은 이름보다 위쪽에 떠 있다)
  for (const l of labels) { ctx.save(); ctx.font = `700 ${l.size}px ${FONT}`; ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.lineWidth = 3.5; ctx.strokeStyle = "rgba(255,252,244,0.95)"; ctx.strokeText(l.text, l.x, l.y); ctx.fillStyle = l.color || (l.level ? "rgba(110,92,62,0.85)" : "#3a3229"); ctx.fillText(l.text, l.x, l.y); ctx.restore(); }
  if (showSphere) for (const { x: cx, y: cy, R, tint } of BS) { // 구의 둥근 테두리와 하이라이트(옅게) — 261209_1530: 구마다
    ctx.save(); ctx.strokeStyle = tint ? `rgba(${tint.map((v) => Math.round(v * 0.72)).join(",")},0.7)` : "rgba(120,160,185,0.55)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = Math.max(2, R * 0.025); ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.9, Math.PI * 1.08, Math.PI * 1.38); ctx.stroke(); ctx.restore();
  }
  if (flash) { ctx.save(); ctx.fillStyle = `rgba(255,236,170,${0.35 * flash})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } // 순간이동 번쩍
  canvas.dataset.pos = shown.join(",");
  canvas.dataset.tokens = JSON.stringify(tokenAt);
  canvas.dataset.view = JSON.stringify({ zoom: +zoom.toFixed(2), pan: pan.map(Math.round), sphere: showSphere, sphereR: Math.round(SR), spheres: BS.map((b) => Math.round(b.R)), tints: BS.map((b) => b.tint?.join("/") ?? null), axes: showAxes, axisLen: AXIS_LEN, ortho, face, levels: BOARD.levels, N: BOARD.N });
}
// 말 위치(시험·화면 읽기용)
const syncPos = () => { $("game-board").dataset.pos = shown.join(","); where(); schedule(); };
// 261209_1230: 지금 자리 글(예: 2단 · 감, 2단 · 감 → 태, 1단 → 2단 연결 계단) — 여러 단일 때만 그림 아래에 말마다
//   단 이름은 영어 사전의 '2단 = 2 levels'(단 수)와 뜻이 달라(몇째 단) 여기서 직접 바꾼다: 한국어 2단 · 그 밖 Level 2
const isKo = () => { try { return (window.iyeokLanguage?.getLanguage?.() ?? "ko") === "ko"; } catch { return true; } };
export const levelName = (n, ko = isKo()) => (ko ? `${n}단` : `Level ${n}`);
export function placeOf(board, pos) {
  const L = board.levels ?? 1, lv = (l) => levelName(l + 1), nm = (k) => tr(NAMES[k][0]);
  if (pos < 0) return [lv(0), "인"];
  if (pos > board.N) return [lv(L - 1), "인"];
  const c = board.cells[pos];
  if (c.station) return [lv(c.level ?? 0), nm(c.station)];
  if (c.link) return [lv(c.level), "→", lv(c.level + 1), "연결 계단"];
  if (c.lead === "earth") return [lv(0), "인", "→", nm("kun")];
  if (c.lead === "heaven") return [lv(L - 1), nm("qian"), "→", "인"];
  const a = [...board.stations].reverse().find((p) => p < pos), b = board.stations.find((p) => p > pos);
  return [lv(c.level ?? 0), nm(board.cells[a].station), "→", nm(board.cells[b].station)];
}
function where() {
  const box = $("game-where");
  if (!box) return;
  box.hidden = !state || BOARD.levels < 2;
  if (box.hidden) return;
  box.replaceChildren(...state.players.map((p, i) => {
    const it = Object.assign(document.createElement("span"), { className: `g3d-where-item c${p.label}` }), words = placeOf(BOARD, shown[i] ?? p.pos);
    it.append(span(p.name, `g-name c${p.label}`), " ");
    words.forEach((w, k) => { if (k) it.append(w === "→" || words[k - 1] === "→" ? " " : " · "); it.append(w === "→" ? "→" : span(tr(w))); });
    return it;
  }));
}

// ---- 조작: 공용 조작, 보기 처음으로 · 내 말로 보기 ----
function resetView() { cancelAnimationFrame(faceAnim); M = START; zoom = 1; pan = [0, 0]; setFace(null); schedule(); }
// 261208_1206: 기본 보기로 부드럽게 돌기(줄인 움직임이면 바로) — 행을 섞은 뒤 다시 직교화, 너무 반대 방향이면 바로 바꾼다
function setFace(k) { face = k; for (const b of document.querySelectorAll("[data-face]")) b.setAttribute("aria-pressed", String(b.dataset.face === k)); }
function goFace(k) {
  const to = lookFrom(...FACES[k]), from = M; cancelAnimationFrame(faceAnim); setFace(k); pan = [0, 0];
  const dot = from.reduce((s, r, i) => s + r[0] * to[i][0] + r[1] * to[i][1] + r[2] * to[i][2], 0);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || dot < -0.5) { M = to; schedule(); return; }
  const t0 = performance.now(), step = (now) => {
    const t = Math.min(1, (now - t0) / 380), e = t * (2 - t), mix = (a, b) => a.map((v, i) => v + (b[i] - v) * e);
    const x = unit(mix(from[0], to[0])), z0 = mix(from[2], to[2]), zd = z0[0] * x[0] + z0[1] * x[1] + z0[2] * x[2], z = unit(z0.map((v, i) => v - zd * x[i]));
    M = t < 1 ? [x, cross(z, x), z] : to; draw(); if (t < 1) faceAnim = requestAnimationFrame(step);
  };
  faceAnim = requestAnimationFrame(step);
}
const gest = attachGestures(canvas, {
  rotate: (dx, dy) => { cancelAnimationFrame(faceAnim); M = mul(rotX(dy), mul(rotY(dx), M)); if (face) setFace(null); }, getZoom: () => zoom, setZoom: (z) => { zoom = z; }, clamp: clampZoom,
  getPan: () => pan, setPan: (p) => { pan = p; }, origin: () => [canvas.clientWidth / 2, canvas.clientHeight * ORIGIN_Y], reset: resetView, redraw: schedule,
});
function focusToken() { // 지금 차례인 말을 그림 가운데로, 조금 키워서
  if (!state || !project) return;
  const who = state.winner ?? state.turn, xyz = xyzOf(BOARD, shown[who]);
  gest.zoomAt(canvas.clientWidth / 2, canvas.clientHeight * ORIGIN_Y, clampZoom(Math.max(zoom, 1.8 * FIT_R / BASE_R))); // 261209_1230: 구가 커지면(여러 단) 그만큼 더 키워 1단과 비슷한 크기로
  draw();
  const Q = project(xyz);
  pan = [pan[0] + canvas.clientWidth / 2 - Q.x, pan[1] + canvas.clientHeight * ORIGIN_Y - Q.y];
  schedule();
}
for (const b of document.querySelectorAll("[data-view]")) b.addEventListener("click", () => {
  const a = b.dataset.view;
  if (a === "axes") { showAxes = !showAxes; save({ axes: showAxes }); b.setAttribute("aria-pressed", String(showAxes)); schedule(); return; }
  if (a === "beadinfo") { showBeadInfo = !showBeadInfo; save({ beadInfo: showBeadInfo }); b.setAttribute("aria-pressed", String(showBeadInfo)); schedule(); return; } // 261208_0920
  if (a === "persp") { ortho = !ortho; save({ ortho }); b.setAttribute("aria-pressed", String(!ortho)); schedule(); return; } // 261208_1206: 원근 켜짐 = 원근 투영
  if (a === "sphere") { showSphere = !showSphere; save({ sphere: showSphere }); b.setAttribute("aria-pressed", String(showSphere)); schedule(); return; }
  if (a === "in") gest.zoomBy(1.25); else if (a === "out") gest.zoomBy(1 / 1.25); else if (a === "me") focusToken(); else resetView();
});
document.querySelector('[data-view="sphere"]')?.setAttribute("aria-pressed", String(showSphere));
document.querySelector('[data-view="axes"]')?.setAttribute("aria-pressed", String(showAxes));
document.querySelector('[data-view="beadinfo"]')?.setAttribute("aria-pressed", String(showBeadInfo));
document.querySelector('[data-view="persp"]')?.setAttribute("aria-pressed", String(!ortho));
for (const b of document.querySelectorAll("[data-face]")) b.addEventListener("click", () => goFace(b.dataset.face)); // 261208_1206
window.addEventListener("resize", schedule);
window.addEventListener("iyeok:languagechange", () => { where(); schedule(); }); // 261209_1230: 지금 자리 글도

// 261207_1938: 엘리베이터 안내 글(괘 이름 받침에 맞춰 '으로/로') — 한 문장씩이라 언어 사전으로 옮길 수 있다
const ro = (w) => { const c = w.charCodeAt(w.length - 1) - 0xac00, j = c % 28; return j === 0 || j === 8 ? "로" : "으로"; };
export function liftMessage(e) {
  const t = NAMES[e.toSt][0];
  if (e.kind === "up") return `노양 — ${t}${ro(t)} 상승!`;
  if (e.kind === "down") return `노음 — ${t}${ro(t)} 하강!`;
  return `${e.act === "oldYang" ? "위쪽" : "아래쪽"} 팔괘가 없어 반대괘 ${t}${ro(t)} 이동!`;
}
// 261207_1938: 엘리베이터 — 승강 발판이 '징—' 나타나고, 구슬과 함께 천축(z) 방향으로 곧게 오르내린 뒤 사라진다
async function elevate(who, from, to) {
  const a = xyzOf(BOARD, from), b = xyzOf(BOARD, to), dir = Math.sign(b[2] - a[2]) || 1;
  if (reduced) { // 움직임 줄이기: 출발 자리에 방향 표시를 잠깐 보인 뒤 바로 도착
    lift = { xyz: a, alpha: 1, dir }; schedule(); await new Promise((r) => setTimeout(r, 600));
  } else {
    for (const al of [0.3, 0.65, 1]) { lift = { xyz: a, alpha: al, dir }; schedule(); await sleep(70); } // 징— 캡슐이 나타남
    const n = 18;
    for (let k = 1; k <= n; k++) { const t = k / n, e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, p = [a[0], a[1], a[2] + (b[2] - a[2]) * e]; lift = { xyz: p, alpha: 1, dir }; hop.set(who, p); schedule(); await sleep(45); }
  }
  hop.delete(who); shown[who] = to; syncPos();
  if (!reduced) for (const al of [0.6, 0.3]) { lift = { xyz: b, alpha: al, dir }; schedule(); await sleep(80); } // 안착하면 부드럽게 사라짐
  trails.push({ from: a, to: b, dir, who }); // 261207_2131: 투명 엘리베이터 통로를 화살표처럼 남김(다음 던지기에서 지움)
  lift = null; schedule();
}
async function animate(who, from, to, jump) {
  if (jump) { // 순간이동: 번쩍 하고 바로
    for (const f of reduced ? [] : [1, 0.6, 0.3]) { flash = f; schedule(); await sleep(90); }
    shown[who] = to; flash = 0; syncPos(); await sleep(260);
    return;
  }
  const step = to > from ? 1 : -1;
  for (let p = from; p !== to; p += step) { // 261207_1843: 한 디딤판에서 다음 디딤판으로 짧게 올라서기(뒤로는 내려서기)
    if (!reduced) {
      const a = xyzOf(BOARD, p), b = xyzOf(BOARD, p + step), up = Math.max(a[2], b[2]) + 0.35;
      for (const k of [0.25, 0.5, 0.75]) { // 먼저 올라서고(높이) 다음 디딤판 위로 옮겨 간다
        const z = k <= 0.5 ? a[2] + (up - a[2]) * (k / 0.5) : up + (b[2] - up) * ((k - 0.5) / 0.5);
        hop.set(who, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, z]); schedule(); await sleep(45);
      }
    }
    hop.delete(who); shown[who] = p + step; syncPos(); await sleep(reduced ? 0 : 110);
  }
}

// ---- 동전·결과 보이기(2D 게임과 같은 모양) ----
function coinsView(coins) {
  $("game-coins").replaceChildren(...[0, 1, 2].map((i) => {
    const c = Object.assign(document.createElement("span"), { className: `g-coin${coins ? (coins[i] ? " is-head" : " is-tail") : ""}` });
    c.textContent = coins ? (coins[i] ? "양" : "음") : "?";
    return c;
  }));
}
const ACTION = { youngYang: "앞으로 1칸", youngYin: "앞으로 2칸", oldYang: "앞으로 3칸", oldYin: "뒤로 3칸" };
function logLine(...parts) {
  const li = document.createElement("li");
  li.append(...parts);
  const log = $("game-log");
  log.prepend(li);
  while (log.children.length > 8) log.lastChild.remove();
  return li;
}
const NOTE = { youngYang: "1칸", youngYin: "2칸", oldYang: "3칸", oldYin: "뒤로 3칸" };
const BONUS_NOTE = { youngYang: "1칸", youngYin: "2칸", oldYang: "위로 엘리베이터", oldYin: "아래로 엘리베이터" }; // 261207_1938
const note = (li, text) => li?.append(" · ", span(text, "g-log-note"));
let lastLog = null;

// ---- 차례 ----
// 261208_1240: 던지기 단추를 차례인 사람 쪽 자리로 — 혼자는 왼쪽(261208_1250), 둘(사람·컴퓨터)은 첫째 왼쪽·둘째 오른쪽, 좌우 바꾸기면 반대
export const throwSlot = (count, turn, swap) => { const s = count < 2 ? "left" : turn === 0 ? "left" : "right"; return swap ? (s === "left" ? "right" : "left") : s; };
function placeThrow() {
  const slot = throwSlot(state.players.length, state.turn, readSetup().side === "swap"), host = document.querySelector(`[data-slot="${slot}"]`), btn = $("game-throw");
  if (host && btn.parentElement !== host) host.append(btn);
  $("game-throw-row")?.setAttribute("data-at", slot);
}
function nextTurn() {
  const me = state.players[state.turn];
  syncPos();
  $("game-turn").replaceChildren(span("차례:"), " ", span(me.name, `g-name c${me.label}`));
  const btn = $("game-throw");
  placeThrow();
  btn.textContent = state.phase === "bonus" ? "한 번 더 던지기" : "동전 던지기";
  btn.classList.remove("c1", "c2"); btn.classList.add(`c${me.label}`);
  btn.hidden = state.winner !== null;
  btn.disabled = me.kind === "cpu";
  if (me.kind === "cpu" && state.winner === null) setTimeout(turn, 800);
}
async function turn() {
  if (busy || !state || state.winner !== null) return; // 움직이는 동안 다시 눌러도 한 번만
  busy = true;
  $("game-throw").disabled = true;
  const coins = throwCoins();
  arrows = []; trails = [];
  const before = state.players.map((p) => p.pos);
  if (state.phase !== "bonus") { const p = state.players[state.turn]; p.turns = (p.turns || 0) + 1; } // 261208_0012: 새 차례만 센다(한 번 더는 같은 차례)
  const events = play(state, coins);
  const out = $("game-result");
  out.replaceChildren();
  out.className = `g-result is-c${state.players[state.turn].label}`;
  for (const e of events) {
    const name = span(state.players[e.who]?.name ?? "", `g-name c${state.players[e.who]?.label}`);
    if (e.type === "throw") {
      coinsView(e.coins);
      const bonus = e.phase === "bonus", a = e.act ?? e.result;
      out.append(span(state.players[e.who].name, `g-name c${state.players[e.who].label}`), " ", span(RESULT_NAME[e.result], "g-result-name"), " — ", span(bonus && a === "oldYang" ? "위쪽 팔괘로 엘리베이터!" : bonus && a === "oldYin" ? "아래쪽 팔괘로 엘리베이터!" : ACTION[a]));
      lastLog = logLine(name, " ", span(RESULT_NAME[e.result]));
      if (bonus) note(lastLog, "한 번 더");
      note(lastLog, (bonus ? BONUS_NOTE : NOTE)[a]);
      await sleep(350);
    } else if (e.type === "push") {
      const victim = () => span(state.players[e.victim].name, `g-name c${state.players[e.victim].label}`);
      arrows.push({ from: before[e.victim], to: e.to, label: state.players[e.victim].label, kind: "push" });
      await animate(e.victim, before[e.victim], e.to, false);
      before[e.victim] = e.to;
      out.append(" ", victim(), " ", span("말이 뒤로 밀려납니다!", "g-bad"));
      logLine(name, " ", span("노음!"), " ", victim(), " ", span("말이 뒤로 밀려납니다!"));
    } else if (e.type === "push-none") {
      out.append(" ", span("혼자라서 밀 상대가 없어요."));
    } else if (e.type === "bounce") {
      await animate(e.who, before[e.who], e.via, false);
      before[e.who] = e.via;
      out.append(" ", span("인에는 딱 맞게! 넘친 만큼 되돌아갑니다.", "g-bonus"));
      note(lastLog, "인 찍고 되돌아옴");
    } else if (e.type === "move") {
      await animate(e.who, before[e.who], e.to, false);
      before[e.who] = e.to;
    } else if (e.type === "clamp") {
      logLine(name, " ", span("출발점이라 더 뒤로 못 갑니다."));
    } else if (e.type === "door") {
      const msg = e.good ? "징—! 인생역전!" : "징—! 망했다!";
      out.append(" ", span(msg, e.good ? "g-good" : "g-bad"));
      logLine(name, " ", span(msg, e.good ? "g-good" : "g-bad"));
    } else if (e.type === "lift") { // 261207_1938
      const msg = span(liftMessage(e));
      if (e.kind === "opposite") {
        arrows.push({ from: before[e.who], to: e.to, label: state.players[e.who].label, kind: "jump" });
        await animate(e.who, before[e.who], e.to, true);
      } else await elevate(e.who, before[e.who], e.to);
      before[e.who] = e.to;
      out.append(" ", span("징—!", "g-good"), " ", msg);
      logLine(name, " ", span(liftMessage(e)));
    } else if (e.type === "jump") {
      arrows.push({ from: before[e.who], to: e.to, label: state.players[e.who].label, kind: "jump" });
      await animate(e.who, before[e.who], e.to, true);
      before[e.who] = e.to;
    } else if (e.type === "capture") {
      shown[e.victim] = e.to;
      before[e.victim] = e.to;
      syncPos();
      const victim = () => span(state.players[e.victim].name, `g-name c${state.players[e.victim].label}`);
      out.append(" ", span("잡았다!", "g-good"), " ", victim(), " ", span("출발점으로 돌아갑니다."));
      logLine(name, " ", span("잡았다!", "g-good"), " ", victim(), " ", span("출발점으로 돌아갑니다."));
    } else if (e.type === "bonus") {
      out.append(" ", span("8괘 자리! 한 번 더 던지세요.", "g-bonus"));
      note(lastLog, "다시 던지기");
    } else if (e.type === "win") {
      finish(e.who);
    }
  }
  shown = state.players.map((p) => p.pos); // 연출을 건너뛰어도 결과는 같다
  syncPos();
  busy = false;
  if (state.winner === null) nextTurn();
}
$("game-throw").addEventListener("click", turn);

function finish(who) {
  const p = state.players[who], box = $("game-win");
  box.replaceChildren();
  if (state.players.length === 1) {
    const bkey = (state.board.size && state.board.size !== "normal" ? `stair3d-${state.board.size}` : "stair3d") + (state.board.levels > 1 ? `-${state.board.levels}` : "") + (state.rule === "flip" ? "-flip" : ""); // 261209_1230: 단 수마다 // 261208_1230: 길이마다 // 계단 말판 최고 기록은 따로
    const best = load().best?.[bkey];
    box.append(span("도착!"), " ", span("차례 수"), " ", span(String(p.turns || 0), "g-num"), " · ", span("던진 횟수"), " ", span(String(p.throws), "g-num"));
    if (!best || p.throws < best) { save({ best: { ...(load().best || {}), [bkey]: p.throws } }); box.append(" · ", span("새 최고 기록!", "g-good")); }
    else box.append(" · ", span("최고 기록"), " ", span(String(best), "g-num"));
  } else {
    box.append(span(p.name, `g-name c${p.label}`), " ", span("승리!"), " 🎉");
    const stats = document.createElement("span"); // 261208_0012: 둘째 줄에 차례 수 · 던진 횟수
    stats.className = "g-win-stats"; stats.style.cssText = "display:block;margin-top:0.3rem;font-size:0.9rem;font-weight:600";
    stats.append(span("차례 수"), " ", span(String(p.turns || 0), "g-num"), " · ", span("던진 횟수"), " ", span(String(p.throws), "g-num"));
    box.append(stats);
  }
  box.hidden = false;
  $("game-throw").hidden = true;
  $("game-turn").replaceChildren(span("끝!"));
  $("game-board").dataset.winner = String(who);
  syncPos();
}
for (const b of document.querySelectorAll("[data-again]")) b.addEventListener("click", () => {
  $("game-win").hidden = true;
  delete $("game-board").dataset.winner;
  if (b.dataset.again === "same" && state) {
    state = stairGame(state.players.map((p) => ({ name: p.name, kind: p.kind, label: p.label, side: p.side })), readSetup());
    shown = state.players.map((p) => p.pos); arrows = []; trails = [];
    $("game-log").replaceChildren(); $("game-result").replaceChildren(); coinsView(null);
    show("step-play"); resetView(); nextTurn();
  } else { state = null; show("step-setup"); }
});
show("step-setup");
