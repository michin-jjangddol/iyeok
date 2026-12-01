// 261202_0755 LAUDE: 첨점 뽑기 — 후보·고른 뽑기, 64×64 변효(뒤집으면 지괘), 효 종류, 변효 기호(동전점·시초점 공용 저장값), 화면 연결.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const R = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, R), "utf8");
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const D = await import(new URL("lots/261202_0755_draw_Laude.js", R));
const Sy = await import(new URL("assets/261202_0755_change-symbols_Laude.js", R));
const { changedLines, primaryLines, LINE_TYPES } = await import(new URL("app/iching.js", R));
const H = JSON.parse(read("data/hexagrams.json")).hexagrams;

// 후보
const first = H[10];
assert.equal(D.secondCandidates(H, first, true).length, 64, "다시 넣기 켜기 = 64괘");
const c63 = D.secondCandidates(H, first, false);
assert.equal(c63.length, 63); assert.ok(!c63.includes(first), "끄기 = 본괘 뺀 63괘");
// 고르게: random() 이 [0,1)을 고르게 지나가면 후보마다 정확히 한 번씩
const sweep = (n) => { let i = 0; return () => (i++ + 0.5) / n; };
for (const [n, list] of [[64, H], [63, c63]]) {
  const r = sweep(n), seen = new Set();
  for (let i = 0; i < n; i++) seen.add(D.randomInt(n, r));
  assert.equal(seen.size, n, `${n}개 후보 모두 한 번씩`);
}
{ const r = sweep(63), got = new Set(); for (let i = 0; i < 63; i++) got.add(D.drawSecond(H, first, false, r).number); assert.equal(got.size, 63); assert.ok(!got.has(first.number)); }
// 암호용 난수: 범위와 대략 고른지
globalThis.crypto ??= (await import("node:crypto")).webcrypto;
{ const N = 64 * 400, cnt = new Array(64).fill(0); for (let i = 0; i < N; i++) cnt[D.randomInt(64)]++;
  const chi = cnt.reduce((t, c) => t + (c - 400) ** 2 / 400, 0); assert.ok(chi < 130, `고른 뽑기(카이제곱 ${chi.toFixed(1)}, 자유도 63)`); }

// 64×64: 효 종류, 뒤집으면 지괘, 변효 자리
const by = new Map(H.map((h) => [h.lines.join(""), h]));
for (const p of H) for (const c of H) {
  const t = D.lineTypes(p, c), m = D.movingPositions(t);
  assert.deepEqual(primaryLines(t), p.lines, "본괘 효 그대로");
  assert.deepEqual(changedLines(t), c.lines, "본괘의 변효를 뒤집으면 지괘");
  assert.deepEqual(m, p.lines.flatMap((v, i) => (v !== c.lines[i] ? [i] : [])), "변효 = 같은 자리에서 음양이 다른 효");
  t.forEach((ty, i) => {
    const want = p.lines[i] ? (c.lines[i] ? "youngYang" : "oldYang") : (c.lines[i] ? "oldYin" : "youngYin");
    assert.equal(ty.key, want);
  });
  if (p === c) assert.equal(m.length, 0, "같은 괘 = 변효 없음");
  if (p.lines.every((v, i) => v !== c.lines[i])) assert.equal(m.length, 6, "모두 다름 = 여섯 효");
}
// 효 순서(아래부터): 건 → 구(구 = 초효만 음) 은 초효만 노양
const qian = H.find((h) => h.number === 1), gou = H.find((h) => h.number === 44);
assert.deepEqual(gou.lines, [0, 1, 1, 1, 1, 1], "천풍구: 초효만 음");
assert.deepEqual(D.movingPositions(D.lineTypes(qian, gou)), [0], "건 → 구: 초효");
assert.equal(D.POSITION_LABELS[0], "초효"); assert.equal(D.POSITION_LABELS[5], "상효");

