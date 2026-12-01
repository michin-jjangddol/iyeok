// 261202_0755 LAUDE: 첨점 뽑기 화면(JJDD 구상, SHANA 정리).
//   하나첨점: 64괘에서 고르게 하나 → 본괘. 변효를 정하지 않는다(지괘를 만들지 않고 '변효 없음'으로도 판정하지 않음).
//   둘첨점 : 본괘(64괘에서) → [지괘 뽑기] → 지괘(다시 넣기 켜기 = 64괘, 끄기 = 본괘 뺀 63괘). 같은 자리에서 음양이 다른 효 = 변효.
//            효 종류는 본괘 기준(양→음 노양, 음→양 노음), 기호는 동전점·시초점과 같은 변효 기호 설정(assets 공용 모듈).
//   한 회차는 시작할 때의 설정으로 끝까지. 설정이 바뀌면 알리고 처음부터.
//   괘사는 동전점·시초점과 같은 공용 모듈(assets/261124_2251_hexagram-texts_Laude.js). 효사는 이번엔 준비 중 안내.
import { loadSettings, METHOD_LABELS, ORDER_LABELS, REPLACE_LABELS, tileLabel } from "../261202_0744_settings_Laude.js";
import { drawFirst, drawSecond, lineTypes, movingPositions, POSITION_LABELS } from "../261202_0755_draw_Laude.js";
import { loadChangeSymbols, SYMBOL_LABELS, changeMark } from "../../assets/261202_0755_change-symbols_Laude.js";
import { lineName, changedLines } from "../../app/iching.js";
import { createTextLoader } from "../../assets/261124_2251_hexagram-texts_Laude.js";
import { imageryLines, iconPair, loadTrigramIcons } from "../../assets/261128_1858_trigrams-shared_Shana.js";

const $ = (id) => document.getElementById(id);
const CONTENT_INDEX = "../../data/hexagrams/261119_1939_content-index_Shana.json";
const textLoader = createTextLoader(CONTENT_INDEX);
const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const RISE_MS = 700;
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
const isKo = () => (window.iyeokLanguage?.getLanguage?.() || "ko") === "ko";

let data = null, HEX = [], busy = false, round = null, openText = null;

// ---- 지금 설정 ----
function current() { return { s: loadSettings(), symbols: loadChangeSymbols().value }; }
const sameSettings = (a, b) => a.s.method === b.s.method && a.s.replace === b.s.replace && a.s.order === b.s.order && a.symbols === b.symbols;
function showNow(cfg) {
  const parts = [METHOD_LABELS[cfg.s.method]];
  if (cfg.s.method === "two") parts.push(REPLACE_LABELS[cfg.s.replace]);
  parts.push(ORDER_LABELS[cfg.s.order]);
  const nodes = [el("span", "", "지금 설정:"), " "];
  parts.forEach((p, i) => { if (i) nodes.push(" · "); nodes.push(el("span", "", p)); });
  if (cfg.s.method === "two") nodes.push(" · ", el("span", "", "변효 기호"), " ", el("span", "", SYMBOL_LABELS[cfg.symbols]));
  $("lots-now").replaceChildren(...nodes);
}

// ---- 대나무 패 ----
function tile(hex, order, types = null, symbols = "iyeok") {
  const t = el("div", "lots-tile");
  t.dataset.bin = [...hex.lines].reverse().join(""); t.dataset.number = String(hex.number);
  const fig = el("div", "lots-figure"); fig.setAttribute("role", "img");
  fig.setAttribute("aria-label", `${hex.titleKo} ${t.dataset.bin}`);
  for (let pos = 5; pos >= 0; pos--) { // 위(상효)부터 그린다: lines[5] = 상효, lines[0] = 초효
    const type = types?.[pos], row = el("div", "lots-row");
    row.dataset.pos = String(pos);
    const line = el("span", `lots-line ${hex.lines[pos] ? "yang" : "yin"}${type?.changing ? " changing" : ""}`);
    const mark = el("span", "lots-mark", type ? changeMark(symbols, type) : "");
    mark.setAttribute("aria-hidden", "true");
    row.append(line, mark); fig.append(row);
  }
  const no = el("span", "lots-no", tileLabel(hex, order)); no.setAttribute("data-no-i18n", "");
  if (!isKo()) no.textContent = no.textContent.replace("(문)", "(KW)").replace("(아)", "(iY)");
  t.append(fig, no, el("span", "lots-name", hex.titleKo));
  return t;
}
function place(slot, hex, types, animate) {
  const box = $(`place-${slot}`), t = tile(hex, round.cfg.s.order, types, round.cfg.symbols);
  if (animate && !reduced()) t.classList.add("rising");
  box.replaceChildren(t); box.classList.add("has-tile");
}

