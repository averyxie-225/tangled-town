{
const C={
hugo:['Hugo Lund','Mayor',61,.25,'While well: people in quarantine sneak out half as often.',0,0,'#7a1f3d','#f0c9a0','#b9b2aa','hat'],
ada:['Dr. Ada Okafor','Doctor',44,.1,'While well: serious illness is half as likely.',1.06,.06,'#0b6e7f','#7b4a2d','#24140f','bun'],
ben:['Ben Ruiz','Nurse',33,.1,'While well: one free test each day, with no coin.',2,-.02,'#3d8f5f','#c98d5e','#2d1a10','short'],
leo:['Leo Ruiz','Farmer',36,.15,'If Leo and Dov are both out, the town goes hungry: morale −5 a day.',3,.06,'#a35a12','#b97a4c','#4a2a14','straw'],
cleo:['Cleo Park','Reporter',29,.08,'While well: each day may uncover one secret tie.',.03,1,'#c81e6b','#eec39a','#1c1420','long'],
ivy:['Ivy Chen','Pharmacist',38,.1,'While well: masks last 6 days, not 3.',1.1,.98,'#4b4fb3','#f0cba4','#191320','bob'],
dov:['Dov Stein','Baker',57,.22,'While well: fresh bread, morale +1 a day.',2.04,1.06,'#e9e2d4','#e9b98d','#6b4a35','chef'],
elsie:['Elsie Moss','Grandmother',78,.5,'While well: Talk mends a tie twice as much. Very high risk.',3,.96,'#8d6bb8','#f2cfae','#e8e4ea','bun'],
jonah:['Jonah Bell','Musician',27,.06,'While well: morale +1 a day, but meets everyone more often.',.06,2,'#d9480f','#8a5633','#1d110b','puff'],
kaya:['Kaya Bell','Teacher',41,.1,'While well: one free Talk each day.',1,1.94,'#127a5a','#8f5b38','#2a1810','long'],
finn:['Finn Moss','Schoolchild',10,.02,'Often carries the fever without looking sick.',2.04,2,'#e8b10a','#f2cfae','#b5541c','short'],
gia:['Gia Moss','Bus driver',42,.1,'While well: delivers to homes, so quarantine costs no morale.',3,1.95,'#1f5fa8','#eec39a','#8a3b16','cap']};
const ids=Object.keys(C),nm=i=>C[i][0].replace('Dr. ','').split(' ')[0];
const TY={family:['Family',.36],love:['Love',.38],friend:['Friends',.24],work:['Work or school',.21],rival:['Rivals',.1]};
const KNOWN=[['hugo','cleo','rival',2],['ada','ben','work',3],['ben','leo','love',4],['ada','ivy','work',3],['cleo','jonah','love',4],['jonah','kaya','family',3],['kaya','finn','work',3],['finn','gia','family',5],['gia','elsie','family',4],['finn','elsie','family',4],['dov','elsie','friend',4],['dov','leo','rival',2],['cleo','ivy','friend',3],['dov','kaya','friend',3],['ben','dov','friend',2],['kaya','ivy','friend',3],['hugo','ada','work',2]];
const SECRET=[['hugo','ivy','friend',3,'Hugo and Ivy have been meeting to fix the town budget off the books.'],['jonah','ivy','love',3,'Jonah has been writing love songs for Ivy. Cleo did not know.'],['leo','elsie','friend',3,'Leo and Elsie run a late-night card game.'],['ben','cleo','friend',3,'Ben has been leaking hospital news to Cleo.'],['gia','dov','love',4,'Gia and Dov are secretly dating.'],['hugo','elsie','family',4,'Elsie is the mother Hugo never told anyone about.'],['ada','dov','friend',3,'Ada has been treating Dov\'s heart trouble off the record.'],['finn','jonah','friend',4,'Jonah gives Finn secret drum lessons.'],['hugo','kaya','love',3,'Kaya and Hugo were once married, and still write to each other.']];
// ---------- places ----------
const PL={
harbor:['Harbor','Ships arrive here from Port Vale, sometimes with the fever.',.03,.7],
market:['Market','Shops and the pharmacy. Earns the valley money.',.37,.78],
hill:['Hospital Hill','Hospital and town hall.',.3,.12],
school:['School','Classrooms and family homes.',.68,.14],
riverside:['Riverside','Music hall and older homes.',.7,.8],
farm:['Farm','Grows the valley’s food.',.98,.45]};
const pls=Object.keys(PL),pn=d=>PL[d][0];
const RD=[['harbor','market','Dock Road'],['harbor','hill','Coast Road'],['market','hill','Hill Road'],['hill','school','High Bridge',1],['market','school','Old Bridge',1],['market','riverside','Low Bridge',1],['school','farm','Farm Lane'],['riverside','farm','Mill Lane']];
const LIVE={hugo:['hill','hill'],ada:['market','hill'],ben:['farm','hill'],leo:['farm','farm'],cleo:['harbor','harbor'],ivy:['market','market'],dov:['market','market'],elsie:['riverside','riverside'],jonah:['riverside','riverside'],kaya:['harbor','school'],finn:['school','school'],gia:['school','bus']};
const homeOf=i=>LIVE[i][0],workOf=i=>LIVE[i][1]==='bus'?pls[G.day%6]:LIVE[i][1];
const WX={sun:['Sunny','People stay outdoors. Fever spreads 25% less.',.75],cloud:['Cloudy','Normal spread.',1],rain:['Rainy','People crowd indoors. Fever spreads 25% more.',1.25],storm:['Stormy','All three bridges are closed today.',1.1]};
const roll=()=>{const x=rnd();return x<.3?'sun':x<.6?'cloud':x<.87?'rain':'storm'};
const shut=r=>G.rd[r[2]]>0||(r[3]&&G.wx==='storm');
const near=d=>RD.filter(r=>!shut(r)&&(r[0]===d||r[1]===d)).map(r=>r[0]===d?r[1]:r[0]);
function dist(a,b){if(a===b)return 0;let f=[a],s=[a],n=0;while(f.length){n++;const x=[];for(const d of f)for(const e of near(d)){if(e===b)return n;if(!s.includes(e)){s.push(e);x.push(e)}}f=x}return 99}
const lvl=h=>h<15?0:h<35?1:h<60?2:3,LV=['Low','Medium','High','Outbreak'];
const known=d=>G.over?G.h[d]:G.h[d]>=60?G.h[d]:G.k[d]?G.k[d][0]:null;
const addH=(d,x)=>{G.h[d]=Math.max(0,Math.min(100,G.h[d]+x))};
const here=d=>ids.filter(i=>P(i).loc===d&&!'XH'.includes(seen(i)));
const pay=x=>{G.cash=Math.max(0,G.cash+x)};
// ---------- state ----------
const got=i=>!!P(i).by,mine=t=>!!G.me&&(t.a===G.me||t.b===G.me),vis=t=>!t.hid||t.kn||mine(t)||!!G.over;
const DAYS=12,APD=window.APDX||5,BEDS=6,MINE=window.MINE||.02;
let G,sel,tab='p',place='harbor',view='map',pk=null;
const rnd=()=>{G.rs=G.rs*16807%2147483647;return G.rs/2147483647};
const any=l=>l.length?l[Math.floor(rnd()*l.length)]:null;
const say=(t,bad)=>G.feed.unshift([t,bad?1:0]);
const P=i=>G.p[i],tiesOf=i=>G.ties.filter(t=>t.a===i||t.b===i),oth=(t,i)=>t.a===i?t.b:t.a;
const seen=i=>{const p=P(i);return p.st==='X'||p.st==='H'?p.st:p.st==='I'&&(p.sym||p.pos)?'I':p.st==='E'&&p.pos?'I':p.st==='R'&&p.kr?'R':'S'};
const ok=i=>!P(i).q&&(seen(i)==='S'||seen(i)==='R');
const mor=d=>{G.mor=Math.max(0,Math.min(100,G.mor+d))};
const pw=i=>ok(i)&&!P(i).gr;
const bond=(t,d)=>{t.bond=Math.max(1,Math.min(5,t.bond+d))};
function note(a,b,x){const L=G.log[G.day]=G.log[G.day]||{c:{},l:{}},k=a<b?a+'|'+b:b+'|'+a;L.c[k]=Math.max(L.c[k]||0,x)}
function infect(i,by){const p=P(i);if(p.st!=='S'||p.v&&rnd()>.2)return;p.st='E';p.t=G.ie?0:-1;p.by=by;p.day=G.day;if(by[0]!=='@')note(i,by,.6);if(i===G.me)G.caught=1}
// ---------- the goal ----------
const cases=()=>ids.filter(i=>got(i)&&'IHRX'.includes(seen(i))),safe=i=>'HRX'.includes(P(i).st),free=()=>ids.filter(i=>'EI'.includes(P(i).st));
function check(){if(G.over)return;if(G.caught)G.over='caught';else if(!free().length&&ids.filter(got).every(i=>P(i).tr))G.over='won';else if(G.day>DAYS)G.over='time'}
const caughtOn=i=>P(i).on?P(i).on-3:null;
function sources(i){const c=caughtOn(i),D=c!==null?[c]:[0,1,2,3,4].map(k=>G.day-1-k).filter(d=>G.log[d]),o={};let hid=0;
 D.forEach(d=>{const L=G.log[d]||G.log[0];for(const k in L.c){const[a,b]=k.split('|');if(a!==i&&b!==i)continue;const x=a===i?b:a;if(x===G.me)continue;const t=tie(a,b);if(t&&t.hid&&!t.kn&&!mine(t)){hid=1;continue}o[x]=Math.max(o[x]||0,L.c[k])}const l=L.l[i];if(l)o['@'+l]=Math.max(o['@'+l]||0,.01)});return {o,hid,day:c}}
function metSince(i){const s=P(i).on?P(i).on-1:G.day-2,o={};for(let d=s;d<=G.day;d++){const L=G.log[d];if(!L||d<0)continue;for(const k in L.c){const[a,b]=k.split('|');if(a!==i&&b!==i)continue;const x=a===i?b:a,t=tie(a,b);if(x===G.me||t&&t.hid&&!t.kn&&!mine(t))continue;o[x]=1}}return Object.keys(o).filter(x=>seen(x)==='S')}
function match(i,x){const p=P(i);if(G.over||G.ask||p.tr||!p.iv||p.no.includes(x)||G.ap<1)return false;G.ap--;if(p.by===x){p.tr=1;mor(3);const s=x[0]==='@'?'strangers in '+pn(x.slice(1)):nm(x);say(`Match! ${nm(i)} caught it from ${s}.`);if(x[0]!=='@'){const t=tie(i,x);if(t&&t.hid)expose(t,'The lab match gave it away.');if('EI'.includes(P(x).st)&&seen(x)==='S'){P(x).pos=1;say(`${nm(x)} has the fever too, and must go to hospital.`,1)}}}
 else{p.no.push(x);say(`No match. ${nm(i)} did not catch it from ${x[0]==='@'?'strangers in '+pn(x.slice(1)):nm(x)}.`,1)}check();return true}
const SYM=[['Sore throat','dry cough'],['Fever','heavy cough','walks slowly'],['Black and white patches on the skin','chills','very tired'],['Hard to breathe','about to collapse']];
const stage=i=>Math.min(3,Math.max(0,P(i).t)),symp=i=>P(i).st==='H'?(P(i).sev?'Severe: hard to breathe, needs oxygen.':'Resting. Fever and cough.'):P(i).sym?SYM[stage(i)].join(', ')+'.':'No symptoms, but can still spread it.';
function expose(t,why){if(!t.hid)return;t.hid=0;t.was=1;say('Secret out: '+t.txt+(why?' '+why:''),1);if(t.type==='love')mor(-3);
 if(t.a==='jonah'&&t.b==='ivy'){const c=tie('cleo','jonah');bond(c,-2);say('Cleo is furious with Jonah. Their tie is weaker.',1)}}
function newGame(seed,me){G={me:me||null,rs:(seed%2147483646)+1,day:1,ap:APD,log:{},cured:0,off:{m:0,v:0},ex:0,exv:0,exb:{},mor:72,cash:8,p:{},ties:[],feed:[],over:0,ft:1,fk:1,ch:0,mv:1,seed,h:{},k:{},mx:{},cl:{},hy:{},rd:{},ferry:0,cur:0,note:0,vx:0,dose:0,med:1,vis:[],plays:[],taught:[],wx:'cloud',fx:'sun',used:[],ask:null};
 for(let k=0;k<8;k++)rnd();
 ids.forEach(i=>G.p[i]={st:'S',t:0,q:0,m:0,by:null,care:null,sym:0,pos:0,kr:0,tr:0,gr:0,v:0,md:0,iv:0,no:[],on:0,sev:0,go:null,fed:0,loc:homeOf(i)});
 pls.forEach(d=>{G.h[d]=3;G.mx[d]=0});G.h.harbor=26;G.k.harbor=[26,1];
 KNOWN.forEach(k=>G.ties.push({a:k[0],b:k[1],type:k[2],bond:k[3],hid:0}));
 SECRET.map(s=>[rnd(),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).sort((a,b)=>(b.includes(me)?1:0)-(a.includes(me)?1:0)).slice(0,4).forEach(s=>G.ties.push({a:s[0],b:s[1],type:s[2],bond:s[3],hid:1,txt:s[4]}));
 G.ties.forEach(t=>t.b0=t.bond);G.wx=roll();G.fx=roll();
 const z=any(['cleo','kaya','dov','gia','ben','jonah'].filter(i=>i!==me));
 G.log[0]={c:{},l:{}};ids.forEach(i=>G.log[0].l[i]=homeOf(i));G.log[0].l[z]='harbor';G.log[-2]=G.log[0];
 G.ties.forEach(t=>{if(contact0(t)>.3&&rnd()<.6)G.log[0].c[t.a<t.b?t.a+'|'+t.b:t.b+'|'+t.a]=.2+rnd()*.5});
 Object.assign(P(z),{st:'I',t:0,sym:1,by:'@harbor',day:-2,on:1});
 const zt=tiesOf(z).map(t=>oth(t,z)).filter(i=>i!==me).map(i=>[rnd(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,2);
 zt.forEach(i=>{Object.assign(P(i),{st:'E',t:0,by:z,day:0});const k=i<z?i+'|'+z:z+'|'+i;G.log[0].c[k]=.4+rnd()*.5});
 // a second, separate chain: a carrier with no symptoms, and someone close to them
 const pool=ids.filter(i=>i!==me&&P(i).st==='S'&&!tie(i,z)),y=any(pool);if(y){Object.assign(P(y),{st:'I',t:0,sym:0,by:'@market',day:-1});G.log[0].l[y]='market';
  const w=any(tiesOf(y).map(t=>oth(t,y)).filter(i=>i!==me&&P(i).st==='S'));if(w){Object.assign(P(w),{st:'E',t:0,by:y,day:0});G.log[0].c[w<y?w+'|'+y:y+'|'+w]=.4+rnd()*.5}}
 schedule();addH(P(z).loc,10);
 say(`A ship brought Magpie fever to the harbor. ${nm(z)} is sick, and people close to ${nm(z)} may already have it.`,1);
 sel=me||z;place=P(sel).loc;tab='p';pk=null;if(me){P(me).loc=homeOf(me);G.vis=[homeOf(me)];place=homeOf(me);tiesOf(me).filter(t=>t.hid).forEach(t=>say('Your secret: '+t.txt))}}
function schedule(){const we=G.day%7===6||G.day%7===0;ids.forEach(i=>{const p=P(i);if(p.st==='X')return;if(i===G.me){if(p.st==='H')p.loc='hill';return}const h=homeOf(i);
 if(p.st==='H'){p.loc='hill';return}if(p.q){p.loc=h;return}let w=p.go&&p.go[1]>0?p.go[0]:workOf(i);
 if(we&&!p.go){const t=tiesOf(i).filter(t=>t.type!=='rival'&&t.type!=='work'&&P(oth(t,i)).st!=='X').sort((a,b)=>b.bond-a.bond)[0];w=i==='jonah'||i==='cleo'?'market':t?homeOf(oth(t,i)):'market'}
 if(p.go&&--p.go[1]<=0)p.go=null;
 if(seen(i)==='I'&&!['ada','ben'].includes(i)&&rnd()<.5)w=h;
 p.loc=G.cl[w]>0||dist(h,w)>3?h:w})}
function fall(i){const p=P(i);p.sym=1;p.on=G.day;mor(-2);say(`${nm(i)} has a sore throat and a cough. It is Magpie fever.`+(['elsie','hugo','dov'].includes(i)?' At this age it could turn serious.':''),1);
 const r=tiesOf(i).find(t=>t.type==='rival'&&!t.hid&&seen(oth(t,i))!=='X');
 if(r){bond(r,-1);say(`${nm(i)} publicly blames ${nm(oth(r,i))}. It may not be true.`)}
 const t=tiesOf(i).find(x=>oth(x,i)===p.by);if(!t)return;
 if(rnd()>.25)return;if(t.hid){expose(t,`It came out because ${nm(i)} got sick.`);p.tr=1}
 else if(t.type==='family'||t.type==='love'){p.tr=1;bond(t,1);say(`${nm(p.by)} realizes: "${nm(i)} caught it from me." Guilt pulls them closer.`)}}
const inf=i=>P(i).st==='I'||P(i).st==='E'&&P(i).t>=1;
const meet=(a,b,x)=>{for(const [s,d] of [[a,b],[b,a]])if(inf(s)&&P(d).st==='S'&&rnd()<x*(P(s).m?.4:1)*(P(d).m?.5:1))infect(d,s)};
const tie=(a,b)=>G.ties.find(t=>t.a===a&&t.b===b||t.a===b&&t.b===a);
const weak=i=>tiesOf(i).filter(t=>!t.hid).sort((a,b)=>a.bond-b.bond)[0];
const peace=t=>{if(t.type==='rival'&&t.bond>=3){t.type='friend';t.peace=1;mor(4);say(`${nm(t.a)} and ${nm(t.b)} made peace. They are friends now.`)}};
const nurses=i=>tiesOf(i).filter(t=>!t.hid&&ok(oth(t,i))).sort((a,b)=>b.bond-a.bond);
const cut=p=>(p.care?(p.cb||.4):1)*(p.md?.4:1);
function doCare(i,o){const p=P(i),n=nm(i),t=tie(o,i);p.care=o;p.cb=t?.65-.07*t.bond:.45;if(t&&t.hid)expose(t,`Nursing ${n} gave it away.`);
 if(t&&t.type==='rival'){t.type='friend';t.bond=3;t.peace=1;mor(6);say(`${nm(o)} nursed an old rival, ${n}. They made peace.`)}else{if(t)bond(t,1);say(`${nm(o)} is nursing ${n}.${t?' They grow closer.':''}`)}
 if(p.st!=='H'&&rnd()<.22*(P(o).m?.5:1)*(p.m?.4:1))infect(o,i)}
function npc(){if(!G.me)return;ids.forEach(i=>{const p=P(i);if(i===G.me||seen(i)==='X')return;
 if(seen(i)==='I'&&!p.q&&rnd()<.4){p.q=3;say(`${nm(i)} decides to stay home for 3 days.`)}
 if('IH'.includes(seen(i))&&!p.care&&rnd()<.3){const l=nurses(i).filter(t=>oth(t,i)!==G.me&&t.type!=='rival');if(l.length)doCare(i,oth(l[0],i))}});
 const hot=pls.filter(d=>G.h[d]>=35).sort((a,b)=>G.h[b]-G.h[a])[0];if(hot&&rnd()<.5){addH(hot,-14);say(`Volunteers cleaned ${pn(hot)}.`)}
 if(hot&&G.h[hot]>=60&&pw('hugo')&&G.me!=='hugo'&&!G.cl[hot]&&rnd()<.5){G.cl[hot]=3;mor(-2);say(`Mayor Hugo closed ${pn(hot)} for 3 days.`)}
 if(G.dose>0&&pw('ada')){const i=any(ids.filter(i=>!P(i).v&&seen(i)==='S'&&i!==G.me));if(i){P(i).v=1;G.dose--;say(`Ada vaccinated ${nm(i)}.`)}}}
const CT=t=>Math.min(1.5,(G.ct[t.a<t.b?t.a+'|'+t.b:t.b+'|'+t.a]||0)/(window.CTK||22));function contact(t){if(!G.real)return contact0(t);const hm=homeOf(t.a)===homeOf(t.b)&&(t.type==='family'||t.type==='love')?.45:0;return (CT(t)+hm)*(G.cur?.8:1)+(1-G.fr)*contact0(t)}
function contact0(t){const A=P(t.a),B=P(t.b),ha=t.a===G.me?A.loc:homeOf(t.a),hb=t.b===G.me?B.loc:homeOf(t.b);let x=A.loc===B.loc?1:0;if(ha===hb)x+=.5;
 if(!x){const d=dist(A.loc,B.loc);x=d>2?0:(t.bond>=3?.4:.2)*(d===1?1:.6);if(G.cur)x=0}else if(G.cur)x*=.6;return x}
function endDay(){if(G.over||G.ask)return;npc();const was={},got2=[];ids.forEach(i=>was[i]=P(i).st);G.ie=1;{const L=G.log[G.day]=G.log[G.day]||{c:{},l:{}};ids.forEach(i=>L.l[i]=P(i).loc)}
 const W=WX[G.wx][2]*(G.note?.75:1)*(G.real?(window.VIR||1.8):1);
 G.ties.forEach(t=>{const A=P(t.a),B=P(t.b);if(mine(t)||'XH'.includes(A.st)||'XH'.includes(B.st))return;let sneak=0,c=contact(t);
  const qz=P(t.a).q||P(t.b).q;if(G.real&&qz&&(t.a===G.me||t.b===G.me)&&CT(t)>.05)c=CT(t);else if(G.real&&qz&&(G.snk[t.a]===t.b||G.snk[t.b]===t.a)){const i=G.snk[t.a]===t.b?t.a:t.b;c=Math.max(.5,CT(t));sneak=1;say(`${nm(i)} broke quarantine to see ${t.hid?'someone':nm(oth(t,i))}.`,1)}else for(const i of [t.a,t.b]){if(!P(i).q)continue;const o=oth(t,i),pull=P(i).fed?0:t.bond>=4&&seen(o)==='I'?.3:t.bond>=4?.07:0;
   if(i!==G.me&&dist(P(i).loc,P(o).loc)<3&&rnd()<pull*(G.real?1-G.fr:1)*(pw('hugo')?.5:1)){sneak=1;c=1;say(`${nm(i)} broke quarantine to see ${t.hid?'someone':nm(o)}.`,1)}else return}
  if(c>.06)note(t.a,t.b,c);
  for(const [s,d] of [[t.a,t.b],[t.b,t.a]]){const R=P(s);if(P(d).st!=='S'||!inf(s))continue;
   let x=TY[t.type][1]*(.55+.12*t.bond)*c*(R.m?.4:1)*(P(d).m?.5:1)*(R.st==='E'?.6:1)*(G.cl[P(s).loc]>0?.7:1)*W;
   if(R.sym&&R.st==='I'&&t.type!=='family'&&t.type!=='love')x*=.5;if((s==='jonah'&&ok(s))||(d==='jonah'&&ok(d)))x*=1.2;
   if(rnd()<x)got2.push([d,s])}});
 const old={...G.h};
 ids.forEach(i=>{const p=P(i);if(p.st!=='S'||i===G.me)return;const d=p.loc;if(rnd()<old[d]/100*(window.PLC||.07)*(p.m?.5:1)*(p.q?.25:1)*(G.cl[d]>0?.5:1)*W)got2.push([i,'@'+d])});
 got2.forEach(x=>infect(...x));myNight(W);
 pls.forEach(d=>{let h=old[d]*(1+.2*W*(G.cl[d]>0?-.6:1)*(G.hy[d]>0?.3:1)*(G.cur?.4:1))-3;
  ids.forEach(i=>{if(inf(i)&&P(i).loc===d&&P(i).st!=='H')h+=(P(i).q?1:5)*(P(i).m?.4:1)});
  near(d).forEach(e=>{if(old[e]>old[d])h+=(old[e]-old[d])*.05});G.h[d]=Math.max(0,Math.min(100,h))});
 if(!G.ferry&&G.wx!=='storm'&&rnd()<.22){addH('harbor',12);say('A ship from Port Vale docked with sick passengers. The harbor virus level rises.',1);{const q=any(ids.filter(i=>i!==G.me&&P(i).st==='S'&&!P(i).q&&['harbor','market'].includes(P(i).loc)));if(q&&rnd()<(P(q).m?.3:.8)){P(q).loc='harbor';G.log[G.day].l[q]='harbor';infect(q,'@harbor')}}G.k.harbor=[G.h.harbor,G.day+1]}
 G.day++;if(G.day<=DAYS){say('Day '+G.day);G.feed[0][1]=2}
 ids.forEach(i=>{const p=P(i);if(was[i]==='S'||was[i]==='R'||was[i]==='X')return;p.t++;const full=ids.filter(x=>P(x).st==='H').length>BEDS?1.8:1;
  if(p.st==='E'&&p.t>=2){p.st='I';p.t=0;if(rnd()>(i==='finn'?.65:.15)*(p.v?2:1))fall(i)}
  else if(p.st==='I'&&p.sym&&p.t>=3&&rnd()<C[i][3]*(p.t===3?1.6:.8)*(pw('ada')?.5:1)*cut(p)*(p.v?.2:1)){p.st='H';p.t=0;p.sev=1;p.hosp=1;p.q=0;p.loc='hill';mor(-5);say(`${nm(i)} collapsed and was rushed to hospital.`,1)}
  else if(p.st==='H'&&(p.t>=3||p.md&&p.t>=1)){if(!p.md&&rnd()<(p.sev?.35:C[i][3]*.12)*full*cut(p)*(pw('ada')?.6:1)){p.st='X';p.iv=1;mor(-14);say(`${nm(i)} has died. The valley is grieving.`,1);
    tiesOf(i).filter(t=>!t.hid&&t.bond>=4).forEach(t=>{const o=oth(t,i);if(P(o).st!=='X'){P(o).gr=3;say(`${nm(o)} is grieving. No role power for 3 days.`,1)}})}
   else{p.st='R';p.kr=1;p.q=0;p.loc=homeOf(i);mor(4);say(`${nm(i)} is cured and came home from hospital.`)}}});
 ids.forEach(i=>{const p=P(i);if(p.m)p.m--;if(p.gr)p.gr--;if(p.fed)p.fed--;if(p.q){if(seen(i)==='S'){if(!pw('gia'))mor(-1);if(!p.fed&&rnd()<.3){const k=any(tiesOf(i).filter(t=>!t.hid));bond(k,-1);say(`Shut in at home, ${nm(i)} grows apart from ${nm(oth(k,i))}.`)}}
   p.q--;if(!p.q&&p.st!=='X')say(`${nm(i)} is out of quarantine.`)}});
 pls.forEach(d=>{if(G.cl[d]>0){G.cl[d]--;mor(-1);if(!G.cl[d])say(`${pn(d)} has reopened.`)}if(G.hy[d]>0)G.hy[d]--;
  if(G.h[d]>=60){mor(-2);if(old[d]<60)say(`Outbreak in ${pn(d)}. Everyone there is at high risk.`,1)}G.mx[d]=Math.max(G.mx[d],G.h[d])});
 for(const r in G.rd)if(G.rd[r]>0&&!--G.rd[r])say(`${r} is open again.`);
 if(G.ferry&&!--G.ferry)say('The ferry is running again.');if(G.cur)G.cur--;if(G.off.m)G.off.m--;if(G.note)G.note--;
 ids.forEach(i=>{if('IH'.includes(seen(i)))mor(-1)});if(pw('dov'))mor(1);if(pw('jonah'))mor(1);
 if(!pw('dov')&&!pw('leo')){mor(-5);say('No bread and no harvest. Shelves are empty.',1)}
 if(pw('cleo')&&rnd()<.1){const h=G.ties.filter(t=>t.hid);if(h.length)expose(any(h),'Cleo printed the story.')}
 addVx((pw('ada')?5:0)+(pw('ivy')?5:0));
 pay(G.me?3:4-(G.cl.market>0?1:0)-(G.ferry?1:0)-pls.filter(d=>G.h[d]>=60).length);
 G.wx=G.fx;G.fx=roll();schedule();if(G.wx==='storm')say('A storm has closed all three bridges.');
 G.ie=0;G.ap=APD;G.ft=1;G.fk=1;G.ch=0;G.mv=1;
 check();dilemma()}
const risk=x=>1-Math.exp(-(x||0)*MINE);
function myNight(W){if(rnd()>=risk(G.ex*W/1.5))return;let n=rnd()*Object.values(G.exb).reduce((a,b)=>a+b,0),by=Object.keys(G.exb)[0];for(const k in G.exb){n-=G.exb[k];if(n<=0){by=k;break}}if(!by)return;if(G.me){infect(G.me,by)}else if(!(G.off.v&&rnd()>.2)){G.caught=1;G.offby=by}}
function addVx(x){const b=G.vx;G.vx=Math.min(100,G.vx+x);if(b<100&&G.vx>=100){G.dose+=3;mor(8);say('The vaccine is ready. The first 3 doses have been made.')}}
// ---------- actions ----------
const pct=(a,b)=>[a,b];
const peopleHere=()=>ids;
const ACT={
test:{k:'p',n:'Test',d:'Finds hidden fever, from the 2nd day after catching it',c:1,no:i=>seen(i)!=='S'?'Not needed':'',run:i=>{const p=P(i),n=nm(i);if(pw('ben'))G.ft=0;if(p.st==='E'&&p.t>=1||p.st==='I'){p.pos=1;say(`Test: ${n} is positive, even with no symptoms.`,1)}else if(p.st==='R'){p.kr=1;say(`Test: ${n} already had the fever.`)}else say(`Test: ${n} is negative today. A very new infection would not show yet.`)}},
talk:{k:'p',n:'Talk',d:'Hear a secret or grow closer',c:0,no:i=>i===G.me?'Only for others':seen(i)==='H'?'In hospital':'',run:talk},
gift:{k:'p',n:'Send a food parcel',d:'Morale +2. In quarantine, they will not sneak out',c:1,no:i=>i===G.me?'Only for others':seen(i)==='H'?'In hospital':'',run:i=>{mor(2);P(i).fed=4;const t=G.me&&tie(G.me,i);if(t)bond(t,1);else if(!G.me&&weak(i))bond(weak(i),1);say(`A food parcel reached ${nm(i)}.`)}},
mask:{k:'p',n:'Mask',d:'Cuts spread both ways',c:0,no:i=>P(i).m?'Already masked':seen(i)==='H'?'In hospital':'',run:i=>{P(i).m=pw('ivy')?6:3;say(`${nm(i)} wears a mask for ${P(i).m} days.`)}},
quar:{k:'p',n:'Quarantine',d:'Stay home for 4 days',c:0,no:i=>P(i).q?'Already at home':'HR'.includes(seen(i))?'Not needed':'',run:i=>{const t=G.me&&tie(G.me,i);if(G.me&&i!==G.me&&G.me!=='hugo'&&!(t&&t.bond>=3)){if(t)bond(t,-1);say(`${nm(i)} refuses to stay home.`)}else{P(i).q=4;P(i).loc=homeOf(i);mor(-1);say(`${nm(i)} is in quarantine for 4 days.`)}}},
care:{k:'p',n:'Nurse',d:'Serious illness is less likely',c:0,no:i=>!'IH'.includes(seen(i))?'Not sick':P(i).care?nm(P(i).care)+' is helping':G.me?(i===G.me?'Only for others':ok(G.me)?'':'You are not well'):nurses(i).length?'':'Nobody close is well',
 pick:i=>G.me?null:nurses(i).map(t=>{const o=oth(t,i);return [o,`${nm(o)} (${t.bond} of 5 close)`,(t.type==='rival'?'Rival. Nursing makes peace. ':'')+(t.bond>=4?'Helps a lot. ':t.bond===3?'Helps. ':'Helps a little. ')+(seen(o)==='R'?'Cannot catch it again.':'Could catch it.')]}),run:(i,o)=>doCare(i,G.me||o)},
med:{k:'p',n:'Give medicine',d:'In hospital: cured by tomorrow. At home: less likely to collapse',c:0,no:i=>!'IH'.includes(seen(i))?'Not sick':P(i).md?'Already given':G.med<1?'No medicine left':'',run:i=>{G.med--;P(i).md=1;say(`${nm(i)} got medicine.`)}},
vax:{k:'p',n:'Vaccinate',d:'Uses 1 dose. Infection 80% less likely',c:0,no:i=>P(i).v?'Already vaccinated':G.dose<1?'No doses yet':'SR'.includes(seen(i))?'':'Too sick',run:i=>{G.dose--;P(i).v=1;say(`${nm(i)} is vaccinated.`)}},
trace:{k:'p',n:'Interview',d:'Find out who they met. Opens the case file',c:0,no:i=>!got(i)||!'IHR'.includes(seen(i))?'Not a known case':P(i).iv?'Done. See the case file':'',run:i=>{P(i).iv=1;say(`${nm(i)} told you who they met. Open the case file.`)}},
hosp:{k:'p',n:'Send to hospital',d:'They cannot infect anyone there, and can be cured',c:0,no:i=>i===G.me?'Only for others':seen(i)==='H'?'Already there':seen(i)!=='I'?'Not a known case. Test first':ids.filter(x=>P(x).st==='H').length>=BEDS?`Hospital is full (${BEDS} beds)`:'',run:i=>{const p=P(i);if(G.mor<30&&rnd()<.5){say(`${nm(i)} refuses to go. Morale is too low.`,1);return}if(p.st==='I'&&p.sym&&p.t>=3)p.sev=1;p.st='H';p.t=0;p.hosp=1;p.q=0;p.loc='hill';mor(1);say(`${nm(i)} is going to hospital.`)}},
reloc:{k:'p',n:'Send somewhere',d:'They spend 3 days in another place',c:1,no:i=>i===G.me?'Use travel instead':P(i).q?'In quarantine':seen(i)==='H'?'In hospital':'',pick:i=>pls.filter(d=>d!==P(i).loc&&dist(P(i).loc,d)<99).map(d=>[d,pn(d),known(d)===null?'Virus level unknown':'Virus level: '+LV[lvl(known(d))]]),run:(i,d)=>{P(i).go=[d,3];P(i).loc=d;say(`${nm(i)} will spend 3 days in ${pn(d)}.`)}},
intro:{k:'p',n:'Introduce',d:'Start a friendship with someone in the same place',c:0,no:i=>ACT.intro.pick(i).length?'':'Nobody new here',pick:i=>here(P(i).loc).filter(o=>o!==i&&!tie(i,o)).map(o=>[o,nm(o),'New friends can nurse each other, and infect each other.']),run:(i,o)=>{G.ties.push({a:i,b:o,type:'friend',bond:2,b0:0,hid:0});mor(2);say(`${nm(i)} and ${nm(o)} are new friends.`)}},
recon:{k:'p',n:'Make up',d:'Repair one weak tie by 2',c:0,no:i=>ACT.recon.pick(i).length?'':'No weak ties',pick:i=>tiesOf(i).filter(t=>!t.hid&&t.bond<=3&&P(oth(t,i)).st!=='X').map(t=>[oth(t,i),nm(oth(t,i)),`${TY[t.type][0]}, ${t.bond} of 5 close`]),run:(i,o)=>{const t=tie(i,o);bond(t,2);say(`${nm(i)} and ${nm(o)} talked it through.`);peace(t)}},
split:{k:'p',n:'Keep apart',d:'Two people agree not to meet. Tie drops 1',c:0,no:i=>ACT.split.pick(i).length?'':'No ties to cut',pick:i=>tiesOf(i).filter(t=>!t.hid&&t.bond>1).map(t=>[oth(t,i),nm(oth(t,i)),`${TY[t.type][0]}, ${t.bond} of 5 close`]),run:(i,o)=>{bond(tie(i,o),-1);P(i).m=Math.max(P(i).m,2);P(o).m=Math.max(P(o).m,2);say(`${nm(i)} and ${nm(o)} keep their distance and mask up for 2 days.`)}},
go:{k:'d',n:'Travel here',d:'First trip each day uses no action',c:0,no:d=>!G.me?'x':P(G.me).loc===d?'You are here':P(G.me).q||seen(G.me)==='I'?'You are stuck at home':near(P(G.me).loc).includes(d)?'':'No open road from '+pn(P(G.me).loc),run:d=>{P(G.me).loc=d;if(!G.vis.includes(d))G.vis.push(d);say(`You travel to ${pn(d)}.`)}},
work:{k:'d',n:'Work a shift',d:'Earn 3 coins',c:0,no:d=>!G.me?'x':workOf(G.me)===d?'':'Not your workplace',run:d=>{pay(3);say('You worked a shift and earned 3 coins.')}},
listen:{k:'d',n:'Ask around',d:'A rough guess at the virus level',c:0,no:d=>G.me?'':'x',run:d=>{const g=Math.max(0,Math.min(100,G.h[d]+(rnd()-.5)*24));G.k[d]=[g,G.day];say(`People in ${pn(d)} say the virus level is ${LV[lvl(g)].toLowerCase()}. They could be wrong.`)}},
survey:{k:'d',n:'Test the water',d:'Find the true virus level',c:1,no:()=>'',run:d=>{G.k[d]=[G.h[d],G.day];say(`Water test: the virus level in ${pn(d)} is ${LV[lvl(G.h[d])].toLowerCase()} (${Math.round(G.h[d])} of 100).`,G.h[d]>=35)}},
clean:{k:'d',n:'Clean and air out',d:'Virus level −20',c:2,no:()=>'',run:d=>{addH(d,-20);if(G.k[d])G.k[d]=[Math.max(0,G.k[d][0]-20),G.day];say(`${pn(d)} was cleaned and aired out.`)}},
clinic:{k:'d',n:'Pop-up clinic',d:'Tests everyone in this place',c:3,no:d=>here(d).length?'':'Nobody is here',run:d=>{let f=[];here(d).forEach(i=>{if((P(i).st==='I'||P(i).st==='E'&&P(i).t>=1)&&!P(i).pos&&seen(i)==='S'){P(i).pos=1;f.push(nm(i))}if(P(i).st==='R')P(i).kr=1});G.k[d]=[G.h[d],G.day];say(`Clinic in ${pn(d)}: ${f.length?'hidden fever found in '+f.join(', '):'no hidden fever found'}.`,f.length)}},
teach:{k:'d',n:'Teach hygiene',d:'Virus grows much slower for 4 days',c:1,no:d=>G.hy[d]>0?'Already taught':'',run:d=>{G.hy[d]=4;if(!G.taught.includes(d))G.taught.push(d);say(`People in ${pn(d)} learned to stop the spread.`)}},
close:{k:'d',n:'Close this place',d:'3 days. Virus level falls. Morale −3',c:0,no:d=>G.cl[d]>0?'Already closed':'',run:d=>{G.cl[d]=3;mor(-3);ids.forEach(i=>{if(i!==G.me&&P(i).loc===d&&homeOf(i)!==d&&P(i).st!=='H'&&P(i).st!=='X')P(i).loc=homeOf(i)});say(`${pn(d)} is closed for 3 days.`)}},
road:{k:'d',n:'Block a road',d:'4 days. People cannot cross',c:1,no:d=>ACT.road.pick(d).length?'':'No open road',pick:d=>RD.filter(r=>(r[0]===d||r[1]===d)&&!(G.rd[r[2]]>0)).map(r=>[r[2],r[2],`Between ${pn(r[0])} and ${pn(r[1])}`]),run:(d,r)=>{G.rd[r]=4;mor(-1);say(`${r} is blocked for 4 days.`);schedule()}},
supply:{k:'d',n:'Supply drop',d:'Morale +6, and food for everyone here',c:2,no:()=>'',run:d=>{mor(6);here(d).forEach(i=>P(i).fed=3);say(`Food and supplies reached ${pn(d)}.`)}},
event:{k:'d',n:'Hold a festival',d:'Morale +10. Virus level +9 here',c:1,no:d=>G.cl[d]>0?'Place is closed':'',run:d=>{mor(10);addH(d,9);here(d).forEach(a=>here(d).forEach(b=>{if(a<b)meet(a,b,.12)}));if(!G.plays.includes(d))G.plays.push(d);say(`${pn(d)} held a festival.`)}},
research:{k:'t',n:'Vaccine research',d:'Progress +20. After 100, makes 2 doses',c:2,no:()=>'',run:()=>{if(G.vx>=100){G.dose+=2;say('Two more vaccine doses were made.')}else{addVx(20);say(`Vaccine research is at ${G.vx} of 100.`)}}},
smask:{k:'t',n:'Wear a mask',d:'Protects you for 3 days. Cuts your risk by 70%',c:0,no:()=>(G.me?P(G.me).m:G.off.m)?'Already on':'',run:()=>{const n=pw('ivy')?6:3;if(G.me)P(G.me).m=n;else G.off.m=n;say(`You wear a mask for ${n} days.`)}},
svax:{k:'t',n:'Vaccinate yourself',d:'Uses 1 dose. Infection 80% less likely',c:0,no:()=>(G.me?P(G.me).v:G.off.v)?'Already done':G.dose<1?'No doses yet':'',run:()=>{G.dose--;if(G.me)P(G.me).v=1;else G.off.v=1;say('You are vaccinated.')}},
brew:{k:'t',n:'Make medicine',d:'Get 2 medicine',c:2,no:()=>'',run:()=>{G.med+=2;say('Two medicine packs were made.')}},
notice:{k:'t',n:'Public notice',d:'All spread 25% lower for 3 days',c:1,no:()=>G.note?'Already posted':'',run:()=>{G.note=4;say('A public notice asks everyone to be careful.')}},
fund:{k:'t',n:'Raise money',d:'Get 5 coins. Morale −2',c:0,no:()=>'',run:()=>{pay(5);mor(-2);say('The valley raised 5 coins.')}},
ferry:{k:'t',n:'Stop the ferry',d:'4 days. No sick ships. 1 coin less a day',c:0,no:()=>G.ferry?'Already stopped':'',run:()=>{G.ferry=4;mor(-2);say('The ferry from Port Vale is stopped for 4 days.')}},
curfew:{k:'t',n:'Curfew',d:'2 days. Far fewer meetings. Morale −7',c:0,no:()=>G.cur?'Already on':'',run:()=>{G.cur=2;mor(-7);say('A curfew keeps people in for 2 days.')}},
cheer:{k:'t',n:'Lift spirits',d:'Morale +3, once a day',c:0,no:()=>!G.me?'x':G.ch?'Done for today':'',run:()=>{G.ch=1;mor(3);say(`${nm(G.me)} lifted everyone's spirits.`)}}};
function talk(i){if(pw('kaya'))G.fk=0;const n=nm(i);
 if(G.me){let t=tie(G.me,i);const h=tiesOf(i).find(x=>x.hid&&!x.kn&&!mine(x));
  if(!t&&G.me!=='cleo'&&G.me!=='kaya'){t={a:G.me,b:i,type:'friend',bond:1,b0:0,hid:0};G.ties.push(t);say(`You got to know ${n}.`)}
  else if(h&&(!t||t.bond>=3)){h.kn=1;say(`${n} tells you a secret: ${h.txt} Only you know.`)}
  else if(t&&t.bond<5){bond(t,pw('elsie')?2:1);say(`You and ${n} grow closer.${h?' But '+n+' does not trust you with a secret yet.':''}`);peace(t)}else say(`A good talk with ${n}. Nothing new.`);return}
 const h=tiesOf(i).find(t=>t.hid);if(h){expose(h,`${n} told you.`);return}
 const t=tiesOf(i).filter(t=>P(oth(t,i)).st!=='X').sort((a,b)=>a.bond-b.bond)[0];
 if(t&&t.bond<5){bond(t,pw('elsie')?2:1);mor(1);say(`${n} has no more secrets. You helped ${n} and ${nm(oth(t,i))} get closer.`);peace(t)}else say(`${n} has no more secrets.`)}
const SIG={hugo:['close','road','ferry','quar','curfew'],ada:['test','med','research','vax','trace','care'],ben:['test','clinic','med','care','vax'],leo:['supply','fund','clean'],cleo:['trace','survey','notice','talk'],ivy:['test','med','brew','research','vax'],dov:['supply','event','recon'],elsie:['intro','recon','talk'],jonah:['event','fund','intro'],kaya:['teach','notice','intro','talk'],finn:['survey','gift','event'],gia:['reloc','supply','road']};
const BASE=['test','hosp','trace','smask','svax','talk','gift','mask','quar','care','med','go','work','listen','clean','cheer'],ANY={hugo:['quar','close','road'],cleo:['trace','talk'],ada:['trace'],gia:['reloc','road'],kaya:['talk']};
const cost=(a,i)=>a==='test'&&G.ft&&pw('ben')?0:a==='talk'&&G.fk&&pw('kaya')?0:a==='go'&&G.mv?0:1;
const price=a=>a==='test'&&G.ft&&pw('ben')?0:ACT[a].c;
const offered=a=>a==='go'&&G.real?false:G.me?BASE.includes(a)||SIG[G.me].includes(a):ACT[a].no!==undefined&&!['go','work','listen','cheer'].includes(a);
function why(a,i){const A=ACT[a],m=G.me;if(G.over||G.ask)return 'Not now';if(!offered(a))return 'Not your skill';
 if(A.k==='p'&&seen(i)==='X')return 'Has died';
 if(m){const sm=seen(m),L=P(m).loc,far=(ANY[m]||[]).includes(a);if(sm==='H')return 'You are in hospital';
  const home=sm==='I'||P(m).q;if(home&&!(a==='talk'||A.k==='p'&&i===m))return 'You are too sick, or staying home';
  if(G.real){if(A.k==='p'&&i!==m&&!far&&!closeTo(i)&&!(a==='talk'&&tie(m,i)))return 'Go closer';if(A.k==='d'&&!far&&hereNow()!==i)return 'Go there first'}
  else if(A.k==='p'&&i!==m&&!far){if(a==='talk'){if(!tie(m,i)&&P(i).loc!==L)return 'Is at '+pn(P(i).loc)}else if(P(i).loc!==L)return 'Is at '+pn(P(i).loc)}
  if(!G.real&&A.k==='d'&&a!=='go'&&!far&&i!==L)return 'Go there first'}
 else if(G.real){if(A.k==='p'&&!closeTo(i))return 'Go closer';if(A.k==='d'&&hereNow()!==i)return 'Go there first'}
 const n=A.no(i);if(n)return n;if(G.ap<cost(a,i))return 'No actions left';if(G.cash<price(a))return `Needs ${price(a)} coin${price(a)===1?'':'s'}`;return ''}
const can=(a,i)=>!why(a,i);
function act(a,i,x){if(!can(a,i))return false;const A=ACT[a],o=A.pick&&A.pick(i);if(o){if(!o.length)return false;if(!o.some(q=>q[0]===x))x=o[0][0]}
 G.ap-=cost(a,i);const pr=price(a);if(a==='go')G.mv=0;pay(-pr);A.run(i,x);check();return true}
const ABLE={hugo:'You can close places, block roads, stop the ferry, order quarantine and set a curfew.',ada:'You can interview from anywhere, vaccinate and research the vaccine.',ben:'You can run clinics, vaccinate, and get one free test a day.',leo:'You can send supplies, raise money and clean places.',cleo:'You can interview from anywhere, test the water, post notices and dig up secrets.',ivy:'You can make medicine, vaccinate and research the vaccine.',dov:'You can send supplies, hold festivals and help people make up.',elsie:'You can introduce people, help them make up and hear their secrets.',jonah:'You can hold festivals, raise money and introduce people.',kaya:'You can teach hygiene, post notices and talk to anyone.',finn:'You can test the water, bring food parcels and start festivals.',gia:'You can move people by bus, send supplies and block roads.'};
const noOut=()=>pls.every(d=>G.h[d]<60);
const GOAL={hugo:['Finish with no outbreak in any place, and morale of 35 or more.',()=>noOut()&&G.mor>=35],
ada:['Nobody dies, and the vaccine is ready.',()=>!ids.some(i=>P(i).st==='X')&&G.vx>=100],
ben:['Leo never catches it.',()=>!got('leo')],
leo:['The farm never has an outbreak, and you make peace with Dov.',()=>G.mx.farm<60&&tie('dov','leo').type==='friend'],
cleo:['Find all 4 secrets.',()=>!G.ties.some(t=>t.txt&&t.hid&&!t.kn&&!mine(t))],
ivy:['The vaccine is ready, and you never catch the fever.',()=>G.vx>=100&&!got('ivy')],
dov:['Elsie never catches it.',()=>!got('elsie')],
elsie:['Never catch it, and stay close (4 or more) to Finn and Gia.',()=>!got('elsie')&&tie('finn','elsie').bond>3&&tie('gia','elsie').bond>3],
jonah:['Hold festivals in 3 places, and never pass the fever on.',()=>G.plays.length>=3&&!ids.some(i=>P(i).by==='jonah')],
kaya:['Teach hygiene in 4 places, and Finn never catches it.',()=>G.taught.length>=4&&!got('finn')],
finn:['Visit all 6 places, and never pass it to Elsie or Gia.',()=>G.vis.length>=6&&['elsie','gia'].every(i=>P(i).by!=='finn')],
gia:['Finn and Elsie never catch it.',()=>!got('finn')&&!got('elsie')]};
const D=[
{find:()=>any(ids.filter(i=>seen(i)==='I').flatMap(i=>tiesOf(i).filter(t=>!t.hid&&(t.type==='love'||t.type==='family')&&ok(oth(t,i))).map(t=>[oth(t,i),i]))),
 q:(a,b)=>`${a} begs to sit with ${b}, who is sick.`,
 o:[['Let them visit','They grow closer. The visitor may catch it.',(a,b)=>{bond(tie(a,b),1);meet(a,b,.35);say(`You let ${nm(a)} visit ${nm(b)}.`)}],['Say no','Safer, but their tie weakens. Morale −2.',(a,b)=>{bond(tie(a,b),-1);mor(-2);say(`You kept ${nm(a)} away from ${nm(b)}. It hurt them both.`)}]]},
{find:()=>any(G.ties.filter(t=>t.type==='rival'&&ok(t.a)&&ok(t.b)).map(t=>[t.a,t.b])),
 q:(a,b)=>`${a} and ${b} are shouting at each other in the square.`,
 o:[['Step in','Uses 1 action. Their tie improves. At 3 dots they make peace.',(a,b)=>{G.ap--;bond(tie(a,b),1);say(`You calmed ${nm(a)} and ${nm(b)} down.`);peace(tie(a,b))}],['Stay out of it','Their tie weakens. Morale −3.',(a,b)=>{bond(tie(a,b),-1);mor(-3);say(`${nm(a)} and ${nm(b)} fought in public.`)}]]},
{find:()=>ok('jonah')?['jonah','jonah']:null,q:()=>'Jonah wants to play a concert to cheer everyone up.',
 o:[['Allow the concert','Morale +8. Hidden fever may spread between people who know each other.',()=>{mor(8);G.ties.forEach(t=>{if(!t.hid&&ok(t.a)&&ok(t.b))meet(t.a,t.b,.2)});say('The whole town came to hear Jonah.')}],['Cancel it','Morale −3.',()=>{mor(-3);say('You cancelled the concert. Jonah played to an empty room.')}]]},
{find:()=>ok('cleo')&&ids.filter(i=>seen(i)==='I').length>1?['cleo','cleo']:null,q:()=>'Cleo wants to print the names of everyone who is sick.',
 o:[['Let Cleo print','Shows who infected them, unless the tie is secret. Weakens one tie for each sick person.',()=>{ids.filter(i=>seen(i)==='I').forEach(i=>{const t=P(i).by&&P(i).by!=='out'&&tie(i,P(i).by);if(t&&!t.hid)P(i).tr=1;bond(weak(i),-1)});say('Cleo printed the list. People are pointing fingers.',1)}],['Block the story','Morale +2. Cleo and Hugo grow further apart.',()=>{mor(2);const t=tie('cleo','hugo');bond(t,-1);say('You blocked the story. Cleo suspects Mayor Hugo.')}]]},
{find:()=>{const i=any(['ada','ben','gia','ivy'].filter(i=>P(i).q&&seen(i)==='S'));return i&&[i,i]},q:a=>`${a} wants to leave quarantine early and get back to work.`,
 o:[['Let them work','The role power returns. Morale +3. They could still be infected.',a=>{P(a).q=0;mor(3);say(`${nm(a)} went back to work early.`)}],['Keep them home','Safer. Morale −2.',a=>{mor(-2);say(`${nm(a)} stays home, frustrated.`)}]]},
{find:()=>ok('elsie')&&ok('finn')?['elsie','finn']:null,q:()=>'Elsie wants her grandson Finn to stay the night.',
 o:[['Let Finn stay','They grow closer. Morale +3. Risky if either has hidden fever.',()=>{bond(tie('elsie','finn'),1);mor(3);meet('elsie','finn',.5);say('Finn spent the night at Elsie\'s.')}],['Say no','Their tie weakens.',()=>{bond(tie('elsie','finn'),-1);say('Finn cried. Elsie waved from the window.')}]]},
{find:()=>P('dov').q||seen('dov')==='I'?['dov','dov']:null,q:()=>'Dov wants to keep baking from home and leave bread on doorsteps.',
 o:[['Allow it','Morale +5. If Dov is infected, someone may catch it.',()=>{mor(5);tiesOf('dov').forEach(t=>{const o=oth(t,'dov');if(!t.hid&&ok(o)&&inf('dov')&&P(o).st==='S'&&rnd()<.15)infect(o,'dov')});say('Warm bread appeared on every doorstep.')}],['Close the bakery','Morale −3.',()=>{mor(-3);say('The bakery stays dark.')}]]}];
const my=fn=>tiesOf(G.me).filter(t=>P(oth(t,G.me)).st!=='X'&&fn(t,oth(t,G.me))).map(t=>[G.me,oth(t,G.me)]);
const DM=[
{find:()=>ok(G.me)?any(my((t,o)=>t.type!=='rival'&&seen(o)==='I')):null,q:(a,b)=>`${b} is sick, and asks you to come over.`,
 o:[['Go to them','You grow closer. You may catch it.',(a,b)=>{const t=tie(a,b);bond(t,1);say(`You sat with ${nm(b)}.`);if(t.hid&&rnd()<.4)expose(t,'A neighbor saw you visit.');meet(a,b,.35)}],['Stay away','Safer, but your tie weakens.',(a,b)=>{bond(tie(a,b),-1);say(`You did not go. ${nm(b)} noticed.`)}]]},
{find:()=>'I'===seen(G.me)?any(my(t=>t.hid)):null,q:(a,b)=>`You are sick. A contact tracer asks who you met. Do you name ${b}?`,
 o:[['Tell the truth','Your secret comes out, and they go into quarantine.',(a,b)=>{expose(tie(a,b),'You told the contact tracer.');if(!'HX'.includes(seen(b)))P(b).q=4;say(`${nm(b)} is in quarantine because you named them.`)}],['Lie to protect them','Your secret stays safe and you grow closer. They may spread it.',(a,b)=>{bond(tie(a,b),1);say(`You never mentioned ${nm(b)}.`)}]]},
{find:()=>ok(G.me)?any(my((t,o)=>t.type==='rival'&&ok(o))):null,q:(a,b)=>`${b} insults you in front of everyone.`,
 o:[['Apologize first','Your tie improves. At 3 dots you make peace.',(a,b)=>{bond(tie(a,b),1);say(`You offered ${nm(b)} your hand.`);peace(tie(a,b))}],['Shout back','Your tie weakens. Morale −3.',(a,b)=>{bond(tie(a,b),-1);mor(-3);say(`You and ${nm(b)} made a scene.`)}]]},
{find:()=>ok(G.me)&&ok('jonah')?[G.me,'jonah']:null,q:a=>G.me==='jonah'?'The town begs you to play a concert tonight.':'Jonah is playing a concert tonight. Your friends are going.',
 o:[['Go','Morale +5. You may catch or pass on hidden fever.',a=>{mor(5);tiesOf(a).forEach(t=>{if(ok(oth(t,a)))meet(a,oth(t,a),.2)});say('What a night. Everyone sang along.')}],['Stay home','Morale −2.',()=>{mor(-2);say('You heard the music from your window.')}]]},
{find:()=>seen(G.me)==='S'&&!P(G.me).q&&(P(G.me).st!=='S'||rnd()<.3)?[G.me,G.me]:null,q:()=>'You wake up with a scratchy throat. It could be nothing.',
 o:[['Stay home 2 days','Protects everyone if it is the fever.',a=>{P(a).q=2;say('You stay home, just in case.')}],['Go out anyway','You carry on as normal.',()=>say('You shrug it off and go out.')]]},
{find:()=>{const l=G.ties.filter(t=>t.hid&&!t.kn&&!mine(t)).flatMap(t=>[t.a,t.b]).filter(i=>tie(G.me,i)&&P(i).st!=='X'&&tie(G.me,i).bond>=3);const b=any(l);return b&&[G.me,b]},q:(a,b)=>{const t=G.ties.find(t=>t.hid&&!t.kn&&!mine(t)&&(t.a===G.ask.b||t.b===G.ask.b));return `${b} trusts you with a secret. ${t.txt}`},
 o:[['Keep it safe','You grow closer.',(a,b)=>{const t=tiesOf(b).find(t=>t.hid&&!t.kn&&!mine(t));t.kn=1;bond(tie(a,b),1);say(`You keep ${nm(b)}'s secret.`)}],['Tell the town','Everyone learns who may be at risk. They stop trusting you.',(a,b)=>{const t=tiesOf(b).find(t=>t.hid&&!t.kn&&!mine(t));expose(t,'You told everyone.');bond(tie(a,b),-2);say(`${nm(b)} feels betrayed.`,1)}]]},
{find:()=>P(G.me).q>1&&seen(G.me)==='S'?[G.me,G.me]:null,q:()=>'People need your help, but you are in quarantine.',
 o:[['Leave early','Morale +3. If you have it, you may spread it.',a=>{P(a).q=0;mor(3);say('You left quarantine early.')}],['Stay put','Morale −2.',()=>{mor(-2);say('You stay put. It is hard.')}]]}];
D.push(
{find:()=>G.ferry?null:['cleo','cleo'],q:()=>'A ship waits outside the harbor. It carries food, and some sick sailors.',
 o:[['Let it dock','4 coins and 1 medicine. Harbor virus level +15.',()=>{pay(4);G.med++;addH('harbor',15);say('The ship docked. The harbor is busier, and riskier.')}],['Turn it away','Morale −3.',()=>{mor(-3);say('The ship sailed on.')}]]},
{find:()=>G.wx==='rain'||G.wx==='storm'?['gia','gia']:null,q:()=>'The river is rising. Low Bridge may collapse.',
 o:[['Pay to repair it','Costs up to 3 coins.',()=>{pay(-3);say('Workers saved Low Bridge.')}],['Let it close','Low Bridge is closed for 5 days. Market and Riverside are cut off.',()=>{G.rd['Low Bridge']=5;schedule();say('Low Bridge is closed.')}]]},
{find:()=>ok('leo')?['leo','leo']:null,q:()=>'Leo wants the harvest fair to go ahead at the farm.',
 o:[['Allow the fair','6 coins and morale +5. Farm virus level +14.',()=>{pay(6);mor(5);addH('farm',14);say('The harvest fair went ahead.')}],['Cancel it','Morale −4.',()=>{mor(-4);say('The harvest fair was cancelled.')}]]},
{find:()=>!(G.cl.school>0)&&ok('kaya')?['kaya','kaya']:null,q:()=>'Parents want the school closed.',
 o:[['Close it 3 days','School virus level falls. Morale −2.',()=>{G.cl.school=3;mor(-2);schedule();say('The school is closed for 3 days.')}],['Keep it open','Morale +2.',()=>{mor(2);say('The school stays open. Some parents are worried.')}]]},
{find:()=>['hugo','hugo'],q:()=>'Families fleeing Port Vale are at the coast. They ask for shelter.',
 o:[['Shelter them at the school','Morale +6. School virus level +10.',()=>{mor(6);addH('school',10);say('The school took in families from Port Vale.')}],['Send them to the farm','Morale +3. Farm virus level +6.',()=>{mor(3);addH('farm',6);say('Families from Port Vale are staying at the farm.')}]]});
DM.push(
{find:()=>ok(G.me)?[G.me,G.me]:null,q:()=>`A stranger in ${pn(P(G.me).loc)} is coughing and asks you for help.`,
 o:[['Help them','Morale +4 and 2 coins. You may catch it.',a=>{mor(4);pay(2);if(rnd()<.1+G.h[P(a).loc]/250)infect(a,'@'+P(a).loc);say('You helped a stranger.')}],['Walk away','Morale −1.',()=>{mor(-1);say('You kept your distance.')}]]},
{find:()=>ok(G.me)&&G.wx==='storm'?[G.me,G.me]:null,q:()=>'The storm is fierce. Neighbors ask to shelter with you.',
 o:[['Open your door','Morale +5. Virus level here +6.',a=>{mor(5);addH(P(a).loc,6);say('You sheltered your neighbors.')}],['Keep it shut','Morale −3.',()=>{mor(-3);say('You kept your door shut.')}]]},
{find:()=>ok(G.me)&&P(G.me).loc==='harbor'?[G.me,G.me]:null,q:()=>'A smuggler at the harbor offers you medicine.',
 o:[['Buy it','Costs up to 3 coins. 2 medicine. Harbor virus level +6.',()=>{pay(-3);G.med+=2;addH('harbor',6);say('You bought medicine from a smuggler.')}],['Report them','Morale +2.',()=>{mor(2);say('You reported a smuggler.')}]]});
const deck=()=>G.me?DM:D;
function dilemma(){if(G.me&&'HX'.includes(seen(G.me)))return;if(G.over||rnd()>(G.me?.75:.55))return;const L=deck().map((d,k)=>[k,G.used&&G.used.includes(k)?null:d.find()]).filter(x=>x[1]);const c=any(L);if(!c)return;
 (G.used=G.used||[]).push(c[0]);if(G.used.length>4)G.used.shift();G.ask={k:c[0],a:c[1][0],b:c[1][1]}}
function choose(n){const k=G.ask;if(!k)return;G.ask=null;deck()[k.k].o[n][2](k.a,k.b);check()}
const $=q=>document.getElementById(q),ST={S:'Looks well',I:'Sick',H:'In hospital',R:'Recovered',X:'Died'},LC=['#3f8f6b','#e0a100','#e8702a','#c81e2b'];
const SEX={hugo:'m',ben:'m',leo:'m',dov:'m',jonah:'m',finn:'m',n1:'m',n2:'m',n5:'m'},MODELS=[...ids,'officer','n1','n2','n3','n4','n5'];
const lite=matchMedia('(pointer:coarse)').matches||innerWidth<700,DAYLEN=180,PI2=Math.PI*2,W3=window.World;
let R3,SC,CAM,A={},NB=[],me3,clock=0,now=0,playing=false,modal='load',camYaw=0,camPitch=.22,camD=lite?4.6:4.2,keys={},joy=null,focusP=null,markM,POR={},exposeT=0,report=null,feedMark=0,drop,muted=false,audio=null,lastStep=0,cast=1,pickd='officer',webOn=0,tieLines=[];
const wait=ms=>new Promise(r=>setTimeout(r,ms)),lerp=(a,b,t)=>a+(b-a)*t,angD=(a,b)=>{let d=(b-a)%PI2;if(d>Math.PI)d-=PI2;if(d<-Math.PI)d+=PI2;return d};
// ---------- loading ----------
const script=src=>new Promise((y,n)=>{const s=document.createElement('script');s.src=src;s.onload=y;s.onerror=()=>n(new Error('Could not load '+src));document.head.appendChild(s)});
async function load(){const L=['people/moves.js',...MODELS.map(m=>`people/${m}.js`)];let n=0;const bar=()=>{$('lbar').style.width=Math.round(n/L.length*86)+'%';$('ltxt').textContent=n<L.length?`Meeting the people of the valley: ${n} of ${L.length}`:'Building the valley'};bar();
 for(const s of L){await script(s);n++;bar()}await wait(30);
 R3=new THREE.WebGLRenderer({canvas:$('view'),antialias:!lite,powerPreference:'high-performance',preserveDrawingBuffer:!!window.KEEP});R3.outputEncoding=THREE.sRGBEncoding;R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=.6;R3.shadowMap.enabled=true;R3.shadowMap.type=THREE.PCFSoftShadowMap;
 SC=new THREE.Scene();CAM=new THREE.PerspectiveCamera(58,1,.08,4200);const NM={};pls.forEach(d=>NM[d]=pn(d));const HM={};ids.forEach(i=>HM[i]=homeOf(i));
 W3.build(SC,NM,RD,HM,lite);$('lbar').style.width='93%';await wait(30);
 [...ids,'officer'].forEach(i=>{const H=Human.make(i,SEX[i]||'f',{});A[i]=agent(i,H)});
 const per=lite?1:2;let k=0;pls.forEach(d=>{for(let j=0;j<per;j++){const m='n'+(k++%5+1),H=Human.make(m,SEX[m]||'f',{scale:.97+Math.random()*.06}),a=agent(m+'_'+k,H);a.nb=d;a.sick=0;NB.push(a)}});
 markM=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,30,20,1,true),new THREE.MeshBasicMaterial({color:'#ffd24a',transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false,fog:false}));markM.visible=false;SC.add(markM);
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(160*3).fill(-99),3));drop=new THREE.Points(dg,new THREE.PointsMaterial({color:'#c9e07a',size:.07,transparent:true,opacity:.75,depthWrite:false}));drop.frustumCulled=false;drop.d=Array.from({length:160},()=>({l:0}));drop.n=0;SC.add(drop);
 await Human.ready();await wait(60);portraits();size();$('lbar').style.width='100%';$('load').hidden=true}
