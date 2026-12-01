// 261202_0755 LAUDE: 원본 261202_0744_lots-menu_Laude.js. [첨점]은 실제 뽑기(try/)로 이어지는 링크가 되어 준비 중 안내를 뺐다. 둘첨점이면 변효 기호(동전점·시초점 공용 값)도 요약.
import { loadSettings, METHOD_LABELS, ORDER_LABELS } from "./261202_0744_settings_Laude.js";
import { loadChangeSymbols, SYMBOL_LABELS } from "../assets/261202_0755_change-symbols_Laude.js";

const $ = (id) => document.getElementById(id);
function show() {
  const s = loadSettings(), two = s.method === "two";
  $("lots-method").textContent = METHOD_LABELS[s.method];
  for (const id of ["lots-replace-dt", "lots-replace", "lots-symbols-dt", "lots-symbols"]) $(id).hidden = !two; // 둘첨점에서만
  $("lots-replace").textContent = s.replace ? "켜기" : "끄기";
  $("lots-symbols").textContent = SYMBOL_LABELS[loadChangeSymbols().value];
  $("lots-order").textContent = ORDER_LABELS[s.order];
}
show();
window.addEventListener("pageshow", show);
window.addEventListener("storage", show);
