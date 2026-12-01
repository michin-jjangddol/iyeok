// 261202_0744 LAUDE: 첨점 맛보기 설정(JJDD 구상, SHANA 정리). 첨점 메뉴·설정이 함께 쓴다. 이 기기의 localStorage 에만 저장한다(개인정보 없음).
//   method  : "one"(하나첨점: 본괘 하나) | "two"(둘첨점: 첫 패 본괘, 둘째 패 지괘)
//   replace : 둘첨점에서 첫 패를 다시 넣는지. true = 64개 중 다시(같은 괘 가능, 그때 변효 없음) · false = 남은 63개 중(한 효 이상 다름)
//   order   : "kingwen"(문왕괘서 순서, 건 01) | "iyeok"(아이역 순서, 위 효부터 읽은 이진수 + 1, 곤 01 · 건 64)
//   순서는 패의 배열과 표시 번호만 바꾼다. 어느 괘가 뽑힐 확률은 바꾸지 않는다. 저장용 식별자는 6자리 이진수(위 효부터) 그대로다.
export const STORAGE_KEY = "iyeok.lots.settings.v1";
export const METHODS = ["one", "two"];
export const ORDERS = ["kingwen", "iyeok"];
export const DEFAULT_SETTINGS = Object.freeze({ method: "one", replace: true, order: "kingwen" });
export const METHOD_LABELS = { one: "하나첨점", two: "둘첨점" };
export const ORDER_LABELS = { kingwen: "문왕괘서 순서", iyeok: "아이역 순서" };
export const ORDER_MARK = { kingwen: "문", iyeok: "아" };
export const REPLACE_LABELS = { true: "첫 패 다시 넣기 켜기", false: "첫 패 다시 넣기 끄기" };

function valid(v) {
  if (!v || typeof v !== "object") return null;
  return {
    method: METHODS.includes(v.method) ? v.method : DEFAULT_SETTINGS.method,
    replace: typeof v.replace === "boolean" ? v.replace : DEFAULT_SETTINGS.replace,
    order: ORDERS.includes(v.order) ? v.order : DEFAULT_SETTINGS.order,
  };
}
export function loadSettings() {
  try { return valid(JSON.parse(localStorage.getItem(STORAGE_KEY))) || { ...DEFAULT_SETTINGS }; }
  catch { return { ...DEFAULT_SETTINGS }; }
}
export function saveSettings(v) {
  const s = valid(v) || { ...DEFAULT_SETTINGS };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); return true; }
  catch { return false; }
}

// ---- 괘 식별자와 번호 ----
// lines 는 data/hexagrams.json 처럼 아래 효(1효)부터. 식별자는 위 효(6효)부터 읽은 6자리 이진수.
export const binOf = (lines) => [...lines].reverse().join("");
export const iyeokNumber = (lines) => parseInt(binOf(lines), 2) + 1; // 곤 000000 → 1, 건 111111 → 64
export const numberOf = (hex, order) => (order === "iyeok" ? iyeokNumber(hex.lines) : hex.number);
export const tileLabel = (hex, order) => `${String(numberOf(hex, order)).padStart(2, "0")}(${ORDER_MARK[order]})`;
// 패를 늘어놓는 차례(번호 차례)
export const arrange = (hexagrams, order) => [...hexagrams].sort((a, b) => numberOf(a, order) - numberOf(b, order));

// 지금 설정을 한 줄로
export function summaryParts(s) {
  const parts = [METHOD_LABELS[s.method]];
  if (s.method === "two") parts.push(REPLACE_LABELS[s.replace]);
  parts.push(ORDER_LABELS[s.order]);
  return parts;
}