// ---- 화면 상태 ----
function render() {
  const cfg = round?.cfg || current(), two = cfg.s.method === "two";
  showNow(cfg);
  $("slot-changed").hidden = !two;
  const p = round?.primary, c = round?.changed;
  if (!p) { for (const s of ["primary", "changed"]) { $(`place-${s}`).replaceChildren(); $(`place-${s}`).classList.remove("has-tile"); } }
  if (p && !c && two) { $("place-changed").replaceChildren(); $("place-changed").classList.remove("has-tile"); }
  // 버튼: 뽑기·지괘 뽑기·설명은 패 바로 아래
  $("draw-first").hidden = Boolean(p);
  $("draw-second").hidden = !(two && p && !c);
  $("text-primary").hidden = !p || (two && !c);
  $("text-changed").hidden = !(two && c);
  $("text-lines").hidden = !(two && c);
  $("again").hidden = !(p && !two);
  $("restart").hidden = !(two && p);
  const moving = round?.moving || [];
  $("text-lines").disabled = Boolean(two && c && !moving.length);
  $("lines-why").hidden = !(two && c && !moving.length);
  // 변효 안내(둘첨점에서 지괘까지 뽑았을 때만)
  const box = $("lots-changes");
  if (!two || !c) box.replaceChildren(p && !two ? el("span", "", "하나첨점은 본괘만 봅니다. 변효는 정하지 않습니다.") : "");
  else if (!moving.length) box.replaceChildren(el("span", "", "변효 없음 — 본괘와 지괘가 같습니다."));
  else {
    const items = moving.map((i) => `${POSITION_LABELS[i]}(${lineName(i, round.types[i].yang)} · ${round.types[i].name} ${changeMark(cfg.symbols, round.types[i])})`).join(", ");
    box.replaceChildren(...(moving.length === 6 ? [el("span", "", "여섯 효 모두 변함"), document.createElement("br")] : []), el("span", "", `변효 ${moving.length}개: ${items}`));
  }
  for (const id of ["text-primary", "text-changed", "text-lines"]) $(id).setAttribute("aria-expanded", String(openText === id));
  $("draw-first").disabled = $("draw-second").disabled = busy || !data;
  const st = { method: cfg.s.method, replace: cfg.s.replace, order: cfg.s.order, symbols: cfg.symbols, primary: p ? t2(p) : null, changed: c ? t2(c) : null, moving, busy };
  document.querySelector(".lots-stage").dataset.state = JSON.stringify(st);
}
const t2 = (h) => ({ number: h.number, bin: [...h.lines].reverse().join("") });

// ---- 뽑기 ----
function settle(fn) { // 연출이 끝날 때까지 다시 누르지 못하게
  busy = true; render();
  const done = () => { busy = false; render(); // 버튼이 화면 아래로 벗어나 있으면 살짝 올려 보인다
    const r = $("lots-actions").getBoundingClientRect(); if (r.bottom > innerHeight) $("lots-actions").scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); };
  if (reduced()) { fn(); done(); } else { fn(); setTimeout(done, RISE_MS); }
}
$("draw-first").addEventListener("click", () => {
  if (busy || !data || round?.primary) return;
  const cfg = current();
  round = { cfg, primary: null, changed: null, types: null, moving: [] };
  closeText();
  settle(() => { round.primary = drawFirst(HEX); place("primary", round.primary, null, true); $("lots-msg").textContent = ""; });
});
$("draw-second").addEventListener("click", () => {
  if (busy || !round?.primary || round.changed || round.cfg.s.method !== "two") return;
  settle(() => {
    round.changed = drawSecond(HEX, round.primary, round.cfg.s.replace);
    round.types = lineTypes(round.primary, round.changed);
    round.moving = movingPositions(round.types);
    // 확인: 본괘의 변효를 뒤집으면 지괘
    if (changedLines(round.types).join("") !== round.changed.lines.join("")) throw new Error("changed lines mismatch");
    place("primary", round.primary, round.types, false);
    place("changed", round.changed, round.types.map(() => null), true);
  });
});
function restart(message = "") { if (busy) return; round = null; closeText(); $("lots-msg").textContent = message; render(); $("draw-first").focus(); }
$("again").addEventListener("click", () => restart());
$("restart").addEventListener("click", () => restart());

// ---- 괘사·효사 ----
function closeText() { openText = null; $("lots-texts").replaceChildren(); }
const intro = (h) => ({ lines: imageryLines(data, h), figure: iconPair(data, h, loadTrigramIcons("../../")) });
async function showJudgment(id, hex, label) {
  if (openText === id) { closeText(); render(); return; }
  openText = id; render();
  const box = $("lots-texts"), r = round;
  await textLoader.renderTexts(box, { primary: hex, changed: hex, types: null, moving: [], isCurrent: () => round === r && openText === id, intro });
  // 공용 모듈은 제목을 '본괘'로 붙인다. 지괘 괘사는 제목만 '지괘'로 바꾼다(내용은 그 괘의 괘사 그대로).
  if (label === "지괘") { const h3 = box.querySelector(".text-section h3"); if (h3?.firstChild?.nodeType === Node.TEXT_NODE) h3.firstChild.textContent = "지괘 "; }
}
$("text-primary").addEventListener("click", () => round?.primary && showJudgment("text-primary", round.primary, "본괘"));
$("text-changed").addEventListener("click", () => round?.changed && showJudgment("text-changed", round.changed, "지괘"));
$("text-lines").addEventListener("click", () => {
  if (!round?.moving.length) return;
  if (openText === "text-lines") { closeText(); render(); return; }
  openText = "text-lines";
  const sec = el("section", "text-section lots-soon"); sec.append(el("h3", "", "효사"), el("p", "pending", "준비 중 — Coming soon ^^"));
  $("lots-texts").replaceChildren(sec); render();
});

// ---- 설정이 바뀌었는지(설정 화면에 다녀온 경우 등) ----
$("to-settings").addEventListener("click", () => { if (round?.primary) $("lots-msg").textContent = "설정을 바꾸면 지금 회차는 처음부터 다시 시작합니다."; });
window.addEventListener("pageshow", () => {
  if (round && !sameSettings(round.cfg, current())) restart("설정이 바뀌어 처음부터 다시 시작합니다.");
  else render();
});
window.addEventListener("storage", () => { if (round && !sameSettings(round.cfg, current())) restart("설정이 바뀌어 처음부터 다시 시작합니다."); else render(); });
window.addEventListener("iyeok:languagechange", () => { if (round?.primary) { place("primary", round.primary, round.types, false); if (round.changed) place("changed", round.changed, round.types.map(() => null), false); } render(); });

render();
fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => { data = d; HEX = d.hexagrams; textLoader.prefetch(); render(); })
  .catch(() => { $("lots-error").hidden = false; });