function portraits(){const s=new THREE.Scene(),c=new THREE.PerspectiveCamera(24,1,.1,20);s.background=new THREE.Color('#c9b79a');s.add(new THREE.HemisphereLight('#ffffff','#9a8a70',.9));const l=new THREE.DirectionalLight('#fff3dd',1.7);l.position.set(1.5,2.5,3);s.add(l);R3.setPixelRatio(1);R3.setSize(160,160,false);
 [...ids,'officer'].forEach(i=>{const g=A[i].H.group,p=g.parent;s.add(g);g.position.set(0,0,0);g.rotation.y=.25;g.visible=true;A[i].H.mixer.update(.01);g.updateMatrixWorld(true);const v=new THREE.Vector3().setFromMatrixPosition(A[i].H.head.matrixWorld);c.position.set(v.x,v.y+.09,v.z+1.35);c.lookAt(v.x,v.y+.05,v.z);R3.render(s,c);POR[i]=$('view').toDataURL('image/jpeg',.85);SC.add(g);g.visible=false})}
function size(){const w=innerWidth,h=innerHeight;R3.setPixelRatio(Math.min(devicePixelRatio||1,lite?1.4:1.75));R3.setSize(w,h,false);CAM.aspect=w/h;CAM.fov=w<h?68:58;CAM.updateProjectionMatrix()}
// ---------- agents ----------
function agent(id,H){const a={id,H,x:0,z:0,y:0,dir:0,sp:0,path:[],st:'idle',t:Math.random()*6,goal:'',lat:(Math.random()-.5)*2.4,partner:null,shown:false,cough:Math.random()*8,tag:null,mask:null,wave:0};SC.add(H.group);H.group.visible=false;
 H.group.updateMatrixWorld(true);
 if(!id.includes('_')){a.tag=tagMake();H.group.add(a.tag.s)}
 return a}
