/* The Frequency Test. Everything saves on this device. */
(function(){
"use strict";

/* ---------- storage ---------- */
var KEY="jmfreq:v1", mem=null;
function blank(){return {test:{answers:{},pos:0,started:false},results:[],days:{},weeks:{},beliefs:[],coin:{},weather:{},card:{front:"",when:""},settings:{remind:false,cur:"£"}};}
function load(){
  if(mem) return mem;
  var d=null;
  try{ d=JSON.parse(localStorage.getItem(KEY)||"null"); }catch(e){}
  var b=blank(); d=d||{};
  for(var k in b){ if(d[k]===undefined) d[k]=b[k]; }
  mem=d; return d;
}
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
var S=load();

/* ---------- helpers ---------- */
var $=function(s,r){return (r||document).querySelector(s);};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function yt(v,t){return "https://www.youtube.com/watch?v="+v+(t?"&t="+t+"s":"");}
function mmss(t){t=t||0;var h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s).padStart(2,"0");}
function jq(q,v,t,cls){return '<a class="jq '+(cls||"")+'" href="'+yt(v,t)+'" target="_blank" rel="noopener"><q>'+esc(q)+'</q><br><span class="src">Joel McCleoud · '+mmss(t)+'</span></a>';}
function pad(n){return String(n).padStart(2,"0");}
function ymd(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());}
function today(){return ymd(new Date());}
function parseD(s){var p=s.split("-");return new Date(+p[0],+p[1]-1,+p[2]);}
function addDays(s,n){var d=parseD(s);d.setDate(d.getDate()+n);return ymd(d);}
function nice(s){var d=parseD(s);return d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});}
function short(s){var d=parseD(s);return d.toLocaleDateString("en-GB",{day:"numeric",month:"short"});}
function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove("show");},2400);}
function uid(){return Math.random().toString(36).slice(2,9);}
function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function byV(v){for(var i=0;i<JM.test.length;i++) if(JM.test[i].v===v) return JM.test[i];}
function areaById(id){for(var i=0;i<JM.areas.length;i++) if(JM.areas[i].id===id) return JM.areas[i];}
function stationFor(score){var st=JM.stations[0];JM.stations.forEach(function(s){if(score>=s.min) st=s;});return st;}
function colorFor(v){return v<55?"var(--low)":v<70?"var(--mid)":"var(--good)";}

/* ---------- the radio dial ---------- */
var F0=87.5,F1=108;
function fx(f){return 40+(f-F0)/(F1-F0)*920;}
function scoreFreq(sc){
  /* each station owns its band of scores, and the needle sits nearest the station you're on */
  sc=clamp(sc,0,100);
  var pts=[[0,87.8]];
  JM.stations.forEach(function(s,i){var nx=JM.stations[i+1]?JM.stations[i+1].min:100;pts.push([(s.min+nx)/2,+s.freq]);});
  pts.push([100,107.7]);
  for(var i=1;i<pts.length;i++){ if(sc<=pts[i][0]){var a=pts[i-1],c=pts[i];return a[1]+(sc-a[0])/(c[0]-a[0]||1)*(c[1]-a[1]);} }
  return 107.7;
}
function dialSVG(){
  var g='';
  for(var f=88;f<=108.001;f+=0.5){
    var x=fx(f).toFixed(1), whole=Math.abs(f-Math.round(f))<.01, lab=whole&&Math.round(f)%2===0;
    g+='<line x1="'+x+'" x2="'+x+'" y1="'+(lab?78:whole?86:92)+'" y2="104" stroke="#6b5a44" stroke-width="'+(lab?2.4:1.4)+'"/>';
    if(lab) g+='<text x="'+x+'" y="124" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="17" fill="#6b5a44">'+Math.round(f)+'</text>';
  }
  JM.stations.forEach(function(s,i){
    var x=fx(+s.freq);
    g+='<circle cx="'+x+'" cy="62" r="5" fill="'+(i<2?"#D9534F":i<3?"#D48F33":"#2E9B5F")+'"/>';
    var anc=i===0?"start":i===JM.stations.length-1?"end":"middle", tx=i===0?x-14:i===JM.stations.length-1?x+18:x;
    g+='<text class="stn" x="'+tx+'" y="'+(i%2?24:44)+'" text-anchor="'+anc+'" font-family="Montserrat,sans-serif" font-weight="800" font-size="15" letter-spacing=".5" fill="#3b2f22">'+esc(s.name.toUpperCase())+'</text>';
  });
  return '<svg viewBox="0 0 1000 132">'+g+'</svg>';
}
function radio(id,label){
  return '<div class="radio" id="'+id+'"><div class="radio-top"><span>JM · <b>'+esc(label)+'</b></span><span>FM · AM</span></div>'+
    '<div class="dial">'+dialSVG()+'<div class="needle" style="left:4%"></div></div>'+
    '<div class="radio-read"><div class="lcd">--.-</div><div class="station-name">Tuning…</div><div class="knobs"><span class="knob"></span><span class="knob"></span></div></div></div>';
}
function setRadio(el,score,name,freq){
  if(!el) return;
  var f=freq!=null?freq:scoreFreq(score);
  $(".needle",el).style.left=(fx(f)/10)+"%";
  $(".lcd",el).textContent=f.toFixed(1);
  $(".station-name",el).textContent=name;
}

/* ---------- icons ---------- */
var IC={
 test:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M7 3l5 4 5-4M7 13h4M15 12v3"/></svg>',
 daily:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 14l2.5 2.5L16 12"/></svg>',
 card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h12M6 14h8"/></svg>',
 paradigm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>',
 coin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.6-.6-3-1.6M12 6v2M12 16v2"/></svg>',
 weather:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M1 8h1.5M3 3l1 1M13 3l-1 1"/><path d="M8 20h10a4 4 0 0 0 0-8 5 5 0 0 0-9.5 1A3.5 3.5 0 0 0 8 20z"/></svg>',
 weekly:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 20h18M6 16l4-5 4 3 5-7"/></svg>',
 progress:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v9l6 3"/><circle cx="12" cy="12" r="9"/></svg>'
};

/* ---------- scoring ---------- */
function itemVal(it,x){return it.d===1?(x-1)/9:(10-x)/9;}
function score(answers){
  var areas={}, all=[], items=[];
  JM.test.forEach(function(it,i){
    var x=answers[i]; if(x==null) return;
    var v=itemVal(it,x);
    (areas[it.a]=areas[it.a]||[]).push(v); all.push(v); items.push({i:i,v:v,x:x});
  });
  var avg=function(a){return a.length?a.reduce(function(p,c){return p+c;},0)/a.length:0;};
  var out={total:Math.round(avg(all)*100),areas:{},low:items.sort(function(a,b){return a.v-b.v;}).slice(0,3)};
  JM.areas.forEach(function(a){out.areas[a.id]=Math.round(avg(areas[a.id]||[])*100);});
  return out;
}
var ORDER=(function(){var a=[],b=[];JM.test.forEach(function(it,i){(it.d===1?a:b).push(i);});return a.concat(b);})();
var SEC1=ORDER.filter(function(i){return JM.test[i].d===1;}).length;

/* ---------- router ---------- */
var app=$("#app"), timers=[];
function clearTimers(){timers.forEach(function(t){clearInterval(t);clearTimeout(t);});timers=[];}
function route(){
  clearTimers();
  var h=(location.hash||"#/").slice(2).split("/"), r=h[0]||"home", arg=h[1];
  $$(".tab").forEach(function(t){t.classList.toggle("on",t.dataset.r===r||(r==="result"&&t.dataset.r==="test"));});
  var V={home:vHome,test:vTest,result:vResult,daily:vDaily,card:vCard,paradigm:vParadigm,coin:vCoin,weather:vWeather,weekly:vWeekly,progress:vProgress}[r]||vHome;
  V(arg);
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);

function phead(eb,h,p){return '<section class="phead"><div class="wrap"><span class="eyebrow">'+eb+'</span><h1>'+h+'</h1>'+(p?'<p>'+p+'</p>':'')+'</div></section>';}

