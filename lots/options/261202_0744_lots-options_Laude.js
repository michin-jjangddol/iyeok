// 261202_0744 LAUDE: 첨점 설정 화면. 바꾸면 바로 이 기기에 저장, 둘첨점일 때만 '첫 패 다시 넣기'를 보인다.
//   순서 예시와 64패 배열 미리 보기는 data/hexagrams.json 에서 계산한다(번호만 바뀌고 괘·확률은 그대로).
//   iOS 사파리에서 스크립트로 바꾼 :checked 를 옆 요소 스타일이 따라 그리지 않는 경우가 있어 고른 카드에 is-checked 도 붙인다(시초점 설정과 같은 방식).
import { loadSettings, saveSettings, DEFAULT_SETTINGS, summaryParts, arrange, tileLabel, binOf } from "../261202_0744_settings_Laude.js";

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
  $("lots-grid").replaceChildren(...arrange(HEX, settings.order).map(tile));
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
  // 문장을 조각(span)으로 만들어야 언어 사전이 조각마다 옮긴다
  const parts = summaryParts(settings).flatMap((p, i) => (i ? [" · ", el("span", "", p)] : [el("span", "", p)]));
  status.replaceChildren(el("span", "", message || "지금 설정:"), ...(message === STORAGE_FAIL ? [] : [" ", ...parts]));
  preview();
}
form.addEventListener("change", (e) => {
  const { name, value } = e.target;
  if (!["method", "replace", "order"].includes(name)) return;
  settings = { ...settings, [name]: name === "replace" ? value === "true" : value };
  const ok = saveSettings(settings);
  sync(ok ? undefined : STORAGE_FAIL);
});
$("lots-reset").addEventListener("click", () => { settings = { ...DEFAULT_SETTINGS }; saveSettings(settings); sync("기본값으로 되돌렸습니다:"); });
window.addEventListener("iyeok:languagechange", preview);
window.addEventListener("pageshow", () => { settings = loadSettings(); sync(); });

// 준비 중 안내
const dialog = $("soon"), closeBtn = $("soon-close");
let opener = null;
$("lots-start").addEventListener("click", (e) => { opener = e.currentTarget; dialog.showModal(); closeBtn.focus(); });
closeBtn.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => opener?.focus());

sync();
fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => { HEX = d.hexagrams; preview(); })
  .catch(() => { $("lots-error").hidden = false; });