function maskOn(a,on){if(on&&!a.mask){const nose=a.H.bones.find(b=>b.name==='MNose'),hd=a.H.head;a.H.group.updateMatrixWorld(true);const p=new THREE.Vector3().setFromMatrixPosition(nose.matrixWorld),q=new THREE.Quaternion().setFromRotationMatrix(a.H.group.matrixWorld);
  const m=new THREE.Mesh(new THREE.SphereGeometry(.072,20,12,Math.PI*.12,Math.PI*.76,Math.PI*.28,Math.PI*.42),new THREE.MeshStandardMaterial({color:'#dff0f7',roughness:.9,side:THREE.DoubleSide}));const f=new THREE.Vector3(0,0,1).applyQuaternion(q);p.addScaledVector(f,-.052);p.y-=.028;const M=new THREE.Matrix4().compose(p,q,new THREE.Vector3(1,1.05,1.12));M.premultiply(new THREE.Matrix4().copy(hd.matrixWorld).invert());M.decompose(m.position,m.quaternion,m.scale);hd.add(m);a.mask=m}
 if(a.mask)a.mask.visible=!!on}
function tagMake(){const c=document.createElement('canvas');c.width=256;c.height=72;const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,toneMapped:false}));s.scale.set(.95,.267,1);s.position.y=2.02;return {c,t,s,k:''}}
function tagDraw(a){const i=a.id,s=i==='officer'?'S':seen(i),p=i==='officer'?{}:P(i),txt=i===G.me||i==='officer'?'You':nm(i),sub=s==='H'?'To hospital':s==='I'?(p.sym?'Sick':'Carrier'):p.q?'Staying home':p.gr?'Grieving':s==='R'?'Recovered':'';const k=txt+sub;if(a.tag.k===k)return;a.tag.k=k;const g=a.tag.c.getContext('2d');g.clearRect(0,0,256,72);g.font='700 32px Nunito,system-ui,sans-serif';const w=Math.max(g.measureText(txt).width,sub?120:0)+34;g.fillStyle='rgba(30,14,36,.78)';g.beginPath();g.roundRect?g.roundRect(128-w/2,sub?2:16,w,sub?68:44,18):g.rect(128-w/2,2,w,68);g.fill();g.textAlign='center';g.fillStyle='#fff3d6';g.fillText(txt,128,sub?33:49);if(sub){g.font='700 23px Nunito,system-ui,sans-serif';g.fillStyle=sub==='Sick'||sub==='Carrier'?'#ff8f80':sub==='Recovered'?'#7fd8e4':'#ffd24a';g.fillText(sub,128,60)}a.tag.t.needsUpdate=true}
const placeAt=(x,z)=>{let b=null,m=W3.R+9;for(const d of pls){const q=Math.hypot(x-W3.C[d][0],z-W3.C[d][1]);if(q<m){m=q;b=d}}return b};
const nearest=(x,z)=>pls.slice().sort((a,b)=>Math.hypot(x-W3.C[a][0],z-W3.C[a][1])-Math.hypot(x-W3.C[b][0],z-W3.C[b][1]))[0];
const spot=(d,r0=3.5,r1=10)=>{for(let k=0;k<20;k++){const a=Math.random()*PI2,r=r0+Math.random()*(r1-r0),x=W3.C[d][0]+Math.cos(a)*r,z=W3.C[d][1]+Math.sin(a)*r,p={x,z};W3.push(p,.5);if(Math.hypot(p.x-x,p.z-z)<.1&&!W3.blocked(x,z))return [x,z]}return [W3.C[d][0]+5,W3.C[d][1]+5]};
function bfs(a,b){const q=[[a]],s=[a];while(q.length){const p=q.shift(),e=p[p.length-1];if(e===b)return p;near(e).forEach(n=>{if(!s.includes(n)){s.push(n);q.push([...p,n])}})}return null}
function route(a,tx,tz){const k=nearest(a.x,a.z),e=nearest(tx,tz),pts=[];if(k!==e||Math.hypot(a.x-W3.C[k][0],a.z-W3.C[k][1])>26){const p=bfs(k,e);if(!p)return null;for(let n=0;n+1<p.length;n++){const A0=W3.C[p[n]],B=W3.C[p[n+1]],L=Math.hypot(B[0]-A0[0],B[1]-A0[1]),ux=(B[0]-A0[0])/L,uz=(B[1]-A0[1])/L,o=Math.max(-1.2,Math.min(1.2,a.lat));for(const t of[11,L*.33,L*.5,L*.67,L-11]){pts.push([A0[0]+ux*t-uz*o,A0[1]+uz*t+ux*o])}}
  // skip points already behind
  while(pts.length>1&&Math.hypot(a.x-pts[1][0],a.z-pts[1][1])<Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1]))pts.shift();
  const c=W3.C[e];if(Math.hypot(tx-c[0],tz-c[1])>12){const an=Math.atan2(tz-c[1],tx-c[0]);pts.push([c[0]+Math.cos(an)*9,c[1]+Math.sin(an)*9])}}
 else{const c=W3.C[e],d0=Math.hypot(a.x-c[0],a.z-c[1]),d1=Math.hypot(tx-c[0],tz-c[1]);if(d0>12||d1>12){const a1=Math.atan2(a.z-c[1],a.x-c[0]),a2=Math.atan2(tz-c[1],tx-c[0]),dd=angD(a1,a2);if(Math.abs(dd)>.5)for(let n=0;n<=3;n++)pts.push([c[0]+Math.cos(a1+dd*n/3)*9.2,c[1]+Math.sin(a1+dd*n/3)*9.2])}}
 pts.push([tx,tz]);return pts}
