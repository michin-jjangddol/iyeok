// 261130_1848 LAUDE: 원본 261130_1841_vectors_Laude.js. 효 ↔ 축을 아래부터 인·지·천으로(1효 = 인, 2효 = 지, 3효 = 천)(JJDD).
// 261130_1841 LAUDE: 64괘 단위벡터 좌표(JJDD) — 여섯 효를 여섯 축으로. 성분 = ±1/√6, 길이 1.
//   축 순서: 아래 괘(땅)의 인·지·천, 위 괘(하늘)의 인·지·천. 1효부터 차례로 인·지·천·인·지·천(261130_1848, 64괘 알아보기와 같은 약속).
//   두 괘 사이 각도: 다른 효 d 개 → cos θ = 1 − d/3.
const $ = (id) => document.getElementById(id);
const tr = (s) => {
  const L = window.iyeokLanguage;
  try { return L?.t && L.getLanguage?.() !== "ko" ? L.t(L.keyFor(s), {}, s) : s; } catch { return s; }
};
let HEX = [];
// 효(아래가 [0]) → 여섯 성분 부호: [아래 괘 인·지·천, 위 괘 인·지·천]
export const signs6 = (lines) => lines.map((b) => (b ? 1 : -1)); // 1효 → 6효 그대로
export const unit6 = (lines) => signs6(lines).map((v) => v / Math.sqrt(6));
const el = (tag, cls = "", text = "") => Object.assign(document.createElement(tag), { className: cls, textContent: text });
function glyph(lines) {
  const g = el("span", "vc-glyph"); g.setAttribute("aria-hidden", "true");
  for (let i = 5; i >= 0; i--) g.append(el("i", lines[i] ? "" : "yin"));
  return g;
}
function table() {
  const body = $("vc-table").querySelector("tbody");
  body.replaceChildren(...HEX.map((h) => {
    const row = document.createElement("tr");
    row.dataset.n = String(h.number);
    const g = el("td"); g.append(glyph(h.lines));
    const name = el("td", "vc-name"); name.append(el("span", "", h.titleKo), " ", el("span", "", h.title));
    row.append(el("td", "", String(h.number)), g, name, ...signs6(h.lines).map((v) => el("td", v > 0 ? "vc-p" : "vc-m", v > 0 ? "+" : "−")));
    return row;
  }));
}
function options() {
  for (const [id, n] of [["vc-a", 1], ["vc-b", 2]]) {
    const s = $(id), v = s.value || String(n);
    s.replaceChildren(...HEX.map((h) => new Option(`${h.number}. ${tr(h.titleKo)}`, String(h.number))));
    s.value = v;
  }
}
function angle() {
  const a = HEX.find((h) => h.number === Number($("vc-a").value)), b = HEX.find((h) => h.number === Number($("vc-b").value));
  if (!a || !b) return;
  const ua = unit6(a.lines), ub = unit6(b.lines);
  const dot = ua.reduce((t, v, i) => t + v * ub[i], 0), d = a.lines.filter((v, i) => v !== b.lines[i]).length;
  const deg = (Math.acos(Math.max(-1, Math.min(1, dot))) * 180) / Math.PI;
  const out = $("vc-angle"), bold = document.createElement("b");
  bold.append(el("span", "", a.titleKo), " · ", el("span", "", b.titleKo));
  out.replaceChildren(bold, document.createElement("br"), el("span", "", "다른 효"), ` ${d} · cos θ = ${dot.toFixed(3)} · θ ≈ ${deg.toFixed(1)}°`);
  for (const r of $("vc-table").querySelectorAll("tbody tr")) r.classList.toggle("is-pick", r.dataset.n === String(a.number) || r.dataset.n === String(b.number));
  document.body.dataset.angle = JSON.stringify({ a: a.number, b: b.number, d, dot: +dot.toFixed(6), deg: +deg.toFixed(3) });
}
$("vc-a").addEventListener("change", angle);
$("vc-b").addEventListener("change", angle);
window.addEventListener("iyeok:languagechange", () => { if (HEX.length) { options(); angle(); } });

fetch("../../data/hexagrams.json")
  .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
  .then((d) => { HEX = d.hexagrams; table(); options(); angle(); })
  .catch(() => { $("vc-error").hidden = false; });
