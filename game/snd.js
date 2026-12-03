/* r858 사운드 재구성: 무협풍(오음음계 · 가야금/거문고풍 뜯는 소리 · 대금풍 피리 · 북/징) BGM + 비전투 효과음.
   모두 WebAudio로 즉석 합성한 자체 제작 소리이며 오디오 파일·외부 음원 없음. 화룡전의 소리를 복제하지 않고, 무협 장르 관습(오음음계, 국악풍 악기 질감)만 참고함.
   game.js 뒤에 로드: G.startBgm734(장면별 BGM 엔진)와 비전투 효과음(click/coin/kill/spell/summon/lvup/win/lose/warn/brk/ds)만 교체.
   전투 타격음(hit/mhit/crit/skhit/swing/cast/bow/hurt/heal/parry/block/eswing/bswing/tick/dsHit)과 캐릭터별 색은 그대로. 배경음/효과음 토글·볼륨, 숨김 탭 정지, 5음 전투 예산 그대로. 경제·저장 변경 없음. */
;(()=>{
const MIN=[0,3,5,7,10],MAJ=[0,2,4,7,9];
const mid=n=>440*Math.pow(2,(n-69)/12);
const note=(root,sc,d)=>root+12*Math.floor(d/5)+sc[((d%5)+5)%5];
const parse=s=>s.split('|').map(b=>{let st=0;const ev=[];b.trim().split(/\s+/).forEach(k=>{const p=k.split(':'),l=+p[1];if(p[0]!=='r')ev.push([st,+p[0],l]);st+=l});if(st!==16)throw new Error('bar sum '+st+': '+b);return ev});

/* ---------- 악기 (ac, 소음버퍼) ---------- */
const mkV=(ac,nz)=>{
 const fin=(...n)=>{try{n.forEach(x=>x.disconnect())}catch(_){}};
 /* tn: 감쇠 톤. f0가 있으면 f0에서 f로 sl초 동안 미끄러짐(뜯는 소리의 피치 휨, 피리의 스쿱) */
 const tn=(type,f,t,dur,vol,att,dest,o)=>{o=o||{};const s=ac.createOscillator(),g=ac.createGain();s.type=type;
  s.frequency.setValueAtTime(Math.max(20,o.f0||f),t);if(o.f0)s.frequency.exponentialRampToValueAtTime(Math.max(20,f),t+(o.sl||.04));
  if(o.vib){for(let k=0;k<o.vib.length;k++)s.frequency.linearRampToValueAtTime(f*o.vib[k][1],t+o.vib[k][0])}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);if(o.hold)g.gain.setValueAtTime(vol,t+o.hold);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  s.connect(g);g.connect(dest);s.start(t);s.stop(t+dur+.02);s.onended=()=>fin(s,g)};
 const ns=(t,dur,dest,o)=>{o=o||{};if(!nz)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nz;f.type=o.type||'bandpass';
  f.frequency.setValueAtTime(Math.max(20,o.fq||1500),t);if(o.f2)f.frequency.exponentialRampToValueAtTime(Math.max(20,o.f2),t+dur);f.Q.value=o.q||1;
  const vol=o.vol||.1,att=o.att||0;if(att){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att)}else g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);
  s.connect(f);f.connect(g);g.connect(dest);s.start(t);s.stop(t+dur+.02);s.onended=()=>fin(s,f,g)};
 /* 가야금/거문고풍: 삼각파 + 아주 짧은 피치 휨, 밝게 할 땐 2배음 하나 더 */
 const pluck=(f,t,dur,vol,dest,bright)=>{tn('triangle',f,t,dur,vol,.003,dest,{f0:f*1.022,sl:.035});if(bright)tn('sine',f*2,t,dur*.45,vol*.38,.002,dest)};
 /* 대금/소풍 피리: 사인 + 부드러운 스쿱 + 길면 떨림. breath=true면 숨소리(소음) 추가 */
 const flute=(f,t,dur,vol,dest,breath)=>{const vib=dur>.5?[[.28,1.006],[.42,.995],[.56,1.006],[.7,.996],[.84,1.005]].filter(v=>v[0]<dur-.1):null;
  tn('sine',f,t,dur,vol,.07,dest,{f0:f*.982,sl:.09,hold:dur*.5,vib});tn('sine',f*2,t,dur*.8,vol*.14,.09,dest,{hold:dur*.4});
  if(breath)ns(t,Math.min(dur,.5),dest,{fq:f*2.2,q:1.3,vol:vol*.2,att:.05})};
 /* 북: 피치가 떨어지는 사인 통. noise=true면 가죽 타격 소리(소음) 추가 */
 const taiko=(t,vol,dest,noise,f)=>{f=f||132;tn('sine',f*.4,t,.3,vol,.002,dest,{f0:f,sl:.12});if(noise)ns(t,.07,dest,{type:'lowpass',fq:420,vol:vol*.5})};
 /* 장구 채 소리 */
 const jang=(t,vol,dest)=>{ns(t,.045,dest,{fq:2300,q:1.4,vol});tn('sine',210,t,.06,vol*.6,.001,dest,{f0:340,sl:.03})};
 /* 징: 비정수배음 사인 */
 const gong=(f,t,dur,vol,dest,full)=>{const P=full?[[1,1],[1.47,.55],[2.04,.4],[2.76,.28],[3.8,.14]]:[[1,1],[1.47,.5],[2.04,.32]];P.forEach((p,i)=>tn('sine',f*p[0],t,dur*(1-i*.14),vol*p[1],.004,dest,i==0?{f0:f*1.012,sl:.12}:null))};
 /* 목탁/나무 소리 */
 const wood=(t,vol,dest,f)=>{f=f||1180;tn('sine',f,t,.05,vol,.001,dest,{f0:f*1.35,sl:.018});tn('sine',f*.5,t,.07,vol*.5,.001,dest);ns(t,.018,dest,{fq:2600,q:1.6,vol:vol*.5})};
 return{tn,ns,pluck,flute,taiko,jang,gong,wood,fin}};