const frac=()=>Math.min(1,clock/DAYLEN),ctKey=(a,b)=>a<b?a+'|'+b:b+'|'+a;
function wantPlace(i){const p=P(i);if(p.st==='X')return null;if(p.st==='H')return A[i].shown?['ward','hill']:null;const f=frac();if(p.q||f>.84)return ['home',homeOf(i)];const v=f>.4&&!G.cur&&G.visit&&G.visit[i];if(v&&A[v]&&A[v].shown&&!P(v).q&&seen(v)!=='X')return ['see',v];return ['at',p.loc]}
function npcTick(a,dt){const i=a.id,p=P(i);const w=wantPlace(i);if(!w){a.H.group.visible=false;a.shown=false;a.partner=null;return}
 const g=w[0]+w[1];if(!a.shown){if(w[0]==='home'&&frac()>.86)return;const d=W3.doors[i];a.x=d.x;a.z=d.z;a.dir=d.a;a.shown=true;a.H.group.visible=true;a.goal='';if(w[0]==='at'&&w[1]!==homeOf(i)&&clock<4){const t=spot(w[1]),pt=route(a,t[0],t[1]);if(pt&&pt.length>4){const c=pt[Math.floor(pt.length*.35)];a.x=c[0];a.z=c[1]}}}
 if(a.goal!==g){a.goal=g;a.partner=null;a.st='go';const d=W3.doors[i],t=w[0]==='home'?[d.x,d.z]:w[0]==='ward'?W3.ward:w[0]==='see'?[A[w[1]].x+.9,A[w[1]].z+.3]:spot(w[1]);if(w[0]==='see')a.then=w[1];a.path=route(a,t[0],t[1]);if(!a.path){a.path=[];a.st='idle'}a.t=2}
 if(w[0]==='see'){const b=A[w[1]],d=Math.hypot(a.x-b.x,a.z-b.z);if(d<16){if(b.st==='go'&&!b.sneak){b.path=[];b.st='idle';b.t=12;b.then=null;b.H.play('idle')}if(b.st==='idle')b.t=Math.max(b.t,6);if(a.st==='go'&&d<1.3)a.path=[];else if(a.st==='go'&&a.path.length<=1)a.path=[[b.x+.6,b.z+.3]]}}
 // a quarantined person may run to a loved one
 if(p.q&&!a.sneak&&frac()>.35&&frac()<.7&&!p.fed&&a.roll!==G.day){a.roll=G.day;const t=tiesOf(i).filter(t=>t.bond>=4&&!'XH'.includes(seen(oth(t,i)))&&oth(t,i)!==G.me);const o=t.length&&t[Math.random()*t.length|0];if(o&&Math.random()<(seen(oth(o,i))==='I'?.45:.14)*(pw('hugo')?.5:1)){const b=A[oth(o,i)];if(b&&b.shown){const pt=route(a,b.x+1,b.z);if(pt){a.path=pt;a.st='go';a.sneak=oth(o,i);a.hurry=1}}}}
 if(w[0]==='ward'&&a.st==='idle'){a.H.group.visible=false;a.shown=false;return}
 if(a.sneak&&a.st==='idle'&&a.t<0){a.sneak=0;a.hurry=0;a.goal=''}
 if(a.st==='idle'){a.t-=dt;if(a.sneak&&!a.partner){const b=A[a.sneak];face2(a,b);a.H.play('talk');if(a.t>12||a.t<0)a.t=Math.min(a.t,11);}
  else if(p.q){a.H.play(seen(i)==='I'?'cough':'idle2')}
  else if(a.partner){const b=A[a.partner];if(!b.shown||b.st!=='idle'||a.t<0){a.partner=null;if(b.partner===i)b.partner=null;a.t=1+Math.random()*4;a.H.play('idle')}else{face2(a,b);const t=tie(i,a.H&&b.id);a.H.play(t&&t.type==='rival'?'angry':'talk')}}
  else{if(a.wave>0)a.wave-=dt;else a.H.play(seen(i)==='I'?'cough':a.t%7>5?'idle2':'idle');
   if((a.t<0||(Math.random()<dt*.25&&clock>8))&&w[0]==='at'){social(a,w[1])}else if(a.t<0&&w[0]==='see'){const b=A[w[1]];if(Math.hypot(a.x-b.x,a.z-b.z)>2.2){a.then=w[1];a.path=route(a,b.x+.9,b.z+.2)||[];a.st='go';a.t=2}else if(b.st==='idle'&&!b.partner){a.partner=b.id;b.partner=i;a.t=b.t=10}else a.t=1.5}
   if(w[0]==='home'&&frac()>.86){a.H.group.visible=false;a.shown=false}}}
 move(a,dt,speedOf(a))}
