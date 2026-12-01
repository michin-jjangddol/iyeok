// 261202_0821 LAUDE: 원본 261202_0755_lots-options_Laude.js. 64패 배열 미리 보기에서 아이역 순서는 64(아)부터 01(아)까지(JJDD).
// 261202_0755 LAUDE: 원본 261202_0744_lots-options_Laude.js. 변효 기호(동전점·시초점 공용 저장값) 추가, [첨점]은 실제 뽑기 링크라 준비 중 안내를 뺐다.
// 261202_0744 LAUDE: 첨점 설정 화면. 바꾸면 바로 이 기기에 저장, 둘첨점일 때만 '첫 패 다시 넣기'를 보인다.
//   순서 예시와 64패 배열 미리 보기는 data/hexagrams.json 에서 계산한다(번호만 바뀌고 괘·확률은 그대로).
//   iOS 사파리에서 스크립트로 바꾼 :checked 를 옆 요소 스타일이 따라 그리지 않는 경우가 있어 고른 카드에 is-checked 도 붙인다(시초점 설정과 같은 방식).
import { loadSettings, saveSettings, DEFAULT_SETTINGS, summaryParts, arrange, tileLabel, binOf } from "../261202_0744_settings_Laude.js";
import { loadChangeSymbols, saveChangeSymbols } from "../../assets/261202_0755_change-symbols_Laude.js";

const $ = (id) => document.getElementById(id);
const form = $("lots-settings"), status = $("lots-status");
let settings = loadSettings(), HEX = [];
const STORAGE_FAIL = "이 브라우저에서는 설정을 저장할 수 없습니다. 이 화면에서만 적용됩니다.";

const glyph = (h) => String.fromCodePoint(0x4dc0 + h.number - 1); // 유니코드 64괘 기호는 문왕괘서 차례
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
function tile(h) {
  const li = el("li", "lots-tile");
  li.dataset.bin = binOf(h.lines);
  const g = el("span", "g", glyph(h)); g.setAttribute("aria-hidden", "true");
  // 번호 표시의 (문)·(아)는 한국어가 아니면 (KW)·(iY)로 — 번역 사전이 한 글자를 다른 뜻으로 옮기지 않게 직접 바꾼다
  const n = el("span", "n", tileLabel(h, settings.order)); n.setAttribute("data-no-i18n", "");
  if ((window.iyeokLanguage?.getLanguage?.() || "ko") !== "ko") n.textContent = n.textContent.replace("(문)", "(KW)").replace("(아)", "(iY)");
  li.append(g, n, el("span", "k", h.titleKo));
  return li;
}
function preview() {
  if (!HEX.length) return;
  const pick = (n) => HEX.find((h) => h.number === n);
  $("lots-examples").replaceChildren(...[pick(1), pick(2), pick(24)].map(tile)); // 건 · 곤 · 지뢰복(000001)
  // 261202_0821(JJDD): 아이역 순서는 큰 번호부터 — 건 64(아)가 왼쪽 위, 곤 01(아)이 오른쪽 아래. 문왕괘서는 01(문)부터 그대로.
  const list = arrange(HEX, settings.order);
  $("lots-grid").replaceChildren(...(settings.order === "iyeok" ? list.reverse() : list).map(tile));
}
function sync(message) {
  for (const name of ["method", "replace", "order"]) {
    for (const input of form.elements[name]) {
      const on = input.value === String(settings[name]);
      input.checked = on;
      input.closest(".option")?.classList.toggle("is-checked", on);
    }
  }
  $("lots-replace-set").hidden = settings.method !== "two";
  // 변효 기호: 동전점·시초점의 저장값을 그대로 읽는다(첨점 설정에 따로 두지 않음). '기본값 되돌리기'는 첨점 전용 항목만 되돌린다.
  const sym = loadChangeSymbols();
  for (const input of form.elements.symbols) { const on = input.value === sym.value; input.checked = on; input.closest(".option")?.classList.toggle("is-checked", on); }
  $("lots-symbols-conflict").hidden = !sym.conflict;
  // 문장을 조각(span)으로 만들어야 언어 사전이 조각마다 옮긴다
  const parts = summaryParts(settings).flatMap((p, i) => (i ? [" · ", el("span", "", p)] : [el("span", "", p)]));
  status.replaceChildren(el("span", "", message || "지금 설정:"), ...(message === STORAGE_FAIL ? [] : [" ", ...parts]));
  preview();
}
form.addEventListener("change", (e) => {
  const { name, value } = e.target;
  if (name === "symbols") { sync(saveChangeSymbols(value) ? undefined : STORAGE_FAIL); return; }
  if (!["method", "replace", "order"].includes(name)) return;
  settings = { ...settings, [name]: name === "replace" ? value === "true" : value };
  const ok = saveSettings(settings);
  sync(ok ? undefined : STORAGE_FAIL);
});
$("lots-reset").addEventListener("click", () => { settings = { ...DEFAULT_SETTINGS }; saveSettings(settings); sync("기본값으로 되돌렸습니다:"); });
window.addEventListener("iyeok:languagechange", preview);
window.addEventListener("pageshow", () => { settings = loadSettings(); sync(); });

sync();
fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => { HEX = d.hexagrams; preview(); })
  .catch(() => { $("lots-error").hidden = false; });
