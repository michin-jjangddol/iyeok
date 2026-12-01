// The source page reads codes top-to-bottom, coordinates human/earth/heaven.
export const TRIGRAMS = [
  {code:'000',id:'kun',name:'곤',glyph:'☷',nature:'층을 쌓은 대지',color:'#c6aa89',description:'둔덕 아래의 단단한 기반암, 연암과 풍화암, 흙과 퇴적층. 모든 풍경을 받쳐 주는 대지입니다.'},
  {code:'001',id:'zhen',name:'진',glyph:'☳',nature:'꿈틀거리는 땅',color:'#d6b865',description:'낮고 완만한 땅속에서 바람지렁이가 꿈틀댑니다. 작은 움직임이 지층과 표면을 들썩이게 합니다.'},
  {code:'010',id:'kan',name:'감',glyph:'☵',nature:'이어지는 물길',color:'#82b4cd',description:'산자락의 작은 물이 대지를 지나 모입니다. 곤 쪽에서 감을 지나 태의 넓은 물로 이어지는 흐름입니다.'},
  {code:'011',id:'dui',name:'태',glyph:'☱',nature:'물을 품는 너른 수역',color:'#86c4c0',description:'흘러온 물이 넓게 펼쳐집니다. 오목한 바닥 위에 잔잔한 물을 품은 강 어귀 같은 풍경입니다.'},
  {code:'100',id:'gen',name:'간',glyph:'☶',nature:'능선이 어우러진 산',color:'#9cab9b',description:'곤의 대지 위에 여러 봉우리와 능선이 솟습니다. 산자락에서 시작된 작은 물길은 감으로 이어집니다.'},
  {code:'101',id:'li',name:'리',glyph:'☲',nature:'들판에 일렁이는 불',color:'#e8a18b',description:'용암이나 불바다가 아닌, 마른 풀 사이의 낮은 들불. 부드러운 불꽃이 땅 가까이 일렁입니다.'},
  {code:'110',id:'xun',name:'손',glyph:'☴',nature:'버드나무 사이의 바람',color:'#a5bd9b',description:'강가의 가는 버들가지와 잎이 시원한 바람에 흔들립니다. 수면에도 작고 느린 물결이 번집니다.'},
  {code:'111',id:'qian',name:'건',glyph:'☰',nature:'가을 하늘의 작은 구름',color:'#a9cbe0',description:'태의 넓은 물 위로 맑은 가을 하늘이 열립니다. 작은 뭉게구름 몇 개와 넉넉한 여백이 있습니다.'},
];
export function signsOf(code) {
  if (!/^[01]{3}$/.test(code)) throw new TypeError('Expected three binary digits');
  return [...code].reverse().map(b=>b==='1'?1:-1);
}
export const beadPosition = code => signsOf(code).map(v=>v*4.5/Math.sqrt(3));
export const EDGES = TRIGRAMS.flatMap((a,i)=>TRIGRAMS.slice(i+1).filter(b=>[...a.code].filter((v,k)=>v!==b.code[k]).length===1).map(b=>[a.code,b.code]));
export const STAGES = [
  {title:'사람이 서 있다',text:'산과 바다가 생겨날 작은 땅. 둔덕 위 사람의 발밑을 모든 방향의 가운데로 삼습니다.',axes:0,count:0},
  {title:'인축 · 앞과 뒤',text:'처음 바라보는 앞이 양(+), 뒤가 음(−)입니다. 인축은 아래 효에 대응합니다.',axes:1,count:0},
  {title:'지축 · 왼쪽과 오른쪽',text:'사람의 왼쪽이 양(+), 오른쪽이 음(−)입니다. 인축과 지축이 발밑의 수평면을 이룹니다.',axes:2,count:0},
  {title:'천축 · 위와 아래',text:'수평면에 수직인 위가 양(+), 아래가 음(−)입니다. 천축은 위 효에 대응합니다.',axes:3,count:0},
  {title:'세 방향이 만나 건 방향',text:'앞·왼쪽·위의 양을 조합하면 건(111) 방향입니다. 세 성분을 √3으로 나누어 방향의 길이를 1로 맞춥니다.',axes:3,count:0,example:true},
  ...TRIGRAMS.map((t,i)=>({title:`${t.glyph} ${t.name} · ${t.nature}`,text:t.description,axes:3,count:i+1})),
  {title:'인과 8방 · 작은 자연 세계',text:'세 기준의 양과 음이 만드는 여덟 방향. 풍경을 둘러보고 구슬을 찾아 눌러 보세요. 사람과 좌표는 제자리에 있습니다.',axes:3,count:8,complete:true},
];