function speedOf(a){const i=a.id,s=seen(i);if(s==='H')return 3;if(s==='I')return a.path.length>4?1.6:1.05;if(i==='elsie')return a.path.length>4?1.7:1.2;if(a.hurry)return 3.9;const far=a.path.length>4;return i==='finn'?(far?4.2:3.2):far?(frac()>.8?3.7:3.3):1.5}
function social(a,d){const i=a.id,c=[];tiesOf(i).forEach(t=>{const o=oth(t,i),b=A[o];if(o===G.me||!b||!b.shown||b.st!=='idle'||b.partner||P(o).q||placeAt(b.x,b.z)!==d||!'SIR'.includes(seen(o)))return;const n=t.type==='rival'?.35:t.bond*(t.hid?1.4:1);for(let k=0;k<n*4;k++)c.push([o,t])});
 if(c.length&&Math.random()<.75){const[o,t]=c[Math.random()*c.length|0],b=A[o],an=Math.random()*PI2,g=t.type==='love'?.75:t.type==='rival'?1.6:1.1;
  if(t.hid){const q=spot(d,11.5,13.5);b.path=route(b,q[0],q[1])||[];b.st='go';b.then=i;a.path=route(a,q[0]+g,q[1])||[];a.st='go';a.then=o}
  else{a.path=[[b.x+Math.cos(an)*g,b.z+Math.sin(an)*g]];a.st='go';a.then=o;b.t=Math.max(b.t,8)}}
 else{const q=spot(d);a.path=[q];a.st='go';a.then=null}}
const i0=a=>a.id;const face2=(a,b)=>{a.dir+=angD(a.dir,Math.atan2(b.x-a.x,b.z-a.z))*.12};
function move(a,dt,sp){if(a.st==='go'){if(!a.path.length){a.st='idle';a.t=3+Math.random()*7;a.sp=0;a.H.play('idle');if(a.then){const b=A[a.then];if(b&&b.shown&&Math.hypot(a.x-b.x,a.z-b.z)<3&&(b.st==='idle')){a.partner=b.id;b.partner=a.id;a.t=b.t=8+Math.random()*7}a.then=null}if(a.sneak){a.t=11;const b=A[a.sneak];if(b&&b.shown&&Math.hypot(a.x-b.x,a.z-b.z)<4)G.snk[i0(a)]=a.sneak}}
  else{const[tx,tz]=a.path[0],dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz);if(d<(a.path.length>1?1.2:.55)){a.path.shift();a.stuck=0}else{a.dir+=angD(a.dir,Math.atan2(dx,dz))*Math.min(1,dt*6);a.sp=lerp(a.sp,sp,Math.min(1,dt*4));const ox=a.x,oz=a.z;step(a,dx/d*a.sp*dt,dz/d*a.sp*dt,.32);const mv=Math.hypot(a.x-ox,a.z-oz);a.stuck=(a.stuck||0)+(mv<a.sp*dt*.35?dt:-dt*.5);if(a.stuck>1.4){a.stuck=0;if(a.path.length>1)a.path.shift();else{a.x+=(Math.random()-.5)*.6;a.z+=(Math.random()-.5)*.6;a.path=[];}}
   gait(a,a.sp)}}}
 a.y=W3.ground(a.x,a.z)}