/* ================= HOME ================= */
function vHome(){
  var last=S.results[S.results.length-1];
  var tools=[
    ["daily","Daily Check","Goal card, alarms, recording, gratitude, the old voice and the scoreboard. Miss a day and you start again.",JM.scoreboard.invest],
    ["card","Goal Card","Write it, date it, print it, carry it. The back of the card is his statement, word for word.",{q:JM.copy.purpose,v:JM.copy.purposeV,t:JM.copy.purposeT}],
    ["paradigm","Paradigm Tracker","Name the old belief, write the new line, and log it every day until it hits zero.",{q:JM.paradigm.q2,v:JM.paradigm.v2,t:JM.paradigm.t2}],
    ["coin","Coin of Heaven","Log where your thought went today. Spent on the old you, or invested in the one who has it.",{q:JM.coin.q,v:JM.coin.v,t:JM.coin.t}],
    ["weather","Inner Weather","Three times a day: what's the weather inside of me right now? Name it, then change it.",{q:JM.weather.q,v:JM.weather.v,t:JM.weather.t}],
    ["weekly","Weekly Check-in","Score the last seven days, area by area, and watch the line move week after week.",{q:JM.copy.results,v:JM.copy.resultsV,t:JM.copy.resultsT}]
  ];
  app.innerHTML=
  '<section class="hero"><div class="wrap hero-in fade">'+
    '<span class="eyebrow">The Frequency Test · Joel McCleoud</span>'+
    '<h1>What channel are you <em>really</em> tuned into?</h1>'+
    '<p class="hero-sub">'+JM.test.length+' lines, all in Joel\'s words. Score each one on what you actually do, not what you know. You get your station, area by area, and the exact step to change it.</p>'+
    '<div class="hero-cta"><a class="btn btn-amber" href="#/test">'+(S.test.started&&Object.keys(S.test.answers).length?"Carry on the test":"Take the test")+'</a>'+(last?'<a class="btn btn-ghost" href="#/result">My last result</a>':'')+'</div>'+
    '<div class="hero-meta">About 10 minutes · Saves on this device as you go</div>'+
    radio("homeRadio",last?"Your last reading":"Scanning the dial")+
    jq(JM.copy.hero,JM.copy.heroV,JM.copy.heroT,"center big")+
  '</div></section>'+

  '<section class="sec"><div class="narrow">'+
    '<span class="kicker">Why a test</span>'+
    '<h2 class="sec-h">Knowing the path is not <em>walking the path</em></h2>'+
    '<p class="sec-p">Most people who watch Joel already know the stick person, the goal card and the paradigm. This shows what you do with it, every day, in numbers.</p>'+
    jq(JM.copy.knowing,JM.copy.knowingV,JM.copy.knowingT,"center big")+
  '</div></section>'+

  '<section class="sec sec-white"><div class="wrap">'+
    '<span class="kicker">After the test</span>'+
    '<h2 class="sec-h">The repetition, <em>built in</em></h2>'+
    '<p class="sec-p">The test tells you the station. These change it. Every one is a practice Joel already gives, with his numbers.</p>'+
    '<div class="grid3">'+tools.map(function(t){
      return '<a class="card" href="#/'+t[0]+'"><div class="tool-ico">'+IC[t[0]]+'</div><h3>'+t[1]+'</h3><p>'+t[2]+'</p>'+jq(t[3].q,t[3].v,t[3].t).replace(/^<a /,'<span ').replace(/<\/a>$/,'</span>').replace(/ href="[^"]*" target="_blank" rel="noopener"/,'')+'<span class="go">Open →</span></a>';
    }).join("")+'</div>'+
  '</div></section>'+

  '<section class="sec"><div class="wrap">'+
    '<span class="kicker">How it works</span>'+
    '<h2 class="sec-h">Four steps. <em>Then repeat.</em></h2>'+
    '<div class="steps">'+
      [["Take the test",JM.test.length+" lines. Section one is the new you. Section two is the old paradigm."],["Get your station","From Lack FM up to the music of abundance, with every area scored."],["Do the daily","Goal card alarms, the recording, the old voice and the scoreboard, every day."],["Retest in 30 days","Same test. The needle shows you if the repetition is working."]].map(function(s,i){return '<div class="step"><b>'+(i+1)+'</b><h4>'+s[0]+'</h4><p>'+s[1]+'</p></div>';}).join("")+
    '</div>'+
    jq(JM.copy.repetition,JM.copy.repetitionV,JM.copy.repetitionT,"center big")+
  '</div></section>'+

  '<section class="sec sec-dark"><div class="narrow cta-band">'+
    '<span class="kicker" style="color:var(--amber)">Your next step</span>'+
    '<h2 class="sec-h">Find out what you\'re <em>really</em> tuned into</h2>'+
    jq(JM.copy.dial,JM.copy.dialV,JM.copy.dialT,"center big")+
    '<a class="btn btn-amber" href="#/test">Take the test</a>'+
  '</div></section>';

  var el=$("#homeRadio");
  if(last){ var st=stationFor(last.total); setTimeout(function(){setRadio(el,last.total,st.name);},150); }
  else{
    var i=0; var tick=function(){var s=JM.stations[i%JM.stations.length];setRadio(el,0,s.name,+s.freq);i++;};
    setTimeout(tick,150); timers.push(setInterval(tick,2300));
  }
}

