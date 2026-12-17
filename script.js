const K="flexion-game-v3",iso=d=>d.toISOString().slice(0,10),now=()=>iso(new Date());
const Q=[
{id:"vibe",e:"🎭",t:"Vibe Check",d:"Pick your mood and spin for bonus XP",xp:20},
{id:"zen",e:"🔮",t:"Zen Orb",d:"Tap at the peak of each breath",xp:15},
{id:"move",e:"⚡",t:"Move Mission",d:"20-second rep blitz",xp:25},
{id:"water",e:"💧",t:"Hydration Hero",d:"Fill the bottle in 8 taps",xp:15},
{id:"cap",e:"💌",t:"Time Capsule",d:"Write a note to future you",xp:15}];
const RANKS=["Rookie","Spark","Flamer","Blazer","Titan","Legend"],LOOT=[["🛡️","Calm Shield"],["🎩","Cool Hat"],["🕶️","Chill Shades"],["👑","Tiny Crown"],["🚀","Jetpack"],["🌈","Rainbow Aura"]];
const FACE=["","😞","😕","😐","🙂","🤩"];
const EX={
"Jumping jacks":{t:["Land softly on the balls of your feet","Reach your arms fully overhead","Keep your core tight and chest up"],h:0,
a:{h:[60,20],l:["60,30 60,70","60,38 48,55 46,72","60,38 72,55 74,72","60,70 56,95 56,115","60,70 64,95 64,115"]},
b:{h:[60,20],l:["60,30 60,70","60,38 78,22 90,8","60,38 42,22 30,8","60,70 78,92 88,114","60,70 42,92 32,114"]}},
"Squats":{t:["Feet shoulder-width apart","Push your hips back like sitting in a chair","Keep your chest up and knees over your toes"],
a:{h:[60,20],l:["60,30 60,70","60,38 98,42","60,70 60,95 60,115"]},
b:{h:[52,36],l:["50,46 38,80","50,50 88,50","38,80 70,82 64,115"]}},
"High knees":{t:["Drive each knee up to hip height","Pump your arms like you are running","Stay tall and light on your toes"],
a:{h:[60,20],l:["60,30 60,70","60,38 48,52 62,60","60,38 72,52 58,60","60,70 56,95 56,115","60,70 64,95 64,115"]},
b:{h:[60,20],l:["60,30 60,70","60,38 48,55 62,48","60,38 74,52 82,62","60,70 56,95 56,115","60,70 84,72 84,96"]}},
"Push-ups":{t:["Hands under shoulders, body in a straight line","Lower your chest toward the floor","Do not let your hips sag. Push back up."],
a:{h:[16,50],l:["24,58 100,84","24,58 24,96"]},
b:{h:[16,78],l:["24,86 100,92","24,84 40,90 26,98"]}}};
function fig(p){return`<svg viewBox="0 0 120 124" width="100%"><line x1="8" y1="117" x2="112" y2="117" stroke="#ffffff33" stroke-width="3"/><g fill="none" stroke="var(--cyan)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${p.l.map(s=>`<polyline points="${s}"/>`).join("")}</g><circle cx="${p.h[0]}" cy="${p.h[1]}" r="10" fill="var(--pink)"/></svg>`}
function guide(n){const e=EX[n];return`<div class="row" style="justify-content:center;gap:14px;text-align:center"><div><div class="pose">${fig(e.a)}</div><b>1 · Start</b></div><div style="align-self:center;font-size:28px">➜</div><div><div class="pose">${fig(e.b)}</div><b>2 · Move</b></div></div><ul class="tips">${e.t.map(x=>`<li>✅ ${x}</li>`).join("")}</ul>`}
function dailyEx(){const p=phys(Math.min(S.prog.day,40));return p.k?p.n:Object.keys(EX)[Math.floor(Date.now()/864e5)%4]}
function daily(){const n=dailyEx(),d=done("move");return`<div class="card" style="border-color:var(--gold);text-align:center"><span class="chip" style="background:var(--gold);color:#3a2a00">⭐ DAILY CHALLENGE · +10 bonus XP</span><h2 style="margin-top:10px">${n}</h2>${guide(n)}<button class="btn g" ${d?"disabled":""} onclick="G.mx='${n}';go('play')">${d?"Challenge cleared ✓":"Accept challenge"}</button></div>`}
function seed(){const h=[],xs=[0,0,0,0,0,0],ms=[null,null,null,null,null,null];
for(let i=6;i>=1;i--){const d=new Date();d.setDate(d.getDate()-i);h.push({d:iso(d),xp:xs[6-i],mood:ms[6-i]})}
return{name:"",xp:0,longest:0,hist:h,today:{d:now(),xp:0,mood:null,done:[],water:0,chest:false},checkins:[],journal:[],loot:[],prog:{day:1,cycle:1}}}
let S,view="home",G={};
try{S=cleanSave(JSON.parse(localStorage.getItem(K)))}catch(e){}
if(!S)S=seed();
if(S.today.d!==now()){if(S.today.pe&&S.today.pp&&S.prog.day<=40)S.prog.day++;S.hist.push({d:S.today.d,xp:S.today.xp,mood:S.today.mood});S.hist=S.hist.slice(-13);S.today={d:now(),xp:0,mood:null,done:[],water:0,chest:false}}
const save=()=>{try{S.saved=Date.now();localStorage.setItem(K,JSON.stringify(S));return true}catch(e){return false}};
addEventListener("pagehide",()=>{save()});
const lvl=()=>Math.floor(S.xp/100)+1,rank=()=>RANKS[Math.min(lvl()-1,5)];
const pet=()=>{const l=lvl();return l<2?"🥚":l<3?"🐣":l<5?"🐥":l<8?"🦊":"🐉"};
function streak(){let n=S.today.xp>0?1:0;for(let i=S.hist.length-1;i>=0;i--){if(S.hist[i].xp>0)n++;else break}return n}
const mult=()=>1+Math.min(streak(),5)*.1;
const $=id=>document.getElementById(id);
function toast(t){const e=$("toast");e.textContent=t;e.className="show";setTimeout(()=>e.className="",2300)}
function burst(){const c=$("fx"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
const cols=["#ff5fa2","#5ef2ff","#b6ff5e","#ffd23f"],p=Array.from({length:90},()=>({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:Math.random()*-14-3,c:cols[Math.random()*4|0],s:5+Math.random()*6}));
let f=0;(function a(){x.clearRect(0,0,c.width,c.height);p.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.4;x.fillStyle=q.c;x.fillRect(q.x,q.y,q.s,q.s)});if(++f<80)requestAnimationFrame(a);else x.clearRect(0,0,c.width,c.height)})()}
function gain(n){const b=lvl(),g=Math.round(n*mult());S.xp+=g;S.today.xp+=g;S.longest=Math.max(S.longest,streak());save();
if(lvl()>b){$("ov").innerHTML=`<div class="pop"><div style="font-size:80px">${pet()}</div><h2 style="font-size:38px;color:var(--gold)">LEVEL ${lvl()}!</h2><p>You are now a ${rank()}</p><button class="btn l" onclick="$('ov').className=''">Let’s go!</button></div>`;$("ov").className="show"}
burst();return g}
function fin(id,base,msg){if(S.today.done.includes(id))return;S.today.done.push(id);const g=gain(base);toast("+"+g+" XP "+(msg||"")+(mult()>1?" (x"+mult().toFixed(1)+" streak boost)":""));render()}
function go(v){view=v;render()}
const done=id=>S.today.done.includes(id);
function homeV(){const p=S.xp%100,left=Q.filter(q=>!done(q.id)).length;
return`<div class="top"><span class="logo">FLEXION</span><span><span class="chip">🔥 ${streak()}</span><span class="chip">⭐ ${S.xp}</span></span></div>
<div class="card hero"><div class="ring" style="--p:${p}"><div class="pet">${pet()}</div></div><div><h2>${S.name} · Lv ${lvl()}</h2><div style="color:var(--gold);font-weight:700">${rank()}</div><span class="chip" style="margin:6px 0 0">x${mult().toFixed(1)} XP boost</span><p style="margin:6px 0 0;color:var(--mute)">${left?left+" quests left today. Feed Flexy some XP!":"Flexy is stuffed and happy! 🎉"}</p></div></div>
${journey()}<div class="card"><h2>Today’s Quests</h2><div style="height:10px"></div>${Q.map(q=>`<div class="q ${done(q.id)?"ok":""}"><span class="e">${q.e}</span><div class="g"><b>${q.t}</b><small>${q.d}</small></div>${done(q.id)?'<span class="chip">✓ Cleared</span>':`<button class="btn c" onclick="go('play')">+${q.xp}</button>`}</div>`).join("")}</div>
<div class="card" style="text-align:center"><div style="font-size:54px">${S.today.chest?"🔓":"🎁"}</div><h2>Mega Chest</h2><div class="bar" style="margin:10px 0"><i style="width:${S.today.done.length/Q.length*100}%"></i></div><small>${S.today.done.length}/${Q.length} quests cleared</small><br><br>
<button class="btn g" ${S.today.done.length<Q.length||S.today.chest?"disabled":""} onclick="chest()">${S.today.chest?"Opened today":"Open chest"}</button>
<div style="margin-top:10px;font-size:28px">${S.loot.map(l=>l[0]).join(" ")}</div></div>`}
function chest(){const l=LOOT[Math.random()*6|0],b=30+(Math.random()*50|0);S.today.chest=true;if(!S.loot.some(x=>x[0]===l[0]))S.loot.push(l);gain(b);toast("You found "+l[0]+" "+l[1]+" and "+b+" XP!");render()}
function playV(){return`<div class="top"><span class="logo">ARCADE</span><span class="chip">x${mult().toFixed(1)} boost</span></div>
${vibe()}${zen()}${move()}${water()}${cap()}`}
function head(q){const x=Q.find(a=>a.id===q);return`<h2>${x.e} ${x.t}</h2><div style="color:var(--mute)">${x.d} · +${x.xp} XP</div>`}
function vibe(){if(done("vibe"))return`<div class="card q ok">${head("vibe")}<span class="chip">✓</span></div>`;
return`<div class="card">${head("vibe")}<b>Mood</b><div class="row">${[1,2,3,4,5].map(i=>`<button class="pick ${G.vm===i?"on":""}" onclick="G.vm=${i};render()">${FACE[i]}</button>`).join("")}</div>
<b>Energy</b><div class="row">${[1,2,3,4,5].map(i=>`<button class="pick ${G.ve===i?"on":""}" onclick="G.ve=${i};render()">${"⚡".repeat(i)}</button>`).join("")}</div>
<b>Movement today</b><div class="row">${["None","Walk","Workout","Sport"].map(a=>`<button class="pick t ${G.va===a?"on":""}" onclick="G.va='${a}';render()">${a}</button>`).join("")}</div>
<input placeholder="One-line reflection…" maxlength="120" value="${(G.vr||"").replace(/"/g,"")}" oninput="G.vr=this.value"><br><br>
<button class="btn" onclick="vSave()">🎰 Save and spin</button></div>`}
function vSave(){if(!G.vm||!G.ve){toast("Pick a mood and energy first");return}
const b=[0,5,5,10,15,25][Math.random()*6|0];S.checkins.unshift({d:now(),mood:G.vm,energy:G.ve,act:G.va||"None",ref:G.vr||""});S.today.mood=G.vm;G={};fin("vibe",20+b,b?"(lucky spin +"+b+")":"")}
function zen(){if(done("zen"))return`<div class="card q ok">${head("zen")}<span class="chip">✓</span></div>`;
return`<div class="card" style="text-align:center">${head("zen")}<div class="orb" id="zo"><span id="zt">Ready?</span></div><div id="zs" style="margin-bottom:8px">Tap when the orb is biggest. 5 breaths.</div><button class="btn c" id="zb" onclick="zStart()">Start</button></div>`}
function zStart(){const o=$("zo"),b=$("zb");let t=0,n=0,s=0;b.textContent="TAP at the peak!";b.onclick=tap;
const iv=setInterval(()=>{t+=.06;const sc=.65+.35*(Math.sin(t)+1)/2;o.style.transform="scale("+sc+")";$("zt").textContent=Math.cos(t)>0?"In":"Out";G.sc=sc},40);
function tap(){const r=G.sc>.96?["Perfect! ✨",3]:G.sc>.85?["Nice 👍",2]:["Keep breathing",0];s+=r[1];n++;$("zs").textContent=r[0]+" ("+n+"/5) · "+s+" pts";
if(n>=5){clearInterval(iv);setTimeout(()=>fin("zen",15+s,"("+s+" breath pts)"),500)}}}
function move(){if(done("move"))return`<div class="card q ok">${head("move")}<span class="chip">✓</span></div>`;
return`<div class="card" style="text-align:center">${head("move")}<div class="row" style="justify-content:center">${Object.keys(EX).map(a=>`<button class="pick t ${G.mx===a?"on":""}" onclick="G.mx='${a}';render()">${a}</button>`).join("")}</div>
${G.mx?guide(G.mx):""}<div style="font-size:54px;font-weight:800" id="mt">20</div><div>Reps: <b id="mr">0</b> (bonus XP per rep, max 15)</div><br>
<button class="btn l" id="mb" onclick="mStart()">GO!</button></div>`}
function mStart(){if(!G.mx){toast("Choose an exercise first");return}let t=20,r=0;const b=$("mb");b.textContent="💥 TAP each rep";b.onclick=()=>{r++;$("mr").textContent=r};
const iv=setInterval(()=>{t--;$("mt").textContent=t;if(t<=0){clearInterval(iv);const db=G.mx===dailyEx()?10:0;G.mx=null;fin("move",25+Math.min(15,r)+db,"("+r+" reps"+(db?" + daily bonus":"")+")")}},1000)}
function water(){if(done("water"))return`<div class="card q ok">${head("water")}<span class="chip">✓</span></div>`;const w=S.today.water,h=w/8*110;
return`<div class="card" style="text-align:center">${head("water")}<svg class="bottle" width="110" height="170" viewBox="0 0 110 170" onclick="sip()"><rect x="38" y="4" width="34" height="14" rx="4" fill="var(--pink)"/><path d="M30 18h50l14 20v110a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12V38z" fill="#0005" stroke="var(--cyan)" stroke-width="4"/><clipPath id="cp"><path d="M30 18h50l14 20v110a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12V38z"/></clipPath><rect x="0" y="${158-h}" width="110" height="${h}" fill="var(--cyan)" clip-path="url(#cp)"/></svg><b style="font-size:24px">${w}/8</b><br><button class="btn c" onclick="sip()">💧 Tap to drink</button></div>`}
function sip(){S.today.water++;save();S.today.water>=8?fin("water",15,"Hydrated!"):render()}
function cap(){if(done("cap"))return`<div class="card q ok">${head("cap")}<span class="chip">✓</span></div>`;
return`<div class="card">${head("cap")}<textarea id="ct" rows="3" maxlength="400" placeholder="Dear future me… (longer notes = bonus XP)"></textarea><br><br><button class="btn" onclick="cSave()">Seal capsule 💌</button></div>`}
function cSave(){const v=$("ct").value.trim();if(!v){toast("Write something first");return}S.journal.unshift({d:now(),t:v});fin("cap",15+Math.min(10,v.length/20|0),"")}
const BOTS=[["Maya","🦄",1450,240],["Jaden","🐺",1210,310],["Zoe","🦋",980,120],["Liam","🐼",760,200],["Ava","🐸",640,90],["Noah","🦖",520,150],["Mia","🐙",410,60],["Ethan","🦉",300,40]],MED=["🥇","🥈","🥉"];
function rankV(){const wk=G.lb==="week",me=wk?S.hist.slice(-6).reduce((a,x)=>a+x.xp,0)+S.today.xp:S.xp;
const L=[...BOTS.map(b=>({n:b[0],e:b[1],p:wk?b[3]:b[2]})),{n:S.name,e:pet(),p:me,me:1}].sort((a,b)=>b.p-a.p),i=L.findIndex(x=>x.me),nx=L[i-1];
const pod=[1,0,2].map(k=>{const x=L[k];return`<div style="text-align:center;flex:1"><div style="font-size:${k?34:44}px">${x.e}</div><b>${x.n}</b><div style="color:var(--gold)">${x.p} XP</div><div style="height:${k?50:70}px;background:${k?"var(--card2)":"var(--pink)"};border-radius:12px 12px 0 0;margin-top:6px;font-size:28px;padding-top:6px;text-align:center">${MED[k]}</div></div>`}).join("");
return`<div class="top"><span class="logo">LEADERBOARD</span><span class="chip">#${i+1}</span></div>
<div class="row" style="justify-content:center"><button class="pick t ${wk?"":"on"}" onclick="G.lb='all';render()">All-time</button><button class="pick t ${wk?"on":""}" onclick="G.lb='week';render()">This week</button></div>
<div class="card"><div style="display:flex;gap:8px;align-items:flex-end">${pod}</div></div>
<div class="card"><div style="margin-bottom:10px;color:var(--cyan);font-weight:700">${nx?"You’re #"+(i+1)+". Earn "+(nx.p-me+1)+" XP to pass "+nx.n+"!":"You’re #1! Defend your crown 👑"}</div>${L.map((x,j)=>`<div class="q" style="${x.me?"border:2px solid var(--cyan);background:#1d4b55":""}"><b style="width:30px">${j<3?MED[j]:j+1}</b><span class="e">${x.e}</span><div class="g"><b>${x.n}${x.me?" (you)":""}</b></div><span class="chip">${x.p} XP</span></div>`).join("")}</div>`}
function statsV(){const all=[...S.hist.slice(-6),{d:S.today.d,xp:S.today.xp,mood:S.today.mood}],mx=Math.max(50,...all.map(x=>x.xp));
const bars=all.map((x,i)=>{const h=x.xp/mx*110;return`<rect x="${i*50+10}" y="${130-h}" width="32" height="${h}" rx="8" fill="${x.xp?"var(--pink)":"#ffffff22"}"/><text x="${i*50+26}" y="${124-h}" font-size="11" text-anchor="middle" fill="#fff">${x.xp}</text><text x="${i*50+26}" y="165" font-size="11" text-anchor="middle" fill="#c3a6c0">${x.d.slice(5)}</text><text x="${i*50+26}" y="150" font-size="15" text-anchor="middle">${FACE[x.mood||0]||"·"}</text>`}).join("");
const B=[[S.xp>=100,"⭐","Century"],[streak()>=3,"🔥","On Fire"],[lvl()>=5,"👑","Level 5"],[S.checkins.length>0,"🎭","Vibe Checked"],[S.today.water>=8,"💧","Hydrated"],[S.loot.length>0,"🎁","Looter"],[S.today.done.length===5,"🏆","Perfect Day"],[S.longest>=7,"☄️","7-Day Streak"]];
return`<div class="top"><span class="logo">STATS</span><span class="chip">Lv ${lvl()} ${rank()}</span></div>
<div class="card wrap"><h2>XP + mood, last 7 days</h2><svg viewBox="0 0 350 172" width="100%" style="min-width:330px">${bars}</svg></div>
<div class="card"><h2>Badges</h2><div style="height:10px"></div><div class="bd">${B.map(b=>`<div class="${b[0]?"":"lock"}"><b>${b[1]}</b>${b[2]}</div>`).join("")}</div></div>`}
function coachV(){const c=S.checkins[0],t=[];
if(!c)t.push("Play Vibe Check so I can tailor tips for you.");else{if(c.mood<=2)t.push("Rough mood? Try Zen Orb, then a short walk. Easy wins count.");if(c.energy<=2)t.push("Low energy? Drink water and do just one quest.");if(c.mood>=4)t.push("You’re glowing! Smash a Move Mission while it lasts.")}
if(S.today.water<4)t.push("Flexy is thirsty. Hydration Hero takes 8 taps.");if(streak()>=3)t.push("🔥 "+streak()+"-day streak! Keep your x"+mult().toFixed(1)+" boost alive.");t.push("Tiny quests, big streaks. Clear one more today.");
return`<div class="top"><span class="logo">COACH</span></div><div class="card">${t.map(x=>`<div class="q"><span class="e">💬</span><div class="g">${x}</div></div>`).join("")}<small style="color:var(--mute)">Flexion gives wellness tips only. It doesn’t replace professional medical advice.</small></div>${saveCard()}`}
function cleanSave(o){
if(!(o&&typeof o==="object"&&o.today&&Array.isArray(o.hist)&&Array.isArray(o.checkins)&&Array.isArray(o.journal)&&Array.isArray(o.loot)))return null;
const n=v=>Math.max(0,Math.floor(+v)||0),m=v=>[1,2,3,4,5].includes(v)?v:null,d=v=>String(v).slice(0,10);
return{name:String(o.name||"").replace(/[<>&"]/g,"").slice(0,16),xp:n(o.xp),longest:n(o.longest),
hist:o.hist.slice(-13).map(x=>({d:d(x.d),xp:n(x.xp),mood:m(x.mood)})),
today:{d:d(o.today.d),xp:n(o.today.xp),mood:m(o.today.mood),done:(o.today.done||[]).filter(i=>Q.some(q=>q.id===i)),water:Math.min(8,n(o.today.water)),chest:!!o.today.chest,pe:!!o.today.pe,pp:!!o.today.pp},
checkins:o.checkins.slice(0,50).map(c=>({d:d(c.d),mood:m(c.mood),energy:m(c.energy),act:String(c.act||"").slice(0,20),ref:String(c.ref||"").slice(0,120)})),
journal:o.journal.slice(0,50).map(j=>({d:d(j.d),t:String(j.t||"").slice(0,400)})),
loot:o.loot.map(l=>LOOT.find(x=>x[0]===l[0])).filter(Boolean),prog:{day:Math.min(41,n(o.prog&&o.prog.day)||1),cycle:n(o.prog&&o.prog.cycle)||1},saved:Date.now()}}
function saveNow(){toast(save()?"Game saved 💾":"Couldn’t save. Is browser storage blocked?");render()}
function exportSave(){const b=new Blob([JSON.stringify(S,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="flexion-save-"+now()+".json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);toast("Save file downloaded")}
function importSave(e){const f=e.target.files[0];if(!f)return;if(f.size>1e6){toast("That file is too big");return}
const r=new FileReader();r.onload=()=>{try{const o=cleanSave(JSON.parse(r.result));if(!o)throw 0;S=o;save();toast("Save loaded! Reloading…");setTimeout(()=>location.reload(),700)}catch(x){toast("That isn’t a valid Flexion save")}};r.readAsText(f)}
function saveCard(){return`<div class="card"><h2>💾 Save Data</h2><p style="color:var(--mute);margin:4px 0 12px">Progress autosaves in this browser after every action. Last saved: ${new Date(S.saved||Date.now()).toLocaleString()}</p><div class="row"><button class="btn l" onclick="saveNow()">Save now</button><button class="btn c" onclick="exportSave()">Download save file</button><button class="btn g" onclick="$('sf').click()">Load save file</button></div><input type="file" id="sf" accept=".json,application/json" hidden onchange="importSave(event)"><button class="btn" style="margin-top:8px;background:#4a3a48;border-color:#2e222c;color:#ddd" onclick="resetApp()">Reset my progress</button></div>`}
const EMO=[
"Box breathing|Breathe in for 4, hold 4, out for 4, hold 4. Repeat 5 times.",
"Name it|Write down how you feel right now in three words.",
"5-4-3-2-1 grounding|Notice 5 things you see, 4 you hear, 3 you can touch, 2 you smell and 1 you taste.",
"Body scan|Lie down and relax each body part from head to toes for 3 minutes.",
"Brain dump|Write every thought on your mind for 3 minutes. No filter.",
"Calm place|Close your eyes and picture your calmest place in detail for 2 minutes.",
"Slow sip|Drink a glass of water slowly. Notice only the feeling. No phone.",
"Three good things|Write 3 things that went well today.",
"Thank someone|Send a thank-you message to someone who helped you.",
"Happy memory|Write about a happy memory with as much detail as you can.",
"Little joys|List 5 small things that make you smile.",
"Thank your body|Name 3 things your body let you do today.",
"Gratitude walk|On a short walk, spot 5 good things around you.",
"Thank-you letter|Write a thank-you note to someone. You don’t have to send it.",
"Kind words|Say something kind to yourself out loud.",
"Friend voice|Write what you’d tell a friend with your problem. Now tell yourself.",
"Strength list|Write 5 things you are good at.",
"Mistake teacher|Write one mistake and one thing it taught you.",
"Compliment jar|Write 3 genuine compliments for yourself.",
"Self-care plan|Choose one kind thing to do for yourself tonight.",
"Proud list|Write 3 things you’re proud of this week.",
"Single-task|Do one task for 10 minutes with zero distractions.",
"Mindful snack|Eat a snack slowly. Notice taste, smell and texture.",
"Phone-free break|Spend 15 minutes without your phone.",
"Breath counting|Count 10 breaths. Restart whenever your mind wanders.",
"Sound map|Sit quietly for 2 minutes and list every sound you hear.",
"Worry sort|Write your worries down. Circle the ones you can act on.",
"First tiny step|Pick a goal and write the smallest possible first step.",
"Kind act|Do one small kind thing for someone.",
"Check in|Message a friend or family member to see how they are.",
"Deep listening|Have a chat where you only listen. No interrupting.",
"Give a compliment|Tell someone something you genuinely appreciate about them.",
"Share a win|Tell someone about something good that happened to you.",
"Ask for help|Think of something you need help with and ask someone, or write who you would ask.",
"Support team|Write the names of 3 people who support you and why.",
"Look back|Write how you felt on day 1 compared with today.",
"Your growth|List 3 ways you’ve grown over these weeks.",
"Next goals|Write 3 goals for your next 40 days.",
"Letter to day-1 you|Write advice to yourself from 5 weeks ago.",
"Celebrate|Plan something fun to celebrate finishing. Write down what it is."];
const MV=[
{n:"Jumping jacks",k:1,u:"r"},{n:"Squats",k:1,u:"r"},{n:"High knees",k:1,u:"s"},{n:"Push-ups",k:1,u:"r"},
{n:"Brisk walk",u:"m",t:["Walk fast enough to feel warm","Stand tall and swing your arms","Wear comfy shoes"]},
{n:"Lunges",u:"r",t:["Step forward and lower until both knees bend","Keep your front knee over your ankle","Push back up and switch legs"]},
{n:"Plank",u:"s",t:["Elbows under shoulders, body in a straight line","Squeeze your belly and glutes","Breathe. Drop to your knees if you need to"]},
{n:"Stretch flow",u:"s",t:["Reach up, then fold forward slowly","Hold each stretch. No bouncing","Never stretch into pain"]}];
function phys(d){
if(d===40)return{n:"Victory circuit",d:"3 rounds: 10 squats, 10 jumping jacks, 20-second plank",t:["Go at your own pace","You earned this","Finish with a big stretch"]};
if(d%7===0)return{n:"Easy walk and stretch",d:"15 relaxed minutes. Active recovery day.",t:["Keep it gentle","Breathe deeply","Rest is part of training"]};
const m=MV[(d-1)%8],t=(d-1)/10|0,a=Math.min(2+t,4);
const dd=m.u==="r"?a+" sets of "+(8+t*3)+" reps":m.u==="s"?a+" rounds of "+(20+t*7)+" seconds":(10+t*5)+" minutes";
return{n:m.n,d:dd,k:m.k?m.n:null,t:m.t}}
function journey(){const p=S.prog;
if(p.day>40)return`<div class="card" style="text-align:center;border-color:var(--gold)"><div style="font-size:60px">🏆</div><h2>40-day journey complete!</h2><p style="color:var(--mute)">Cycle ${p.cycle} cleared. Ready for another round?</p><button class="btn g" onclick="newCycle()">Start cycle ${p.cycle+1}</button></div>`;
const d=p.day,e=EMO[d-1].split("|"),f=phys(d),de=S.today.pe,dp=S.today.pp;
const map=Array.from({length:40},(_,i)=>`<span style="width:12px;height:12px;border-radius:4px;background:${i<d-1?"var(--lime)":i===d-1?"var(--pink)":"#ffffff22"}"></span>`).join("");
return`<div class="card" style="border-color:var(--gold)"><span class="chip" style="background:var(--gold);color:#3a2a00;margin:0">🗓️ DAY ${d} / 40 · Cycle ${p.cycle}</span>
<div style="display:flex;gap:3px;flex-wrap:wrap;margin:12px 0">${map}</div>
<div class="q" style="display:block"><b>🧠 Emotional: ${e[0]}</b><p style="margin:4px 0 10px">${e[1]}</p><button class="btn l" ${de?"disabled":""} onclick="pdone('pe')">${de?"Done ✓":"I did it! +25 XP"}</button></div>
<div class="q" style="display:block"><b>💪 Physical: ${f.n}</b><p style="margin:4px 0">${f.d}</p>${f.k?guide(f.k):`<ul class="tips">${f.t.map(x=>`<li>✅ ${x}</li>`).join("")}</ul>`}<div style="text-align:center"><button class="btn c" ${dp?"disabled":""} onclick="pdone('pp')">${dp?"Done ✓":"I did it! +25 XP"}</button></div></div>
<small style="color:var(--mute)">${de&&dp?(d===40?"Final day cleared! Come back tomorrow for your trophy 🏆":"Day "+d+" complete! Come back tomorrow for Day "+(d+1)+"."):"Finish both to unlock tomorrow’s day. Go at your own pace and stop if something hurts."}</small></div>`}
function pdone(k){if(S.today[k])return;S.today[k]=true;const g=gain(25);toast("+"+g+" XP "+(S.today.pe&&S.today.pp?"Day complete! 🎉":""));render()}
function newCycle(){S.prog={day:1,cycle:S.prog.cycle+1};save();render()}
function welcomeV(){return`<div class="card" style="text-align:center;margin-top:8vh"><div class="pet" style="margin:0 auto 12px">🥚</div><div class="logo">FLEXION</div><h2>Level up your life</h2><p style="color:var(--mute)">Play daily quests, evolve your pet and climb the leaderboard.</p><input id="nm" maxlength="16" placeholder="Pick your player name" style="margin-bottom:14px"><button class="btn" onclick="startApp()">Start my journey 🚀</button></div>`}
function startApp(){const v=$("nm").value.trim().replace(/[<>&"]/g,"");if(!v){toast("Enter a name first");return}S.name=v;save();render()}
function resetApp(){if(!confirm("Delete all your progress? This can’t be undone."))return;try{localStorage.removeItem(K)}catch(e){}location.reload()}
function render(){if(!S.name){$("nav").innerHTML="";$("m").innerHTML=welcomeV();return}const N=[["home","🏠","Home"],["play","🎮","Arcade"],["rank","🏆","Ranks"],["stats","📊","Stats"],["coach","💬","Coach"]];
$("nav").innerHTML=N.map(n=>`<button class="${view===n[0]?"on":""}" onclick="go('${n[0]}')"><b>${n[1]}</b>${n[2]}</button>`).join("");
$("m").innerHTML={home:homeV,play:playV,rank:rankV,stats:statsV,coach:coachV}[view]();save()}
render();
