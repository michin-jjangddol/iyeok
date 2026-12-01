// 261202_0755 LAUDE: 변효 기호 — 동전점·시초점이 이미 저장해 둔 값을 함께 읽고 쓰는 공용 모듈(첨점이 처음 씀, JJDD·SHANA).
//   새 저장 칸을 만들지 않는다. 동전점(iyeok.coin.settings.v1)과 시초점(iyeok.yarrow.settings.v1)의 symbols 값을 그대로 쓴다.
//   값: "iyeok" = 노양 × · 노음 ○(기본값) · "classic" = 노양 ○ · 노음 ×  — 동전점·시초점과 같은 값·같은 이름표.
//   읽기: 동전점 값 → 없으면 시초점 값 → 없으면 기본값. 두 값이 다르면 conflict 로 알린다(첨점은 동전점 값을 따른다).
//   쓰기: 두 저장 칸의 symbols 만 바꾸고 다른 항목은 그대로 둔다. 그래서 첨점에서 바꾸면 동전점·시초점도 같은 기호가 된다.
export const COIN_KEY = "iyeok.coin.settings.v1";
export const YARROW_KEY = "iyeok.yarrow.settings.v1";
export const SYMBOLS = ["iyeok", "classic"];
export const DEFAULT_SYMBOLS = "iyeok";
export const SYMBOL_LABELS = { iyeok: "노양 × · 노음 ○", classic: "노양 ○ · 노음 ×" };

function read(key) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v && typeof v === "object" ? v : null; }
  catch { return null; }
}
export function loadChangeSymbols() {
  const c = read(COIN_KEY)?.symbols, y = read(YARROW_KEY)?.symbols;
  const coin = SYMBOLS.includes(c) ? c : null, yarrow = SYMBOLS.includes(y) ? y : null;
  return { value: coin ?? yarrow ?? DEFAULT_SYMBOLS, coin, yarrow, conflict: Boolean(coin && yarrow && coin !== yarrow) };
}
export function saveChangeSymbols(value) {
  if (!SYMBOLS.includes(value)) return false;
  try {
    for (const key of [COIN_KEY, YARROW_KEY]) localStorage.setItem(key, JSON.stringify({ ...(read(key) || {}), symbols: value }));
    return true;
  } catch { return false; }
}
// 노양·노음에 붙는 기호(동전점 changingSymbol 과 같은 규칙). 변하지 않는 효는 빈 글자.
export function changeMark(symbols, type) {
  if (!type?.changing) return "";
  const oldYang = symbols === "classic" ? "○" : "×", oldYin = symbols === "classic" ? "×" : "○";
  return type.yang ? oldYang : oldYin;
}