/* ================= TEST ================= */
function vTest(){
  var T=S.test, n=ORDER.length, answered=Object.keys(T.answers).length;
  if(!T.started){
    app.innerHTML=phead("The Frequency Test","What channel are you really tuned into?","Two sections. "+SEC1+" lines about the new you, then "+(n-SEC1)+" lines about the old paradigm.")+
    '<div class="body"><div class="narrow fade"><div class="card">'+
      '<h2 class="h">Before you start</h2>'+
      '<ul class="intro-list">'+
        '<li><span>Score every line from 1 (not true) to 10 (very true).</span></li>'+
        '<li><span>Score what you actually do most days. If you did it once this month, that is a 1.</span></li>'+
        '<li><span><b>Section one is the new you.</b> A high score means a high frequency.</span></li>'+
        '<li><span><b>Section two is the old paradigm.</b> A high score there pulls you down. Be honest, nobody sees it but you.</span></li>'+
        '<li><span>Under every line is the moment Joel said it. Tap it to hear him.</span></li>'+
      '</ul>'+
      jq(JM.copy.channel,JM.copy.channelV,JM.copy.channelT)+
      '<div class="row" style="margin-top:24px"><button class="btn btn-amber" id="go">'+(answered?"Carry on from line "+(T.pos+1):"Start the test")+'</button>'+(answered?'<button class="btn btn-ghost btn-sm" id="restart">Start again</button>':'')+'</div>'+
    '</div></div></div>';
    $("#go").onclick=function(){T.started=true;save();vTest();};
    if($("#restart")) $("#restart").onclick=function(){S.test={answers:{},pos:0,started:true};save();vTest();};
    return;
  }
  if(T.pos>=n){ finishTest(); return; }
  var idx=ORDER[T.pos], it=JM.test[idx], a=areaById(it.a), cur=T.answers[idx], sec2=T.pos>=SEC1;
  var firstOfSec2=T.pos===SEC1&&!T._seen2;
  if(firstOfSec2){
    app.innerHTML=phead("Section two","The old paradigm",'Now the other side. A high score here means the old you is still running the station.')+
    '<div class="body"><div class="narrow fade"><div class="card">'+
      '<h2 class="h">Same scale. Opposite meaning.</h2><p style="color:var(--soft)">1 means not true for you. 10 means very true. In this section, a 10 pulls your frequency down.</p>'+
      jq(JM.copy.oldself,JM.copy.oldselfV,JM.copy.oldselfT)+
      '<div class="row" style="margin-top:22px"><button class="btn btn-amber" id="go2">Carry on</button></div></div></div></div>';
    $("#go2").onclick=function(){T._seen2=true;save();vTest();};
    return;
  }
  app.innerHTML='<div class="body" style="padding-top:28px"><div class="narrow fade">'+
    '<div class="tq-top"><span class="tq-area">'+esc(a.name)+'</span><span>'+(T.pos+1)+' of '+n+'</span></div>'+
    '<div class="bar"><i style="width:'+(T.pos/n*100)+'%"></i></div>'+
    '<div class="tq">'+
      '<span class="tq-sec '+(sec2?"old":"new")+'">'+(sec2?"Section two · the old paradigm":"Section one · the new you")+'</span>'+
      '<div class="tq-s">'+esc(it.s)+'</div>'+
      '<div class="scale" role="group" aria-label="Score 1 to 10">'+[1,2,3,4,5,6,7,8,9,10].map(function(x){return '<button data-x="'+x+'" class="'+(cur===x?"on":"")+'" aria-label="'+x+'">'+x+'</button>';}).join("")+'</div>'+
      '<div class="scale-lab"><span>Not true</span><span>Very true</span></div>'+
      jq(it.q,it.v,it.t)+
    '</div>'+
    '<div class="tq-nav"><button class="linkbtn" id="back"'+(T.pos?'':' style="visibility:hidden"')+'>← Back</button><span class="kbd">Keys 1 to 9, 0 for 10</span>'+(cur!=null?'<button class="linkbtn" id="next">Next →</button>':'<span></span>')+'</div>'+
  '</div></div>';
  $$(".scale button").forEach(function(b){b.onclick=function(){pick(+b.dataset.x);};});
  $("#back").onclick=function(){T.pos=Math.max(0,T.pos-1);save();vTest();};
  if($("#next")) $("#next").onclick=function(){T.pos++;save();vTest();};
  function pick(x){
    T.answers[idx]=x; save();
    $$(".scale button").forEach(function(b){b.classList.toggle("on",+b.dataset.x===x);});
    setTimeout(function(){T.pos++;save();if(location.hash==="#/test")vTest();},220);
  }
  vTest.key=function(e){
    if(location.hash!=="#/test"||!S.test.started||e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA") return;
    var k=e.key; if(/^[0-9]$/.test(k)&&$(".scale")){pick(k==="0"?10:+k);}
    else if(k==="Backspace"&&$("#back")){e.preventDefault();$("#back").click();}
  };
}
document.addEventListener("keydown",function(e){if(vTest.key) vTest.key(e);});

function finishTest(){
  var r=score(S.test.answers);
  S.results.push({date:today(),at:Date.now(),total:r.total,areas:r.areas,low:r.low,answers:S.test.answers});
  S.test={answers:{},pos:0,started:false};
  save(); location.hash="#/result";
}

/* ================= RESULT ================= */
function vResult(arg){
  if(!S.results.length){location.hash="#/test";return;}
  var i=arg!=null?clamp(+arg,0,S.results.length-1):S.results.length-1;
  var R=S.results[i], prev=S.results[i-1], st=stationFor(R.total);
  var areas=JM.areas.map(function(a){return {a:a,v:R.areas[a.id]};}).sort(function(x,y){return y.v-x.v;});
  var weakest=areas[areas.length-1];
  var d=prev?R.total-prev.total:null;
  var retest=addDays(R.date,30);
  app.innerHTML=
  '<section class="res-hero"><div class="wrap fade">'+
    '<span class="eyebrow">Your frequency · '+esc(nice(R.date))+'</span>'+
    radio("resRadio","Your reading")+
    '<div class="res-score">'+R.total+'<small> / 100</small></div>'+
    '<div class="res-st">'+esc(st.name)+'</div>'+
    '<p class="res-line">'+esc(st.line)+'</p>'+
    (d!==null?'<span class="delta '+(d>=0?"up":"down")+'">'+(d>=0?"▲ ":"▼ ")+Math.abs(d)+' since '+esc(short(prev.date))+'</span>':'')+
    jq(st.q,st.v,st.t,"center")+
  '</div></section>'+
  '<div class="body"><div class="wrap"><div class="grid2">'+
    '<div class="stack">'+
      '<div class="card"><h2 class="h">Area by area</h2><div class="areas">'+areas.map(function(o){
        return '<div class="area-row"><span class="n">'+esc(o.a.name)+'</span><div class="abar"><i style="width:'+o.v+'%;background:'+colorFor(o.v)+'"></i></div><span class="v" style="color:'+colorFor(o.v)+'">'+o.v+'</span></div>';
      }).join("")+'</div></div>'+
      '<div class="card"><h2 class="h">The lines holding the old station</h2><ul class="lowlist">'+R.low.map(function(l){
        var it=JM.test[l.i];
        return '<li><span class="sc">'+l.x+'/10</span><div class="s">'+esc(it.s)+'</div><div style="font-size:12.5px;color:var(--mute);margin-top:2px">'+(it.d===1?"Section one · scored low":"Section two · scored high")+'</div>'+jq(it.q,it.v,it.t)+'</li>';
      }).join("")+'</ul></div>'+
    '</div>'+
    '<div class="stack">'+
      '<div class="card focus"><span class="tag">Your 7 day action step</span><h3 style="font-family:var(--head);font-weight:800;text-transform:uppercase;font-size:19px">'+esc(weakest.a.name)+' · '+weakest.v+'/100</h3>'+
        '<p style="margin-top:8px;color:var(--ink);font-size:16px">'+esc(weakest.a.step)+'</p>'+jq(weakest.a.q,weakest.a.v,weakest.a.t)+
        '<div class="res-actions" style="margin-top:18px"><a class="btn btn-dark btn-sm" href="#/daily">Start the daily check</a><a class="btn btn-ghost btn-sm" href="#/card">Write my goal card</a></div></div>'+
      '<div class="card" style="background:var(--black) var(--wave);color:#fff;border-color:var(--black)"><span class="eyebrow" style="margin-bottom:8px">Bring this to a call</span>'+
        '<h3 style="color:#fff">A free 1:1 with Joel</h3>'+
        '<div class="dark">'+jq(JM.copy.call,JM.copy.callV,JM.copy.callT)+'</div>'+
        '<div class="res-actions" style="margin-top:18px"><a class="btn btn-amber btn-sm" href="https://joelmccleoudcoaching.com/call" target="_blank" rel="noopener">Book my call</a><button class="btn btn-ghost btn-sm" id="copy" style="color:#fff">Copy my results</button></div></div>'+
      '<div class="card"><h2 class="h">Retest on '+esc(nice(retest))+'</h2><p>Same '+JM.test.length+' lines. Do the daily check until then and the needle will show you if the repetition is working.</p>'+jq(JM.copy.persist,JM.copy.persistV,JM.copy.persistT)+
        '<div class="res-actions" style="margin-top:16px"><a class="btn btn-ghost btn-sm" href="#/progress">All my results</a></div></div>'+
    '</div>'+
  '</div></div></div>';
  setTimeout(function(){setRadio($("#resRadio"),R.total,st.name);},200);
  $("#copy").onclick=function(){
    var txt="My Frequency Test, "+nice(R.date)+"\nScore: "+R.total+"/100, "+st.name+"\n\n"+areas.map(function(o){return o.a.name+": "+o.v;}).join("\n")+
      "\n\nLowest lines:\n"+R.low.map(function(l){return "- "+JM.test[l.i].s+" ("+l.x+"/10)";}).join("\n");
    (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){toast("Copied. Paste it when you book your call.");},function(){prompt("Copy your results:",txt);});
  };
}