/* ---------- BGM 장면 (8마디 × 16칸, 칸 길이 spb는 r734와 같은 장면별 값) ---------- */
const mk=o=>{o.mel=parse(o.mel);return o};
const SC={
 /* 모험 지도: 평조(장음 오음), 여유로운 피리 선율 + 느린 뜯는 아르페지오 */
 map:mk({spb:.28,root:55,sc:MAJ,bass:[0,-1,-4,-2,-3,-1,-4,-2],mi:'flute',
  mel:'7:8 8:4 9:4 | 8:6 7:2 6:8 | 5:4 6:4 7:8 | 8:12 r:4 | 9:8 10:4 9:4 | 8:6 7:2 8:8 | 7:4 6:4 5:4 6:4 | 5:12 r:4',
  comp:{st:[0,2,4,6,8,10,12,14],of:[5,8,7,9,5,8,7,9],v:.06},K:null,gong:{bars:[0],v:.04},cut:3000,g:0.72,pad:.03,bassV:.09,melV:.07,breath:0}),
 /* 영지/메뉴: 따뜻하고 조용한 가야금 선율 */
 town:mk({spb:.30,root:60,sc:MAJ,bass:[0,-1,-4,-2,0,-1,-4,-2],mi:'pluck',
  mel:'5:4 7:4 8:4 7:4 | 9:8 8:4 7:4 | 6:4 8:4 9:4 8:4 | 7:12 r:4 | 5:4 7:4 8:4 10:4 | 9:6 8:2 7:4 6:4 | 8:4 7:4 6:4 5:4 | 5:12 r:4',
  comp:{st:[0,3,6,8,11,14],of:[5,7,9,8,7,6],v:.045},K:null,gong:null,cut:2600,g:0.92,pad:.03,bassV:.08,melV:.09,breath:0}),
 /* 필드 전투(가장 오래 들림): 계면조(단음 오음), 경쾌한 뜯는 반주 + 가벼운 북, 듬성한 피리 */
 field:mk({spb:.24,root:57,sc:MIN,bass:[0,-1,-2,-3,0,-4,-3,-2],mi:'flute',
  mel:'7:6 9:2 7:4 5:4 | 6:4 5:4 6:4 7:4 | 7:6 6:2 5:8 | 3:4 4:4 5:8 | 9:6 10:2 9:4 7:4 | 8:4 7:4 9:4 7:4 | 6:4 7:4 8:8 | 7:4 6:4 4:8',
  comp:{st:[0,2,4,6,8,10,12,14],of:[5,7,9,7,5,7,9,7],v:.07},K:['K.......k.......','K.......k.....k.'],gong:null,cut:3200,g:0.76,pad:.035,bassV:.10,melV:.06,breath:0}),
 /* 던전: 낮은 울림 + 심장 같은 북 + 드문 뜯는 소리 + 징 */
 dungeon:mk({spb:.22,root:50,sc:MIN,bass:[0,-2,-1,-2,0,-4,-1,-2],mi:'auto',
  mel:'5:2 r:6 6:2 r:2 5:4 | r:8 3:4 4:4 | 5:2 r:6 4:2 r:2 3:4 | 2:8 r:8 | 5:2 r:2 7:2 r:2 6:8 | r:4 5:4 4:4 3:4 | 2:4 4:4 3:4 2:4 | 0:8 r:8',
  comp:{st:[0,6,10],of:[7,8,7],v:.05},K:['K..k....K.......'],J:['......j.......j.'],gong:{bars:[0,4],v:.05},cut:1700,g:0.76,pad:.045,bassV:.12,melV:.08,breath:1}),
 /* 탑: 오르는 반복 음형 + 북 + 장구 */
 tower:mk({spb:.20,root:59,sc:MIN,bass:[0,-1,-2,-3,0,-1,-2,-1],mi:'pluck',
  mel:'5:2 6:2 7:2 6:2 5:4 8:4 | 7:2 8:2 9:2 8:2 7:4 5:4 | 5:2 6:2 7:2 6:2 5:4 8:4 | 9:4 8:4 7:8 | 7:2 8:2 9:2 8:2 7:4 10:4 | 9:2 10:2 11:2 10:2 9:4 7:4 | 8:2 7:2 6:2 7:2 8:4 6:4 | 5:12 r:4',
  comp:{st:[0,2,4,6,8,10,12,14],of:[5,7,9,11,9,7,9,7],v:.055},K:['K...k...K...k...'],J:['..j...j...j...j.'],gong:{bars:[0,4],v:.05},cut:3000,g:0.78,pad:.035,bassV:.10,melV:.09,breath:1}),
 /* 비무(투기장): 빠른 북 + 장구 + 날카로운 피리 */
 arena:mk({spb:.17,root:62,sc:MIN,bass:[0,0,-2,-1,0,0,-2,-1],mi:'auto',
  mel:'8:2 8:2 7:2 5:2 7:4 r:4 | 8:2 8:2 7:2 5:2 6:4 r:4 | 8:2 9:2 10:2 9:2 8:4 7:4 | 6:4 5:4 3:8 | 10:2 10:2 9:2 7:2 9:4 r:4 | 10:2 10:2 9:2 7:2 8:4 r:4 | 9:2 10:2 11:2 10:2 9:4 7:4 | 8:8 5:8',
  comp:{st:[0,2,4,6,8,10,12,14],of:[5,5,7,5,8,5,7,9],v:.06},K:['K...K.k.K...K.k.'],J:['..j...j...j...jj'],gong:{bars:[0,4],v:.05},cut:3600,g:0.59,pad:0,bassV:.11,melV:.09,breath:1}),
 /* 보스: 묵직한 북과 징, 낮은 거문고풍 반복음, 높은 피리 외침 */
 boss:mk({spb:.16,root:45,sc:MIN,bass:[0,0,-1,-2,0,0,-1,-2],mi:'auto',
  mel:'5:2 5:2 r:2 5:2 8:4 7:2 r:2 | 5:2 5:2 r:2 5:2 9:4 8:2 r:2 | 5:2 5:2 r:2 5:2 10:4 9:2 r:2 | 8:2 7:2 6:2 5:2 3:4 4:4 | 5:2 5:2 r:2 5:2 8:4 7:2 r:2 | 10:2 10:2 r:2 10:2 12:4 11:2 r:2 | 10:2 9:2 8:2 7:2 8:4 6:4 | 5:8 r:8',
  comp:{st:[0,2,4,6,8,10,12,14],of:[5,5,5,7,5,5,8,7],v:.06},K:['K.k.K...K.k.K.kk','K.k.K...K.k.K...'],J:['....j.......j..j'],gong:{bars:[0,2,4,6],v:.06},cut:2300,g:0.79,pad:.05,bassV:.13,melV:.10,breath:1}),
 /* 결과: 밝은 장음 선율 + 징 */
 result:mk({spb:.26,root:60,sc:MAJ,bass:[0,-1,-4,-2,0,-1,-4,0],mi:'pluck',
  mel:'5:2 7:2 8:4 10:8 | 9:4 8:4 7:8 | 8:2 9:2 10:4 8:4 7:4 | 8:12 r:4 | 5:2 7:2 8:4 10:8 | 11:4 10:4 9:8 | 10:2 9:2 8:4 7:4 6:4 | 5:12 r:4',
  comp:{st:[0,2,4,6,8,10,12,14],of:[5,7,9,7,8,10,9,7],v:.05},K:['K...k...K...k...'],gong:{bars:[0,4],v:.06},cut:3400,g:0.85,pad:.035,bassV:.09,melV:.09,breath:0})
};
Object.keys(SC).forEach(k=>{const S=SC[k];S.name=k});