// 변효 기호: 동전점·시초점 저장값을 같이 읽고 쓴다
assert.equal(Sy.loadChangeSymbols().value, "iyeok", "기본값 노양 × · 노음 ○");
store.set(Sy.YARROW_KEY, JSON.stringify({ takeSide: "left", symbols: "classic" }));
assert.deepEqual(Sy.loadChangeSymbols(), { value: "classic", coin: null, yarrow: "classic", conflict: false }, "시초점 값만 있으면 그것");
store.set(Sy.COIN_KEY, JSON.stringify({ coin: "basic", symbols: "iyeok" }));
assert.equal(Sy.loadChangeSymbols().conflict, true); assert.equal(Sy.loadChangeSymbols().value, "iyeok", "다르면 동전점 값");
assert.ok(Sy.saveChangeSymbols("classic"));
assert.deepEqual(JSON.parse(store.get(Sy.COIN_KEY)), { coin: "basic", symbols: "classic" }, "동전점 다른 항목 그대로");
assert.deepEqual(JSON.parse(store.get(Sy.YARROW_KEY)), { takeSide: "left", symbols: "classic" }, "시초점 다른 항목 그대로");
assert.equal(Sy.loadChangeSymbols().conflict, false);
assert.equal(Sy.changeMark("iyeok", LINE_TYPES[3]), "×"); assert.equal(Sy.changeMark("iyeok", LINE_TYPES[0]), "○");
assert.equal(Sy.changeMark("classic", LINE_TYPES[3]), "○"); assert.equal(Sy.changeMark("classic", LINE_TYPES[0]), "×");
assert.equal(Sy.changeMark("classic", LINE_TYPES[1]), "", "안 변하는 효엔 기호 없음");
// 동전점과 같은 저장 키·값·이름표
const coin = read("app/261128_1858_app_Shana.js"), yarrow = read("yarrow/261123_1036_settings_Laude.js");
assert.ok(coin.includes(`STORAGE_KEY = "${Sy.COIN_KEY}"`) && yarrow.includes(`STORAGE_KEY = "${Sy.YARROW_KEY}"`), "같은 저장 칸");
assert.ok(coin.includes('symbols: { iyeok: "노양 × · 노음 ○", classic: "노양 ○ · 노음 ×" }') && yarrow.includes('SYMBOL_LABELS = { iyeok: "노양 × · 노음 ○", classic: "노양 ○ · 노음 ×" }'), "같은 값·이름표");

// 화면
const page = read("lots/try/index.html"), js = read("lots/try/261202_0755_try_Laude.js"), menu = read("lots/index.html"), opt = read("lots/options/index.html");
assert.ok(menu.includes('href="try/">첨점') && opt.includes('href="../try/">첨점'), "[첨점] → 뽑기");
assert.ok(opt.includes('name="symbols" value="iyeok"') && opt.includes("동전점·시초점과 같은 설정"), "설정에 공용 변효 기호");
const order = ["draw-first", "draw-second", "text-primary", "text-changed", "text-lines", "again", "restart"].map((id) => page.indexOf(`id="${id}"`));
assert.ok(order.every((v) => v > 0) && page.indexOf('class="lots-stage"') < order[0] && order[0] < page.indexOf('id="lots-changes"') && order[0] < page.indexOf('id="lots-texts"'), "버튼은 패 바로 아래");
assert.ok(js.includes("if (busy || !data || round?.primary) return;") && js.includes("if (busy || !round?.primary || round.changed"), "중복 클릭 방지");
assert.ok(js.includes('"변효 없음 — 본괘와 지괘가 같습니다."') && js.includes('"여섯 효 모두 변함"') && js.includes('"준비 중 — Coming soon ^^"'), "안내 문구");
assert.ok(!/drawSecond|lineTypes/.test(js.slice(js.indexOf('$("draw-first")'), js.indexOf('$("draw-second")'))), "하나첨점은 지괘·변효를 만들지 않음");
assert.ok(page.includes("시초점·동전점과 절차 및 확률 분포가 다릅니다") && page.includes("아이역에서 정한 첨점 방식"), "설명 원칙");
console.log("lots draw ok");