function gait(a,sp){const sick=!a.nb&&a.id!=='officer'&&seen(a.id)==='I'&&P(a.id).sym&&stage(a.id)>0;a.H.play(sp>2.6?'run':sick?'sick':a.id==='elsie'?'slow':'walk');const s0=a.H.speed0||1.3;a.H.rate(Math.max(.6,Math.min(1.9,sp/s0)))}
let BOD=[];function step(a,mx,mz,r){const p={x:a.x+mx,z:a.z+mz};for(const b of BOD){if(b===a||!b.shown)continue;const dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz),m=.62;if(d<m&&d>.01){const k=(m-d)*(a===me3?1:.6);p.x+=dx/d*k;p.z+=dz/d*k}}W3.push(p,r);if(!W3.blocked(p.x,p.z)){a.x=p.x;a.z=p.z;return}const q={x:a.x+mx,z:a.z};if(!W3.blocked(q.x,q.z)){a.x=q.x;return}const s={x:a.x,z:a.z+mz};if(!W3.blocked(s.x,s.z))a.z=s.z}
function nbTick(a,dt){a.t-=dt;a.shown=frac()<.88&&!(G.cl[a.nb]>0);a.H.group.visible=a.shown;if(!a.shown)return;if(a.st==='idle'){if(a.sick&&a.coughing>0){a.coughing-=dt;a.H.play('cough')}else a.H.play(a.t>3?'idle':'idle2');if(a.t<0){if(Math.random()<.5){a.path=[spot(a.nb,3,11)];a.st='go'}else{a.t=3+Math.random()*6;a.coughing=3}}}move(a,dt,1.35)}
function meTick(dt){const a=me3;let ix=0,iz=0;if(modal===''){if(keys.KeyW||keys.ArrowUp)iz-=1;if(keys.KeyS||keys.ArrowDown)iz+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;if(joy){ix+=joy.x;iz+=joy.y}}
 const L=Math.hypot(ix,iz),sm=G.me?seen(G.me):'S';let top=sm==='I'?1.3:(keys.ShiftLeft||keys.ShiftRight||(joy&&L<.55))?1.6:5.6;if(G.me==='elsie')top=Math.min(top,3.2);
 if(L>.12){const an=Math.atan2(ix,iz)+camYaw;a.sp=lerp(a.sp,top,Math.min(1,dt*6));a.dir+=angD(a.dir,an)*Math.min(1,dt*11);const ox=a.x,oz=a.z;step(a,Math.sin(an)*a.sp*dt,Math.cos(an)*a.sp*dt,.36);const v=Math.hypot(a.x-ox,a.z-oz)/Math.max(dt,1e-4);if(v>.4)gait(a,Math.max(v,1));else a.H.play('idle');
  lastStep+=v*dt;if(lastStep>(v>3?1.5:.8)){lastStep=0;sound('step')}a.act=0}
 else{a.sp=lerp(a.sp,0,Math.min(1,dt*9));if(a.act>0){a.act-=dt}else a.H.play(sm==='I'?'cough':'idle')}
 a.y=lerp(a.y,W3.ground(a.x,a.z),Math.min(1,dt*14));
 const d=placeAt(a.x,a.z);if(d){if(G.me&&P(G.me).loc!==d&&!P(G.me).q)P(G.me).loc=d;if(!G.vis.includes(d)){G.vis.push(d)}if(a.pl!==d){a.pl=d;place=d;big(pn(d),known(d)===null?'Virus level unknown':'Virus level: '+LV[lvl(known(d))]);G.wt=(G.wt||{})}}else a.pl=null;
 if(G.me&&P(G.me).q&&a.pl!==homeOf(G.me)&&!a.warned){a.warned=1;toast('You are meant to stay home. People will catch it if you are sick.')}}
// ---------- closeness ----------
let acc=0;function closeness(dt){acc+=dt;if(acc<.5)return;const s=acc;acc=0;
 G.ties.forEach(t=>{const a=A[t.a],b=A[t.b];const va=t.a===G.me?me3:a,vb=t.b===G.me?me3:b;if(!va.shown||!vb.shown)return;const d=Math.hypot(va.x-vb.x,va.z-vb.z);if(d<2.4){const k=ctKey(t.a,t.b);G.ct[k]=(G.ct[k]||0)+s}});
 let dng=0;const mm=(G.me?P(G.me).m:G.off.m)>0?.3:1,at=placeAt(me3.x,me3.z)||nearest(me3.x,me3.z);[...NB,...ids.map(i=>A[i])].forEach(a=>{if(!a.shown||a===me3)return;const vis=a.nb?a.sick:seen(a.id)==='I',hid=!a.nb&&!vis&&inf(a.id);if(!vis&&!hid)return;const d=Math.hypot(a.x-me3.x,a.z-me3.z);if(d>2.6)return;
  const x=s*mm*(vis?1:.35)*(a.nb?.6:P(a.id).m?.4:1)*(1.15-d/4);G.ex+=x;const k=a.nb?'@'+at:a.id;G.exb[k]=(G.exb[k]||0)+x;if(vis){G.exv+=x;dng=Math.max(dng,1-d/3.4)}});exposeT=dng}
function coughs(dt){[...NB,...ids.map(i=>A[i])].forEach(a=>{if(!a.shown)return;const sick=a.nb?a.sick:seen(a.id)==='I';if(!sick)return;a.cough-=dt;if(a.cough<0){a.cough=3.5+Math.random()*5;a.coughing=2.5;const d=Math.hypot(a.x-me3.x,a.z-me3.z);if(d<26)sound('cough',Math.max(0,1-d/26));for(let k=0;k<14;k++){const q=drop.d[drop.n=(drop.n+1)%160];q.l=1.5;q.x=a.x+Math.sin(a.dir)*.25;q.y=a.y+(a.id==='finn'?1.2:1.5);q.z=a.z+Math.cos(a.dir)*.25;q.vx=Math.sin(a.dir)*(.8+Math.random()*.9)+(Math.random()-.5)*.5;q.vy=Math.random()*.4-.1;q.vz=Math.cos(a.dir)*(.8+Math.random()*.9)+(Math.random()-.5)*.5}}});
 const p=drop.geometry.attributes.position;drop.d.forEach((q,i)=>{if(q.l>0){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;q.vx*=.97;q.vz*=.97;q.vy-=dt*.12;p.setXYZ(i,q.x,q.l>0?q.y:-99,q.z)}});p.needsUpdate=true}
// ---------- sound ----------
function sound(k,v=1){if(muted||!audio)return;const c=audio,t=c.currentTime,n=c.createBufferSource();if(!c.nb){c.nb=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=c.nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}n.buffer=c.nb;const f=c.createBiquadFilter(),g=c.createGain();n.connect(f);f.connect(g);g.connect(c.destination);
 if(k==='step'){f.type='lowpass';f.frequency.value=420+Math.random()*200;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);n.start(t,Math.random()*.5,.1)}
 else{f.type='bandpass';f.frequency.value=700;f.Q.value=1.2;g.gain.setValueAtTime(.0001,t);for(const o of[0,.26]){g.gain.exponentialRampToValueAtTime(.35*v+.0002,t+o+.02);g.gain.exponentialRampToValueAtTime(.0005,t+o+.2)}n.start(t,0,.6)}}
// ---------- day cycle ----------
function startDay(first){clock=0;G.ct={};G.ex=0;G.exv=0;G.exb={};G.fr=0;G.snk={};G.visit={};ids.forEach(i=>{if('XH'.includes(P(i).st)||P(i).q||i===G.me)return;const c=[];tiesOf(i).forEach(t=>{const o=oth(t,i);if(o===G.me||'XH'.includes(seen(o))||P(o).q||t.type==='rival'||t.away>G.day)return;for(let k=0;k<t.bond;k++)c.push(o)});const o=c.length&&c[Math.random()*c.length|0];if(o&&G.visit[o]!==i&&!Object.values(G.visit).includes(i)&&!G.visit[o]&&Math.random()<.75*(seen(i)==='I'?.6:1))G.visit[i]=o});G.real=1;exposeT=0;ids.forEach(i=>{const a=A[i];a.shown=false;a.goal='';a.sneak=0;a.hurry=0;a.partner=null;a.st='idle';a.path=[];a.H.group.visible=false;a.then=null});
 NB.forEach(a=>{const s=spot(a.nb);a.x=s[0];a.z=s[1];a.st='idle';a.t=Math.random()*5;a.sick=Math.random()<G.h[a.nb]/100*1.15?1:0;a.shown=true});
 me3=A[G.me||'officer'];me3.shown=true;me3.H.group.visible=true;if(!G.me)A.officer.H.group.visible=true;else A.officer.H.group.visible=false;
 if(G.me){if(seen(G.me)==='H'){const c=W3.C.hill;me3.x=c[0];me3.z=c[1]+8}else{const d=W3.doors[G.me];me3.x=d.x;me3.z=d.z;me3.dir=d.a;camYaw=d.a+Math.PI}}else if(first){const c=W3.C.market;me3.x=c[0]+4;me3.z=c[1]+11;me3.dir=Math.PI;camYaw=0}
 me3.y=W3.ground(me3.x,me3.z);me3.warned=0;me3.act=0;me3.pl=null;syncWorld();big('Day '+G.day,WX[G.wx][0]+'. '+WX[G.wx][1])}
const skin=(a,c)=>{const g=window.PEOPLE[a.id].groups,k=g.findIndex(q=>q[2]==='head');if(k>=0)a.H.mesh.material[k].color.set(c)};
function syncWorld(){ids.forEach(i=>{const p=P(i);skin(A[i],seen(i)==='I'&&p.sym?['#ffe0d8','#ffbdad','#e0d6b4','#c6cfbe'][stage(i)]:'#ffffff')});maskOn(A.officer,G.off.m>0);RD.forEach(r=>W3.setBarrier(r[2],shut(r)));ids.forEach(i=>{maskOn(A[i],P(i).m>0&&P(i).st!=='X');if(W3.signs[i])W3.signs[i].visible=false});ids.forEach(i=>{if(W3.signs[i]&&(P(i).q||0)>0&&P(i).st!=='X')W3.signs[i].visible=true});
 W3.clearGraves();ids.filter(i=>P(i).st==='X').forEach(i=>W3.grave(nm(i)));ids.forEach(i=>{const a=A[i];if(a.shown&&a!==me3&&a.st==='go'&&a.path.length>2)a.goal=''})}
function sleep(){if(G.over||G.ask||modal!=='')return;closePanel();$('fade').classList.add('on');modal='night';const n0=G.feed.length;setTimeout(()=>{endDay();report=G.feed.slice(0,G.feed.length-n0).reverse().filter(x=>x[1]!==2);if(!G.over)startDay();$('fade').classList.remove('on');modal='report';render()},900)}
// ---------- interface ----------
const face=i=>POR[i]||'';
const pic=(i,cls='')=>`<img class="por ${cls} s${i==='officer'?'S':seen(i)}" src="${face(i)}" alt="">`;
const ORD={hosp:1,trace:2,test:3,med:4,smask:1,research:2,svax:3};
function buttons(k,i){if(pk&&pk.k===k&&pk.i===i&&can(pk.a,i)){const l=ACT[pk.a].pick(i);return `<h3>${ACT[pk.a].n}: choose one</h3><div class="pick">${l.map(x=>`<button id="x-${x[0].replace(/ /g,'_')}" data-x="${x[0]}">${x[1]}<small>${x[2]}</small></button>`).join('')}<button id="x-no" data-x="">Cancel</button></div>`}
 const L=Object.keys(ACT).filter(a=>ACT[a].k===k&&offered(a)&&ACT[a].no(i)!=='x').sort((a,b)=>!!why(a,i)-!!why(b,i)||(ORD[a]||9)-(ORD[b]||9));return `<div class="acts">${L.map(a=>{const w=why(a,i),c=price(a),fr=!cost(a,i);return `<button id="a-${a}" data-a="${a}" class="${'hosp,trace,test,smask'.split(',').includes(a)&&!w?'go':''}" ${w?'disabled':''}>${ACT[a].n}${c?` <span class="coin">${c} coin${c===1?'':'s'}</span>`:''}${fr&&!w?' <span class="coin">free</span>':''}<small>${w||ACT[a].d}</small></button>`}).join('')}</div>`}
const days=n=>n+(n===1?' day':' days');
function panelHTML(){let h=`<div class="tabs">${[['p','Person'],['d','Place'],['t','Valley']].map(x=>`<button id="tab-${x[0]}" aria-pressed="${tab===x[0]}" data-tab="${x[0]}">${x[1]}</button>`).join('')}<button id="pclose" aria-label="Close">Close</button></div>`;
 if(tab==='p'){const i=sel,p=P(i),s=seen(i),c=C[i],by=p.by&&(p.tr||G.over)?`Caught ${p.by[0]==='@'?'in '+pn(p.by.slice(1)):'from '+nm(p.by)}.`:'',ex=[p.q?`staying home, ${days(p.q)} left`:'',p.m?`masked, ${days(p.m)} left`:'',p.v?'vaccinated':'',p.md?'has medicine':'',p.gr?'grieving':''].filter(Boolean);
  h+=`<div class="who">${pic(i,'big')}<div><h2>${c[0]}${i===G.me?' (you)':''}</h2><p>${c[1]}</p><p><b class="${'IH'.includes(s)?'bad':''}">${ST[s]}</b>${ex.length?', '+ex.join(', '):''}. ${by}</p></div></div>${'IH'.includes(s)?`<p class="pow"><b>Symptoms:</b> ${symp(i)}</p>`:''}${'IHR'.includes(s)&&got(i)?`<p><button class="chip" id="tocase" data-case="${i}">Open case file</button></p>`:''}${s==='X'?'':`<p class="pow">Home: ${pn(homeOf(i))}. ${LIVE[i][1]==='bus'?'Drives to a new place each day':'Daytime: '+pn(workOf(i))}.</p>`}<p class="pow">${i===G.me?`<b>Your personal goal.</b> ${GOAL[i][0]}`:`<b>Role power.</b> ${c[4]}`}</p>${i!==G.me&&s!=='X'?`<p><button class="chip" id="findp" data-find="${i}">${focusP===i?'Hide marker':'Show on map'}</button></p>`:''}${buttons('p',i)}<h3>Ties</h3>${tiesOf(i).filter(vis).map(t=>{const o=oth(t,i);return `<button class="tie" data-i="${o}">${pic(o)}<span>${nm(o)}<small style="color:var(--${t.type})">${TY[t.type][0]}${t.txt?', secret':''}${t.peace?', made peace':''}</small></span><span class="pips" aria-label="closeness ${t.bond} of 5">${'●'.repeat(t.bond)}${'○'.repeat(5-t.bond)}</span></button>`}).join('')}`}
 if(tab==='d'){const d=place,k=known(d),H=d==='hill'?ids.filter(i=>P(i).st==='H'):[];h+=`<h2>${pn(d)}</h2><p>${PL[d][1]}</p><div class="meter"><i style="width:${k===null?0:Math.max(3,k)}%;background:${k===null?'#888':LC[lvl(k)]}"></i></div><p class="pow"><b>Virus level: ${k===null?'unknown':LV[lvl(k)]+' ('+Math.round(k)+' of 100)'}</b>${k!==null&&!G.over&&G.h[d]<60&&G.k[d]?`, checked on day ${G.k[d][1]}`:''}.${G.cl[d]>0?` Closed, ${days(G.cl[d])} left.`:''}${G.hy[d]>0?` Hygiene taught, ${days(G.hy[d])} left.`:''} Listen for coughing. More coughs mean more virus.</p>${buttons('d',d)}${H.length?`<h3>In hospital</h3><p>${H.map(i=>`<button class="chip" data-i="${i}">${nm(i)}</button>`).join('')}</p>`:''}<h3>Roads</h3>${RD.filter(r=>r[0]===d||r[1]===d).map(r=>`<p class="rd">${r[2]} to ${pn(r[0]===d?r[1]:r[0])}: <b>${G.rd[r[2]]>0?`blocked, ${days(G.rd[r[2]])} left`:shut(r)?'closed by storm':'open'}</b></p>`).join('')}`}
 if(tab==='t'){const bad=pls.filter(d=>known(d)>=60).length,hs=ids.filter(i=>P(i).st==='H').length;h+=`<h2>The whole valley</h2><p class="pow"><b>Today: ${WX[G.wx][0]}.</b> ${WX[G.wx][1]} <b>Tomorrow: ${WX[G.fx][0]}.</b></p><p class="pow"><b>Vaccine: ${G.vx} of 100.</b> ${G.dose} dose${G.dose===1?'':'s'} ready. Ada and Ivy help every day while well.</p><div class="meter"><i style="width:${G.vx}%;background:#2f9fb3"></i></div><p class="pow">Medicine: <b>${G.med}</b>. Hospital beds used: <b>${hs} of ${BEDS}</b>${hs>BEDS?' (too full, more will die)':''}. Outbreaks: <b>${bad} of 6 places</b>.${G.ferry?` Ferry stopped, ${days(G.ferry)} left.`:' Ferry running.'}${G.cur?` Curfew, ${days(G.cur)} left.`:''}${G.note?` Public notice, ${days(G.note)} left.`:''}</p>${buttons('t','valley')}<h3>Find a person</h3><p>${ids.filter(i=>i!==G.me&&P(i).st!=='X').map(i=>`<button class="chip" data-i="${i}">${nm(i)}</button>`).join('')}</p>`}
 return h}