/* ================= DAILY ================= */
var ALARMS=[9,12,15,18,21];
function alarmLab(h){return (h>12?h-12:h)+(h>=12?"pm":"am");}
function day(d){var D=S.days[d]; if(!D){D=S.days[d]={c:{},rec:0,reps:0,al:{},voice:0,state:null,invest:null};} return D;}
function dayScore(D){
  if(!D) return 0;
  var n=0,t=JM.daily.length+3;
  JM.daily.forEach(function(it){ if(it.count) n+=Math.min((D.rec||0)/it.count,1); else if(D.c[it.id]) n+=1; });
  n+=Math.min((D.reps||0)/50,1); if(D.state==="yes") n++; if(D.invest==="yes") n++;
  return Math.round(n/t*100);
}
function streakInfo(){
  var t=today(), d=t, s=0;
  if(!(S.days[t]&&S.days[t].state==="yes")) d=addDays(t,-1);
  while(S.days[d]&&S.days[d].state==="yes"){s++; d=addDays(d,-1);}
  var best=0,run=0,keys=Object.keys(S.days).sort();
  if(keys.length){ var k=keys[0]; while(k<=t){ if(S.days[k]&&S.days[k].state==="yes"){run++;best=Math.max(best,run);} else run=0; k=addDays(k,1);} }
  var yd=addDays(t,-1), broke=keys.length&&!(S.days[yd]&&S.days[yd].state==="yes")&&keys[0]<yd;
  return {s:s,best:best,broke:broke};
}
function ring(p,lab){var c=2*Math.PI*48,o=c*(1-p/100);return '<div class="ring"><svg width="110" height="110"><circle cx="55" cy="55" r="48" stroke="var(--cream2)" stroke-width="10" fill="none"/><circle cx="55" cy="55" r="48" stroke="'+colorFor(p)+'" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+o+'"/></svg><div class="in"><b>'+p+'%</b><span>'+lab+'</span></div></div>';}

function vDaily(arg){
  var d=arg&&/^\d{4}-\d\d-\d\d$/.test(arg)?arg:today(), isT=d===today(), D=day(d);
  var card=S.card.front?(JM.copy.stem+" "+S.card.front):"";
  var hr=new Date().getHours(), nowSlot=null; ALARMS.forEach(function(h){if(isT&&hr>=h) nowSlot=h;});
  var st=streakInfo();
  var grid=''; for(var k=89;k>=0;k--){var dd=addDays(today(),-k),x=S.days[dd];grid+='<i class="'+(x&&x.state==="yes"?"y":x&&x.state==="no"?"n":"")+(dd===d?" t":"")+'" title="'+dd+'"></i>';}
  app.innerHTML=phead("Daily check","Did you live from the state today?","Every practice Joel gives, with his numbers, ticked off in one place.")+
  '<div class="body"><div class="narrow fade">'+
    '<div class="daybar"><span class="d">'+(isT?"Today · ":"")+esc(nice(d))+'</span><div class="daynav"><button id="prev" aria-label="Previous day">‹</button><button id="next" aria-label="Next day"'+(isT?' disabled style="opacity:.35"':'')+'>›</button></div></div>'+
    '<div class="stack">'+
      (card?'<div class="goalcard"><div class="gl">My goal card</div><div class="gt">'+esc(card)+'</div>'+(S.card.when?'<div class="gd">'+esc(S.card.when)+'</div>':'')+'</div>':
        '<a class="card" href="#/card" style="border:2px dashed var(--amber)"><h3>Write your goal card first</h3><p>Everything below runs off it. It takes two minutes.</p>'+jq(JM.copy.purpose,JM.copy.purposeV,JM.copy.purposeT).replace(/^<a /,'<span ').replace(/<\/a>$/,'</span>').replace(/ href="[^"]*" target="_blank" rel="noopener"/,'')+'<span class="go">Write it →</span></a>')+

      '<div class="card"><h2 class="h">Repetition · read your goal card</h2><div class="reps">'+
        '<button class="repbtn" id="rep">'+(D.reps||0)+'<small>OF 50 TODAY</small></button>'+
        '<div><p style="color:var(--soft);font-size:15px">Five alarms. Every time one goes off, read your card 10 times with feeling. Tap the button once for every read.</p>'+
        '<div class="alarms">'+ALARMS.map(function(h){var n=(D.al||{})[h]||0;return '<span class="alarm '+(n>=10?"done":h===nowSlot?"now":"")+'">'+alarmLab(h)+(n?" · "+Math.min(n,10)+"/10":"")+'</span>';}).join("")+'</div>'+
        '<label class="toggle"><input type="checkbox" id="remind"'+(S.settings.remind?" checked":"")+'><span class="sw"></span>Remind me at each alarm</label>'+
        '<div class="row" style="margin-top:8px"><button class="linkbtn" id="unrep">Undo a tap</button></div></div></div>'+
        jq(JM.scoreboard.alarms.q,JM.scoreboard.alarms.v,JM.scoreboard.alarms.t)+
        jq(JM.scoreboard.love.q,JM.scoreboard.love.v,JM.scoreboard.love.t)+
      '</div>'+

      '<div class="card"><h2 class="h">The old voice</h2><p style="color:var(--soft)">Every time you catch it: spot it, answer it, go straight back to your goal card sentence. Tap once each time you came back.</p>'+
        '<div class="counter" style="margin-top:14px"><button class="round light" id="vminus" aria-label="minus">−</button><span class="num" id="vnum">'+(D.voice||0)+'</span><button class="round" id="vplus" aria-label="plus">+</button><span style="color:var(--soft);font-weight:600">times I came back today</span></div>'+
        jq(JM.oldvoice.q,JM.oldvoice.v,JM.oldvoice.t)+jq(JM.oldvoice.q2,JM.oldvoice.v2,JM.oldvoice.t2)+
      '</div>'+

      '<div><h2 class="h">The practices</h2><div class="checks">'+JM.daily.map(function(it){
        var on=it.count?(D.rec||0)>=it.count:!!D.c[it.id];
        return '<div class="chk'+(on?" on":"")+'" data-id="'+it.id+'"><span class="box"></span><div><div class="t">'+esc(it.s)+'</div><div class="s">'+esc(it.sub)+'</div>'+jq(it.q,it.v,it.t)+'</div>'+
          (it.count?'<div class="dots">'+[1,2,3,4].map(function(n){return '<button data-n="'+n+'" class="'+((D.rec||0)>=n?"on":"")+'">'+n+'</button>';}).join("")+'</div>':'<span></span>')+'</div>';
      }).join("")+'</div></div>'+

      '<div class="card" style="border:2px solid var(--black)"><h2 class="h">The scoreboard</h2>'+
        '<div class="sb-q">'+esc(JM.scoreboard.state.s)+'</div><div class="yn" data-k="state"><button class="yes'+(D.state==="yes"?" on":"")+'">Yes</button><button class="no'+(D.state==="no"?" on":"")+'">No</button></div>'+jq(JM.scoreboard.state.q,JM.scoreboard.state.v,JM.scoreboard.state.t)+
        '<div class="sb-q" style="margin-top:22px">'+esc(JM.scoreboard.invest.s)+'</div><div class="yn" data-k="invest"><button class="yes'+(D.invest==="yes"?" on":"")+'">Yes</button><button class="no'+(D.invest==="no"?" on":"")+'">No</button></div>'+jq(JM.scoreboard.invest.q,JM.scoreboard.invest.v,JM.scoreboard.invest.t)+
      '</div>'+

      '<div class="card"><div class="streak">'+ring(dayScore(D),"Today")+
        '<div><div class="big">'+st.s+'</div><div style="font-weight:700">day'+(st.s===1?"":"s")+' in a row living from the state</div><div style="color:var(--mute);font-size:13.5px">Best run: '+st.best+' · Goal: 90</div></div></div>'+
        (st.broke&&st.s===0?'<p style="margin-top:14px;font-weight:600;color:var(--low)">You missed a day. The count starts again today.</p>':'')+
        '<div class="grid90">'+grid+'</div>'+jq(JM.scoreboard.restart.q,JM.scoreboard.restart.v,JM.scoreboard.restart.t)+
      '</div>'+
    '</div>'+
  '</div></div>';

  $("#prev").onclick=function(){location.hash="#/daily/"+addDays(d,-1);};
  $("#next").onclick=function(){if(!isT) location.hash="#/daily/"+(addDays(d,1)===today()?"":addDays(d,1));};
  $("#rep").onclick=function(){
    D.reps=(D.reps||0)+1; D.al=D.al||{};
    if(isT&&nowSlot!=null) D.al[nowSlot]=(D.al[nowSlot]||0)+1;
    save(); this.firstChild.nodeValue=D.reps; this.classList.remove("pop"); void this.offsetWidth; this.classList.add("pop");
    if(D.reps===50) toast("50 reads. That's the day's repetition done.");
    else if(isT&&nowSlot!=null&&D.al[nowSlot]===10) toast(alarmLab(nowSlot)+" alarm done. 10 reads.");
    refreshAlarms();
  };
  $("#unrep").onclick=function(){ if(!D.reps) return; D.reps--; if(isT&&nowSlot!=null&&D.al&&D.al[nowSlot]) D.al[nowSlot]--; save(); vDailyKeep(d); };
  function refreshAlarms(){ $$(".alarm").forEach(function(el,i){var h=ALARMS[i],n=(D.al||{})[h]||0;el.className="alarm "+(n>=10?"done":h===nowSlot?"now":"");el.textContent=alarmLab(h)+(n?" · "+Math.min(n,10)+"/10":"");}); }
  $("#remind").onchange=function(){
    S.settings.remind=this.checked; save();
    if(this.checked&&"Notification" in window&&Notification.permission==="default") Notification.requestPermission().then(scheduleAlarms);
    else scheduleAlarms();
    toast(this.checked?"Reminders on at 9am, 12pm, 3pm, 6pm and 9pm while this page is open.":"Reminders off.");
  };
  $("#vplus").onclick=function(){D.voice=(D.voice||0)+1;save();$("#vnum").textContent=D.voice;};
  $("#vminus").onclick=function(){D.voice=Math.max(0,(D.voice||0)-1);save();$("#vnum").textContent=D.voice;};
  $$(".chk").forEach(function(el){
    var it=JM.daily.filter(function(x){return x.id===el.dataset.id;})[0];
    el.onclick=function(e){
      if(e.target.closest(".jq")) return;
      var b=e.target.closest(".dots button");
      if(it.count){ var n=b?+b.dataset.n:((D.rec||0)>=it.count?0:(D.rec||0)+1); D.rec=(D.rec===n&&b)?n-1:n; }
      else D.c[it.id]=!D.c[it.id];
      save(); vDailyKeep(d);
    };
  });
  $$(".yn").forEach(function(g){$$("button",g).forEach(function(b){b.onclick=function(){
    var k=g.dataset.k, v=b.classList.contains("yes")?"yes":"no"; D[k]=D[k]===v?null:v; save(); vDailyKeep(d);
    if(k==="state"&&D.state==="yes") toast("Logged. Keep returning to it.");
  };});});
}
function vDailyKeep(d){var y=window.scrollY;vDaily(d===today()?undefined:d);window.scrollTo(0,y);}

/* alarm reminders while the page is open */
var alarmTimers=[];
function scheduleAlarms(){
  alarmTimers.forEach(clearTimeout); alarmTimers=[];
  if(!S.settings.remind) return;
  var now=new Date();
  ALARMS.forEach(function(h){
    var t=new Date(now.getFullYear(),now.getMonth(),now.getDate(),h,0,0);
    if(t>now) alarmTimers.push(setTimeout(function(){
      var body=S.card.front?(JM.copy.stem+" "+S.card.front):"Read your goal card 10 times with feeling.";
      if("Notification" in window&&Notification.permission==="granted"){ try{new Notification("Goal card · "+alarmLab(h),{body:body,icon:"assets/jm-logo.png"});}catch(e){} }
      toast(alarmLab(h)+" alarm. Read your goal card 10 times.");
      scheduleAlarms();
    },t-now));
  });
}

/* ================= GOAL CARD ================= */
function vCard(){
  var C=S.card, side="front";
  app.innerHTML=phead("Goal card","Write it. Date it. Carry it.","Present tense. Something you literally don't know how to achieve yet.")+
  '<div class="body"><div class="wrap"><div class="grid2">'+
    '<div class="card">'+
      '<div class="field"><label>Your goal card starts with</label><div class="goalcard" style="padding:14px 18px"><div class="gt" style="margin:0;font-size:17px">'+esc(JM.copy.stem)+'…</div></div></div>'+
      '<div class="field"><label for="front">…and finishes with</label><textarea class="ta" id="front" placeholder="I earn £20,000 every single month doing what I love">'+esc(C.front)+'</textarea>'+jq(JM.copy.purpose,JM.copy.purposeV,JM.copy.purposeT)+'</div>'+
      '<div class="field"><label>Turn your yearly income into a monthly income</label><span class="hint">Type what you earn a year now and we\'ll write the card for you.</span>'+
        '<div class="row"><select class="sel" id="cur" style="width:80px">'+["£","$","€"].map(function(c){return '<option'+(S.settings.cur===c?" selected":"")+'>'+c+'</option>';}).join("")+'</select><input class="inp" id="yearly" inputmode="numeric" placeholder="Yearly income, e.g. 36000"><button class="btn btn-dark btn-sm" id="yt">Use it</button></div>'+
        jq(areaById("goal").q,areaById("goal").v,areaById("goal").t)+'</div>'+
      '<div class="field"><label for="when">Date</label><input class="inp" id="when" placeholder="By the 1st of March" value="'+esc(C.when)+'">'+jq(JM.copy.date,JM.copy.dateV,JM.copy.dateT)+'</div>'+
      '<div class="row"><button class="btn btn-amber" id="savec">Save my goal card</button><button class="btn btn-ghost btn-sm noprint" id="print">Print it</button></div>'+
    '</div>'+
    '<div>'+
      '<div class="gcard" id="gcard"></div>'+
      '<div class="flip noprint"><button class="chip on" data-s="front">Front</button><button class="chip" data-s="back">Back</button></div>'+
      '<div class="card" style="margin-top:20px"><h2 class="h">How to use it</h2>'+
        '<ul class="intro-list"><li><span>First thing you see in the morning, last thing at night.</span></li><li><span>Five alarms: 9am, 12pm, 3pm, 6pm, 9pm. Read it 10 times each.</span></li><li><span>Say the back once a day, holding the card.</span></li></ul>'+
        (function(t){return jq(t.q,t.v,t.t);})(byV("Khiri4ln3ik"))+
        '<div class="row" style="margin-top:16px"><a class="btn btn-dark btn-sm" href="#/daily">Open the daily check</a></div></div>'+
    '</div>'+
  '</div></div></div>';
  function draw(){
    var f=$("#front").value.trim(), w=$("#when").value.trim(), g=$("#gcard");
    if(side==="front"){g.className="gcard";g.innerHTML='<img class="logo-s" src="assets/jm-logo.png" alt=""><div class="front">'+esc(JM.copy.stem)+' '+(f?esc(f):'<span style="color:var(--mute)">…your goal</span>')+'</div><div class="when">'+esc(w||"Put a date on it")+'</div>';}
    else{g.className="gcard back";g.innerHTML='<img class="logo-s" src="assets/jm-logo.png" alt=""><div class="front">'+esc(JM.copy.card)+'</div><div class="when" style="color:var(--amber)">Say it once a day</div>';}
  }
  draw();
  $("#front").oninput=draw; $("#when").oninput=draw;
  $$(".flip .chip").forEach(function(b){b.onclick=function(){side=b.dataset.s;$$(".flip .chip").forEach(function(x){x.classList.toggle("on",x===b);});draw();};});
  $("#yt").onclick=function(){
    var n=parseInt(($("#yearly").value||"").replace(/[^0-9]/g,""),10), c=$("#cur").value;
    if(!n){toast("Type your yearly income first.");return;}
    S.settings.cur=c; $("#front").value="I earn "+c+n.toLocaleString("en-GB")+" every single month"; draw(); toast("That's your quantum leap. Now put a date on it.");
  };
  $("#savec").onclick=function(){C.front=$("#front").value.trim().replace(/^i am so happy and grateful now that\s*/i,"");C.when=$("#when").value.trim();save();toast("Saved. It's on your daily check now.");};
  $("#print").onclick=function(){window.print();};
}

/* ================= PARADIGM ================= */
function spark(vals,w,h){
  if(!vals.length) return "";
  var mx=10,step=vals.length>1?w/(vals.length-1):0;
  var pts=vals.map(function(v,i){return (vals.length>1?i*step:w/2).toFixed(1)+","+(h-3-(v/mx)*(h-6)).toFixed(1);}).join(" ");
  var last=vals[vals.length-1];
  return '<svg class="spark" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><polyline points="'+pts+'" fill="none" stroke="'+(last===0?"var(--good)":"var(--orange)")+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></svg>';
}
function vParadigm(){
  var B=S.beliefs;
  app.innerHTML=phead("Paradigm tracker","Name the old belief. Starve it.","Write the old line, write the new one, and score how strong the old one feels every day until it reaches zero.")+
  '<div class="body"><div class="wrap"><div class="grid2">'+
    '<div class="card"><h2 class="h">Add an old belief</h2>'+
      '<div class="field"><label for="old">The old line</label><input class="inp" id="old" placeholder="Money\'s hard to make"><div class="chips" style="margin-top:6px">'+JM.paradigm.examples.map(function(e){return '<button class="chip ex">'+esc(e)+'</button>';}).join("")+'</div>'+jq(JM.paradigm.q2,JM.paradigm.v2,JM.paradigm.t2)+'</div>'+
      '<div class="field"><label for="neu">The new line, present tense</label><input class="inp" id="neu" value="'+esc(JM.copy.stem)+' "></div>'+
      '<div class="field"><label for="rep">What you say when the old voice shows up</label><input class="inp" id="rep" value="'+esc(JM.oldvoice.q)+'"></div>'+
      '<div class="field"><label for="str">How strong is the old line right now? <b id="strv">7</b>/10</label><input type="range" id="str" min="0" max="10" value="7"></div>'+
      '<button class="btn btn-amber" id="add">Add it</button>'+
      jq(JM.paradigm.q,JM.paradigm.v,JM.paradigm.t)+
    '</div>'+
    '<div class="stack" id="blist">'+(B.length?B.slice().reverse().map(beliefCard).join(""):'<div class="card empty">No beliefs yet. Start with the money line you heard most growing up.'+jq(JM.paradigm.q3,JM.paradigm.v3,JM.paradigm.t3)+'</div>')+'</div>'+
  '</div></div></div>';
  $("#str").oninput=function(){$("#strv").textContent=this.value;};
  $$(".ex").forEach(function(b){b.onclick=function(){$("#old").value=b.textContent;$("#old").focus();};});
  $("#add").onclick=function(){
    var o=$("#old").value.trim(); if(!o){toast("Write the old line first.");return;}
    S.beliefs.push({id:uid(),old:o,neu:$("#neu").value.trim(),rep:$("#rep").value.trim(),log:[{d:today(),v:+$("#str").value}]}); save(); vParadigm(); toast("Added. Score it again tomorrow.");
  };
  $$("[data-log]").forEach(function(b){b.onclick=function(){
    var x=S.beliefs.filter(function(y){return y.id===b.dataset.log;})[0], v=+$("#r"+x.id).value, l=x.log[x.log.length-1];
    if(l&&l.d===today()) l.v=v; else x.log.push({d:today(),v:v});
    save(); vParadigm(); toast(v===0?"Zero. That one's gone.":"Logged for today.");
  };});
  $$("[data-del]").forEach(function(b){b.onclick=function(){ if(!confirm("Remove this belief?")) return; S.beliefs=S.beliefs.filter(function(y){return y.id!==b.dataset.del;}); save(); vParadigm(); };});
  $$("input[id^=r]").forEach(function(r){r.oninput=function(){$("#v"+r.id.slice(1)).textContent=r.value;};});
}
function beliefCard(x){
  var vals=x.log.map(function(l){return l.v;}), cur=vals[vals.length-1], first=vals[0];
  var st=cur===0?["gone","Gone"]:cur<=4?["fading","Fading"]:["live","Still running"];
  var logged=x.log[x.log.length-1].d===today();
  return '<div class="belief"><div class="old">'+esc(x.old)+'</div><div class="new">'+esc(x.neu)+'</div><div class="rep">'+esc(x.rep)+'</div>'+
    '<div class="meta"><span class="pill '+st[0]+'">'+st[1]+' · '+cur+'/10</span>'+spark(vals,140,34)+'<span style="font-size:12.5px;color:var(--mute)">'+x.log.length+' day'+(x.log.length>1?"s":"")+' · started at '+first+'</span></div>'+
    '<div class="field" style="margin:14px 0 8px"><label for="r'+x.id+'">How strong is it today? <b id="v'+x.id+'">'+cur+'</b>/10</label><input type="range" id="r'+x.id+'" min="0" max="10" value="'+cur+'"></div>'+
    '<div class="row"><button class="btn btn-dark btn-sm" data-log="'+x.id+'">'+(logged?"Update today":"Log today")+'</button><button class="linkbtn" data-del="'+x.id+'">Remove</button></div></div>';
}

/* ================= COIN OF HEAVEN ================= */
function vCoin(arg){
  var d=arg&&/^\d{4}-\d\d-\d\d$/.test(arg)?arg:today(), E=S.coin[d]||[], kind=null;
  var inv=0,sp=0; E.forEach(function(e){if(e.k==="i")inv+=e.m;else sp+=e.m;});
  var tot=inv+sp, pc=tot?Math.round(inv/tot*100):0, D=day(d);
  app.innerHTML=phead("Coin of Heaven","Where did your thought go today?","Every stretch of thinking is a coin. Spent on the version of you without it, or invested in the one who already has it.")+
  '<div class="body"><div class="narrow fade"><div class="stack">'+
    '<div class="card">'+jq(JM.coin.q,JM.coin.v,JM.coin.t)+
      '<div class="field" style="margin-top:18px"><label for="ct">What was on your mind?</label><input class="inp" id="ct" placeholder="Replaying that sales call"></div>'+
      '<div class="chips" style="margin:-6px 0 14px">'+JM.coin.spend.map(function(s){return '<button class="chip q" data-k="s">'+esc(s)+'</button>';}).join("")+JM.coin.invest.map(function(s){return '<button class="chip q" data-k="i">'+esc(s)+'</button>';}).join("")+'</div>'+
      '<div class="field"><label for="cm">For about how long?</label><select class="sel" id="cm">'+[5,10,15,30,45,60,90,120].map(function(m){return '<option value="'+m+'"'+(m===15?" selected":"")+'>'+(m<60?m+" minutes":(m/60)+" hour"+(m>60?"s":""))+'</option>';}).join("")+'</select></div>'+
      '<div class="yn"><button class="yes" id="ci">Invested</button><button class="no" id="cs">Spent</button></div>'+
    '</div>'+
    '<div class="card"><div class="daybar" style="margin-bottom:10px"><span class="d" style="font-size:16px">'+esc(nice(d))+'</span><div class="daynav"><button id="cprev">‹</button><button id="cnext"'+(d===today()?' disabled style="opacity:.35"':'')+'>›</button></div></div>'+
      '<div class="row" style="justify-content:space-between;align-items:flex-end"><div><div class="pct" style="color:'+colorFor(pc)+'">'+pc+'%</div><div style="font-weight:700;color:var(--soft);font-size:14px">invested</div></div><div style="text-align:right;font-size:14px;color:var(--soft)"><b style="color:var(--good)">'+hm(inv)+'</b> invested<br><b style="color:var(--low)">'+hm(sp)+'</b> spent</div></div>'+
      '<div class="split" style="margin-top:12px"><i class="i" style="width:'+(tot?inv/tot*100:0)+'%"></i><i class="s" style="width:'+(tot?sp/tot*100:0)+'%"></i></div>'+
      '<div class="legend"><span class="li">Invested in the one who has it</span><span class="ls">Spent on the one who hasn\'t</span></div>'+
      (sp>=60?jq(JM.coin.q2,JM.coin.v2,JM.coin.t2):'')+
      '<div class="stack" style="gap:8px;margin-top:16px">'+(E.length?E.map(function(e,i){return '<div class="entry"><span class="k '+e.k+'"></span><span>'+esc(e.t)+'</span><span class="m">'+hm(e.m)+'</span><button class="x" data-i="'+i+'" aria-label="Remove">×</button></div>';}).join(""):'<div class="empty">Nothing logged yet for this day.</div>')+'</div>'+
    '</div>'+
    '<div class="card"><div class="sb-q">'+esc(JM.scoreboard.invest.s)+'</div><div class="yn" data-k="invest"><button class="yes'+(D.invest==="yes"?" on":"")+'">Yes</button><button class="no'+(D.invest==="no"?" on":"")+'">No</button></div>'+jq(JM.scoreboard.invest.q,JM.scoreboard.invest.v,JM.scoreboard.invest.t)+'</div>'+
  '</div></div></div>';
  $$(".chip.q").forEach(function(b){b.onclick=function(){$("#ct").value=b.textContent;kind=b.dataset.k;$$(".chip.q").forEach(function(x){x.classList.toggle("on",x===b);});};});
  function add(k){var t=$("#ct").value.trim(); if(!t){toast("Write what was on your mind.");return;} (S.coin[d]=S.coin[d]||[]).push({t:t,m:+$("#cm").value,k:k,at:Date.now()}); save(); vCoin(d===today()?undefined:d);}
  $("#ci").onclick=function(){add("i");}; $("#cs").onclick=function(){add("s");};
  $$(".entry .x").forEach(function(b){b.onclick=function(){S.coin[d].splice(+b.dataset.i,1);save();vCoin(d===today()?undefined:d);};});
  $("#cprev").onclick=function(){location.hash="#/coin/"+addDays(d,-1);};
  $("#cnext").onclick=function(){if(d!==today()) location.hash="#/coin/"+(addDays(d,1)===today()?"":addDays(d,1));};
  $$(".yn[data-k=invest] button").forEach(function(b){b.onclick=function(){var v=b.classList.contains("yes")?"yes":"no";D.invest=D.invest===v?null:v;save();vCoin(d===today()?undefined:d);};});
}
function hm(m){m=m||0;var h=Math.floor(m/60),r=m%60;return (h?h+"h ":"")+(r||!h?r+"m":"");}

/* ================= INNER WEATHER ================= */
function vWeather(){
  var W=JM.weather, d=today(), L=S.weather[d]||[], picked=[], done={}, gr="";
  function wordKind(w){return W.lack.indexOf(w)>=0?"lack":W.mid.indexOf(w)>=0?"mid":"having";}
  app.innerHTML=phead("Inner weather","What's the weather inside of you right now?","Three times a day. Name it, then change it with a forecast changer.")+
  '<div class="body"><div class="narrow fade"><div class="stack">'+
    '<div class="card"><h2 class="h">Today\'s three checks</h2><div class="slots">'+[0,1,2].map(function(i){var c=L[i];return c?'<div class="slot f"><b style="color:'+colorFor(c.sc)+'">'+esc(c.st)+'</b><span>'+esc(c.w.join(", "))+'</span><span style="font-size:12px;color:var(--mute)">'+esc(c.time)+'</span></div>':'<div class="slot">Check '+(i+1)+'</div>';}).join("")+'</div>'+jq(W.q,W.v,W.t)+'</div>'+
    '<div class="card"><h2 class="h">1 · Name it</h2><p style="color:var(--soft);font-size:14.5px">Pick up to three words.</p>'+
      '<div style="margin-top:14px"><div style="font-size:12px;font-weight:700;letter-spacing:1px;color:var(--low);text-transform:uppercase;margin-bottom:6px">Tuned into lack</div><div class="chips">'+W.lack.map(function(w){return '<button class="chip lack" data-w="'+w+'">'+w+'</button>';}).join("")+'</div></div>'+
      '<div style="margin-top:14px"><div style="font-size:12px;font-weight:700;letter-spacing:1px;color:var(--mid);text-transform:uppercase;margin-bottom:6px">Not quite it</div><div class="chips">'+W.mid.map(function(w){return '<button class="chip mid" data-w="'+w+'">'+w+'</button>';}).join("")+'</div></div>'+
      '<div style="margin-top:14px"><div style="font-size:12px;font-weight:700;letter-spacing:1px;color:var(--good);text-transform:uppercase;margin-bottom:6px">Tuned into having</div><div class="chips">'+W.having.map(function(w){return '<button class="chip having" data-w="'+w+'">'+w+'</button>';}).join("")+'</div></div>'+
      '<div id="reading" style="margin-top:18px"></div>'+
    '</div>'+
    '<div class="card"><h2 class="h">2 · Change the forecast</h2><p style="color:var(--soft);font-size:14.5px">Pick one. That\'s all it takes.</p>'+
      '<div class="chips" style="margin-top:12px">'+W.changers.map(function(c){return '<button class="chip ch" data-c="'+c.id+'">'+c.name+'</button>';}).join("")+'</div>'+
      '<div id="chbox" style="margin-top:14px"></div>'+
    '</div>'+
    '<button class="btn btn-amber" id="savew" disabled>Save this check</button>'+
  '</div></div></div>';
  function reading(){
    var r=$("#reading"); if(!picked.length){r.innerHTML="";$("#savew").disabled=true;return;}
    var sc=Math.round(picked.reduce(function(p,w){var k=wordKind(w);return p+(k==="lack"?18:k==="mid"?55:92);},0)/picked.length), st=stationFor(sc);
    var hasMid=picked.some(function(w){return wordKind(w)==="mid";}), hasHope=picked.indexOf("hope")>=0, hasLack=picked.some(function(w){return wordKind(w)==="lack";});
    r.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--cream);border-radius:12px;padding:14px 16px"><div><div style="font-size:12px;font-weight:700;color:var(--mute);letter-spacing:1px;text-transform:uppercase">You\'re tuned into</div><div style="font-family:var(--head);font-weight:800;font-size:20px;text-transform:uppercase;color:'+colorFor(sc)+'">'+esc(st.name)+'</div></div><div class="lcd" style="font-size:16px;min-width:auto">'+(+st.freq).toFixed(1)+'</div></div>'+
      (hasHope?jq(W.qhope,W.vhope,W.thope):hasMid?jq(W.qmid,W.vmid,W.tmid):hasLack?jq(W.qtop,W.vtop,W.ttop):jq(st.q,st.v,st.t));
    $("#savew").disabled=false; reading.sc=sc; reading.st=st.name;
  }
  $$("[data-w]").forEach(function(b){b.onclick=function(){
    var w=b.dataset.w,i=picked.indexOf(w);
    if(i>=0) picked.splice(i,1); else { if(picked.length>=3){toast("Three words max. Pick the strongest.");return;} picked.push(w); }
    b.classList.toggle("on",picked.indexOf(w)>=0); reading();
  };});
  $$(".ch").forEach(function(b){b.onclick=function(){
    var c=W.changers.filter(function(x){return x.id===b.dataset.c;})[0], box=$("#chbox");
    $$(".ch").forEach(function(x){x.classList.toggle("on",x===b);}); clearTimers();
    if(c.secs){
      var left=c.secs; box.innerHTML='<div class="timer" id="tm">'+left+'</div><p style="text-align:center;color:var(--soft)">'+(c.id==="vis"?"Eyes closed. See it done, through your own eyes.":"Move. Stand up, shake it out, change your body.")+'</p>';
      timers.push(setInterval(function(){left--; var t=$("#tm"); if(t) t.textContent=Math.max(left,0); if(left<=0){clearTimers(); done[c.id]=1; if(t) t.textContent="Done"; toast("Forecast changed.");}},1000));
    } else if(c.id==="grat"){
      box.innerHTML='<input class="inp" id="gr" placeholder="I am so happy and grateful now that…" value="'+esc(gr)+'">'+(function(t){return jq(t.q,t.v,t.t);})(byV("nkvjBAczPyo"));
      $("#gr").oninput=function(){gr=this.value;done.grat=gr.trim()?1:0;};
    } else { done.song=1; box.innerHTML='<p style="color:var(--soft)">Put on the one song that puts you in the end. Done.</p>'; }
  };});
  $("#savew").onclick=function(){
    (S.weather[d]=S.weather[d]||[]).push({w:picked.slice(),sc:reading.sc,st:reading.st,ch:Object.keys(done).filter(function(k){return done[k];}),g:gr,time:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})});
    save(); toast((S.weather[d].length>=3?"Three checks today. Done.":"Saved. Check again later today.")); vWeather();
  };
}