/* ---------- 장면 → 칸별 이벤트 표 (시작 시 한 번만 계산) ---------- */
const TAB={};
Object.keys(SC).forEach(k=>{const S=SC[k],T=[];
 for(let b=0;b<8;b++){const row=[];for(let i=0;i<16;i++)row.push([]);const bd=S.bass[b];
  let bm=note(S.root,S.sc,bd);if(S.root>=55)bm-=12;
  row[0].push({k:'bs',m:bm,d:14,v:S.bassV});row[8].push({k:'bs',m:bm+7,d:6,v:S.bassV*.55});
  if(S.pad)row[0].push({k:'pad',m:note(S.root,S.sc,bd+3),d:16,v:S.pad});
  const C=S.comp;C.st.forEach((st,j)=>row[st].push({k:'pl',m:note(S.root,S.sc,bd+C.of[j]),d:2.4,v:C.v}));
  S.mel[b].forEach(e=>{const m=note(S.root,S.sc,e[1]),len=e[2],fl=S.mi==='flute'||(S.mi==='auto'&&len>=4);row[e[0]].push(fl?{k:'fl',m,d:len*.95,v:S.melV*.9,br:!!S.breath}:{k:'pw',m,d:Math.min(len*1.25,7),v:S.melV})});
  if(S.K){const p=S.K[b%S.K.length];for(let i=0;i<16;i++){const c=p[i];if(c==='K')row[i].push({k:'dk',v:.2});else if(c==='k')row[i].push({k:'dk',v:.1})}}
  if(S.J){const p=S.J[b%S.J.length];for(let i=0;i<16;i++)if(p[i]==='j')row[i].push({k:'dj',v:.05})}
  if(S.gong&&S.gong.bars.indexOf(b)>=0)row[0].push({k:'gg',m:S.root-12,v:S.gong.v});
  T.push(row)}
 TAB[k]=T});