function story(i){const p=P(i),n=nm(i),from=!p.by?'':p.by[0]==='@'?' in '+pn(p.by.slice(1)):' from '+nm(p.by),gave=ids.filter(x=>P(x).by===i).map(nm);let s=p.st==='S'?`${n} never caught it.`:p.st==='X'?`${n} died after catching it${from}.`:`${n} caught it${from}${p.hosp?', went to hospital':''}${p.st==='R'?' and recovered':' and is still sick'}.`;if(gave.length)s+=` Passed it to ${gave.join(', ')}.`;if(p.care)s+=` ${nm(p.care)} nursed ${n}.`;
 const up=tiesOf(i).filter(t=>t.bond>t.b0).map(t=>nm(oth(t,i))),dn=tiesOf(i).filter(t=>t.bond<t.b0).map(t=>nm(oth(t,i)));return s+(p.st==='X'?'':(up.length?` Closer to ${up.join(', ')}.`:'')+(dn.length?` Further from ${dn.join(', ')}.`:''))}
const END={won:'You won! The virus is tracked and contained',caught:'You lost. You caught Magpie fever',time:'You lost. Time ran out'};
function openPanel(t,i){if(t==='p')sel=i;if(t==='d')place=i;tab=t;pk=null;modal='panel';render()}
function closePanel(){if(modal==='panel'){modal='';pk=null;render()}}
function hud(){if(!G)return;$('role').textContent=G.me?nm(G.me):'Officer';$('sday').textContent=Math.min(G.day,DAYS)+'/'+DAYS;$('sap').textContent=G.ap;$('smor').textContent=G.mor;$('scash').textContent=G.cash;$('swx').textContent=WX[G.wx][0];const k=cases(),R=Math.round(100*risk(G.exv*(WX[G.wx][2])));$('gsafe').textContent=k.filter(safe).length+' of '+k.length;$('gtr').textContent=k.filter(i=>P(i).tr).length+' of '+k.length;$('grisk').textContent=R+'%';$('grisk').className=R>19?'bad':''}
function render(){if(!G)return;if(G.ask&&modal===''){modal='ask'}hud();{const lb=$('lang');if(lb)lb.hidden=!(modal==='load'||modal==='cast'||modal==='end'||(modal==='guide'&&!playing))}
 $('cast').hidden=modal!=='cast';$('guide').hidden=modal!=='guide';$('ask').hidden=modal!=='ask';$('report').hidden=modal!=='report';$('panel').hidden=modal!=='panel';$('web').hidden=modal!=='web';$('case').hidden=modal!=='case';$('virus').hidden=modal!=='virus';if(modal==='case'){const y=$('case').scrollTop;caseDraw();$('case').scrollTop=y}$('end').hidden=modal!=='end';document.body.classList.toggle('play',modal===''||modal==='panel');document.body.classList.toggle('pan',modal==='panel');if(modal==='report'||modal==='end'){toastT=0;$('toast').classList.remove('on')}document.body.classList.toggle('dim',!['','panel','load','night'].includes(modal));
 if(modal==='cast'){const o=pickd==='officer';$('cast').innerHTML=`<h2>Who do you want to be?</h2><div class="faces">${['officer',...ids].map(i=>`<button id="p-${i}" data-p="${i}" aria-pressed="${pickd===i}"><img src="${face(i)}" alt="">${i==='officer'?'Officer':nm(i)}<small>${i==='officer'?'Everyone':C[i][1]}</small></button>`).join('')}</div><div class="castend"><p><b>${o?'Health officer.':C[pickd][0]+'.'}</b> ${o?'You can help every person and place. Best for a first game.':ABLE[pickd]+' Personal goal: '+GOAL[pickd][0]}</p><button class="go" id="playb">${o?'Play as officer':'Play as '+nm(pickd)}</button></div><p class="note">Magpie fever is made up, and so are its numbers. People are models from the Microsoft Rocketbox library.</p>`}
 if(modal==='ask'&&G.ask){const d=deck()[G.ask.k];$('ask').innerHTML=`<div class="askp">${[...new Set([G.ask.a,G.ask.b])].map(i=>pic(i,'big')).join('')}</div><h2>${d.q(nm(G.ask.a),nm(G.ask.b))}</h2><div class="acts">${d.o.map((o,n)=>`<button id="c-${n}" data-c="${n}">${o[0]}<small>${o[1]}</small></button>`).join('')}</div>`}
 if(modal==='report'){$('report').innerHTML=`<h2>${G.over?'The last night':'Day '+G.day}</h2><p class="note">What happened overnight</p><ul>${report&&report.length?report.map(([t,b])=>`<li class="${b?'bad':''}">${t}</li>`).join(''):'<li>A quiet night. Nothing new that you know of.</li>'}</ul><button class="go" id="wake">${G.over?'See how it ended':'Start the day'}</button>`}
 if(modal==='panel'){const y=$('panel').scrollTop;$('panel').innerHTML=panelHTML();$('panel').scrollTop=y}
 if(modal==='web')webDraw();
 if(modal==='end'){const L=ids.filter(got),w=G.over==='won',by=G.me?P(G.me).by:G.offby,x=ids.filter(i=>P(i).st==='X').length,c=[['You stayed uninfected',G.over!=='caught'],[`Every infected person sent to hospital (${L.filter(i=>safe(i)).length} of ${L.length})`,L.every(safe)],[`Every source found (${L.filter(i=>P(i).tr).length} of ${L.length})`,L.every(i=>P(i).tr)]];
  $('end').innerHTML=`<h2>${END[G.over]}</h2>${G.over==='caught'?`<p>You caught it ${by?(by[0]==='@'?'from strangers in '+pn(by.slice(1)):'from '+nm(by)):''}. ${by&&by[0]!=='@'&&seen(by)==='S'?nm(by)+' was a hidden carrier. ':''}Keep 3 steps away, stay close only briefly, and wear a mask.</p>`:''}<ul class="checks">${c.map(z=>`<li class="${z[1]?'good':'bad'}"><b>${z[1]?'✓':'✗'}</b> ${z[0]}</li>`).join('')}</ul><p>Day ${Math.min(G.day,DAYS)} of ${DAYS}. ${L.length} of 12 people caught it. ${x} died.${w&&G.me?` Personal goal: ${GOAL[G.me][1]()?'met':'not met'}.`:''}</p><p><button id="endweb">See who infected whom</button> <button class="go" id="again">Play again</button></p><div class="stories">${ids.map(i=>`<div>${pic(i)}<p>${story(i)}</p></div>`).join('')}</div>`}}
function webDraw(){const W=Math.min(innerWidth-32,980),H=Math.min(innerHeight-150,W<600?620:600),pt=W<H*1.05,r=Math.min(34,W/(pt?10.5:17),H/(pt?14:10.5)),pos=i=>{const u=C[i][5]/3,v=C[i][6]/2,x=pt?v:u,y=pt?u:v;return [r+22+x*(W-2*r-44),r+16+y*(H-2*r-60)]};let o='<defs>';ids.forEach(i=>{o+=`<clipPath id="kw${i}"><circle r="${r}"/></clipPath>`});o+='</defs>';
 G.ties.forEach((t,n)=>{if(!vis(t))return;const[x1,y1]=pos(t.a),[x2,y2]=pos(t.b),L=Math.hypot(x2-x1,y2-y1),b=(t.b==='elsie'&&t.a==='hugo'?-1.6:n%2?1:-1)*L*.1;o+=`<path d="M${x1} ${y1}Q${(x1+x2)/2+(y2-y1)*b/L} ${(y1+y2)/2-(x2-x1)*b/L} ${x2} ${y2}" fill="none" stroke="var(--${t.type})" stroke-width="${1.5+t.bond*1.1}" ${t.txt?'stroke-dasharray="9 8"':''}/>`});
 ids.forEach(i=>{const p=P(i);if(!p.by||p.by[0]==='@'||!(p.tr||G.over))return;const[x1,y1]=pos(p.by),[x2,y2]=pos(i),d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d,a=r*1.2,X=x2-ux*a,Y=y2-uy*a;o+=`<path d="M${x1+ux*a} ${y1+uy*a}L${X} ${Y}" stroke="#ff5a4d" stroke-width="4"/><path d="M${X+ux*6} ${Y+uy*6}L${X-ux*10-uy*8} ${Y-uy*10+ux*8}L${X-ux*10+uy*8} ${Y-uy*10-ux*8}Z" fill="#ff5a4d"/>`});
 ids.forEach(i=>{const[x,y]=pos(i),s=seen(i);o+=`<g class="tok" data-i="${i}" id="w-${i}" tabindex="0" role="button" aria-label="${nm(i)}, ${ST[s]}" transform="translate(${x} ${y})"><image href="${face(i)}" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" clip-path="url(#kw${i})" ${s==='X'?'opacity=".35"':''}/><circle r="${r}" fill="none" stroke="${{S:'#fff3d6',I:'#ff5a4d',H:'#ff5a4d',R:'#4fc3d4',X:'#777'}[s]}" stroke-width="4"/><text y="${r+17}" text-anchor="middle">${i===G.me?'You':nm(i)}</text></g>`});
 $('web').innerHTML=`<div class="wh"><h2>Relationships</h2><button id="webx">Close</button></div><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${o}</svg><p class="key">${Object.entries(TY).map(([k,v])=>`<span><i style="border-color:var(--${k})"></i>${v[0]}</span>`).join('')}<span>Dashed: secret</span><span>Red arrow: who infected whom</span></p>`}
let caseI=null,other=0;
const srcName=x=>x[0]==='@'?`Strangers in ${pn(x.slice(1))}`:nm(x),how=v=>v>.9?'long time together':v>.35?'some time together':v>.05?'short time together':'was there that day';
function caseDraw(){const L=cases();if(!L.includes(caseI))caseI=L.find(i=>!P(i).tr)||L[0];const i=caseI;let h=`<div class="wh"><h2>Case file</h2><button id="casex">Close</button></div><p class="note">For each case: send them to hospital, interview them, then find who they caught it from.</p>`;
 if(!L.length){$('case').innerHTML=h+'<p>No known cases yet.</p>';return}
 h+=`<div class="cases">${L.map(x=>`<button id="k-${x}" data-k="${x}" aria-pressed="${x===i}">${pic(x)}<span>${nm(x)}<small class="${safe(x)?'good':'bad'}">${P(x).st==='X'?'Died':seen(x)==='R'?'Cured':safe(x)?'In hospital':'Not in hospital'}</small><small class="${P(x).tr?'good':'bad'}">${P(x).tr?'Source found':'Source unknown'}</small></span></button>`).join('')}</div>`;
 const p=P(i),n=nm(i);h+=`<h3>${n}</h3><p>${p.st==='X'?'Has died.':seen(i)==='R'?'Cured.':symp(i)}</p>`;
 if(p.tr)h+=`<p class="good"><b>${n} caught it from ${srcName(p.by)}.</b></p>`;
 else if(!p.iv)h+=`<p><b>Next:</b> go to ${n} and choose Interview.</p>${p.st==='X'?'':`<p><button id="casefind" data-find="${i}">Show ${n} on the map</button></p>`}`;
 else{const S=sources(i);h+=`<p>${S.day!==null?`Symptoms began on day ${p.on}. Symptoms start 3 days after catching it, so ${n} caught it <b>${S.day<1?'before day 1':'on day '+S.day}</b>.`:`${n} has no symptoms, so the day is unknown. These are the people ${n} met lately.`}${S.hid?` <b>${n} also met someone they will not name.</b>`:''}</p><h3>Who gave it to ${n}?</h3><p class="note">Each check uses 1 action. You have ${G.ap}. Look for someone who was already sick, or a carrier.</p><div class="acts">`;
  let O=Object.entries(S.o).sort((a,b)=>b[1]-a[1]);if(other)ids.forEach(x=>{if(x!==i&&x!==G.me&&!S.o[x])O.push([x,0])});
  h+=O.map(([x,v])=>{const no=p.no.includes(x),k=x[0]!=='@'&&got(x)&&'IHRX'.includes(seen(x));return `<button id="s-${x.replace('@','at-')}" data-s="${x}" ${no||G.ap<1?'disabled':''}>${srcName(x)}<small>${no?'Checked: no match':G.ap<1?'No actions left':(v?how(v):'did not mention')+(k?(P(x).on?`. Sick since day ${P(x).on}`:'. Carrier'):x[0]!=='@'?'. Looks well':'')}</small></button>`}).join('')+(other?'':'<button id="s-other" data-other="1">Someone else<small>Show everyone</small></button>')+'</div>'}
 const m=p.iv?metSince(i):[];if(m.length)h+=`<h3>Who might be next?</h3><p class="note">${n} met these people while able to spread it. Test them.</p><p>${m.map(x=>`<button class="chip" data-find="${x}">${nm(x)}</button>`).join('')}</p>`;
 $('case').innerHTML=h}
let bigT=0;function big(a,b){$('big').innerHTML=`<b>${a}</b><span>${b}</span>`;$('big').classList.add('on');bigT=3.2}
let toastT=0;function toast(t){$('toast').textContent=t;$('toast').classList.add('on');toastT=3.6}
function nearPerson(){let b=null,m=4.3;ids.forEach(i=>{const a=A[i];if(a===me3||!a.shown)return;const d=Math.hypot(a.x-me3.x,a.z-me3.z);if(d<m){m=d;b=i}});return b}
window.closeTo=i=>{const a=A[i];if(!a||!me3)return false;if(P(i).st==='H'&&placeAt(me3.x,me3.z)==='hill')return true;return a.shown&&Math.hypot(a.x-me3.x,a.z-me3.z)<4.6};window.hereNow=()=>me3?placeAt(me3.x,me3.z):null;
function interact(){if(modal!==''||!playing)return;const i=nearPerson();if(i){openPanel('p',i);A[i].t=Math.max(A[i].t,6)}else{const d=placeAt(me3.x,me3.z);if(d)openPanel('d',d);else toast('Walk up to a person, or into a place.')}}
function doAct(a,i,x){const n=G.feed.length,k=ACT[a].k;if(!act(a,i,x))return;const l=G.feed[0];if(G.feed.length>n&&l)toast(l[0]);me3.H.play(a==='talk'||a==='recon'||a==='intro'?'talk':a==='event'||a==='cheer'?'wave':'talk');me3.act=2.4;
 if(k==='p'&&A[i]&&A[i].shown&&A[i]!==me3){A[i].dir=Math.atan2(me3.x-A[i].x,me3.z-A[i].z);if(G.me&&tie(G.me,i)&&closeTo(i)){const q=ctKey(G.me,i);G.ct[q]=(G.ct[q]||0)+7}}
 syncWorld();if(G.over){modal='end'}else{const nx=cases().find(x=>!safe(x));if(a==='hosp'&&focusP===i)focusP=nx||null;if(a==='trace'){caseI=i;modal='case';other=0}}render()}
