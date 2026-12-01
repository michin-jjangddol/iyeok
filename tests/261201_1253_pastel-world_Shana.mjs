import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TRIGRAMS,EDGES,STAGES,signsOf,beadPosition} from '../trigrams/directions/pretty/261201_1253_world-model_Shana.mjs';
const data=JSON.parse(readFileSync(new URL('../data/hexagrams.json',import.meta.url)));
assert.equal(TRIGRAMS.length,8);
assert.equal(new Set(TRIGRAMS.map(t=>t.code)).size,8);
for(const t of TRIGRAMS){
  assert.deepEqual(signsOf(t.code),data.trigrams[t.id].lines.map(v=>v?1:-1));
  assert.ok(Math.abs(Math.hypot(...beadPosition(t.code))-4.5)<1e-12);
  const opposite=t.code.replace(/[01]/g,b=>b==='1'?'0':'1');
  assert.deepEqual(beadPosition(t.code).map(v=>-v),beadPosition(opposite));
}
assert.deepEqual(signsOf('001'),[1,-1,-1]);
assert.deepEqual(signsOf('100'),[-1,-1,1]);
assert.equal(EDGES.length,12);
for(const [a,b] of EDGES)assert.equal([...a].filter((c,i)=>c!==b[i]).length,1);
assert.equal(STAGES.length,14);
assert.deepEqual(STAGES.slice(5,13).map(s=>s.count),[1,2,3,4,5,6,7,8]);
assert.equal(STAGES[3].axes,3);
assert.ok(STAGES.at(-1).complete);
for(const code of ['','123','1111'])assert.throws(()=>signsOf(code));
console.log('Pastel world: coordinate/data agreement, radius, opposite pairs, twelve edges and fourteen stages passed.');