/* ================= WEEKLY ================= */
function weekKey(s){var d=parseD(s), w=(d.getDay()+6)%7; d.setDate(d.getDate()-w); return ymd(d);}
function vWeekly(){
  var wk=weekKey(today()), cur=S.weeks[wk], vals=cur?cur.v.slice():JM.weekly.map(function(){return 5;});
  var keys=Object.keys(S.weeks).sort(), pts=keys.map(function(k){return {l:short(k),v:avg10(S.weeks[k].v)};});
  app.innerHTML=phead("Weekly check-in","Score the last seven days","1 is not at all. 10 is every single day. Same lines every week, so the line on the chart means something.")+
  '<div class="body"><div class="narrow fade"><div class="stack">'+
    (pts.length?'<div class="card"><h2 class="h">Your weeks</h2>'+lineChart(pts)+'</div>':'')+
    '<div class="card"><h2 class="h">Week of '+esc(nice(wk))+'</h2>'+JM.weekly.map(function(q,i){
      return '<div class="weekq"><span style="font-weight:600">'+esc(q.s)+'</span><input type="range" min="1" max="10" value="'+vals[i]+'" data-i="'+i+'"><b id="w'+i+'" style="color:'+colorFor((vals[i]-1)/9*100)+'">'+vals[i]+'</b></div>';
    }).join("")+
    '<div class="row" style="margin-top:20px"><button class="btn btn-amber" id="savewk">'+(cur?"Update this week":"Save this week")+'</button></div>'+jq(JM.copy.results,JM.copy.resultsV,JM.copy.resultsT)+'</div>'+
  '</div></div></div>';
  $$(".weekq input").forEach(function(r){r.oninput=function(){var i=+r.dataset.i;vals[i]=+r.value;var b=$("#w"+i);b.textContent=r.value;b.style.color=colorFor((vals[i]-1)/9*100);};});
  $("#savewk").onclick=function(){S.weeks[wk]={v:vals,at:Date.now()};save();toast("Week saved.");vWeekly();};
}
function avg10(v){return Math.round(v.reduce(function(p,c){return p+(c-1)/9;},0)/v.length*100);}
function lineChart(pts,opt){
  opt=opt||{}; var W=640,H=opt.h||200,pl=34,pr=14,pt=16,pb=30, n=pts.length;
  var x=function(i){return pl+(n>1?i*(W-pl-pr)/(n-1):(W-pl-pr)/2);}, y=function(v){return pt+(1-v/100)*(H-pt-pb);};
  var g='';
  [0,25,50,75,100].forEach(function(v){g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#EFE4D6"/><text x="'+(pl-8)+'" y="'+(y(v)+4)+'" text-anchor="end" font-size="11" fill="#9A9188">'+v+'</text>';});
  if(n>1) g+='<polyline points="'+pts.map(function(p,i){return x(i)+","+y(p.v);}).join(" ")+'" fill="none" stroke="#F26522" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
  pts.forEach(function(p,i){g+='<circle cx="'+x(i)+'" cy="'+y(p.v)+'" r="5" fill="#fff" stroke="#F26522" stroke-width="2.5"/>';
    if(n<=12||i%Math.ceil(n/12)===0) g+='<text x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle" font-size="11" fill="#9A9188">'+esc(p.l)+'</text>';
    if(n<=8) g+='<text x="'+x(i)+'" y="'+(y(p.v)-11)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#17130F">'+p.v+'</text>';});
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Chart">'+g+'</svg>';
}
function barChart(pts){
  var W=640,H=150,pl=8,pr=8,pt=10,pb=26,n=pts.length,bw=(W-pl-pr)/n;
  var g='';
  pts.forEach(function(p,i){var h=(p.v/100)*(H-pt-pb);g+='<rect x="'+(pl+i*bw+bw*.15)+'" y="'+(H-pb-h)+'" width="'+(bw*.7)+'" height="'+Math.max(h,p.v?2:0)+'" rx="3" fill="'+(p.v>=70?"#2E9B5F":p.v>=40?"#EBA94E":p.v?"#D9534F":"#EFE4D6")+'"/>';
    if(i%5===0||i===n-1) g+='<text x="'+(pl+i*bw+bw/2)+'" y="'+(H-8)+'" text-anchor="middle" font-size="11" fill="#9A9188">'+esc(p.l)+'</text>';});
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Daily scores">'+g+'</svg>';
}

/* ================= PROGRESS ================= */
function vProgress(){
  var R=S.results, last=R[R.length-1], st=streakInfo();
  var days30=[]; for(var k=29;k>=0;k--){var dd=addDays(today(),-k);days30.push({l:short(dd),v:S.days[dd]?dayScore(S.days[dd]):0});}
  var wkInv=0,wkSp=0; for(var j=0;j<7;j++){(S.coin[addDays(today(),-j)]||[]).forEach(function(e){if(e.k==="i")wkInv+=e.m;else wkSp+=e.m;});}
  var gone=S.beliefs.filter(function(b){return b.log[b.log.length-1].v===0;}).length;
  var reps7=0; for(var m=0;m<7;m++){var x=S.days[addDays(today(),-m)]; if(x) reps7+=x.reps||0;}
  app.innerHTML=phead("Progress","Results never lie","Everything you've logged, in one place.")+
  '<div class="body"><div class="wrap"><div class="stack">'+
    '<div class="grid4">'+
      stat("Frequency",last?last.total+"/100":"–",last?stationFor(last.total).name:"Take the test")+
      stat("Living from the state",st.s+" day"+(st.s===1?"":"s"),"Best run "+st.best)+
      stat("Goal card reads",reps7,"in the last 7 days")+
      stat("Old beliefs gone",gone+" of "+S.beliefs.length,(wkInv+wkSp)?Math.round(wkInv/(wkInv+wkSp)*100)+"% of thought invested this week":"Log your Coin of Heaven")+
    '</div>'+
    '<div class="grid2">'+
      '<div class="card"><h2 class="h">Your frequency over time</h2>'+(R.length?lineChart(R.map(function(r){return {l:short(r.date),v:r.total};})):'<div class="empty">No tests yet. <a href="#/test" style="color:var(--amber-d);font-weight:700">Take the test</a></div>')+
        (R.length?'<div class="stack" style="gap:8px;margin-top:14px">'+R.slice().reverse().map(function(r,i){var idx=R.length-1-i;return '<a class="entry" style="grid-template-columns:1fr auto auto;text-decoration:none" href="#/result/'+idx+'"><span><b>'+esc(stationFor(r.total).name)+'</b> · '+esc(nice(r.date))+'</span><span class="m" style="color:'+colorFor(r.total)+'">'+r.total+'</span><span style="color:var(--amber-d);font-weight:700">→</span></a>';}).join("")+'</div>':'')+
      '</div>'+
      '<div class="card"><h2 class="h">Daily check, last 30 days</h2>'+barChart(days30)+'<p style="color:var(--soft);font-size:14px;margin-top:8px">Each bar is how much of the daily check you did that day.</p>'+jq(JM.scoreboard.restart.q,JM.scoreboard.restart.v,JM.scoreboard.restart.t)+'</div>'+
    '</div>'+
    '<div class="card"><h2 class="h">Your data</h2><p style="color:var(--soft)">Everything is saved on this device only. Download a copy or clear it.</p><div class="row" style="margin-top:14px"><button class="btn btn-dark btn-sm" id="exp">Download my data</button><button class="btn btn-ghost btn-sm" id="clr">Clear everything</button></div></div>'+
  '</div></div></div>';
  $("#exp").onclick=function(){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"}));a.download="frequency-test-"+today()+".json";a.click();};
  $("#clr").onclick=function(){if(!confirm("Clear every result, day and belief on this device? This can't be undone.")) return; S=mem=blank(); save(); toast("Cleared."); vProgress();};
}
function stat(l,v,s){return '<div class="stat"><div class="l">'+esc(l)+'</div><div class="v">'+esc(v)+'</div><div class="s">'+esc(s)+'</div></div>';}

/* ---------- go ---------- */
scheduleAlarms();
route();
})();