const tips=()=>{if(modal!=='')return '';const L=cases(),s=L.find(i=>!safe(i)),u=L.find(i=>!P(i).tr&&!P(i).iv&&P(i).st!=='X'),v=L.find(i=>!P(i).tr&&P(i).iv);if(G.ap<=0)return 'No actions left today. Press End the day.';if(G.me&&P(G.me).q)return 'You are meant to stay home today.';if(frac()>.84)return 'It is getting dark. The day will end soon.';
 if(s){return focusP===s?`${nm(s)} is infected. Run to the yellow light and send ${nm(s)} to hospital.`:`${nm(s)} is infected and not in hospital.`}
 if(u)return `Interview ${nm(u)} to find who they met.`;if(v)return `Open the case file. Who gave it to ${nm(v)}?`;return free().length?'Someone may carry it with no symptoms. Test people who met the sick.':''};
// ---------- minimap ----------
function mini(){const c=$('mini'),g=c.getContext('2d'),w=c.width,h=c.height,sx=x=>(x+150)/310*w,sz=z=>(z+105)/210*h;g.clearRect(0,0,w,h);g.fillStyle='rgba(88,112,58,.92)';g.fillRect(0,0,w,h);g.fillStyle='#3d7f8f';g.fillRect(0,0,sx(-122),h);g.strokeStyle='#3d7f8f';g.lineWidth=7;g.beginPath();for(let z=-110;z<=110;z+=8)g.lineTo(sx(W3.riverX(z)),sz(z));g.stroke();
 RD.forEach(r=>{const a=W3.C[r[0]],b=W3.C[r[1]],s=shut(r);g.strokeStyle=s?'#ff5a4d':'#d9c08f';g.setLineDash(s?[4,4]:[]);g.lineWidth=3;g.beginPath();g.moveTo(sx(a[0]),sz(a[1]));g.lineTo(sx(b[0]),sz(b[1]));g.stroke()});g.setLineDash([]);
 g.font='800 25px Nunito,system-ui,sans-serif';g.textAlign='center';pls.forEach(d=>{const p=W3.C[d],k=known(d);g.fillStyle=k===null?'#b8a9b5':LC[lvl(k)];g.beginPath();g.arc(sx(p[0]),sz(p[1]),12,0,7);g.fill();g.strokeStyle='#fff3d6';g.lineWidth=2;g.stroke();g.lineWidth=6;g.strokeStyle='rgba(30,14,36,.85)';g.fillStyle='#fff3d6';const t=d==='hill'?'Hospital':pn(d),ty=sz(p[1])-19;g.strokeText(t,sx(p[0]),ty);g.fillText(t,sx(p[0]),ty)});
 ids.forEach(i=>{const a=A[i];if(!a.shown||a===me3)return;g.fillStyle=seen(i)==='I'?'#ff3b2f':i===focusP?'#ffe14a':'#ffffff';g.beginPath();g.arc(sx(a.x),sz(a.z),i===focusP?6:3.6,0,7);g.fill()});
 g.save();g.translate(sx(me3.x),sz(me3.z));g.rotate(Math.PI-me3.dir);g.fillStyle='#ffd24a';g.strokeStyle='#2b1436';g.lineWidth=2;g.beginPath();g.moveTo(0,-10);g.lineTo(7,8);g.lineTo(0,4);g.lineTo(-7,8);g.closePath();g.fill();g.stroke();g.restore()}
// ---------- main loop ----------
let last=0,mt=0;const F=new THREE.Vector3(),CP=new THREE.Vector3();
function frame(dt){now+=dt;const run=playing&&modal==='';if(run){clock+=dt;G.fr=frac();BOD=[...ids.map(i=>A[i]),...NB];if(me3===A.officer)BOD.push(me3);meTick(dt);ids.forEach(i=>{const a=A[i];if(a!==me3&&a.shown&&a.st==='idle'){step(a,0,0,.3)}});ids.forEach(i=>{if(A[i]!==me3)npcTick(A[i],dt)});NB.forEach(a=>nbTick(a,dt));closeness(dt);coughs(dt);if(clock>=DAYLEN)sleep();
  ids.forEach(i=>{const a=A[i];if(a===me3||!a.shown)return;const d=Math.hypot(a.x-me3.x,a.z-me3.z);if(seen(i)!=='H'&&d<7&&a.st==='idle'&&!a.partner&&a.waved!==G.day&&G.me&&tie(G.me,i)&&tie(G.me,i).bond>=3){a.waved=G.day;a.wave=2.4;a.H.play('wave');face2(a,me3);a.dir=Math.atan2(me3.x-a.x,me3.z-a.z)}})}
 if(playing&&me3){F.set(me3.x,me3.y+1.45,me3.z);const cp=Math.max(-.12,Math.min(1.1,camPitch));CP.set(F.x+Math.sin(camYaw)*Math.cos(cp)*camD,F.y+Math.sin(cp)*camD,F.z+Math.cos(camYaw)*Math.cos(cp)*camD);const gy=W3.ground(CP.x,CP.z)+.4;if(CP.y<gy)CP.y=gy;
  const cq={x:CP.x,z:CP.z};W3.push(cq,.25);CP.x=lerp(CP.x,cq.x,.8);CP.z=lerp(CP.z,cq.z,.8);CAM.position.lerp(CP,Math.min(1,dt*10));CAM.lookAt(F.x,F.y+.1,F.z)}
 else{const t=now*.05;CAM.position.set(Math.sin(t)*120,52+Math.sin(t*2)*8,Math.cos(t)*130);CAM.lookAt(0,2,0);F.set(0,0,0)}
 const all=[...ids.map(i=>A[i]),A.officer,...NB];all.forEach(a=>{if(!a.H||!a.H.group.visible)return;const d=Math.hypot(a.x-CAM.position.x,a.z-CAM.position.z);const g=a.H.group;g.position.set(a.x,a.y,a.z);g.rotation.y=a.dir;a.H.mesh.visible=d<120;a.H.mesh.castShadow=d<40;if(d<45||(Math.floor(now*20)+(a.id.length))%3===0)a.H.tick((d<45?1:3)*(modal===''||modal==='panel'?dt:dt*.6));if(a.tag){const on=playing&&d<24&&a!==me3;a.tag.s.visible=on;if(on){tagDraw(a);const k=Math.max(.55,Math.min(2.2,d/7.5));a.tag.s.scale.set(.95*k,.267*k,1);a.tag.s.position.y=(a.id==='finn'?1.66:1.98)+k*.08}}});
 const fp=focusP&&A[focusP];markM.visible=!!(playing&&fp&&fp.shown&&Math.hypot(fp.x-me3.x,fp.z-me3.z)>9);if(markM.visible){markM.position.set(fp.x,fp.y+15,fp.z);markM.material.opacity=.16+Math.sin(now*3)*.05}
 W3.tick(dt,now,playing?frac():.36,G?G.wx:'sun',F,CAM);R3.render(SC,CAM);
 if(bigT>0&&(bigT-=dt)<=0)$('big').classList.remove('on');if(toastT>0&&(toastT-=dt)<=0)$('toast').classList.remove('on');
 mt-=dt;if(mt<0&&playing){mt=.15;mini();$('clock').style.width=frac()*100+'%';$('tip').textContent=tips();const i=modal===''?nearPerson():null,d=placeAt(me3.x,me3.z);const b=$('use');b.hidden=modal!==''||(!i&&!d);b.innerHTML=i?`${pic(i)}<span>${nm(i)}<small>${lite?'Tap':'Press E'}</small></span>`:d?`<span>${pn(d)} actions<small>${lite?'Tap':'Press E'}</small></span>`:'';$('danger').style.opacity=exposeT>0&&modal===''?Math.min(.85,.25+exposeT):0;hud()}}
function loop(t){const dt=Math.min(.05,(t-last)/1000||.016);last=t;if(!window.STEP)frame(dt);requestAnimationFrame(loop)}
// ---------- input ----------
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input'))return;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)&&modal==='')e.preventDefault();keys[e.code]=1;if(e.repeat)return;if(e.code==='KeyE'){if(modal==='')interact();else closePanel()}if(e.code==='Escape'){closePanel();if(modal==='web')closeWeb();if(modal==='case'||modal==='virus'){modal=playing?'':'cast';render()}}if(e.code==='KeyC'&&playing){if(modal===''||modal==='panel')openCase();else if(modal==='case'){modal='';render()}}if(e.code==='KeyV'&&playing){if(modal===''||modal==='panel'){modal='virus';render()}else if(modal==='virus'){modal='';render()}}if(e.code==='KeyT'&&playing){if(modal==='')openWeb();else if(modal==='web')closeWeb()}if(e.code==='KeyP'&&modal==='')openPanel('t')});
addEventListener('keyup',e=>{keys[e.code]=0});addEventListener('blur',()=>{keys={}});
let drag=null;const V0=$('view');V0.addEventListener('pointerdown',e=>{if(!audio){try{audio=new (window.AudioContext||window.webkitAudioContext)()}catch(x){}}drag={id:e.pointerId,x:e.clientX,y:e.clientY,m:0};try{V0.setPointerCapture(e.pointerId)}catch(x){}});
V0.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;drag.m+=Math.abs(dx)+Math.abs(dy);camYaw-=dx*.006;camPitch=Math.max(-.12,Math.min(1.1,camPitch+dy*.004))});
V0.addEventListener('pointerup',e=>{if(drag&&drag.m<8&&playing){if(modal==='panel')closePanel();else if(modal===''){const v=new THREE.Vector3();let b=null,m=70;ids.forEach(i=>{const a=A[i];if(!a.shown||a===me3)return;v.set(a.x,a.y+1,a.z);if(v.distanceTo(CAM.position)>30)return;v.project(CAM);if(v.z>1)return;const d=Math.hypot((v.x+1)/2*innerWidth-e.clientX,(1-v.y)/2*innerHeight-e.clientY);if(d<m){m=d;b=i}});if(b)openPanel('p',b)}}drag=null});
V0.addEventListener('wheel',e=>{camD=Math.max(2.4,Math.min(11,camD+e.deltaY*.005))},{passive:true});
const J=$('joy');const jm=e=>{const r=J.getBoundingClientRect(),x=(e.clientX-r.x-r.width/2)/(r.width/2),y=(e.clientY-r.y-r.height/2)/(r.height/2),l=Math.max(1,Math.hypot(x,y));joy={x:x/l,y:y/l};$('knob').style.transform=`translate(${joy.x*36}px,${joy.y*36}px)`};
J.addEventListener('pointerdown',e=>{J.setPointerCapture(e.pointerId);jm(e)});J.addEventListener('pointermove',e=>{if(joy)jm(e)});const ju=()=>{joy=null;$('knob').style.transform=''};J.addEventListener('pointerup',ju);J.addEventListener('pointercancel',ju);
const openWeb=()=>{modal='web';render()},closeWeb=()=>{modal=G.over?'end':'';render()};
$('use').addEventListener('click',interact);const openCase=()=>{const L=cases();if(!L.includes(caseI)||P(caseI).tr&&safe(caseI))caseI=L.find(i=>!P(i).tr)||L.find(i=>!safe(i))||caseI;modal='case';other=0;render()};$('b-case').addEventListener('click',()=>{if(modal===''||modal==='panel')openCase()});$('b-virus').addEventListener('click',()=>{if(modal===''||modal==='panel'){modal='virus';render()}});$('virus').addEventListener('click',e=>{if(e.target.closest('#virusx')){modal=playing?'':'cast';render()}});
$('case').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(b.id==='casex'){modal=G.over?'end':'';render()}else if(d.k){caseI=d.k;other=0;render()}else if(d.other){other=1;render()}else if(d.find){focusP=d.find;modal='';render();toast('Follow the yellow light to '+nm(d.find)+'.')}else if(d.s){if(match(caseI,d.s)){toast(G.feed[0][0]);syncWorld();if(G.over)modal='end';render()}}});
$('next').addEventListener('click',()=>{if(modal==='panel')closePanel();sleep()});$('b-val').addEventListener('click',()=>{if(modal==='')openPanel('t');else closePanel()});$('b-web').addEventListener('click',()=>{if(modal===''||modal==='panel')openWeb()});$('b-help').addEventListener('click',()=>{if(modal===''||modal==='panel'){modal='guide';render()}});$('b-snd').addEventListener('click',()=>{muted=!muted;$('b-snd').textContent=muted?'Sound off':'Sound on'});
$('gotit').addEventListener('click',()=>{try{localStorage.setItem('tt3-mission','1')}catch(e){}modal=playing?'':'cast';render()});
$('cast').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){pickd=b.dataset.p;render();$(b.id).focus()}else if(e.target.closest('#playb'))begin(pickd==='officer'?null:pickd)});
function begin(m,seed){newGame(seed||Math.floor(Math.random()*1e9),m);G.real=1;playing=true;modal='';A.officer.H.group.visible=!m;startDay(true);focusP=ids.find(i=>seen(i)==='I'&&i!==m)||null;caseI=null;CAM.position.set(me3.x,me3.y+6,me3.z+10);render();document.activeElement&&document.activeElement.blur()}
$('ask').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){choose(+b.dataset.c);modal=G.over?'end':'';if(G.feed[0])toast(G.feed[0][0]);syncWorld();render()}});
$('report').addEventListener('click',e=>{if(e.target.closest('#wake')){modal=G.over?'end':'';focusP=ids.find(i=>seen(i)==='I'&&i!==G.me)||null;render()}});
$('end').addEventListener('click',e=>{if(e.target.closest('#endweb'))openWeb();else if(e.target.closest('#again')){playing=false;modal='cast';render()}});
$('web').addEventListener('click',e=>{if(e.target.closest('#webx'))closeWeb();else{const g=e.target.closest('[data-i]');if(g&&!G.over){openPanel('p',g.dataset.i)}}});
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,i=tab==='p'?sel:tab==='d'?place:'valley';if(b.id==='pclose')closePanel();else if(d.tab){tab=d.tab;pk=null;render()}else if(d.case){caseI=d.case;modal='case';render()}else if(d.find){focusP=focusP===d.find?null:d.find;closePanel()}else if(d.x!==undefined&&pk){const q=pk;pk=null;if(d.x)doAct(q.a,q.i,d.x);else render()}else if(d.a){const l=ACT[d.a].pick&&ACT[d.a].pick(i);if(l){pk={a:d.a,k:tab,i};render()}else doAct(d.a,i)}else if(d.i){sel=d.i;tab='p';pk=null;render()}});
addEventListener('resize',()=>{if(R3){size();if(modal==='web')webDraw()}});document.body.classList.toggle('touch',lite);if($('lang'))$('lang').onclick=()=>window.setLang&&setLang(window.LANG==='zh'?'en':'zh');
const hot=window.claude&&window.claude.hot;
const start=async d=>{try{await load()}catch(e){$('ltxt').textContent='This could not start: '+e.message+'. Try another browser.';return}
 newGame(Math.floor(Math.random()*1e9));me3=A.officer;if(d&&d.G&&d.G.h&&d.G.real){G=d.G;sel=d.sel;playing=true;modal='';startDay(true)}else{modal='guide';try{if(localStorage.getItem('tt3-mission'))modal='cast'}catch(e){}}render();window.READY=1;requestAnimationFrame(loop)};
if(hot&&hot.snapshot)hot.snapshot(()=>({G,sel}));
window.tangled={sync:()=>syncWorld(),scene:()=>SC,cases,sources,match,safe,free,risk,contact,contact0,ACT,GOAL,PL,newGame,endDay,act,can,why,choose,nurses,seen,ids,pls,tie,begin,frame,openPanel,doAct,A,NB,placeAt,get me3(){return me3},get G(){return G},get modal(){return modal},set modal(v){modal=v},get clock(){return clock},set clock(v){clock=v},get focusP(){return focusP},set cam(v){[camYaw,camPitch,camD]=v},render,wake(){modal='';render()},startDay,CAMo:()=>CAM,R:()=>R3};
if(!window.HEADLESS){if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data)}

}