/* 한 칸을 예약: bus.f(저역통과)로 보냄. 이벤트 수는 칸당 평균 4~6개 이하 */
const schedStep=(V,dest,name,t,step)=>{const S=SC[name];if(!S)return;const spb=S.spb,L=TAB[name][Math.floor(step/16)%8][step%16],nzOn=!!S.J;
 for(let n=0;n<L.length;n++){const e=L[n],v=e.v*S.g;
  switch(e.k){
   case'bs':V.tn('sine',mid(e.m),t,e.d*spb,v,.03,dest);V.tn('triangle',mid(e.m+12),t,e.d*spb*.6,v*.35,.03,dest);break;
   case'pad':V.tn('sine',mid(e.m),t,e.d*spb,v,.15,dest);break;
   case'pl':V.pluck(mid(e.m+12),t,e.d*spb*1.6,v,dest,false);break;
   case'pw':V.pluck(mid(e.m),t,Math.min(e.d*spb,1.4),v,dest,true);break;
   case'fl':V.flute(mid(e.m),t,e.d*spb,v,dest,e.br);break;
   case'dk':V.taiko(t,v,dest,nzOn);break;
   case'dj':V.jang(t,v,dest);break;
   case'gg':V.gong(mid(e.m),t,2.2,v,dest,false);break}}};

