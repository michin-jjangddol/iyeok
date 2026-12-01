// 261202_0744 LAUDE: 첨점 맛보기 메뉴 — 지금 설정 요약(읽기만), [첨점]은 이번 단계에서 준비 중 안내를 연다(임의 결과를 보여 주지 않는다).
import { loadSettings, METHOD_LABELS, ORDER_LABELS } from "./261202_0744_settings_Laude.js";

const $ = (id) => document.getElementById(id);
function show() {
  const s = loadSettings();
  $("lots-method").textContent = METHOD_LABELS[s.method];
  const two = s.method === "two";
  $("lots-replace-dt").hidden = !two; $("lots-replace").hidden = !two; // 첫 패 다시 넣기는 둘첨점에서만
  $("lots-replace").textContent = s.replace ? "켜기" : "끄기";
  $("lots-order").textContent = ORDER_LABELS[s.order];
}
show();
window.addEventListener("pageshow", show); // 설정에서 돌아올 때(뒤로 가기 캐시 포함)
window.addEventListener("storage", show);

// 준비 중 안내. 닫으면 누른 버튼으로 초점을 돌려준다.
const dialog = $("soon"), closeBtn = $("soon-close");
let opener = null;
export function openSoon(btn) { opener = btn; dialog.showModal(); closeBtn.focus(); }
$("lots-start").addEventListener("click", (e) => openSoon(e.currentTarget));
closeBtn.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => opener?.focus());