/* ---------- BGM 엔진: r734와 같은 이중 버스 크로스페이드, 같은 상태/내보내기 ---------- */
const fade=.4;
const startBgm=(G,ac,bg,nz,on)=>{if(!ac||!bg||G._bgmOn734)return;G._bgmOn734=1;
 const V=mkV(ac,nz);
 const mkb=()=>{const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2400;f.Q.value=.7;const g=ac.createGain();g.gain.value=0;f.connect(g);g.connect(bg);return{f,g,live:0,step:0,nextT:0,sc:null}};
 const buses=[mkb(),mkb()];let idx=0,cur=null;
 const xf=(to,now)=>{const inc=buses[1-idx],out=buses[idx];
  const vg=g=>{try{g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(Math.max(0,g.gain.value||0),now)}catch(_){}};
  vg(out.g);out.g.gain.linearRampToValueAtTime(.0001,now+fade);out.live=0;
  inc.sc=to;inc.step=0;inc.nextT=now+.02;inc.live=1;try{inc.f.frequency.setValueAtTime(inc.f.frequency.value||2400,now);inc.f.frequency.linearRampToValueAtTime(SC[to].cut,now+.2)}catch(_){inc.f.frequency.value=SC[to].cut}
  vg(inc.g);inc.g.gain.linearRampToValueAtTime(on('bgm')?1:.0001,now+fade);
  idx=1-idx;cur=to};
 const pulse=()=>{if(!ac||document.hidden)return;const now=ac.currentTime,want=G.bgmScene734(),ok=on('bgm');
  if(want!==cur)xf(want,now);
  if(!ok){buses.forEach(b=>{try{b.g.gain.cancelScheduledValues(now);b.g.gain.setValueAtTime(Math.max(0,b.g.gain.value||0),now);b.g.gain.linearRampToValueAtTime(.0001,now+.2)}catch(_){}});G._bgmState734={scene:cur,on:0,fade,live:0};return}
  const bus=buses[idx];if(bus&&bus.g){try{const v=bus.g.gain.value||0;if(v<.5){bus.g.gain.cancelScheduledValues(now);bus.g.gain.setValueAtTime(v,now);bus.g.gain.linearRampToValueAtTime(1,now+.2)}}catch(_){}}
  if(!bus||!bus.live)return;if(!bus.nextT)bus.nextT=now+.02;
  while(bus.nextT<now+.3){schedStep(V,bus.f,bus.sc,bus.nextT,bus.step);bus.step++;bus.nextT+=SC[bus.sc].spb}
  G._bgmState734={scene:bus.sc,on:1,spb:SC[bus.sc].spb,fade,live:buses.filter(b=>b.live).length}};
 G.bgmPulse734=pulse;buses[0].g.gain.value=0;xf(G.bgmScene734(),ac.currentTime);
 setInterval(pulse,80);pulse()};

/* ---------- 비전투 효과음 (V=악기, t=시작 시각, d=목적지) ---------- */
const P=(root,sc,d)=>mid(note(root,sc,d));
const SFX={
 /* 목탁 같은 짧은 '탁' (사각파 삑 소리 아님) */
 click:(V,t,d)=>{V.wood(t,.07,d,1180)},
 /* 엽전/풍경 소리: 높은 뜯는 소리 + 종 배음 */
 coin:(V,t,d)=>{const f=P(84,MAJ,[0,1,2,3][Math.floor(Math.random()*4)])*(1+(Math.random()-.5)*.03);V.pluck(f,t,.17,.05,d,true);V.tn('sine',f*2.01,t,.1,.04,.002,d);V.tn('sine',f*2.76,t,.07,.035,.001,d);V.tn('sine',f*4.07,t,.05,.025,.001,d);V.ns(t,.02,d,{fq:5200,q:1.2,vol:.03})},
 /* 처치: 가벼운 나무 '탁' + 짧은 북 */
 kill:(V,t,d)=>{V.wood(t,.07,d,760);V.tn('sine',70,t,.13,.12,.002,d,{f0:170,sl:.06})},
 /* 마법 시전: 바람 소리 + 빠르게 올라가는 뜯는 소리 */
 spell:(V,t,d)=>{V.ns(t,.28,d,{fq:500,f2:2800,q:1.2,vol:.1});[0,1,2,3].forEach(k=>V.pluck(P(81,MIN,k*2),t+.03+k*.055,.22,.05,d,true));V.tn('sine',160,t,.3,.06,.02,d,{f0:120,sl:.3})},
 /* 소환: 징 + 솟는 바람 + 올라가는 가야금 + 도착 북 */
 summon:(V,t,d)=>{V.gong(mid(57),t,1.5,.07,d,true);V.ns(t,.7,d,{fq:300,f2:3600,q:2.2,vol:.1});[0,1,2,3,4].forEach(k=>V.pluck(P(72,MAJ,k),t+.4+k*.06,.45,.075,d,true));V.taiko(t+.74,.16,d,true,110)},
 /* 레벨업: 가야금 오음 상승 + 피리 한 음 + 작은 징 */
 lvup:(V,t,d)=>{[0,1,2,3,4,5].forEach(k=>V.pluck(P(72,MAJ,k),t+k*.07,.4,.08,d,true));V.flute(mid(84),t+.4,.8,.07,d,false);V.gong(mid(60),t,.9,.04,d,false);V.ns(t,.12,d,{fq:4500,q:1.2,vol:.04})},
 /* 승리: 북 + 가야금 올림 + 피리 선율 */
 win:(V,t,d)=>{V.taiko(t,.2,d,true,120);V.gong(mid(48),t,1.6,.05,d,false);[0,2,3,5].forEach((k,i)=>V.pluck(P(60,MAJ,k),t+.06+i*.07,.4,.07,d,true));[5,7,8].forEach((k,i)=>V.flute(P(60,MAJ,k),t+.4+i*.2,.28,.07,d,false));V.flute(P(60,MAJ,10),t+1,.9,.08,d,false);V.tn('sine',mid(48),t,1.6,.1,.03,d)},
 /* 패배: 낮게 내려오는 피리 + 느린 북 + 낮은 징 */
 lose:(V,t,d)=>{V.taiko(t,.2,d,true,90);[69,67,64,62].forEach((m,i)=>V.flute(mid(m),t+.1+i*.3,.45,.085,d,false));V.flute(mid(57),t+1.3,.9,.07,d,false);V.gong(mid(45),t+.1,1.6,.05,d,false)},
 /* 보스 경고: 낮은 징과 북 세 번 */
 warn:(V,t,d)=>{for(let i=0;i<3;i++){const t0=t+i*.45;V.gong(mid(45),t0,.7,.07,d,false);V.taiko(t0,.16,d,true,100);V.jang(t0+.2,.05,d)}},
 /* 격파: 균열 소리 + 큰 징 + 북 */
 brk:(V,t,d)=>{V.ns(t,.08,d,{fq:4000,q:.9,vol:.26});V.ns(t,.5,d,{fq:2200,f2:280,q:.6,vol:.26});V.gong(mid(50),t,1.3,.1,d,true);V.taiko(t,.22,d,true,150)}
};
/* 효과음별 음량 보정(기존 소리와 비슷한 크기로 맞춤): 호출마다 작은 게인 노드 하나를 거쳐 감 */
const SFXG={click:.6,lvup:.7,win:.55,lose:.5,brk:.7,warn:.85,summon:.92};
const runSfx=(ac,V,k,t,d)=>{const s=SFXG[k];if(!s||!ac||!ac.createGain){SFX[k](V,t,d);return}const g=ac.createGain();g.gain.value=s;g.connect(d);SFX[k](V,t,g);setTimeout(()=>{try{g.disconnect()}catch(_){}},4500)};
/* ds(드래곤 슬레이브/기가 슬레이브): 기존 소리 위에 북 연타와 큰 징만 얹음 */
const DS_EXTRA=(V,t,d)=>{for(let k=0;k<6;k++)V.taiko(t+k*.2,.05+k*.025,d,false,95+k*8);V.gong(mid(38),t+1.25,3,.12,d,true)};

const SND=window.SND858={SC,TAB,mkV,schedStep,SFX,SFXG,runSfx,DS_EXTRA,note,mid,MIN,MAJ,parse};

/* ---------- 게임에 연결 (렌더 하네스처럼 G가 없으면 건너뜀) ---------- */
let hasG=false;try{hasG=typeof G!=='undefined'&&!!G&&typeof C!=='undefined'}catch(_){}
if(hasG){
 G.snd858=SND;
 G.startBgm734=(ac,bg,nz,on)=>startBgm(G,ac,bg,nz,on);
 const S=G._SFX;
 if(S){const aud=()=>G._aud&&G._aud();let vac=null,vnz=null,vc=null;
  const X=()=>{const a=aud();if(!a||!a.ac||!a.sg)return null;if(vac!==a.ac||vnz!==a.nz){vac=a.ac;vnz=a.nz;vc=mkV(a.ac,a.nz)}return[vc,a.sg]};
  Object.keys(SFX).forEach(k=>{const w=t=>{const x=X();if(x)runSfx(vac,x[0],k,t,x[1])};w.toString=()=>Function.prototype.toString.call(SFX[k]);S[k]=w});
  if(S.ds){const old=S.ds;const w=t=>{old(t);const x=X();if(x)DS_EXTRA(x[0],t,x[1])};w.toString=()=>Function.prototype.toString.call(old);S.ds=w}}
}
})();
