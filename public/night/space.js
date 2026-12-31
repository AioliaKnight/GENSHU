/* 《夜間營業》互動引擎（GENSHU · 玄樞）
 * 架構：單一狀態機，一條主線
 * 封面 → 序章一 選煩惱 → 序章二 選門 → 五幕連動對話（逐幕回扣前幕與煩惱）
 *      → 登記生辰 → 判語揭曉（免費）→ 小票／八章深度報告 → 天亮收尾
 * 演算法零改動：所有命盤欄位皆由裝置本機的確定性引擎即時運算，本檔僅負責敘事編排。
 */

(function(){
"use strict";
window.__genshuMountNightSpace=function mountNightSpace(root){
if(!root||!window.__genshuNightData)return function(){};
var D=window.__genshuNightData;
var WORLDS=D.WORLDS,WORRY_DOOR_INTRO=D.WORRY_DOOR_INTRO,MOODS=D.MOODS,WORRY=D.WORRY,FOCUS=D.FOCUS,WORRY_OPEN=D.WORRY_OPEN,ACT1_CHOICES=D.ACT1_CHOICES,ACT2_CALLBACK=D.ACT2_CALLBACK,WORRY_ACT2_CHOICES=D.WORRY_ACT2_CHOICES,WORRY_ACT3_TRIGGER=D.WORRY_ACT3_TRIGGER,ACT3_CHOICES=D.ACT3_CHOICES,WORRY_ACT4_EXCHANGE=D.WORRY_ACT4_EXCHANGE,PROLOGUE=D.PROLOGUE,BADGE_LABEL=D.BADGE_LABEL,SRC_LABEL=D.SRC_LABEL,SCENE_CLOCKS=D.SCENE_CLOCKS,ACT_TITLES=D.ACT_TITLES,TASTE=D.TASTE,EL_COLOR=D.EL_COLOR,ASTRO_EL_COLOR=D.ASTRO_EL_COLOR,EL_ADVICE=D.EL_ADVICE,CH_NUM=D.CH_NUM,REPORT_TOC=D.REPORT_TOC,FOCUS_DOMAIN_KEY=D.FOCUS_DOMAIN_KEY,FOCUS_DOMAIN_LABEL=D.FOCUS_DOMAIN_LABEL,TRIO_LABELS=D.TRIO_LABELS,STEM_WORRY_PORTRAIT=D.STEM_WORRY_PORTRAIT,ZIWEI_STAR_LENS=D.ZIWEI_STAR_LENS,WORRY_PHRASE_SCRIPTS=D.WORRY_PHRASE_SCRIPTS,ARCHETYPE_WORRY_LOOP=D.ARCHETYPE_WORRY_LOOP,WORRY_SEASONS=D.WORRY_SEASONS,WORRY_THREE_YEARS=D.WORRY_THREE_YEARS,WORRY_PITFALLS=D.WORRY_PITFALLS;
var ac=new AbortController(),sig=ac.signal,stageEl=root.querySelector("#stage");
var backTimer=null,rainRaf=null,rainVisible=true,rainObserver=null,repSpyObserver=null,railTimer=null,selectedMonthIdx=-1,shareTpl="ticket";
var PASSPORT_KEY="genshu_night_passport_v1";
var GENSHU_ENSO_D="M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z";
var GENSHU_TAIJI_D="M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z";

function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}

/* ---------- 1. 核心文案與煩惱連動敘事庫 ---------- */
/* 敘事資料表已拆至 /night/space-data.js，由 window.__genshuNightData 載入 */

function buildSceneData(worldKey,sceneIdx,focusKey,prevPicks){
  var w=WORLDS[worldKey],wy=WORRY[focusKey]||WORRY.love;
  var p0=prevPicks[0],p1=prevPicks[1],p2=prevPicks[2],p3=prevPicks[3];
  var stamp=w.stamp,host=w.host;
  if(sceneIdx===0){
    return {
      title:{diner:"傘放門邊",train:"月台驗票",obs:"穹頂推開"}[worldKey],
      focus:[50,42,1.12],who:"旁白",cls:"narr",
      text:WORRY_OPEN[worldKey][focusKey],
      choices:ACT1_CHOICES[worldKey]
    };
  }
  if(sceneIdx===1){
    var cb=(ACT2_CALLBACK[worldKey][p0?p0.idx:0]||"").replace("{w}",wy.short);
    return {
      title:{diner:"湯裡的真話",train:"車窗規矩",obs:"遲來的光"}[worldKey],
      focus:{diner:[46,38,1.35],train:[68,40,1.4],obs:[42,28,1.4]}[worldKey],
      who:host,cls:w.cls,
      text:cb+"\n「對了，在"+wy.short+"這件事上，現在最貼近你心裡的一句是哪一句？」",
      choices:WORRY_ACT2_CHOICES[worldKey][focusKey]
    };
  }
  if(sceneIdx===2){
    var trig=(WORRY_ACT3_TRIGGER[worldKey][focusKey]||"").replace("{p1}",p1?p1.tag:"那個念頭");
    var rawC=ACT3_CHOICES[focusKey].map(function(c){
      return {label:c.label,tag:c.tag,trait:c.trait,pace:c.pace,replyWho:host,reply:c.reply.replace(/\{host\}/g,host),note:c.note};
    });
    return {
      title:{diner:"震動的手機",train:"窗外岔路",obs:"微亮螢幕"}[worldKey],
      focus:{diner:[58,55,1.5],train:[75,35,1.55],obs:[62,55,1.5]}[worldKey],
      who:"旁白",cls:"narr",
      text:trig,
      choices:rawC
    };
  }
  if(sceneIdx===3){
    var recap="一路聊到這裡，我聽見了：進門時你「"+(p0?p0.memo:"先靜靜坐下")+"」，講到核心時承認了「"+(p1?p1.tag:"內心的卡點")+"」，剛才遇到干擾時你選了「"+(p2?p2.tag:"守住這一刻")+"」。\n";
    var ask="牆上店規寫著：帶走一樣，留下一樣。關於「"+wy.short+"」，今晚你要把哪一樣留在"+w.shortName+"？";
    var exC=WORRY_ACT4_EXCHANGE[focusKey].map(function(c){
      return {label:c.label,tag:c.tag,trait:c.trait,pace:c.pace,leave:c.leave,take:c.take,replyWho:host,reply:c.reply.replace(/\{host\}/g,host).replace(/\{stamp\}/g,stamp),note:c.note};
    });
    return {
      title:{diner:"留下一樣",train:"收走票根",obs:"流星劃過"}[worldKey],
      focus:{diner:[40,30,1.3],train:[35,42,1.35],obs:[50,35,1.3]}[worldKey],
      who:host,cls:w.cls,
      text:recap+ask,
      choices:exC
    };
  }
  var leftStr=p3?p3.leave:"多餘的緊繃";
  var takeStr=p3?p3.take:"今晚的安穩";
  return {
    title:{diner:"推門回廳",train:"月台道別",obs:"一包種子"}[worldKey],
    focus:[50,48,1.05],who:host,cls:w.cls,
    text:"你已經把「"+leftStr+"」留在這裡，手心握著「"+takeStr+"」。\n雨快停了，臨出門前最後問你一件小事：明天早上醒來，面對「"+wy.short+"」，你想先用什麼姿態開始？",
    choices:[
      {label:"先照顧好早餐與呼吸，晚一小時再回複雜訊息",tag:"慢啟動明晨",trait:"settle",pace:"wait",morningAnchor:"先吃一頓熱早餐、深呼吸三口，晚一小時再處理最煩人的訊息。",replyWho:host,reply:"「很好。」"+host+"幫你拉開門，「這就叫做把今天排在自己身上。去吧，登記簿在前面等你。」",note:"從安穩的晨間節奏開始，一天就不會被焦躁帶走。"},
      {label:"只挑一件最小的事動手，把「"+wy.short+"」推進一寸",tag:"先跨一小步",trait:"bound",pace:"act",morningAnchor:"只花十分鐘完成一件最小的事，替「"+wy.short+"」推進一寸，其餘交給後天。",replyWho:host,reply:"「踏實又俐落。」"+host+"笑著揮手，「走一步算一步，去報上生辰，我照命盤把整張圖給你。」",note:"用十分鐘微行動啟動，焦慮最怕具體的小步驟。"},
      {label:"把今晚這份感覺收進心裡，先不逼自己明天就有答案",tag:"保留留白空間",trait:"guard",pace:"wait",morningAnchor:"給自己一整天留白，遇事默念：「不用今天交卷，我已經走在路上。」",replyWho:host,reply:"「這樣就很夠了。」"+host+"輕聲說，「答案會趕到。往前去登記簿，我把判語寫給你。」",note:"允許今天保持留白，你才聽得見真正長遠的聲音。"}
    ]
  };
}


/* ---------- 2. 狀態（單一來源，picks 統一記錄每幕選擇） ---------- */
function freshState(){return{
  focus:"love",mood:"tired",moodChosen:false,gender:"female",
  door:null,world:null,scene:0,picks:{diner:[],train:[],obs:[]},done:false,
  prologue:0,prologuePick:{},prologueTags:[],
  chart:null,verdictRevealed:false,
  unlocked:false,live:false,paid:0,checkedDays:{},
  returnTo:null,lastFocus:null,birthOrigin:null,payOrigin:null,paidChanged:false,
  typing:null,typingActive:false,choosing:false,doorOpening:false,paying:false,
  payPlan:"single",bgToken:0,run:0}}
var state=freshState();
var $=function(id){return root.querySelector("#"+id)};
function worry(){return WORRY[state.focus]||WORRY.love}
function tonightDoor(){return state.door||worry().order[0]}
function getPicks(k){return state.picks[k]||[]}
function getPick(k,idx){return getPicks(k)[idx]||null}
function cleanTags(k){return getPicks(k).map(function(p){return p.tag})}
function getLeftItem(k){var p=getPick(k,3);return (p&&p.leave)||"多餘的緊繃與催促"}
function getTakeItem(k){var p=getPick(k,3);return (p&&p.take)||WORLDS[k].endingTitle.replace(/^帶走：/,"")}
function getMorningAnchor(k){var p=getPick(k,4);return (p&&p.morningAnchor)||"先照顧好一頓熱早餐，晚一小時再打開最讓你焦慮的訊息。"}
function moodEpi(){return state.moodChosen?MOODS[state.mood].epi:"今晚帶進門的那件事，已經比進門時清楚一點了。"}

function computeArchetype(world){
  var ps=getPicks(world);
  var cY=0,cB=0,cG=0,cS=0,cAct=0,cWait=0;
  ps.forEach(function(p){
    if(p.trait==="yield")cY++;
    else if(p.trait==="bound")cB++;
    else if(p.trait==="guard")cG++;
    else if(p.trait==="settle")cS++;
    if(p.pace==="act")cAct++;else cWait++;
  });
  var a1=cY+cB,pos1=a1?Math.round((cB/a1)*100):50;
  var a2=cG+cS,pos2=a2?Math.round((cS/a2)*100):50;
  var a3=cAct+cWait,pos3=a3?Math.round((cAct/a3)*100):50;
  var key,name,badge,summary,verdictTail;
  if(cB>=2&&cAct>=2){
    key="breaker";name="破界掌燈者";badge="果斷劃界";
    summary="你已經受夠無止境的模糊與消耗，今晚每一步都在主動把界線立清楚、把時間拿回自己手上。";
    verdictTail="今晚你主動把界線立起來了——照這個力道走，事情會比想像中快明朗。";
  }else if(cS>=2){
    key="anchor";name="靜水定錨者";badge="穩健歸位";
    summary="你沒有急著在慌亂裡做大動作，反倒先穩住呼吸、把注意力拉回身體與當下，這是長遠決策最強的底盤。";
    verdictTail="你先把自己安頓穩了；等心定下來再伸手，拿到的一定更適合你。";
  }else if(cG>=2){
    key="watcher";name="守城探路者";badge="謹慎核對";
    summary="你習慣先確認終點、看清數字與退路再行動，這份謹慎過去救你不少次；接下來只要記得給自己一個小試步的窗口。";
    verdictTail="你看清風險的眼光很準；確認好退路，這一次可以放心往前跨半步。";
  }else if(cY>=2){
    key="giver";name="先讓溫柔者";badge="先顧他人";
    summary="你的第一反應常是替別人著想、怕講出來傷和氣；今晚的覺察很有價值——記得把同樣的體貼先留一份給自己。";
    verdictTail="這份溫柔很珍貴，只是今晚起，先把它排在你自己的位置上。";
  }else{
    key="balancer";name="雙衡行旅者";badge="彈性平衡";
    summary="你在照顧別人與保護自己之間保有彈性，既看得見風險，也願意保留前進的可能；照自己的節奏走就很穩。";
    verdictTail="你踩在很穩的平衡點上，順著自己的步調走就好。";
  }
  return {key:key,name:name,badge:badge,summary:summary,verdictTail:verdictTail,
    axis1Pct:Math.max(10,Math.min(90,pos1)),
    axis2Pct:Math.max(10,Math.min(90,pos2)),
    axis3Pct:Math.max(10,Math.min(90,pos3))};
}

function verdictLine(world){
  var key=world||tonightDoor();
  var base=worry().verdict[key];
  var ps=getPicks(key);
  if(!ps.length)return base;
  return base+" "+computeArchetype(key).verdictTail;
}

/* ---------- 3. 舞台：背景、時鐘、提示 ---------- */
var bg=$("bg");
var SAVE_DATA=!!(navigator.connection&&(navigator.connection.saveData||/2g/.test(navigator.connection.effectiveType||"")));
function imgVariant(src){if(SAVE_DATA)return src.replace(".webp","-s.webp");if(window.innerWidth<=900)return src.replace(".webp","-m.webp");return src}
var prefetched={};
function prefetchImg(src){if(SAVE_DATA||!src)return;var v=imgVariant(src);if(prefetched[v])return;prefetched[v]=true;var im=new Image();im.decoding="async";im.src=v}
bg.dataset.cur=imgVariant("/night/cover.webp");
function applyFocus(f){if(!f)f=[50,50,1.02];bg.style.transformOrigin=f[0]+"% "+f[1]+"%";bg.style.transform="scale("+f[2]+")"}
function setBg(src,alt,focus,dawn){state.bgArgs={src:src,alt:alt,focus:focus,dawn:!!dawn};var v=imgVariant(src),tok=++state.bgToken;bg.alt=alt;bg.classList.toggle("dawn",!!dawn);
if(bg.dataset.cur===v){applyFocus(focus);bg.style.opacity=1;return}
bg.style.opacity=0;setTimeout(function(){if(tok!==state.bgToken)return;bg.removeAttribute("srcset");
bg.onload=function(){if(tok===state.bgToken)bg.style.opacity=1};
bg.onerror=function(){if(tok===state.bgToken)bg.style.opacity=1};
bg.src=v;bg.dataset.cur=v;applyFocus(focus);
if(bg.complete&&bg.naturalWidth)bg.style.opacity=1},90)}
var screenScroll={},currentScreen="coverScreen";
function show(id,opts){opts=opts||{};
if(currentScreen&&currentScreen!==id&&$(currentScreen))screenScroll[currentScreen]=$(currentScreen).scrollTop;
root.querySelectorAll(".screen").forEach(function(x){x.classList.toggle("active",x.id===id)});
var el=$(id);el.classList.toggle("noAnim",!!opts.restore);
el.scrollTop=opts.restore?(currentScreen===id?el.scrollTop:(screenScroll[id]||0)):0;
el.scrollLeft=0;
currentScreen=id;root.dataset.screen=id;window.scrollTo(0,0)}
function setClock(t){state.clockText=t;$("clock").textContent=t}
function reveal(el){if(!el)return;var r=el.getBoundingClientRect(),vh=window.innerHeight;
if(r.bottom>vh-8||r.top<0)el.scrollIntoView({block:"nearest",behavior:reducedMotion()?"auto":"smooth"})}

(function(){function fit(){var h=window.visualViewport?window.visualViewport.height:window.innerHeight;
root.style.setProperty("--vvh",Math.round(h)+"px")}
fit();window.addEventListener("resize",fit,{signal:sig});window.addEventListener("orientationchange",function(){setTimeout(fit,120)},{signal:sig});
if(window.visualViewport)window.visualViewport.addEventListener("resize",fit,{signal:sig});
document.addEventListener("focusin",function(e){var t=e.target;
if(t&&root.contains(t)&&(t.tagName==="INPUT"||t.tagName==="SELECT"))setTimeout(function(){reveal(t)},320)},{signal:sig})})();

var overlayHistory=false;
function setOverlayLock(on){root.querySelectorAll(".screen,#topbar").forEach(function(el){
if(on){el.setAttribute("inert","");el.setAttribute("aria-hidden","true")}
else{el.removeAttribute("inert");el.removeAttribute("aria-hidden")}})}
function pushOverlay(name){try{history.pushState({overlay:name},"");overlayHistory=true}catch(e){overlayHistory=false}}
function replaceOverlay(name){try{history.replaceState({overlay:name},"")}catch(e){}}
function consumeOverlayHistory(){if(overlayHistory){overlayHistory=false;try{history.back()}catch(e){}}}
window.addEventListener("popstate",function(){overlayHistory=false;
if($("shareModal")&&$("shareModal").classList.contains("show"))closeShareModal();
else if($("passportModal")&&$("passportModal").classList.contains("show"))closePassportModal();
else if($("ritual").classList.contains("show"))closeRitual("restore");
else if($("paywall").classList.contains("show"))closePaywall()},{signal:sig});

var SCREEN_LABEL={coverScreen:"返回封面",prologueScreen:"返回序章",lobbyScreen:"返回大廳",storyScreen:"返回對話",birthScreen:"返回登記簿",verdictScreen:"返回判語",receiptScreen:"返回小票",epiScreen:"返回天亮小票"};
var toastTimer=null;
function showToast(msg){var t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},3400)}
function reducedMotion(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}
function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}

/* ---------- 4. 選項互動與鍵盤支援 ---------- */
function makeChoice(label,idx){var b=document.createElement("button");b.className="choice";b.style.setProperty("--i",idx);
b.setAttribute("aria-label",label);
b.innerHTML='<span class="cText"></span><span class="cKey" aria-hidden="true">'+(idx+1)+'</span><span class="cSeal" aria-hidden="true">選</span>';
b.querySelector(".cText").textContent=label;return b}
(function(){var ticking=false;
function lightAt(t,e){var r=t.getBoundingClientRect();if(!r.width)return;
t.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
t.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%")}
document.addEventListener("pointermove",function(e){if(ticking||e.pointerType==="touch"||!root.contains(e.target))return;
var t=e.target.closest?e.target.closest(".choice,.chip,.plan"):null;if(!t)return;
ticking=true;requestAnimationFrame(function(){lightAt(t,e);ticking=false})},{passive:true,signal:sig});
document.addEventListener("pointerdown",function(e){if(!root.contains(e.target))return;
var t=e.target.closest?e.target.closest(".choice,.chip,.plan"):null;if(!t||t.disabled)return;
lightAt(t,e);if(reducedMotion())return;
var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.7,rip=document.createElement("span");
rip.className="ripple";rip.style.width=rip.style.height=s+"px";
rip.style.left=(e.clientX-r.left)+"px";rip.style.top=(e.clientY-r.top)+"px";
t.appendChild(rip);setTimeout(function(){rip.remove()},600)},{passive:true,signal:sig})})();

document.addEventListener("keydown",function(e){if(!document.contains(root))return;
var tag=(e.target&&e.target.tagName)||"";if(tag==="INPUT"||tag==="SELECT"||tag==="TEXTAREA")return;
if(["ArrowDown","ArrowUp","ArrowRight","ArrowLeft"].indexOf(e.key)>=0){
var cur=document.activeElement;
if(!cur||cur.tagName!=="BUTTON"||!cur.parentElement)return;
var par=cur.parentElement,okPar=["choices","proChoices","pwPlans","moodChips","focusChips","genderChips"].indexOf(par.id)>=0||par.classList.contains("doors")||par.classList.contains("regBtns")||par.classList.contains("sheetBtns");
if(!okPar)return;
var group=Array.prototype.slice.call(par.querySelectorAll(":scope > button")).filter(function(x){return !x.disabled});
if(group.length<2)return;
var i=group.indexOf(cur),fwd=(e.key==="ArrowDown"||e.key==="ArrowRight");
e.preventDefault();group[(i+(fwd?1:-1)+group.length)%group.length].focus();return}
if(/^[1-9]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
if($("paywall").classList.contains("show")||$("ritual").classList.contains("show"))return;
var box=null;
if($("prologueScreen").classList.contains("active"))box=$("proChoices");
else if($("storyScreen").classList.contains("active"))box=$("choices");
else if($("lobbyScreen").classList.contains("active"))box=root.querySelector(".doors");
if(!box)return;var kids=Array.prototype.slice.call(box.children);
if(box.classList&&box.classList.contains("doors"))kids.sort(function(a,b){var ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();return Math.abs(ra.top-rb.top)>8?ra.top-rb.top:ra.left-rb.left});
var btn=kids[+e.key-1];if(btn&&!btn.disabled){e.preventDefault();btn.click()}}},{signal:sig});

function calcChartAsync(dateStr,timeStr,cityIdx,gender){
  if(!window.__genshuNightChart)return Promise.reject(new Error("engine-not-ready"));
  var cities=(window.__genshuNightBridge&&window.__genshuNightBridge.cities)||[];
  var c=cities[cityIdx]||cities[0]||{shortName:"台北",index:0};
  return window.__genshuNightChart({date:dateStr,time:timeStr||"",place:c.shortName,cityIdx:c.index,gender:gender||"female"});
}

/* ---------- 4b. 本機記憶與雨夜護照 ---------- */
function loadPassport(){
  try{var raw=window.localStorage.getItem(PASSPORT_KEY);if(!raw)return {last:null,doors:{}};var p=JSON.parse(raw);return (p&&typeof p==="object")?{last:p.last||null,doors:p.doors||{}}:{last:null,doors:{}}}catch(e){return {last:null,doors:{}}}
}
function saveNightProgress(){
  if(!state.chart||!state.unlocked)return;
  try{
    var p=loadPassport(),key=tonightDoor(),nowIso=new Date().toISOString().slice(0,10);
    var snap={
      focus:state.focus,door:key,picks:state.picks,mood:state.mood,moodChosen:state.moodChosen,gender:state.gender,
      birthMeta:{date:$("birthDate").value||"",time:$("birthTime").value||"",cityIdx:Number($("birthPlace").value)||0},
      chart:state.chart,unlocked:true,verdictRevealed:true,checkedDays:state.checkedDays,updatedAt:nowIso
    };
    p.last=snap;
    p.doors[key]={date:nowIso,focus:state.focus,verdict:verdictLine(key),archetype:computeArchetype(key).name,snap:snap};
    window.localStorage.setItem(PASSPORT_KEY,JSON.stringify(p));
    refreshCoverResume();
  }catch(e){}
}
function countChecked(world,checkedDays){
  var n=0,cd=checkedDays||state.checkedDays||{};
  for(var i=0;i<7;i++){if(cd[world+"-"+i])n++}
  return n;
}
function refreshCoverResume(){
  var bar=$("coverResumeBar"),rb=$("resumeReportBtn"),pb=$("openPassportBtn");
  var tp=$("topPassportBtn"),ep=$("epiPassportBtn");
  var p=loadPassport(),doneDoors=["diner","train","obs"].filter(function(k){return !!(p.doors&&p.doors[k])});
  var hasLast=!!(p.last&&p.last.unlocked&&p.last.chart);
  var showPass=(doneDoors.length>0||hasLast);
  if(tp){
    if(showPass){tp.textContent="護照 "+doneDoors.length+"/3";tp.hidden=false}
    else{tp.hidden=true}
  }
  if(ep){
    if(showPass){ep.textContent="看雨夜護照 · "+doneDoors.length+"/3";ep.style.display=""}
    else{ep.style.display="none"}
  }
  if(!bar||!rb||!pb)return;
  if(hasLast){
    var dk=p.last.door||"diner";
    rb.textContent="續看昨晚小票 · 進度 "+countChecked(dk,p.last.checkedDays)+"/7";
    rb.hidden=false;
  }else{rb.hidden=true}
  if(showPass){
    pb.textContent="雨夜護照 · "+doneDoors.length+"/3";
    pb.hidden=false;
  }else{pb.hidden=true}
  bar.hidden=(rb.hidden&&pb.hidden);
}
function restoreSnapshot(snap){
  if(!snap||!snap.chart)return;
  state.focus=snap.focus||"love";
  state.door=snap.door||"diner";
  state.world=state.door;
  state.picks=snap.picks||{diner:[],train:[],obs:[]};
  state.mood=snap.mood||"tired";
  state.moodChosen=!!snap.moodChosen;
  state.gender=snap.gender||"female";
  state.chart=snap.chart;
  state.unlocked=true;
  state.done=true;
  state.verdictRevealed=true;
  state.checkedDays=snap.checkedDays||{};
  selectedMonthIdx=-1;
  if(snap.birthMeta){
    if(snap.birthMeta.date)$("birthDate").value=snap.birthMeta.date;
    if(snap.birthMeta.time!==undefined)$("birthTime").value=snap.birthMeta.time;
    if(snap.birthMeta.cityIdx!=null)$("birthPlace").value=String(snap.birthMeta.cityIdx);
  }
  syncDoors();
  setClock("02:58");
  setAmbience(state.door);
  showReceipt(true,false);
}

/* ---------- 5. 主線流程 ---------- */
$("enterBtn").addEventListener("pointerdown",function(){prefetchImg("/night/city.webp");prefetchImg("/night/hall.webp")},{passive:true});
$("enterBtn").addEventListener("click",function(){buzz(8);startPrologue(0)});

function startPrologue(i){state.prologue=i;var c=PROLOGUE[i];
setClock(c.time.slice(0,5));setBg(c.img,c.alt,c.focus);
$("proChapter").textContent=c.chapter+" / 二";
var dots=$("proDots");dots.innerHTML="";
PROLOGUE.forEach(function(_,j){var d=document.createElement("i");if(j<=i)d.className="on";dots.appendChild(d)});
$("proTime").textContent=c.time;$("proTitle").textContent=c.title;
var txt=c.text;
if(i===1){var di=WORRY_DOOR_INTRO[state.focus]||WORRY_DOOR_INTRO.love;txt+="\n你帶進門的是「"+worry().short+"」——"+worry().question+"\n· "+di.diner+"\n· "+di.train+"\n· "+di.obs;}
$("proSkip").style.visibility=i===0?"hidden":"visible";
$("proSkip").textContent="跳過，進大廳";
$("proText").textContent=txt;
$("proReply").className="";$("proReply").textContent="";
$("proNextRow").className="";
$("proMetaBack").setAttribute("aria-label",i===0?"返回封面":"返回上一幕");
$("proChangeHint").textContent=i===0?"選一件就好，之後還能改。":"選一扇門就好，之後還能改。";
$("proChangeHint").className="show";
var recDoor=worry().order[0];
var box=$("proChoices");box.innerHTML="";
function applyPick(ch,b,silent){
  var prev=state.prologuePick[i];
  if(prev&&prev.tag!==ch.tag){
    var stillUsed=Object.keys(state.prologuePick).some(function(k){return +k!==i&&state.prologuePick[k].tag===prev.tag});
    if(!stillUsed)state.prologueTags=state.prologueTags.filter(function(t){return t!==prev.tag})}
  state.prologuePick[i]={tag:ch.tag,door:ch.door||null};
  if(state.prologueTags.indexOf(ch.tag)<0)state.prologueTags.push(ch.tag);
  if(ch.focus)state.focus=ch.focus;
  if(ch.door)state.door=ch.door;
  box.querySelectorAll(".choice").forEach(function(x){var mine=x===b;
    x.classList.toggle("picked",mine);x.classList.toggle("notPicked",!mine);
    x.setAttribute("aria-pressed",mine?"true":"false")});
  if(ch.door){var dw=WORLDS[ch.door];setBg(dw.img,dw.alt,[50,45,1.1]);
    $("proNext").textContent="推開「"+dw.shortName+"」的門 →"}
  else{applyFocus([c.focus[0],c.focus[1],c.focus[2]+0.06]);$("proNext").textContent=c.next}
  var r=$("proReply");r.className="";void r.offsetWidth;r.textContent=ch.reply;r.className="show";
  $("proNextRow").className="show";
  $("proChangeHint").textContent="選錯也沒關係，點另一個就好——掌櫃不催你。";
  $("proChangeHint").className="show";
  if(!silent){buzz(10);chime();setTimeout(function(){reveal($("proNextRow"))},60)}}
c.choices.forEach(function(ch,ci){
  var lbl=ch.label+(i===1&&ch.door===recDoor?"（最貼合今晚這件事）":"");
  var b=makeChoice(lbl,ci);b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(e){applyPick(ch,b,b.classList.contains("picked"));
    if(e.detail===0)$("proNext").focus({preventScroll:true})});
  box.appendChild(b)});
var saved=state.prologuePick[i];
if(saved){var si=c.choices.findIndex(function(ch){return ch.tag===saved.tag});
  if(si>=0)applyPick(c.choices[si],box.children[si],true)}
show("prologueScreen");$("proCard").focus({preventScroll:true})}

$("proNext").addEventListener("click",function(){buzz(8);
  if(state.prologue<PROLOGUE.length-1){prefetchImg("/night/hall.webp");startPrologue(state.prologue+1)}
  else startWorld(tonightDoor())});
$("proMetaBack").addEventListener("click",function(){buzz(6);
  if(state.prologue>0)startPrologue(state.prologue-1);
  else{setBg("/night/cover.webp","雨夜巷子盡頭亮著溫暖燈光的三扇門",[50,50,1.02]);setClock("23:47");setAmbience("cover");refreshCoverResume();show("coverScreen",{restore:true})}});
$("proSkip").addEventListener("click",function(){goLobby()});

function syncDoors(){var rec=tonightDoor();
["diner","train","obs"].forEach(function(k){
  var d=root.querySelector('.door[data-world="'+k+'"]'),b=$("badge-"+k),isTonight=k===rec;
  d.classList.toggle("recommended",isTonight);
  d.classList.toggle("futureDoor",!isTonight);
  d.classList.toggle("done",state.done&&isTonight);
  b.textContent=BADGE_LABEL[k]+(state.done?(state.unlocked&&isTonight?" · 報告已啟封":isTonight?" · 今晚這一扇":" · 留給下一個雨夜"):"");
  b.classList.toggle("unlocked",!!(state.unlocked&&isTonight));
  d.querySelector(".doorCta").textContent=state.done&&isTonight?"再走一次 →":state.done?"留給下一個雨夜 · 下次再推":"推門進去 →";
  d.querySelector(".recTag").textContent=state.done?"今晚這一扇":"掌櫃建議";
  d.setAttribute("aria-label",WORLDS[k].name+"，"+BADGE_LABEL[k]+(state.done?(isTonight?"，今晚這一扇":"，留給下一個雨夜"):(isTonight?"，掌櫃建議這一扇":"，今晚也可以推這扇"))+(state.done&&isTonight?"，已走完，可再走一次":""))})}

function goLobby(restore){setBg("/night/hall.webp","店內大廳並排三扇門：湯的熱氣、列車圓窗與星空植物",[50,45,1.08]);setAmbience("cover");
show("lobbyScreen",{restore:!!restore});setClock(state.done?"02:58":"00:05");
$("lobbyBack").textContent=state.done?"← 返回天亮小票":"← 返回序章";
$("dawnBtn").classList.toggle("show",state.done);
var wt=$("worryThread");
wt.innerHTML="今晚你帶進門的，是<b>"+worry().short+"</b>——"+worry().question+
  (state.done?"<br>這一門走完了。其他兩扇，留給下一個雨夜。":"<br>推開一扇門慢慢聊；判語，要等走完、報上生辰才說。");
wt.className="show";
renderChartPills();syncDoors();
root.querySelector(".lobbyHead h2").textContent=state.done?"今晚這一門，走完了":"今晚一扇門";
$("journey").innerHTML=state.done?'<span>選一件事 ✓</span><i>→</i><span>選一扇門 ✓</span><i>→</i><span>走完對話 ✓</span><i>→</i><span class="now">判語與小票</span>':'<span>選一件事</span><i>→</i><span class="now">選一扇門</span><i>→</i><span>走完對話</span><i>→</i><span>判語與小票</span>';
if(!state.done)setTimeout(function(){prefetchImg(WORLDS[tonightDoor()].img)},700)}

$("lobbyBack").addEventListener("click",function(){buzz(6);
if(state.done)epilogue(true);else startPrologue(state.prologue)});
root.querySelectorAll(".door").forEach(function(d){
d.addEventListener("pointerdown",function(){prefetchImg(WORLDS[d.getAttribute("data-world")].img)},{passive:true});
d.addEventListener("click",function(){var key=d.getAttribute("data-world");
  if(state.done&&key!==tonightDoor()){buzz(6);showToast("這扇門留給下一個雨夜——今晚先把這一件事說完");return}
  if(state.doorOpening)return;state.doorOpening=true;buzz(12);
  root.querySelectorAll(".door").forEach(function(x){x.classList.toggle("opening",x===d);x.classList.toggle("dimmedDoor",x!==d)});
  setTimeout(function(){state.doorOpening=false;
    root.querySelectorAll(".door").forEach(function(x){x.classList.remove("opening","dimmedDoor")});
    startWorld(key)},reducedMotion()?0:430)})});

/* ----- 五幕動態連動對話 ----- */
function startWorld(key){state.door=key;state.world=key;state.scene=0;state.run++;
state.done=false;state.verdictRevealed=false;state.picks[key]=[];
var w=WORLDS[key];$("worldName").textContent=w.name;
var s0=buildSceneData(key,0,state.focus,[]);
setBg(w.img,w.alt,s0.focus);show("storyScreen");renderScene()}

var backArmed=false;
function resetBackBtn(){backArmed=false;clearTimeout(backTimer);var b=$("backBtn");b.textContent="← 回大廳";b.classList.remove("armed")}
$("backBtn").addEventListener("click",function(){
if(state.scene>0&&getPicks(state.world).length&&!backArmed){backArmed=true;var b=$("backBtn");
  b.textContent="確定離開？再按一次，進度不保留";b.classList.add("armed");
  backTimer=setTimeout(resetBackBtn,3200);return}
resetBackBtn();state.run++;clearInterval(state.typing);state.typingActive=false;goLobby(true)});

function syncChoiceState(){var dis=!!state.typingActive;
root.querySelectorAll("#choices .choice").forEach(function(b){b.disabled=!!state.choosing;
  if(dis){b.classList.add("waiting");b.classList.remove("ready")}
  else if(!b.classList.contains("ready")){b.classList.remove("waiting");b.classList.add("ready")}});
$("nextBtn").disabled=dis;$("typeHint").style.display=dis?"block":"none"}

var finishTyping=null;
function typeLine(text,instant){var el=$("line");clearInterval(state.typing);
el.style.minHeight="";el.textContent=text;
el.style.minHeight=el.offsetHeight+"px";
function done(){clearInterval(state.typing);state.typingActive=false;finishTyping=null;el.textContent=text;
  var sr=$("srLine");if(sr)sr.textContent=text;syncChoiceState()}
finishTyping=done;
if(instant||reducedMotion()){done();return}
state.typingActive=true;el.textContent="";syncChoiceState();var i=0;
state.typing=setInterval(function(){i++;el.textContent=text.slice(0,i);if(i>=text.length)done()},32)}

$("dialog").addEventListener("click",function(e){
if(state.typingActive&&finishTyping&&!e.target.closest("button"))finishTyping()});

function setHostAvatar(who,world){
  var av=$("hostAvatar");if(!av)return;
  if(!who||who==="旁白"){av.hidden=true;return}
  av.src=world.hostImg;av.alt=who;av.hidden=false;
}
function renderScene(instant){
  var key=state.world,w=WORLDS[key],sc=buildSceneData(key,state.scene,state.focus,getPicks(key));
  setAmbience(key);
  if(state.scene===1)prefetchImg(w.climaxImg);
  var sceneBg=(state.scene===2||state.scene===3)?w.climaxImg:w.img;
  setBg(sceneBg,w.alt,sc.focus);
  setClock(SCENE_CLOCKS[state.scene]);
  var st=$("storyThread");
  st.innerHTML="今晚這一件事：<b>"+worry().short+"</b> "+worry().question;
  st.className="show";
  resetBackBtn();
  $("sceneCount").textContent="第 "+(state.scene+1)+" / 5 幕"+(sc.title?" · "+sc.title:"");
  var dots=$("dots");dots.innerHTML="";
  for(var i=0;i<5;i++){var d=document.createElement("i");if(i<=state.scene)d.className="on";dots.appendChild(d)}
  var sp=$("speaker");sp.textContent=sc.who;sp.className=sc.cls;
  setHostAvatar(sc.who,w);
  var prev=$("scenePrev");prev.hidden=state.scene===0;prev.textContent="← 上一幕";
  typeLine(sc.text,instant);$("nextRow").className="";
  var box=$("choices");box.innerHTML="";box.classList.remove("gone");
  sc.choices.forEach(function(c,ci){
    var b=makeChoice(c.label,ci);
    b.addEventListener("click",function(){choose(c,ci,sc.title,b)});
    box.appendChild(b);
  });
  syncChoiceState();
}

function pickThen(btn,proceed){
if(state.choosing)return;state.choosing=true;
var box=$("choices"),world=state.world,scene=state.scene,run=state.run;
box.querySelectorAll(".choice").forEach(function(x){x.disabled=true;
  x.classList.toggle("picked",x===btn);x.classList.toggle("dimmed",x!==btn)});
buzz(14);chime();
setTimeout(function(){box.classList.add("gone");
  setTimeout(function(){state.choosing=false;box.classList.remove("gone");
    if(state.run!==run||state.world!==world||state.scene!==scene||!$("storyScreen").classList.contains("active"))return;
    proceed()},reducedMotion()?0:180)},reducedMotion()?0:460)}

function choose(c,ci,sceneTitle,btn){if(state.typingActive&&finishTyping)finishTyping();
pickThen(btn,function(){var w=WORLDS[state.world];
state.picks[state.world].push({
  act:state.scene,
  actTitle:sceneTitle||ACT_TITLES[state.world][state.scene],
  idx:ci,
  label:c.label,
  tag:c.tag,
  trait:c.trait||"settle",
  pace:c.pace||"wait",
  memo:c.memo||c.tag,
  leave:c.leave||"",
  take:c.take||"",
  morningAnchor:c.morningAnchor||"",
  note:c.note||"這一步是你今晚親手選的方向。"
});
var sp=$("speaker");sp.textContent=c.replyWho;sp.className=(c.replyWho==="旁白")?"narr":w.cls;
setHostAvatar(c.replyWho,w);
var prev=$("scenePrev");prev.hidden=false;prev.textContent="改選這一幕";
$("choices").innerHTML="";typeLine(c.reply);
var last=state.scene>=4;
$("nextBtn").textContent=last?"走完這一門 · 去登記簿":"繼續";
$("nextRow").className="show";syncChoiceState();
$("dialog").focus({preventScroll:true});
setTimeout(function(){reveal($("nextRow"))},60)})}

$("scenePrev").addEventListener("click",function(){buzz(6);
clearInterval(state.typing);state.typingActive=false;state.run++;
if($("nextRow").classList.contains("show")){state.picks[state.world].pop();renderScene(true)}
else if(state.scene>0){state.scene--;state.picks[state.world].pop();renderScene(true)}
setTimeout(function(){reveal($("dialog"))},60)});

$("nextBtn").addEventListener("click",function(){buzz(8);
if(state.scene<4){state.scene++;renderScene();
  setTimeout(function(){reveal($("dialog"))},60)}
else finishWorld()});

function finishWorld(){state.done=true;prefetchImg("/night/threshold.webp");prefetchImg("/night/dawn.webp");
if(state.chart)showVerdict();else goBirth("verdict")}

/* ----- 登記生辰（40 城真太陽時＋十二時辰＋主站互通） ----- */
function refreshStudioBanner(){
  var bn=$("studioProfileBanner"),txt=$("studioProfileText");
  if(!bn||!txt)return;
  var prof=window.__genshuNightBridge&&window.__genshuNightBridge.readStudioProfile();
  if(prof&&prof.date){
    txt.textContent="偵測到玄樞命盤："+prof.date+(prof.time?" "+prof.time:"（時辰未填）")+" · "+prof.cityShort;
    bn.hidden=false;
  }else{bn.hidden=true}
}
function syncBirthUI(){var w=WORLDS[tonightDoor()];
$("birthErr").style.display="none";
refreshStudioBanner();
$("regTitle").innerHTML=state.chart?"登記簿上，<br>要改一下嗎？":"這一門走完了，<br>報上生辰吧";
$("regLead").innerHTML="你今晚五幕的選擇，"+w.host+"都記下來了。<br>"+
  "判語不先猜——報上生辰，"+w.host+"照你的命盤、配上你剛剛親手選的路，"+
  "把「"+worry().short+"」說成<b>只屬於你</b>的那一句。<br>"+
  "判語免費。不想填也沒關係，只是那句話，會先留在登記簿裡。";
$("birthGo").textContent=state.chart?"寫進登記簿 · 更新判語":"寫進登記簿 · 聽我的判語";
$("birthSkip").textContent=state.chart?"不改了，回去":"先不填，判語先留著";
root.querySelectorAll("#focusChips .chip").forEach(function(ch){var on=ch.getAttribute("data-focus")===state.focus;
  ch.classList.toggle("on",on);ch.setAttribute("aria-pressed",on?"true":"false")});
root.querySelectorAll("#moodChips .chip").forEach(function(ch){var on=state.moodChosen&&ch.getAttribute("data-mood")===state.mood;
  ch.classList.toggle("on",on);ch.setAttribute("aria-pressed",on?"true":"false")})}

function goBirth(returnTo){state.returnTo=returnTo||"verdict";
if(currentScreen!=="birthScreen")state.birthOrigin=currentScreen;
syncBirthUI();
$("birthBack").textContent="← "+(SCREEN_LABEL[state.birthOrigin]||"返回");
setBg("/night/threshold.webp","門內櫃檯上攤著登記簿與一杯熱茶",[58,45,1.1]);setAmbience("cover");show("birthScreen")}

function afterBirth(){var mode=state.returnTo;state.returnTo=null;
if(state.chart&&state.done&&(!state.verdictRevealed||mode==="verdict"))showVerdict({restore:mode==="verdict"&&state.verdictRevealed,quiet:mode==="verdict"&&state.verdictRevealed});
else if(mode==="epi")epilogue(true);
else if(mode==="receipt")showReceipt(false,true);
else if(state.done)showReceipt();
else goLobby(true)}

$("birthBack").addEventListener("click",function(){buzz(6);var o=state.birthOrigin;
if(o==="storyScreen"){var w=WORLDS[state.world];
  $("storyThread").innerHTML="今晚這一件事：<b>"+worry().short+"</b> "+worry().question;
  var curSc=buildSceneData(state.world,state.scene,state.focus,getPicks(state.world));
  setBg(w.img,w.alt,curSc.focus);setClock(SCENE_CLOCKS[state.scene]);
  show("storyScreen",{restore:true})}
else if(o==="verdictScreen")showVerdict({restore:true,quiet:true});
else if(o==="receiptScreen")showReceipt(false,true);
else if(o==="epiScreen")epilogue(true);
else if(o==="lobbyScreen")goLobby(true);
else{setBg("/night/cover.webp","雨夜巷子盡頭亮著溫暖燈光的三扇門",[50,50,1.02]);setClock("23:47");setAmbience("cover");refreshCoverResume();show("coverScreen",{restore:true})}});

function chipGroup(sel,apply){root.querySelectorAll(sel+" .chip").forEach(function(ch){
ch.setAttribute("aria-pressed",ch.classList.contains("on")?"true":"false");
ch.addEventListener("click",function(){var wasOn=ch.classList.contains("on");
  root.querySelectorAll(sel+" .chip").forEach(function(x){x.classList.remove("on");x.setAttribute("aria-pressed","false")});
  ch.classList.add("on");ch.setAttribute("aria-pressed","true");
  if(!wasOn)buzz(6);apply(ch)})})}
chipGroup("#focusChips",function(ch){state.focus=ch.getAttribute("data-focus");syncBirthUI()});
chipGroup("#genderChips",function(ch){state.gender=ch.getAttribute("data-gender")});
chipGroup("#moodChips",function(ch){state.mood=ch.getAttribute("data-mood");state.moodChosen=true});
(function(){var t=new Date(),iso=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
$("birthDate").max=iso})();

$("birthGo").addEventListener("click",function(){var date=$("birthDate").value,err=$("birthErr");
if(!date){err.textContent="先填出生日期，掌櫃才翻得到你的那一頁。";err.style.display="block";$("birthDate").focus();return}
var y=+date.split("-")[0];
if(y<1900||date>$("birthDate").max){err.textContent="這個日期好像不太對，再確認一下出生日期。";err.style.display="block";$("birthDate").focus();return}
err.style.display="none";
var goBtn=$("birthGo");goBtn.disabled=true;var goText=goBtn.textContent;goBtn.textContent="開盤中…";
var cityIdx=Number($("birthPlace").value)||0;
var timeVal=$("birthShichen")&&!$("birthShichen").hidden?$("birthShichen").value:$("birthTime").value;
if($("birthShichen")&&!$("birthShichen").hidden)$("birthTime").value=timeVal;
calcChartAsync(date,timeVal,cityIdx,state.gender).then(function(chart){
  state.chart=chart;state.unlocked=true;selectedMonthIdx=-1;
  var chk=$("syncStudioChk");
  if(chk&&chk.checked&&window.__genshuNightBridge){
    var cities=window.__genshuNightBridge.cities||[];
    var c=cities[cityIdx]||cities[0]||{shortName:"台北",index:0};
    window.__genshuNightBridge.syncToStudioProfile({date:date,time:timeVal,place:c.shortName,cityIdx:c.index,gender:state.gender});
  }
  saveNightProgress();
  goBtn.disabled=false;goBtn.textContent=goText;chime();afterBirth();
}).catch(function(){
  goBtn.disabled=false;goBtn.textContent=goText;
  err.textContent="排盤時出了點狀況，確認日期時間後再試一次。";err.style.display="block";
});
});
$("birthSkip").addEventListener("click",function(){afterBirth()});

function renderChartPills(){var box=$("chartPills"),c=state.chart;
if(!c){box.className="";box.innerHTML="";return}
box.className="show";
box.innerHTML=(state.moodChosen?'<span class="cpill">今晚 · <b>'+MOODS[state.mood].label+'</b></span>':"")+
'<span class="cpill">日主 <b>'+c.dayMaster+'</b></span><span class="cpill">'+c.pillars.join(" · ")+'</span>'+
'<span class="cpill">太陽 <b>'+c.sun+'</b></span><span class="cpill">屬<b>'+c.animal+'</b> · 問'+FOCUS[state.focus].label+'</span>'}

/* ---------- 6. 判語揭曉 ---------- */
var RBRAND='<div class="rBrand" aria-label="GENSHU · 玄樞"><svg class="gMark" viewBox="0 0 40 40" aria-hidden="true"><use href="#genshuMark"/></svg><b>GENSHU</b><span class="gDiv" aria-hidden="true"></span><span>玄樞</span></div>';
var FREE_STAR_SVG='<svg class="freeStar" viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 0l1.3 4.7L12 6 7.3 7.3 6 12 4.7 7.3 0 6l4.7-1.3z" fill="currentColor"/></svg>';
var FREE_BTN_HTML='<span class="ticketMain">解鎖今晚八章報告</span><span class="ticketStub">'+FREE_STAR_SVG+'<span>限時免費</span><s aria-label="原價399元">399</s></span>';
var FREE_OPEN_HTML='<span class="ticketMain">翻開今晚八章報告</span><span class="ticketStub"><span>限時免費</span></span>';
var FREE_PAPER_TICKET='<span class="freeTicketPaper"><span class="freeTicketMark">'+FREE_STAR_SVG+'<span>贈票</span></span><span class="freeTicketBody"><span>限時免費</span><s aria-label="原價399元">NT$399</s></span></span>';

function plateHTML(w,caption){return '<figure class="reportPlate"><img src="'+w.img.replace(".webp","-s.webp")+'" srcset="'+w.img.replace(".webp","-s.webp")+' 480w, '+w.img.replace(".webp","-m.webp")+' 828w" sizes="(max-width:760px) 240px, 640px" loading="lazy" decoding="async" alt="'+w.alt+'" /><span class="plateSeal" style="color:'+w.color+';border-color:'+w.color+'">'+w.stamp+'</span><figcaption>'+caption+'</figcaption></figure>'}

function verdictBasis(world){var c=state.chart,p1=getPick(world,1),p3=getPick(world,3);
var arch=computeArchetype(world);
var basis;
if(world==="diner"){
  var xy=(c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak;
  basis="四柱 "+c.pillars.join("／")+"，日主 "+c.dayMaster+(c.patternName?"（"+c.patternName+"）":"")+"，喜用偏「"+xy+"」、五行 "+c.strong+" 旺而 "+c.weak+" 弱。阿靜說這鍋湯宜補"+TASTE[c.weak]+"，把"+c.weak+"慢慢養回。";
}else if(world==="train"){
  var fp=c.focusPalaces&&c.focusPalaces[state.focus];
  basis="屬"+c.animal+"，"+(c.mingStars&&c.mingStars.length?"命宮坐 "+c.mingStars.slice(0,2).join("・"):"今年行 "+c.curGz+" 年")+(fp?"，專看「"+fp.label+"」落 "+fp.branch+" 宮":"")+"。列車正駛過你 "+Math.floor(c.age/10)*10+" 歲這十年的區間。";
}else{
  var lt=c.liveTransits&&c.liveTransits[0];
  basis="太陽"+c.sun+(c.moon?"、月亮"+c.moon:"")+(c.rising?"、上升"+c.rising:"")+(lt?"；當下「"+lt.transitPlanet+lt.aspectType+"本命"+lt.natalPlanet+"」正觸動這一題":"")+"。";
}
var choiceRecap=(p1?"第二幕你承認「"+p1.tag+"」，":"")+(p3?"第四幕選擇留下「"+p3.leave+"」，":"")+"綜合五幕軌跡屬於「<b>"+arch.name+"</b>」。";
return basis+"<br>"+choiceRecap+"這句判語由裝置本機確定性引擎實算，再結合你今晚的選擇整理出來。"}

function showVerdict(opts){opts=opts||{};var key=tonightDoor(),w=WORLDS[key];
state.verdictRevealed=true;setClock("02:58");
$("verdictCard").innerHTML=RBRAND+'<div class="rShop">夜間營業</div><div class="rSub">'+w.name+' · '+w.host+'親手給你的判語</div><hr>'
+plateHTML(w,w.name+' · '+w.host+'為你留的這一頁')
+'<p class="verdictKicker">判 語 · 照 你 的 命 盤 說</p>'
+'<p class="verdictQuote">「'+verdictLine(key)+'」</p>'
+'<p class="verdictBasis">'+verdictBasis(key)+'</p><hr>'
+'<p class="bridgeLine">這一句只是今晚點亮的第一盞燈。<br>完整的三脈圖譜、煩惱專題深析、十二月流年曲線、人物畫像與七日實驗，'+w.host+'都寫在八章報告裡。</p><hr>'
+'<p class="rFoot">這一句，免費送你 · 雨夜裡，留一盞燈給自己</p>';
$("verdictDeep").innerHTML=FREE_BTN_HTML;
setBg(w.img,w.alt,[50,50,1.02]);show("verdictScreen",{restore:!!opts.restore});
if(!opts.quiet)chime()}

$("verdictBack").addEventListener("click",function(){buzz(6);goBirth("verdict")});
$("verdictDeep").addEventListener("click",function(){buzz(8);
if(state.chart){state.unlocked=true;openRitual()}else goBirth("verdict")});
$("verdictReceipt").addEventListener("click",function(){buzz(8);showReceipt()});

/* ---------- 7. 小票／八章深度報告與天亮收尾 ---------- */
function threadHTML(world){var w=worry();
return '<p class="threadLine">今晚你帶進門的，是<b>'+w.short+'</b>——'+w.question+'<br>'+
(state.verdictRevealed?WORLDS[world].host+'照你的命盤給的判語：「'+verdictLine(world)+'」'
:"判語還留在登記簿裡——報上生辰，"+WORLDS[world].host+"就照你的命盤說給你聽。")+'</p>'}

function renderReceipt(){var key=tonightDoor(),w=WORLDS[key];
var rows=cleanTags(key).map(function(t,i){return "<li><span>第 "+(i+1)+" 幕選擇</span><span>"+esc(t)+"</span></li>"}).join("");
$("receiptCard").innerHTML=RBRAND+'<div class="rShop">夜間營業</div><div class="rSub">'+w.name+' · 給自己的小票</div><hr>'
+plateHTML(w,w.name+' · '+w.host+'為你留的這一頁')
+'<div class="rStamp" style="color:'+w.color+';border-color:'+w.color+'">'+w.stamp+'</div>'
+"<h2>"+w.endingTitle+"</h2>"
+'<p class="rText">'+w.endingText.replace(/\n/g,"<br>")+"</p><hr>"+threadHTML(key)+"<hr>"
+'<ul class="rList">'+rows+"</ul><hr>"+deepHTML(key)+"<hr>"+(state.live?liveHTML()+"<hr>":"")
+'<p class="bridgeLine">今晚這一件事，說到這裡。其他兩扇門留給下一個雨夜——<br>櫃檯那邊，燈已經調亮，天快亮了。</p><hr>'
+'<p class="rFoot">謝謝你今晚來坐坐 · 雨夜再見<br>今晚八章深度報告限時免費解鎖，啟封後都在小票裡，慢慢看</p>';
$("downloadBtn").style.display=state.unlocked?"":"none";
if($("shareBtn"))$("shareBtn").style.display=state.chart?"":"none";
if($("printBtn"))$("printBtn").style.display=state.unlocked?"":"none";
$("copyBtn").textContent="複製給自己的話";
$("receiptBack").textContent=state.verdictRevealed?"← 返回判語":"← 回大廳";
if(state.unlocked)saveNightProgress();
attachReportScrollSpy();}

function attachReportScrollSpy(){
  if(repSpyObserver){repSpyObserver.disconnect();repSpyObserver=null}
  if(typeof IntersectionObserver==="undefined"||!state.unlocked)return;
  var scroller=$("receiptScreen");
  var secs=root.querySelectorAll("#receiptCard .repSec");
  if(!scroller||!secs.length)return;
  repSpyObserver=new IntersectionObserver(function(entries){
    var vis=entries.filter(function(en){return en.isIntersecting}).sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top});
    if(!vis.length)return;
    var idx=vis[0].target.id.replace("repSec","");
    var nav=root.querySelector("#receiptCard .repNav");
    if(!nav)return;
    var activeBtn=null;
    nav.querySelectorAll("button").forEach(function(b){
      var hit=b.getAttribute("data-rep")===idx;
      b.classList.toggle("on",hit);
      if(hit)activeBtn=b;
    });
    if(activeBtn&&activeBtn.scrollIntoView){
      var nr=nav.getBoundingClientRect(),br=activeBtn.getBoundingClientRect();
      if(br.left<nr.left+8||br.right>nr.right-8){nav.scrollLeft+=br.left-nr.left-24}
    }
  },{root:scroller,rootMargin:"-18% 0px -60% 0px",threshold:0.05});
  secs.forEach(function(s){repSpyObserver.observe(s)});
}

function scrollReportTo(target){
  var scroller=$("receiptScreen");
  if(!scroller||!target)return;
  var sr=scroller.getBoundingClientRect(),tr=target.getBoundingClientRect();
  var top=Math.max(0,scroller.scrollTop+tr.top-sr.top-128);
  scroller.scrollTo({top:top,left:0,behavior:reducedMotion()?"auto":"smooth"});
}
function showReceipt(scrollDeep,restore){var w=WORLDS[tonightDoor()];
renderReceipt();setBg(w.img,w.alt,[50,50,1.02]);show("receiptScreen",{restore:!!restore&&!scrollDeep});
if(scrollDeep){var d=root.querySelector("#receiptCard .deepBox");
  if(d)setTimeout(function(){scrollReportTo(d)},80)}}

$("receiptBack").addEventListener("click",function(){buzz(6);
if(state.verdictRevealed)showVerdict({restore:true,quiet:true});else goLobby(true)});
$("receiptNext").addEventListener("click",function(){epilogue()});
$("dawnBtn").addEventListener("click",function(){epilogue()});
$("epiLobbyBtn").addEventListener("click",function(){buzz(8);goLobby(true)});
$("epiBack").addEventListener("click",function(){buzz(6);showReceipt(false,true)});

function futureDoorsHTML(){var names={diner:"深夜食堂 · 阿靜",train:"夜行列車 · 阿嵐",obs:"屋頂溫室 · 阿星"};
var rest=["diner","train","obs"].filter(function(k){return k!==tonightDoor()});
return '<div class="futureBox"><div class="lbHead">其他門 · 留給下一個雨夜</div>'+
'<p>今晚只說一件事、一份報告。<b>'+rest.map(function(k){return names[k]}).join("、")+'</b>還亮著燈，但留到之後再慢慢走。</p>'+
'<p>下一個雨夜，帶著新的煩惱再來推另一扇——每扇門，都照你的命盤慢慢說。</p></div>'}

function epiStatusHTML(key){var w=WORLDS[key];
if(state.unlocked)return '<div class="deepBox"><div class="lbHead">今晚這一份報告 · 已啟封</div>'+
'<p>'+w.host+'把「'+worry().short+'」寫完了，完整八章都在你的小票裡，隨時可以回去慢慢看。</p>'+
(state.live?"<p>活盤也啟動了，明早開始，每天一句陪你走 30 天。</p>":"")+'</div>';
if(!state.chart)return '<div class="lockedBox"><div class="lbHead">判語還留在登記簿裡</div>'+
'<p class="lbTeaser">'+w.host+'說：「判語不先猜。報上生辰，我照你的命盤，配上你今晚的選擇，說給你聽——免費。」</p>'+
'<button class="unlockBtn alt" data-birth="epi">報上生辰 · 聽我的判語</button></div>';
return '<div class="lockedBox"><div class="lbHead">今晚這一份報告 · 還封著'+FREE_PAPER_TICKET+'</div>'+
'<p class="lbTeaser">'+worry().teaser[key]+'<br>判語你已經聽到了，剩下的來龍去脈，都寫在這一頁裡。</p>'+
'<button class="unlockBtn ticketBtn" data-unlock="1">'+FREE_BTN_HTML+'</button></div>'}

function renderEpi(){var k=tonightDoor(),w=WORLDS[k];
var rows="<li><span>"+w.shortName+"</span><span>"+cleanTags(k).join(" · ")+"</span></li>";
$("epiCard").innerHTML=RBRAND+'<div class="rShop">夜間營業</div><div class="rSub">今晚的小票 · 一件事 · 一扇門 · 一份報告</div><hr>'
+plateHTML(w,w.name+' · '+w.host+'今晚為你留的這一頁')
+threadHTML(k)+"<hr>"
+'<ul class="rList">'+rows+"</ul><hr>"
+'<p class="rText">'+w.endingText.replace(/\n/g,"<br>")+'<br>'+moodEpi()+'</p><hr>'
+epiStatusHTML(k)+"<hr>"+futureDoorsHTML()+"<hr>"
+'<p class="rFoot">看完這一夜，關掉頁面，好好生活。<br>下一個雨夜，巷子裡燈亮著，就是開著。</p>';
$("copyEpiBtn").textContent="複製今晚的小票";
$("downloadEpiBtn").style.display=state.unlocked?"":"none"}

function epilogue(restore){setClock("05:47");renderEpi();
setBg("/night/dawn.webp","雨停後清晨的巷子，人走向晨光",[50,45,1.05],true);setAmbience("cover");
show("epiScreen",{restore:!!restore})}

var againArmed=false,againTimer=null;
$("againBtn").addEventListener("click",function(){
if(!againArmed){againArmed=true;this.textContent="確定重新開始？解鎖與生辰會清除";
  var b=this;againTimer=setTimeout(function(){againArmed=false;b.textContent="再逛一次"},3600);return}
clearTimeout(againTimer);againArmed=false;this.textContent="再逛一次";
clearInterval(state.typing);state=freshState();
$("birthDate").value="";$("birthTime").value="";$("birthPlace").selectedIndex=0;
$("birthErr").style.display="none";
$("paywall").classList.remove("show");$("ritual").classList.remove("show");
setOverlayLock(false);consumeOverlayHistory();screenScroll={};
syncDoors();setClock("23:47");setAmbience("cover");refreshCoverResume();
setBg("/night/cover.webp","雨夜巷子盡頭亮著溫暖燈光的三扇門",[50,50,1.02]);show("coverScreen")});

function copyText(text,btn,doneLabel){
function ok(){btn.textContent=doneLabel;setTimeout(function(){btn.textContent=doneLabel.replace("已複製","複製")},2200)}
function fallback(){var ta=document.createElement("textarea");ta.value=text;ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");ok()}catch(e){btn.textContent="複製失敗，請截圖保存"}
  document.body.removeChild(ta)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(ok).catch(fallback);
else fallback()}
function htmlText(html){var d=document.createElement("div");d.innerHTML=html;
return d.textContent.replace(/\s+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim()}
function reportText(){var k=tonightDoor(),w=WORLDS[k];
var t="GENSHU · 玄樞｜夜間營業 · "+w.name+"\n今晚帶進門的："+worry().short+" "+worry().question+"\n"+
(state.verdictRevealed?w.host+"照我的命盤給的判語：「"+verdictLine(k)+"」\n":"")+
w.endingTitle+"\n"+w.endingText+"\n我的五幕選擇："+cleanTags(k).join(" · ");
if(state.unlocked)t+="\n\n—— 今晚八章深度報告 ——\n"+htmlText(deepHTML(k));
return t}
function epiText(){var k=tonightDoor(),w=WORLDS[k];
var t="GENSHU · 玄樞｜夜間營業 · 今晚的小票\n今晚帶進門的："+worry().short+" "+worry().question+"\n"+
(state.verdictRevealed?w.host+"照我的命盤給的判語：「"+verdictLine(k)+"」\n":"")+
w.name+"："+cleanTags(k).join(" · ")+"\n"+moodEpi();
if(state.unlocked)t+="\n\n—— 今晚八章深度報告 ——\n"+htmlText(deepHTML(k));
if(state.live)t+="\n\n—— 活盤 ——\n"+htmlText(liveHTML());
return t+"\n\n其他門留給下一個雨夜。\n\n看完這一夜，關掉頁面，好好生活。"}
function downloadText(name,text){var blob=new Blob([text],{type:"text/plain;charset=utf-8"});
var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;
document.body.appendChild(a);a.click();
setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400)}
$("copyBtn").addEventListener("click",function(){copyText(reportText(),this,"已複製給自己的話")});
$("downloadBtn").addEventListener("click",function(){
downloadText("夜間營業-"+WORLDS[tonightDoor()].shortName+"-八章報告.txt",reportText())});
$("copyEpiBtn").addEventListener("click",function(){copyText(epiText(),this,"已複製今晚的小票")});
$("downloadEpiBtn").addEventListener("click",function(){downloadText("夜間營業-今晚八章報告.txt",epiText())});

/* ---------- 8. 八章深度視覺報告 ---------- */

function repSec(no,title,body){var idx=CH_NUM.indexOf(no);
return '<section class="repSec" id="repSec'+idx+'"><h3 class="repH"><span class="repNo">'+no+'</span>'+title+'</h3>'+body+'</section>'}
function repNavHTML(){var names=["回信","本命底牌","煩惱拆解","三脈核對","選擇慣性","十二月曲線","七天練習","收尾手札"];
return '<nav class="repNav" aria-label="報告章節">'+names.map(function(n,i){
return '<button type="button" class="'+(i===0?"on":"")+'" data-rep="'+i+'">'+CH_NUM[i]+' · '+n+'</button>'}).join("")+'</nav>'}
function tocHTML(items){return '<ul class="tocList">'+items.map(function(t,i){
return '<li><b>'+CH_NUM[i]+'</b><span>'+t+'</span></li>'}).join("")+'</ul>'}

function bandLabel(score){
  if(score>=80)return "順風推進";
  if(score>=68)return "穩健可控";
  if(score>=55)return "多方拉扯";
  return "宜守蓄力";
}

/* ---------- 8a. 確定性敘事種子與深層知識表（零亂數、零 LLM） ---------- */
function reportSeed(world){
  var c=state.chart||{};
  var s=[c.y||0,c.m||0,c.d||0,world||"",state.focus||"",getPicks(world).map(function(p){return p.idx}).join("")].join("|");
  var h=2166136261>>>0;
  for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}
  return h;
}
function pickVar(seed,salt,arr){
  if(!arr||!arr.length)return "";
  return arr[(Math.abs(seed+salt*2654435761)>>>0)%arr.length];
}

/* 三大深夜追問（4 煩惱 × 3 題，動態引用命盤與人物原型） */
function buildWorryQAs(world){
  var c=state.chart,wy=worry(),arch=computeArchetype(world);
  var xy=(c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak;
  var fac=c.facets&&c.facets[wy.facetKey];
  var scoreStr=fac?(fac.score+" 分（"+bandLabel(fac.score)+"）"):"平穩蓄力";
  var mr=c.annualTransit&&c.annualTransit.monthlyRhythm||[];
  var bestM=mr.length?mr.slice().sort(function(a,b){return b.score-a.score})[0]:null;
  var bestMStr=bestM?(bestM.monthName+"（"+bestM.solarApprox+"）"):"接下來的順風月";
  var dyStr=c.activeDaYun?(c.activeDaYun.ganZhi+"大運"):"當前區間";
  if(state.focus==="love"){
    return [
      {q:"他忽冷忽熱，我到底該繼續等還是先抽身？",
       a:"你的感情專題目前落在 "+scoreStr+"，太陽"+c.sun+"配月亮"+c.moon+"，代表你非常需要「行動與口頭一致」的安全感。判讀方法很簡單：少聽解釋、看未來 30 天對方主動跨出幾步。如果你持續主動而對方只回覆貼圖，那份安靜本身就是答案。"},
      {q:"如果我要畫一條「等待停損線」，怎麼畫才不後悔？",
       a:"結合你今晚「"+arch.name+"」的反應，建議選一個具體日期（例如 "+bestMStr+" 之前）作為觀察期：期間只做對等回應、不提前替對方收拾殘局。到期時問自己一句：「這三十天裡，我是更安心了，還是更常失眠？」身體會比腦袋先講真話。"},
      {q:"我想把話問清楚，但怕一開口就顯得卑微或逼人？",
       a:"卑微來自「邊問邊道歉」，清楚則只陳述事實與需求。你的盤喜用偏「"+xy+"」，用平靜短句提出單一問題，說完把球交給對方——真正珍惜你的人會接住這份誠實，不會因為你問清楚就嚇跑。"}
    ];
  }
  if(state.focus==="work"){
    return [
      {q:"現在想換路或離職，會不會只是累到一時衝動？",
       a:"把「累了想逃」與「環境已見頂」分開看就清澈了。目前你正走在 "+dyStr+"、事業專題為 "+scoreStr+"。如果睡飽三天後依然覺得這份工作正在磨損你的專業與自尊，那就代表你早就該規劃換軌；若只是近期案子太滿，先試著把邊界劃出來再評估。"},
      {q:"決定先留下來一段時間，我該趁這陣子談什麼條件？",
       a:"別只靠忍耐換未來。建議在接下來 60 天整理出三項可量化的成果，在 "+bestMStr+" 前後提出具體調整（薪資結構、權責範圍或工時界線）。就算對方不點頭，這份戰果也已經變成你下一站最好的談判籌碼。"},
      {q:"接下來一年，我適合深耕主業、帶人還是慢慢養副線？",
       a:"對照你今晚「"+arch.name+"」與日主"+c.dayMaster+"，最穩的策略是「七成守住現金流與代表作、三成測試可帶走的新能力」。不用一次押上全部，當新軌道穩定接住三成收入或機會時，你的選擇權就徹底回來了。"}
    ];
  }
  if(state.focus==="money"){
    return [
      {q:"我覺得自己算努力了，為什麼錢還是很難真正留住？",
       a:"多數留不住底氣的狀況，核心不在賺太少，而是缺少「先付給自己」的自動分流，再加上壓力大時的補償性花費。你的財富專題目前為 "+scoreStr+"，補「"+xy+"」的第一步就是先把情緒消費與日常剛需拆開兩個帳戶。"},
      {q:"這個階段我適合積極進攻投資，還是先守住現金流？",
       a:"你目前行在 "+dyStr+"，以「"+arch.name+"」的特質來看，最容易踩雷的是看見別人短期賺到就跟著壓重注。先備好至少六個月的生活安全墊，再挑自己睡得著覺的長期配置，讓時間慢慢幫你滾起來。"},
      {q:"怎麼設一個「不會讓自己覺得很痛苦」的留白水位？",
       a:"別一次砍掉所有喜歡的小享受，那只會誘發報復性消費。改用「發薪日自動轉走 15%–25%」進獨立帳戶，剩下的金額安心花光也零罪惡感——這比天天記帳逼自己省一杯咖啡長久十倍。"}
    ];
  }
  return [
    {q:"為什麼假日躺了一整天，禮拜一醒來還是覺得沒電？",
     a:"因為你停住了身體，大腦卻一直在「待機」：重播對話、預演下週、擔心有沒有漏掉訊息。你的身心專題目前為 "+scoreStr+"，月亮"+c.moon+"需要的是「徹底斷聯的感官安全感」——關靜音 90 分鐘散步或泡熱水，比滑手機躺一天更補電。"},
    {q:"情緒低落跟身體疲憊絞在一起，我該先處理哪一個？",
     a:"永遠先照顧身體，再處理念頭。五行偏弱「"+c.weak+"」時，低血糖與睡眠債會把小煩惱放大三倍。先吃一頓熱飯、睡足七小時，隔天早晨你會發現，昨晚覺得天快塌的事其實只剩下原本的三成重量。"},
    {q:"怎麼婉拒別人的臨時急事，才能守住休息又不愧疚？",
     a:"真正的愧疚來自「把自己的疲憊當成不算數」。對照「"+arch.name+"」的節奏，練習只給結論與替代時間（「今晚已安排休息，明天十點幫你看」），不編藉口也不道歉太久，你會驚訝於多數人其實比你想像中好說話。"}
  ];
}

/* 可直接複製使用的 2 句對話腳本（4 煩惱 × 2 句） */

/* Ch 1: 掌櫃深讀親筆信 + 專屬日主畫像 + 三句直白提煉 */
function letterHTML(world){
  var c=state.chart,f=FOCUS[state.focus],wy=worry(),seed=reportSeed(world);
  var mood=state.moodChosen?MOODS[state.mood].label:null;
  var p0=getPick(world,0),p1=getPick(world,1),p2=getPick(world,2),p3=getPick(world,3);
  var dayGan=c.dayMaster?c.dayMaster[0]:"甲";
  var stemPortrait=(STEM_WORRY_PORTRAIT[dayGan]&&STEM_WORRY_PORTRAIT[dayGan][state.focus])||"";
  var who={
    diner:"日主"+c.dayMaster+(c.strengthLabel?"（"+c.strengthLabel+"）":""),
    train:"屬"+c.animal+(c.mingStars&&c.mingStars.length?"、命宮"+c.mingStars[0]:""),
    obs:"太陽"+c.sun+(c.moon?"、月亮"+c.moon:"")
  }[world];
  var openers={
    diner:[
      "灶上的湯慢火滾著，我把你今晚的話一字一句折在瓷碗邊。"+esc(who)+"的你，"+(mood?"進門說自己「"+mood+"」，":"進門安靜坐定，")+"其實整個人都在替「<b>"+wy.short+"</b>」撐著一口氣。",
      "雨敲著玻璃窗，你坐的那張椅子還留著一點暖。"+esc(who)+"的你，今晚帶著「<b>"+wy.short+"</b>」走進食堂，"+(mood?"嘴上只說「"+mood+"」，":"安靜不催促，")+"卻比誰都盼著有人替你把這鍋話熬清。"
    ],
    train:[
      "列車掠過月光下的海面，我在車票背面寫下這幾行。"+esc(who)+"的你，"+(mood?"上車時說自己「"+mood+"」，":"靠窗靜靜坐著，")+"一路都在盤算「<b>"+wy.short+"</b>」到底該往哪一站開。",
      "輪軌節奏穩穩的，剛好適合把纏成一團的念頭拉直。"+esc(who)+"的你，帶著「<b>"+wy.short+"</b>」搭上今晚這班車——其實你早有答案，只是想公平確認一次。"
    ],
    obs:[
      "屋頂風涼了點，小滿窩在椅腳呼嚕。"+esc(who)+"的你，"+(mood?"推門說自己「"+mood+"」，":"抬頭安靜看星，")+"心裡裝著「<b>"+wy.short+"</b>」，像等一束還沒穿過雲層的光。",
      "望遠鏡還留著剛才的焦距，我替你記下了這一夜的座標。"+esc(who)+"的你，為「<b>"+wy.short+"</b>」爬了五層樓，說明你已經準備好把自己拉回畫面中央。"
    ]
  };
  var pull='<div class="hostLetterHead"><img src="'+WORLDS[world].hostImg+'" alt="'+WORLDS[world].host+'" loading="lazy" decoding="async" /><div><small>'+WORLDS[world].shortName+' · 親筆回信</small><b>'+WORLDS[world].host+'寫給今晚的你</b></div></div>'
    +'<div class="verdictPull"><p>「'+esc(verdictLine(world))+'」</p><small>— '+WORLDS[world].host+' · 依據'+SRC_LABEL[world]+'與你今晚五幕選擇整理</small></div>';
  var sigNote="";
  if(world==="diner"&&c.dayNaYinDetail)sigNote="你的日柱納音是「"+esc(c.dayNaYinDetail.name)+"」（"+esc(c.dayNaYinDetail.imagery)+"），本質自帶「"+esc(c.dayNaYinDetail.trait)+"」的質地。";
  else if(world==="train"&&c.fiveElementsClass)sigNote="你的紫微局數為「"+esc(c.fiveElementsClass)+"」"+(c.decadalPalace?"，目前大限行至"+esc(c.decadalPalace):"")+"，人生節奏重在換軌時機。";
  else if(world==="obs"&&c.bigThreeSummary)sigNote=esc(c.bigThreeSummary);
  var para1='<p>'+pickVar(seed,1,openers[world])+(p0?" 一開場你"+esc(p0.memo)+"，":"")+(p1?"聊到深處坦白了「<b>"+esc(p1.tag)+"</b>」——這就是整件事真正的線頭。":"")+'</p>';
  var para2='<p>'+esc(f[world])+(sigNote?" "+sigNote:"")+'</p>';
  var para3='<p>'+(p2?"遇到干擾那一刻你選了「"+esc(p2.tag)+"」，":"")+(p3?"最後親手留下「<b>"+esc(p3.leave)+"</b>」。":"")+'這份轉向已經在發揮作用：當你停止把力氣花在猜測與透支上，原本屬於你的福氣與選擇權才接得住。</p>';
  var portrait=stemPortrait?'<div class="natalPortraitBox"><small>日主「'+esc(c.dayMaster)+'」面對'+esc(FOCUS_DOMAIN_LABEL[state.focus])+'原本的樣子</small><p>'+esc(stemPortrait)+'</p></div>':"";
  var tl=TRIO_LABELS[state.focus]||TRIO_LABELS.love;
  var card1=p1?esc(p1.memo):"對「"+wy.short+"」的隱性消耗";
  var card2=world==="diner"?("喜用「"+((c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak)+"」· "+(c.patternName||c.dayMaster)):world==="train"?((c.mingStars&&c.mingStars[0])||c.fiveElementsClass||"本命星局"):(c.sun+"太陽 × "+(c.moon||"本命月相"));
  var card3=getMorningAnchor(world);
  var trio='<div class="plainTrio">'
    +'<div class="plainCard"><small>'+tl[0]+'</small><b>'+card1+'</b></div>'
    +'<div class="plainCard isAccent"><small>'+tl[1]+'</small><b>'+esc(card2)+'</b></div>'
    +'<div class="plainCard"><small>'+tl[2]+'</small><b>'+esc(card3)+'</b></div>'
    +'</div>';
  return pull+trio+portrait+para1+para2+para3;
}

function chartWorryBridgeHTML(world){
  var c=state.chart,wy=worry(),fp=c.focusPalaces&&c.focusPalaces[state.focus];
  var starName=(fp&&fp.stars&&fp.stars[0])||(c.mingStars&&c.mingStars[0])||"";
  var starNote=starName&&ZIWEI_STAR_LENS[starName]?("紫微「"+esc(starName)+"」："+esc(ZIWEI_STAR_LENS[starName])):"";
  var xy=(c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak;
  var msg="";
  if(world==="diner"){
    msg="你的八字日主「"+esc(c.dayMaster)+"」喜用偏「"+esc(xy)+"」，面對<b>"+wy.short+"</b>時，越補對喜用（"+esc(EL_ADVICE[c.weak])+"），越容易走出卡關。"+(starNote?"<br>"+starNote:"");
  }else if(world==="train"){
    msg=(starNote||("你目前走在"+esc(c.curGz)+"年換軌節奏，專看「"+wy.short+"」重在分清進退與期限。"))+"<br>搭配八字喜用「"+esc(xy)+"」校準日常精力，才不會在關鍵站點太累。";
  }else{
    var focusPlanet=state.focus==="love"?(c.venus?("金星"+c.venus+"寫出你被愛與付出時的真實期待"):"月亮"+c.moon+"守護你的關係安全感"):state.focus==="work"?(c.midheaven?("天頂"+c.midheaven+"標記你最適合長期發光的舞台"):"太陽"+c.sun+"決定你最有動能的工作方式"):state.focus==="money"?(c.venus?("金星"+c.venus+"影響你的消費價值觀與留財習慣"):"土元素與火星共同牽動你的累積紀律"):("月亮"+c.moon+"就是你最有效的情緒充電頻率");
    msg="回到今晚的<b>"+wy.short+"</b>："+esc(focusPlanet)+"。"+(starNote?"<br>"+starNote:"");
  }
  return '<div class="chartWorryBridge"><div class="subBlockHead">盤面直接回答你今晚這件事</div><p>'+msg+'</p></div>';
}

/* Ch 2: 本命核心圖譜（三門各有深度圖表與資料） */
function basisHTML(world){var c=state.chart;
  if(world==="diner"){
    var pDetails=c.pillarDetails||c.pillars.map(function(gz,i){return {label:["年柱","月柱","日柱","時柱"][i],ganZhi:gz,tenGod:"",naYin:"",lifeStage:""}});
    var grid='<div class="pillarGrid">'+pDetails.map(function(p,i){
      var isDay=i===2;
      return '<div class="pillarCard'+(isDay?" isDay":"")+'"><small>'+esc(p.label)+'</small><b>'+esc(p.ganZhi||"未填")+'</b>'
        +'<span class="pRole">'+(isDay?"日主元神":esc(p.tenGod||"未填"))+'</span>'
        +(p.naYin?'<span class="pNaYin">'+esc(p.naYin)+(p.lifeStage?" · "+esc(p.lifeStage):"")+'</span>':"")+'</div>'}).join("")+'</div>';
    var bars='<div class="wxChart">'+["木","火","土","金","水"].map(function(e){var n=c.counts[e]||0;
      return '<div class="wxRow"><span class="wxLabel" style="color:'+EL_COLOR[e]+'">'+e+'</span><span class="wxTrack"><span class="wxFill" style="width:'+Math.min(100,Math.max(4,n*26))+'%;background:'+EL_COLOR[e]+'"></span></span><span class="wxCount">'+n+'</span></div>'}).join("")+'</div>';
    var tgHTML="";
    if(c.tenGodDistribution&&c.tenGodDistribution.length){
      tgHTML='<div class="subBlockHead">十神五系能量配比</div><div class="tenGodGrid">'+c.tenGodDistribution.map(function(t){
        return '<div class="tenGodRow"><div class="tenGodMeta"><b>'+esc(t.shortName)+'</b><span>'+esc(t.status)+'</span><em>'+t.pct+'%</em></div>'
          +'<div class="tenGodBar"><i style="width:'+Math.min(100,Math.max(4,t.pct))+'%"></i></div>'
          +'<p>'+esc(t.trait)+'</p></div>';
      }).join("")+'</div>';
    }
    var xy=(c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak;
    var jsStr=(c.jiShen&&c.jiShen.length)?c.jiShen.join("・"):c.strong;
    var pa=c.patternAudit;
    var rx='<div class="rxCard"><div class="rxGrid">'
      +'<div><small>格局判定</small><b>'+esc((pa&&pa.patternName)||c.patternName||c.dayMaster)+(pa?" · "+esc(pa.grade):"")+'</b></div>'
      +'<div><small>喜用補方</small><b>'+esc(xy)+'</b></div>'
      +'<div><small>過旺宜收</small><b>'+esc(jsStr)+'</b></div>'
      +'</div>'
      +'<p><b>阿靜湯方：</b>這鍋湯宜加'+TASTE[c.weak]+'，把'+c.weak+'慢慢補暖；日常裡'+EL_ADVICE[c.weak]+'。'
      +(c.tiaoHou?"<br><b>調候重點：</b>"+esc(c.tiaoHou):"")
      +(pa&&pa.actionGuide?"<br><b>實戰提示：</b>"+esc(pa.actionGuide):"")+'</p></div>';
    var ssHTML=(c.shenSha&&c.shenSha.length)?'<div class="subBlockHead">代表神煞與地支互動</div><div class="miniPairBar">'+c.shenSha.map(function(s){
      return '<span class="miniPairChip"><b>'+esc(s.name)+'</b>（'+esc(s.pillar)+'）</span>';
    }).join("")+(c.branchInteractions&&c.branchInteractions[0]?'<span class="miniPairChip">'+esc(c.branchInteractions[0])+'</span>':"")+'</div>':"";
    return grid+bars+rx+tgHTML+ssHTML+chartWorryBridgeHTML(world);
  }
  if(world==="train"){
    if(!c.ming){
      return '<div class="noticeNote">你尚未填寫出生時辰，因此紫微命宮與飛化路線暫以保守模式略過；<b>補填時辰後</b>可立即解鎖命宮主星、本命四化與飛化流向。</div>'
        +'<div class="palaceGrid">'
        +'<div class="infoCard isAccent"><small>生肖與局數</small><b>屬'+esc(c.animal)+'</b><em>'+esc(c.yearGz)+'年生</em></div>'
        +'<div class="infoCard"><small>今年流年</small><b>'+esc(c.curYear)+' · '+esc(c.curGz)+'</b><em>整體換軌節奏</em></div>'
        +'<div class="infoCard"><small>身主與命主</small><b>'+esc(c.soulMaster||"—")+' / '+esc(c.bodyMaster||"—")+'</b><em>先看本命底色</em></div>'
        +'</div>'+chartWorryBridgeHTML(world);
    }
    var fp=(c.focusPalaces&&c.focusPalaces[state.focus])||null;
    var starFmt=function(p){if(!p)return "待校準";if(p.isEmpty)return "空宮（借"+esc(p.borrowedFrom)+"）";return p.starDetails&&p.starDetails.length?p.starDetails.slice(0,2).map(function(sd){return esc(sd.name)+(sd.brightness?"·"+esc(sd.brightness):"")+(sd.mutagen?"("+esc(sd.mutagen)+")":"")}).join("、"):esc(p.stars.slice(0,2).join("・"))};
    var mingP=c.focusPalaces&&c.focusPalaces.travel;
    var palaceCards='<div class="palaceGrid">'
      +'<div class="infoCard isAccent"><small>命宮 · '+esc(c.ming)+'宮</small><b>'+esc((c.mingStars&&c.mingStars.slice(0,2).join("・"))||"借對宮主星")+'</b><em>'+esc(c.fiveElementsClass||"本命盤")+'</em></div>'
      +'<div class="infoCard"><small>身宮與遷移</small><b>'+esc(c.shenPalace||"—")+'</b><em>'+(mingP?"遷移："+starFmt(mingP):"屬"+esc(c.animal))+'</em></div>'
      +'<div class="infoCard"><small>專看宮位 · '+esc(fp?fp.label:"")+'</small><b>'+(fp?starFmt(fp):"本命軌道")+'</b><em>'+(fp&&fp.minorStars&&fp.minorStars.length?"輔星："+esc(fp.minorStars.join("、")):"以十年大限校準")+'</em></div>'
      +'</div>';
    var sihuaHTML="";
    if(c.siHuaSummary&&c.siHuaSummary.length){
      sihuaHTML='<div class="subBlockHead">本命四化能量落點</div><div class="sihuaGrid">'+c.siHuaSummary.map(function(sh){
        return '<div class="sihuaPill is'+esc(sh.mutagen)+'"><small>化'+esc(sh.mutagen)+'</small><b>'+esc(sh.star)+'</b><span>'+esc(sh.palace)+'</span></div>';
      }).join("")+'</div>';
    }
    var flyHTML="";
    if(c.flyingMing&&c.flyingMing.traces&&c.flyingMing.traces.length){
      flyHTML='<div class="subBlockHead">命宮飛化白話解讀（'+esc(c.flyingMing.formula)+'）</div><div class="flyingList">'+c.flyingMing.traces.map(function(t){
        return '<div class="flyItem"><b>'+esc(t.sihua)+' · '+esc(t.star)+' → '+esc(t.target)+'</b><p>'+esc(t.plainMeaning)+'</p><small>建議：'+esc(t.actionTip)+'</small></div>';
      }).join("")+'</div>';
    }
    var alertHTML=(c.huaJiAlerts&&c.huaJiAlerts.length)?'<div class="gujiCard"><b>化忌壓力提醒</b><p>'+esc(c.huaJiAlerts[0].description)+'（'+esc(c.huaJiAlerts[0].basis)+'）</p></div>':"";
    var badgeHTML=(c.patternBadges&&c.patternBadges.length)?'<div class="miniPairBar">'+c.patternBadges.map(function(b){return '<span class="miniPairChip"><b>'+esc(b)+'</b></span>'}).join("")+'</div>':"";
    return palaceCards+badgeHTML+sihuaHTML+flyHTML+alertHTML+chartWorryBridgeHTML(world);
  }
  var sunSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5"/></svg>';
  var moonSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg>';
  var ascSvg='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 17h18M7 17a5 5 0 0 1 10 0M12 6v4"/></svg>';
  var bigFour='<div class="bigFourGrid">'
    +'<div class="infoCard isAccent"><span class="infoIcon">'+sunSvg+'</span><small>太陽</small><b>'+esc(c.sun)+'</b><em>核心方向</em></div>'
    +'<div class="infoCard"><span class="infoIcon">'+moonSvg+'</span><small>月亮</small><b>'+esc(c.moon)+'</b><em>內在需要</em></div>'
    +'<div class="infoCard"><span class="infoIcon">'+ascSvg+'</span><small>上升</small><b>'+esc(c.rising||"未填時辰")+'</b><em>外在氣質</em></div>'
    +'<div class="infoCard"><span class="infoIcon">'+sunSvg+'</span><small>天頂 MC</small><b>'+esc(c.midheaven||"未填時辰")+'</b><em>事業舞台</em></div>'
    +'</div>';
  var eb=c.elementsBalance||{火:0,土:0,風:0,水:0};
  var ebSum=Math.max(1,(eb["火"]||0)+(eb["土"]||0)+(eb["風"]||0)+(eb["水"]||0));
  var elKeys=["火","土","風","水"];
  var elWrap='<div class="astroElWrap"><div class="astroElBar">'+elKeys.map(function(k){
    var pct=Math.max(4,Math.round(((eb[k]||0)/ebSum)*100));
    return '<span class="astroElSeg" style="width:'+pct+'%;background:'+ASTRO_EL_COLOR[k]+'"></span>';
  }).join("")+'</div><div class="astroElLegend">'+elKeys.map(function(k){
    return '<span><i style="background:'+ASTRO_EL_COLOR[k]+'"></i>'+k+'象 '+(eb[k]||0)+'</span>';
  }).join("")+'</div></div>';
  var planetTbl=(c.keyPlanets&&c.keyPlanets.length)?'<div class="subBlockHead">七大行星落點速覽</div><div class="planetTable">'+c.keyPlanets.map(function(p){
    return '<div class="planetRow"><b>'+esc(p.name)+'</b><span>'+esc(p.sign)+' '+p.degree+'°'+(p.house?" · 第"+p.house+"宮":"")+'</span><em>'+esc(p.plainMeaning)+'</em></div>';
  }).join("")+'</div>':"";
  var aspHTML=(c.topAspects&&c.topAspects.length)?'<div class="subBlockHead">主要星象相位</div><div class="aspectList">'+c.topAspects.map(function(a){
    return '<div class="aspectItem"><b>'+esc(a.planetA)+' '+esc(a.type)+' '+esc(a.planetB)+'</b><small>'+esc(a.nature)+' · 容許度 '+a.orb+'°</small><p>'+esc(a.note)+'</p></div>';
  }).join("")+'</div>':"";
  var trHTML="";
  if((c.liveTransits&&c.liveTransits.length)||c.mercuryRetro){
    trHTML='<div class="transitBox"><div class="subBlockHead">當下即時天象與水逆雷達</div>'
      +(c.mercuryRetro?'<p><b>水星狀態（'+esc(c.mercuryRetro.statusBadge)+'）：</b>'+esc(c.mercuryRetro.headline)+'</p>':"")
      +(c.liveTransits||[]).map(function(t){return '<p><b>'+esc(t.transitPlanet)+esc(t.aspectType)+'本命'+esc(t.natalPlanet)+'：</b>'+esc(t.headline)+' — '+esc(t.advice)+'</p>'}).join("")
      +'</div>';
  }
  return bigFour+elWrap+planetTbl+aspHTML+trHTML+chartWorryBridgeHTML(world);
}

/* Ch 3: 今晚煩惱專題深析 */
function worryDeepHTML(world){
  var c=state.chart,wy=worry(),fk=wy.facetKey;
  var fac=c.facets&&c.facets[fk];
  var p1=getPick(world,1),p2=getPick(world,2);
  var head="";
  if(fac){
    head='<div class="worryScoreHead"><div><small>今晚專題 · '+esc(wy.label)+'</small><b>'+esc(fac.title)+'</b><span class="worryBadge">'+esc(fac.badge)+'</span></div>'
      +'<div class="scorePill"><strong>'+fac.score+'</strong><small>'+bandLabel(fac.score)+'</small></div></div>'
      +'<p class="worryLead">'+esc(fac.analysis)+'</p>'
      +'<div class="mirrorGrid">'
      +'<div class="mirrorCard pro"><small>你的優勢底牌</small><p>'+esc(fac.pros||"你具備清楚的直覺與自我修復力，關鍵在於把力氣放回自己身上。")+'</p></div>'
      +'<div class="mirrorCard con"><small>最容易漏電的地方</small><p>'+esc(fac.cons||"太容易提前替別人扛下來，還沒開口就已經先累一半了。")+'</p></div>'
      +'</div>'
      +(fac.verdict?'<div class="verdictPull"><p>'+esc(fac.verdict)+'</p><small>專題建議：'+esc(fac.advice)+'</small></div>':"");
  }else{
    head='<p class="worryLead">針對「<b>'+wy.short+'</b>」，你的命盤給出的主旋律是：先停止原地空轉，對準你真正想守住的節奏。</p>';
  }
  var domainCard="";
  if(state.focus==="love"&&c.spousePalace){
    var sp=c.spousePalace;
    domainCard='<div class="domainDeepCard"><div class="subBlockHead">感情專區 · 夫妻宮原型與互動節奏</div>'
      +'<p><b>日支「'+esc(sp.branch)+'」· '+esc(sp.archetype)+'：</b>'+esc(sp.temperament)+'<br><b>相處鑰匙：</b>'+esc(sp.harmonyKey)+'</p>'
      +(sp.windows&&sp.windows.length?'<div class="miniPairBar">'+sp.windows.map(function(wn){
        return '<span class="miniPairChip"><b>'+wn.year+' '+esc(wn.ganZhi)+'</b> '+esc(wn.strength)+'</span>';
      }).join("")+'</div>':"")+'</div>';
  }else if(state.focus==="work"){
    var topTG=c.tenGodDistribution&&c.tenGodDistribution.slice().sort(function(a,b){return b.pct-a.pct})[0];
    var workPal=c.focusPalaces&&c.focusPalaces.work;
    domainCard='<div class="domainDeepCard"><div class="subBlockHead">事業專區 · 優勢槓桿與舞台線索</div>'
      +(topTG?'<p><b>主導十神「'+esc(topTG.shortName)+'」（'+topTG.pct+'%）：</b>'+esc(topTG.careerCue)+'</p>':"")
      +(workPal?'<p><b>紫微官祿宮（'+esc(workPal.branch)+'宮）：</b>'+(workPal.stars.length?esc(workPal.stars.join("・")):"借對宮星耀")+' · 適合在結構清楚、能看見成果的環境累積。</p>':"")
      +(c.midheaven?'<p><b>占星天頂（'+esc(c.midheaven)+'）：</b>你的長期名聲與舞台方向，適合順著這個星座的特質展開。</p>':"")+'</div>';
  }else if(state.focus==="money"&&c.wealthMode){
    var wm=c.wealthMode;
    domainCard='<div class="domainDeepCard"><div class="subBlockHead">金錢專區 · 財富變現模式與漏水點</div>'
      +'<p><b>主導模式「'+esc(wm.modeTitle)+'」（'+esc(wm.primaryTenGod)+'）：</b>'+esc(wm.coreLeverage)+'<br><b>最容易漏財的點：</b>'+esc(wm.pitfall)+'<br><b>底氣提醒：</b>'+esc(wm.strengthNote)+'</p></div>';
  }else if(state.focus==="body"){
    var healthPal=c.focusPalaces&&c.focusPalaces.health;
    domainCard='<div class="domainDeepCard"><div class="subBlockHead">身心專區 · 耗能弱項與回血處方</div>'
      +'<p><b>五行偏弱「'+esc(c.weak)+'」、偏旺「'+esc(c.strong)+'」：</b>'+esc(EL_ADVICE[c.weak])+'，飲食上可適度搭'+TASTE[c.weak]+'。'
      +(c.moon?'<br><b>月亮落「'+esc(c.moon)+'」：</b>這是你情緒真正感到安全與充電的頻率。':"")
      +(healthPal?'<br><b>紫微疾厄宮（'+esc(healthPal.branch)+'宮）：</b>'+(healthPal.stars.length?esc(healthPal.stars.join("・")):"借對宮星耀")+'，提醒你早點聽見身體的小抗議。':"")+'</p></div>';
  }
  var oldReact=p1?p1.tag:"照舊硬撐、把情緒吞回去";
  var newReact=p2?p2.tag:"先停三秒，清楚說出自己的需要";
  var scHead={love:"下次訊息遲遲沒回、心又開始懸著時",work:"下次臨時任務壓來、又想說「我沒關係」時",money:"下次心累想刷卡補償、或逃避看帳本時",body:"下次已經筋疲力盡、還責怪自己不夠拚時"}[state.focus]||"下次再遇到同樣場景";
  var oldCost={love:"短暫維持表面和平，代價是整晚猜測消耗你的睡眠與自尊。",work:"暫時當了大家眼裡的好人，代價是把自己的核心時間徹底透支。",money:"換來兩小時的短暫撫慰，月底打開帳單卻更焦慮。",body:"靠意志力撐過今晚，隔天卻要用三倍時間才能回血。"}[state.focus];
  var newGain={love:"開口那十秒有點緊張，換來的是互相尊重，不用再整晚自己演小劇場。",work:"當下少討好一點，換來的是清楚邊界與走得長久的節奏。",money:"多等 48 小時沒失去什麼，留住的是說「不」的選擇權。",body:"放下這十分鐘天不會塌，換回的是第二天清醒的判斷力。"}[state.focus];
  var compare='<div class="scriptCompare">'
    +'<div class="subBlockHead">'+scHead+' · 舊慣性 vs 新劇本</div>'
    +'<div class="mirrorGrid">'
    +'<div class="mirrorCard old"><small>舊的自動反應</small><b>'+esc(oldReact)+'</b><p>'+oldCost+'</p></div>'
    +'<div class="mirrorCard new"><small>今晚學的新劇本</small><b>'+esc(newReact)+'</b><p>'+newGain+'</p></div>'
    +'</div></div>';
  var qas=buildWorryQAs(world);
  var qaHTML='<div class="subBlockHead">三大深夜追問 · '+WORLDS[world].host+'直答</div><div class="qaList">'+qas.map(function(item,i){
    return '<div class="qaCard"><b>Q'+(i+1)+'｜'+esc(item.q)+'</b><p>'+esc(item.a)+'</p></div>';
  }).join("")+'</div>';
  var scripts=WORRY_PHRASE_SCRIPTS[state.focus]||WORRY_PHRASE_SCRIPTS.love;
  var phraseHTML='<div class="phraseBox"><div class="subBlockHead">明天可以直接用上的兩句話</div>'+scripts.map(function(sc){
    return '<div class="phraseItem"><small>'+esc(sc.ctx)+'</small><p>'+esc(sc.line)+'</p></div>';
  }).join("")+'</div>';
  return head+domainCard+compare+qaHTML+phraseHTML;
}

/* Ch 4: 三脈交叉印證（全數鎖定當前煩惱） */
function crossSystemHTML(world){
  var c=state.chart,wy=worry(),fp=c.focusPalaces&&c.focusPalaces[state.focus];
  var xy=(c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak;
  var baziLine="";
  if(state.focus==="love"&&c.spousePalace)baziLine="日支「"+esc(c.spousePalace.branch)+"」（"+esc(c.spousePalace.archetype)+"）提示相處關鍵在於"+esc(c.spousePalace.harmonyKey)+"；補"+esc(xy)+"氣最利溝通。";
  else if(state.focus==="work")baziLine="格局「"+esc(c.patternName||c.dayMaster)+"」（"+esc(c.strengthLabel||"")+"），喜用「"+esc(xy)+"」決定你最省力也最易累積成績的工作環境。";
  else if(state.focus==="money"&&c.wealthMode)baziLine="變現模式屬「"+esc(c.wealthMode.modeTitle)+"」，防漏重點在於"+esc(c.wealthMode.pitfall)+"；補"+esc(xy)+"能穩住財務節奏。";
  else baziLine="五行"+esc(c.strong)+"旺而"+esc(c.weak)+"弱，日常宜"+esc(EL_ADVICE[c.weak])+"，先把身體基本水位養回來。";
  var ziweiLine=c.ming?("專看「"+esc(fp?fp.label:"本命軌道")+"」（"+esc(fp?fp.branch:c.ming)+"宮）"+(fp&&fp.stars&&fp.stars.length?"坐 "+esc(fp.stars.slice(0,2).join("・")):"借對宮星耀")+"；今年流年壓力 "+(c.yearlyPressure!=null?c.yearlyPressure+" / 100":"平穩")+"，提醒別在壓力高峰硬衝。"):"因未填出生時辰，暫以生肖"+esc(c.animal)+"與"+esc(c.curGz)+"流年方向作總體校準。";
  var astroLine=state.focus==="love"?("月亮"+esc(c.moon)+(c.venus?"、金星"+c.venus:"")+"描繪你在愛裡真正渴望的溫度與邊界；太陽"+esc(c.sun)+"決定你會被哪種真誠吸引。"):state.focus==="work"?("太陽"+esc(c.sun)+(c.midheaven?"、天頂"+esc(c.midheaven):"")+"指向你的長期舞台；火星"+esc(c.mars||"本命")+"則是你破局的行動引擎。"):state.focus==="money"?("太陽"+esc(c.sun)+(c.venus?"、金星"+esc(c.venus):"")+"主導你的價值感與取捨標準；"+esc(c.dominantElementNote||"穩住四元素節奏，財務才會跟著穩。")):("月亮"+esc(c.moon)+"直接掌管你的情緒修復與睡眠安全感；"+esc(c.dominantElementNote||"留意過旺元素帶來的緊繃。"));
  var cards=[
    {key:"diner",title:"八字子平 · 氣數與能量",body:baziLine},
    {key:"train",title:"紫微斗數 · 宮位與時機",body:ziweiLine},
    {key:"obs",title:"西洋占星 · 心態與驅力",body:astroLine}
  ];
  var grid='<div class="crossGrid">'+cards.map(function(cd){
    var isMain=cd.key===world;
    return '<div class="crossCard'+(isMain?" isPrimary":"")+'"><small>'+(isMain?"今晚主線":"交叉印證")+'</small><b>'+cd.title+'</b><p>'+cd.body+'</p></div>';
  }).join("")+'</div>';
  var atFav=(c.annualTransit&&c.annualTransit.favorability)||"平穩";
  var resTone=atFav.indexOf("順")>=0?"三套指標今年形成<b>順勢共振</b>，適合照節奏主動推進並立清楚界線。":atFav.indexOf("考驗")>=0?"今年外在張力較高，三脈共同提醒<b>先減負、守住內在水位</b>，比硬碰硬省力得多。":"今年屬於<b>半順半磨</b>的校正期，把力氣集中在一件核心大事上最見效。";
  var synth='<div class="crossSynth"><b>三脈共振結論（專看'+wy.short+'）：</b>'+resTone+' 簡單說，就是用「'+esc(xy)+'」穩住身體，依「'+esc(c.decadalPalace||"今年區間")+'」抓對時機，同時照顧好「'+esc(c.moon)+'」的情緒需求。</div>';
  var extra="";
  if(c.jiuYun){
    extra+='<div class="gujiCard"><b>時代背景 · '+esc(c.jiuYun.epochName)+'（'+esc(c.jiuYun.fitLevel)+'）</b><p>'+esc(c.jiuYun.summary)+'<br>建議：'+esc(c.jiuYun.actionTip)+'</p></div>';
  }
  if(c.topCities&&c.topCities.length){
    extra+='<div class="subBlockHead">空間能量靈感（換個環境透透氣）</div><div class="miniPairBar">'+c.topCities.map(function(tc){
      return '<span class="miniPairChip"><b>'+esc(tc.city)+'</b>（'+esc(tc.planetZh)+' · '+esc(tc.theme)+'）</span>';
    }).join("")+'</div>';
  }
  return '<p>單看一套系統容易偏頗，把東方氣數、宮位星局與西洋心理占星並排核對，結論最穩。</p>'+grid+synth+extra;
}

/* Ch 5: 選擇軌跡與心理畫像 */
function choicesHTML(world){
  var ps=getPicks(world),w=WORLDS[world],arch=computeArchetype(world);
  var leftStr=getLeftItem(world),takeStr=getTakeItem(world);
  var trade='<div class="tradeOffGrid">'
    +'<div class="tradeCard take"><img class="charmThumb" src="'+w.charmImg+'" alt="" loading="lazy" decoding="async" /><div><small>今 晚 帶 走</small><b>'+esc(takeStr)+'</b></div></div>'
    +'<div class="tradeCard leave"><small>留 在 店 裡</small><b>'+esc(leftStr)+'</b></div>'
    +'</div>';
  var c=state.chart;
  var archCard='<div class="archetypeCard"><div class="archHead"><small>今晚人物原型</small><span class="worryBadge">'+esc(arch.badge)+'</span></div>'
    +'<b>'+esc(arch.name)+'</b><p>'+esc(arch.summary)+'</p></div>';
  var loopTxt=(ARCHETYPE_WORRY_LOOP[arch.key]&&ARCHETYPE_WORRY_LOOP[arch.key][state.focus])||"";
  var loopCard=loopTxt?'<div class="loopCard"><small>「'+esc(arch.name)+'」在'+esc(FOCUS_DOMAIN_LABEL[state.focus])+'裡最易踩的隱形迴圈</small><p>'+esc(loopTxt)+'</p><em>盤面化學反應：當這個慣性遇上日主「'+esc(c.dayMaster)+'」與太陽「'+esc(c.sun)+'」，最有效的破口就在於第四幕你選擇放下的「'+esc(leftStr)+'」。</em></div>':"";
  var meters='<div class="traitMeterBox">'
    +'<div class="traitRow"><div class="traitLabels"><span>習慣退讓</span><b>邊界傾向</b><span>立定界線</span></div>'
    +'<div class="traitTrack"><span class="traitMid"></span><span class="traitKnob" style="left:'+arch.axis1Pct+'%"></span></div></div>'
    +'<div class="traitRow"><div class="traitLabels"><span>保持防備</span><b>心緒傾向</b><span>允許安定</span></div>'
    +'<div class="traitTrack"><span class="traitMid"></span><span class="traitKnob" style="left:'+arch.axis2Pct+'%"></span></div></div>'
    +'<div class="traitRow"><div class="traitLabels"><span>先停緩觀察</span><b>行動節奏</b><span>主動出手</span></div>'
    +'<div class="traitTrack"><span class="traitMid"></span><span class="traitKnob" style="left:'+arch.axis3Pct+'%"></span></div></div>'
    +'</div>';
  var items=ps.map(function(p,i){
    return '<li><b>第 '+(i+1)+' 幕<br>'+esc(p.actTitle)+'</b><span><em class="actReviewTag">'+esc(p.tag)+'</em><br>'+esc(p.note)+'</span></li>';
  }).join("");
  var pro=state.prologueTags.length?'<p>推門前你帶著這些直覺走進來：<b>'+esc(state.prologueTags.join("、"))+'</b>。</p>':"";
  return trade+archCard+loopCard+meters+pro+(items?'<ul class="repTimeline">'+items+'</ul>':'<p>尚未留下對話紀錄。</p>');
}

/* Ch 6: 十二月流年曲線與未來三站（可點擊互動月卡） */
function activeMonthIdx(c){
  var mr=c&&c.annualTransit&&c.annualTransit.monthlyRhythm;
  if(!mr||!mr.length)return -1;
  if(selectedMonthIdx>=0&&selectedMonthIdx<mr.length)return selectedMonthIdx;
  var curM=c.curMonth||1;
  var found=mr.findIndex(function(m){return m.monthNum===curM});
  return found>=0?found:0;
}
function monthDomainScore(m){
  var dk=FOCUS_DOMAIN_KEY[state.focus]||"career";
  if(m&&m.domainScores&&typeof m.domainScores[dk]==="number")return m.domainScores[dk];
  return m?m.score:60;
}
function monthDetailHTML(c,idx){
  var mr=c&&c.annualTransit&&c.annualTransit.monthlyRhythm;
  if(!mr||!mr.length||idx<0||!mr[idx])return "";
  var m=mr[idx],dl=FOCUS_DOMAIN_LABEL[state.focus]||"專題",ds=monthDomainScore(m);
  return '<div class="monthDetailCard" id="monthDetailCard">'
    +'<div class="mdHead"><b>'+esc(m.monthName)+'（'+esc(m.solarApprox)+'）· '+esc(m.ganZhi)+'月</b>'
    +'<span class="mdScore">'+dl+' '+ds+' 分 · 整體 '+m.score+'</span></div>'
    +'<p>'+esc(m.tip)+'</p>'
    +'<div class="mdGrid">'
    +'<div><small>本月宜做</small>'+esc(m.doAction||"守穩基本作息，循序推進手邊小事。")+'</div>'
    +'<div><small>本月宜避</small>'+esc(m.avoidAction||"避免在疲憊深夜倉促做重大承諾。")+'</div>'
    +'</div></div>';
}
function monthlyCurveSVG(c){
  var mr=c.annualTransit&&c.annualTransit.monthlyRhythm;
  if(!mr||!mr.length)return seasonCurveSVG(tonightDoor());
  var W=420,H=140,padL=24,padR=24,padT=26,padB=30;
  var dl=FOCUS_DOMAIN_LABEL[state.focus]||"專題";
  var scores=mr.map(function(m){return monthDomainScore(m)});
  var minS=Math.min.apply(null,scores)-6,maxS=Math.max.apply(null,scores)+6;
  var range=Math.max(12,maxS-minS);
  var pts=mr.map(function(m,i){
    var sc=scores[i];
    var x=padL+(i*(W-padL-padR)/(mr.length-1));
    var y=padT+((maxS-sc)/range)*(H-padT-padB);
    return {x:Math.round(x*10)/10,y:Math.round(y*10)/10,m:m,sc:sc,i:i};
  });
  var d=pts.map(function(pt,i){return (i===0?"M ":"L ")+pt.x+" "+pt.y}).join(" ");
  var area=d+" L "+pts[pts.length-1].x+" "+(H-padB)+" L "+pts[0].x+" "+(H-padB)+" Z";
  var curM=c.curMonth||1,selIdx=activeMonthIdx(c);
  var sortedPts=pts.slice().sort(function(a,b){return b.sc-a.sc});
  var peak=sortedPts[0].m;
  var low=sortedPts[sortedPts.length-1].m;
  var nodes=pts.map(function(pt){
    var isCur=(pt.m.monthNum===curM);
    var isSel=(pt.i===selIdx);
    var isPeak=(pt.m.monthNum===peak.monthNum);
    var isLow=(pt.m.monthNum===low.monthNum);
    var dotColor=isCur?"#dc6046":isPeak?"#3a6d66":isLow?"#8a5b1b":"#a67e3e";
    var mMatch=String(pt.m.solarApprox||"").match(/(\d+月)/);
    var shortLbl=mMatch?mMatch[1]:((pt.m.monthNum||(pt.i+1))+"月");
    return '<g class="monthNode" data-month-idx="'+pt.i+'" role="button" tabindex="0" aria-label="'+esc(pt.m.monthName+' '+pt.m.solarApprox+' '+dl+pt.sc+'分')+'">'
      +'<circle cx="'+pt.x+'" cy="'+pt.y+'" r="12" fill="transparent"/>'
      +(isSel?'<circle cx="'+pt.x+'" cy="'+pt.y+'" r="8" fill="'+dotColor+'" fill-opacity="0.22"/>':"")
      +'<circle cx="'+pt.x+'" cy="'+pt.y+'" r="'+(isSel?5.5:isCur?5:isPeak||isLow?4:3)+'" fill="'+(isSel||isCur||isPeak||isLow?dotColor:"#f8f2e2")+'" stroke="'+dotColor+'" stroke-width="1.6"/>'
      +(isCur||isPeak||isLow?'<text x="'+pt.x+'" y="'+(pt.y-10)+'" text-anchor="middle" font-size="11.5" font-weight="700" fill="'+dotColor+'">'+(isCur?"本月":isPeak?"旺":"緩")+'</text>':"")
      +'<text x="'+pt.x+'" y="'+(H-11)+'" text-anchor="middle" font-size="11.5" fill="'+(isSel||isCur?"#2c524c":"#595249")+'" font-weight="'+(isSel||isCur?"700":"400")+'">'+esc(shortLbl)+'</text>'
      +'</g>';
  }).join("");
  return '<svg class="monthCurveSvg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="十二個月'+dl+'能量曲線（點選圓點查看各月明細）">'
    +'<line x1="'+padL+'" y1="'+(H-padB)+'" x2="'+(W-padR)+'" y2="'+(H-padB)+'" stroke="#d8c69c" stroke-width="1" stroke-dasharray="3 3"/>'
    +'<path d="'+area+'" fill="#3a6d66" fill-opacity="0.1"/>'
    +'<path d="'+d+'" fill="none" stroke="#3a6d66" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'
    +nodes+'</svg>';
}

function seasonCurveSVG(world){
  var cfg={diner:{pts:[74,30,48,84],tags:["開火","慢燉","收味","養湯"]},train:{pts:[68,34,54,82],tags:["出站","長途","換軌","靠站"]},obs:{pts:[78,46,28,70],tags:["播種","澆水","抽芽","守星"]}}[world];
  var xs=[46,138,230,322],ys=cfg.pts;
  var d="M "+xs[0]+" "+ys[0]+" C "+(xs[0]+38)+" "+ys[0]+", "+(xs[1]-38)+" "+ys[1]+", "+xs[1]+" "+ys[1]+" C "+(xs[1]+38)+" "+ys[1]+", "+(xs[2]-38)+" "+ys[2]+", "+xs[2]+" "+ys[2]+" C "+(xs[2]+38)+" "+ys[2]+", "+(xs[3]-38)+" "+ys[3]+", "+xs[3]+" "+ys[3];
  var area=d+" L "+xs[3]+" 94 L "+xs[0]+" 94 Z";
  var labels=["春","夏","秋","冬"];
  return '<svg class="seasonCurveSvg" viewBox="0 0 368 118" role="img" aria-label="四季行運能量曲線">'
    +'<path d="'+area+'" fill="#3a6d66" fill-opacity="0.1"/><path d="'+d+'" fill="none" stroke="#3a6d66" stroke-width="2.2"/>'
    +xs.map(function(x,i){return '<circle cx="'+x+'" cy="'+ys[i]+'" r="5" fill="#f8f2e2" stroke="#3a6d66" stroke-width="2"/><text x="'+x+'" y="'+(ys[i]-11)+'" text-anchor="middle" font-size="11.5" fill="#5c4515" font-weight="700">'+cfg.tags[i]+'</text><text x="'+x+'" y="109" text-anchor="middle" font-size="12" fill="#595249">'+labels[i]+'</text>'}).join("")+'</svg>';
}

function railRouteSVG(c){
  var xs=[46,138,230,322];
  var labels=[c.curYear+" 今年",c.nextYears[0]+" 整理",c.nextYears[1]+" 換軌",c.nextYears[2]+" 收成"];
  var gzs=[c.curGz,c.nextGz[0],c.nextGz[1],c.nextGz[2]];
  var nodes=xs.map(function(x,i){var active=i===0;
    return '<circle cx="'+x+'" cy="44" r="'+(active?8:6)+'" fill="'+(active?"#3a6d66":"#f8f2e2")+'" stroke="'+(active?"#234742":"#a67e3e")+'" stroke-width="2"/>'
      +(active?'<circle cx="'+x+'" cy="44" r="3" fill="#f8f5ee"/>':"")
      +'<text x="'+x+'" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="'+(active?"#2c524c":"#5c4515")+'">'+gzs[i]+'</text>'
      +'<text x="'+x+'" y="70" text-anchor="middle" font-size="11.5" fill="'+(active?"#2c524c":"#595249")+'" font-weight="'+(active?"700":"400")+'">'+labels[i]+'</text>'}).join("");
  return '<svg class="railSvg" viewBox="0 0 368 88" role="img" aria-label="未來三年關鍵站牌">'
    +'<line x1="46" y1="44" x2="322" y2="44" stroke="#cbb98f" stroke-width="2.5" stroke-dasharray="6 4"/>'
    +'<line x1="46" y1="44" x2="138" y2="44" stroke="#3a6d66" stroke-width="2.5"/>'+nodes+'</svg>';
}

function timingHTML(world){
  var c=state.chart,at=c.annualTransit;
  var dyHTML="";
  if(c.activeDaYun||c.nextDaYun){
    var a=c.activeDaYun,n=c.nextDaYun;
    dyHTML='<div class="daYunGrid">'
      +(a?'<div class="infoCard isAccent"><small>當前十年大運（'+a.startAge+'–'+a.endAge+'歲）</small><b>'+esc(a.ganZhi)+' · '+esc(a.ganTenGod)+'</b><em>'+esc(a.favorability)+' · '+esc(a.summary)+'</em></div>':"")
      +(n?'<div class="infoCard"><small>下一段大運（'+n.startAge+'–'+n.endAge+'歲）</small><b>'+esc(n.ganZhi)+' · '+esc(n.ganTenGod)+'</b><em>'+esc(n.favorability)+' · '+esc(n.summary)+'</em></div>':"")
      +'</div>';
  }
  var yearNote=at?('<div class="gujiCard"><b>'+at.year+' '+esc(at.ganZhi)+'年（'+esc(at.favorability)+' · '+at.score+' 分'+(c.taiSui?" · 太歲："+esc(c.taiSui.status):"")+'）</b><p><b>機會：</b>'+esc(at.opportunities)+'<br><b>留意：</b>'+esc(at.risks)+'</p></div>'):"";
  var mr=at&&at.monthlyRhythm;
  var peakChips="";
  var dl=FOCUS_DOMAIN_LABEL[state.focus]||"專題";
  if(mr&&mr.length){
    var sorted=mr.slice().sort(function(a,b){return monthDomainScore(b)-monthDomainScore(a)});
    var best=sorted.slice(0,2).map(function(m){return m.monthName+"（"+m.solarApprox+"）"}).join("、");
    var rest=sorted.slice(-2).map(function(m){return m.monthName+"（"+m.solarApprox+"）"}).join("、");
    peakChips='<div class="peakChips"><span class="miniPairChip"><b>'+dl+'順風月：</b>'+esc(best)+'</span><span class="miniPairChip"><b>'+dl+'宜守月：</b>'+esc(rest)+'</span></div>';
  }
  var sRows=WORRY_SEASONS[state.focus]||WORRY_SEASONS.love;
  var sGrid='<div class="seasonGrid">'+sRows.map(function(r){return '<div class="seasonCard"><b>'+r[0]+'</b><p>'+r[1]+'</p></div>'}).join("")+'</div>';
  var y3=WORRY_THREE_YEARS[state.focus]||WORRY_THREE_YEARS.love;
  var curMIdx=activeMonthIdx(c);
  return dyHTML+yearNote+'<p style="font-size:12px;color:#7d7460;margin:0 0 4px">此曲線已切換為「<b>'+dl+'</b>」專屬月分數，點選任一圓點展開該月宜做／宜避。</p><div id="monthCurveWrap">'+monthlyCurveSVG(c)+'</div>'+monthDetailHTML(c,curMIdx)+peakChips+sGrid+railRouteSVG(c)
    +'<ul class="repTimeline"><li><b>'+c.nextYears[0]+' · '+c.nextGz[0]+'</b><span>'+esc(y3[0])+'</span></li>'
    +'<li><b>'+c.nextYears[1]+' · '+c.nextGz[1]+'</b><span>'+esc(y3[1])+'</span></li>'
    +'<li><b>'+c.nextYears[2]+' · '+c.nextGz[2]+'</b><span>'+esc(y3[2])+'</span></li></ul>';
}

/* Ch 7: 七日落地實驗與避坑清單（全數鎖定當前煩惱） */
function getActionsList(world){
  var c=state.chart,f=FOCUS[state.focus].label;
  var leftStr=getLeftItem(world),anchor=getMorningAnchor(world);
  var p2=getPick(world,2);
  var elTip=EL_ADVICE[c?c.weak:"土"]||"先穩住三餐與睡眠節奏。";
  var mrTip=(c&&c.mercuryRetro&&c.mercuryRetro.survivalTips&&c.mercuryRetro.survivalTips[0])?("天象提醒："+c.mercuryRetro.survivalTips[0]):"將一個常讓你焦慮或比較的通知靜音七天。";
  var day6ByFocus={
    love:"寫下你在關係裡最在乎的三條底線，把其中一條說給鏡子裡的自己聽。",
    work:"整理出最近半年你完成的兩個量化成果，存進只屬於你的個人作品檔。",
    money:"把下個月發薪日的自動儲蓄分流設好，哪怕只有收入的 10% 也算開始。",
    body:"把一次真正的休息（泡熱水澡、安靜散步或早睡一小時）寫進行事曆並標註不可取消。"
  }[state.focus];
  var day7ByFocus={
    love:"回顧這週：「哪一刻我沒有急著討好或猜測，結果反而更自在？」記下一句。",
    work:"回顧這週：「哪一次我乾淨守住了工時或標準，天根本沒有塌？」記下一句。",
    money:"回顧這週：「我成功延後或取消了一筆什麼樣的情緒花費？」替自己喝采。",
    body:"回顧這週：「哪一個小習慣讓我的睡眠或肩膀真的放鬆了半寸？」下週保留它。"
  }[state.focus];
  return [
    "【明晨起手】"+anchor,
    "【放下練習】把「"+leftStr+"」寫在紙條上劃一條線，提醒自己今晚已經留在店裡。",
    "【補氣行動】"+elTip,
    "【界線微步】針對「"+f+"」，練習一次「"+(p2?p2.tag:"溫柔說晚點聊")+"」，不解釋超過兩句。",
    "【數位降噪】"+mrTip,
    "【專題推進】"+day6ByFocus,
    "【週末回頭看】"+day7ByFocus
  ];
}

function actionsHTML(world){
  var acts=getActionsList(world),doneCnt=0;
  acts.forEach(function(_,i){if(state.checkedDays[world+"-"+i])doneCnt++});
  var pct=Math.round((doneCnt/acts.length)*100);
  var items=acts.map(function(a,i){
    var on=!!state.checkedDays[world+"-"+i];
    return '<button type="button" class="actItem'+(on?" done":"")+'" data-day="'+i+'" aria-pressed="'+(on?"true":"false")+'">'
      +'<span class="actBox" aria-hidden="true">'+(on?"✓":"")+'</span>'
      +'<span class="actText"><span class="actDayTag">Day '+(i+1)+'</span>'+esc(a)+'</span></button>'}).join("");
  var pf=WORRY_PITFALLS[state.focus]||WORRY_PITFALLS.love;
  var pitfall='<div class="pitfallBox"><div class="subBlockHead">本週「'+esc(FOCUS_DOMAIN_LABEL[state.focus])+'」三不避坑提醒</div>'
    +'<p><b>一不：</b>'+esc(pf.d1)+'<br><b>二不：</b>'+esc(pf.d2)+'<br><b>三不：</b>'+esc(pf.d3)+'</p>'
    +'<div class="emergencyLine"><b>快破功時的 10 秒急救句：</b>'+esc(pf.rescue)+'</div></div>';
  return '<p>輕點就能打勾，進度會自動存進你的瀏覽器。七天裡先完成三件，這一夜就已經落地。</p>'
    +'<div class="actProgHead"><span>七日進度：<b id="actProgText">'+doneCnt+' / 7</b> 件</span><span>'+(doneCnt>=3?"已經很棒了":"目標先做 3 件")+'</span></div>'
    +'<div class="actProgBar"><i id="actProgFill" style="width:'+pct+'%"></i></div>'
    +'<div class="actionCheckList">'+items+'</div>'+pitfall;
}

/* Ch 8: 封緘手札與古籍印記（個人化收束語與推薦主站分館） */
function closingHTML(world){
  var c=state.chart,w=WORLDS[world],year=c?c.curYear:new Date().getFullYear(),seed=reportSeed(world);
  var takeStr=getTakeItem(world),leftStr=getLeftItem(world),anchor=getMorningAnchor(world);
  var sealVars={
    love:[
      "你已經把「"+esc(leftStr)+"」留在雨夜裡，<br>記得先把自己排回第一排，對等的人自然找得到路。",
      "願你從今晚起少猜一點、多愛自己三分，<br>把「"+esc(takeStr)+"」安穩收進胸口。"
    ],
    work:[
      "把「"+esc(leftStr)+"」留在櫃檯後吧，<br>你的本事值得放在對得起自己的舞台上。",
      "換軌慢一點也沒關係，手心握好「"+esc(takeStr)+"」，<br>照自己的速度走進下一步。"
    ],
    money:[
      "你把「"+esc(leftStr)+"」留在這場雨裡了，<br>穩穩蓄好你的水位，底氣會一天天長回來。",
      "錢跟種子一樣，需要時間與安心的界線。<br>帶著「"+esc(takeStr)+"」，睡一個踏實的好覺。"
    ],
    body:[
      "「"+esc(leftStr)+"」已經替你收好了，<br>今晚什麼也不用證明，先把燈關暗、把自己睡回來。",
      "湯涼了能再熱，人累了要慢慢養。<br>握好「"+esc(takeStr)+"」，明天見。"
    ]
  };
  var sealHtml=pickVar(seed,7,sealVars[state.focus]||sealVars.love);
  var canon="";
  if(world==="diner"&&c.classicalCanon&&c.classicalCanon.ditiansuiQuote){
    canon='<blockquote class="canonQuote">「'+esc(c.classicalCanon.ditiansuiQuote)+'」<cite>— 《滴天髓》 · 窮通評級：'+esc(c.classicalCanon.qiongtongGrade||"")+'</cite></blockquote>';
  }else if(world==="train"&&c.gujiCitations&&c.gujiCitations[0]){
    var g=c.gujiCitations[0];
    canon='<blockquote class="canonQuote">「'+esc(g.plainReading)+'」<cite>— 《'+esc(g.sourceBook)+'》 · '+esc(g.title)+'</cite></blockquote>';
  }else if(world==="obs"&&c.qizheng){
    canon='<blockquote class="canonQuote">'+esc(c.qizheng.plainSummary)+'<cite>— 七政四餘 · 命度'+esc(c.qizheng.mingDuMansion)+'（'+esc(c.qizheng.regime)+'）</cite></blockquote>';
  }
  var recHall={love:"建議先前往「紫微斗數館」看夫妻宮三方四正，或「西洋星盤館」看金星與七宮。",work:"建議先前往「八字排盤館」看十神與大運 K 線，或「紫微斗數館」看官祿宮飛化。",money:"建議先前往「八字排盤館」看財星變現模式，或「紫微斗數館」看財帛宮四化。",body:"建議先前往「八字排盤館」看五行調候與強弱，再搭配作息慢慢回血。"}[state.focus];
  return '<div class="sealFrame">'
    +'<p class="sealQuote">'+sealHtml+'</p>'
    +'<p class="signLine">— '+w.host+' · GENSHU · 玄樞｜夜間營業 · '+year+' 年雨夜</p></div>'
    +'<div class="morningCard"><small>明晨醒來第一句</small><b>'+esc(anchor)+'</b></div>'
    +'<details class="evDetails"><summary>查看古籍印記、實算來源與三館完整圖表</summary>'
    +canon
    +'<p>'+esc(recHall)+'<br>依據：'+SRC_LABEL[world]+'（同步交叉核對另外兩脈確定性引擎）。所有資料皆在你的裝置本機即時運算，零 AI 幻覺。</p>'
    +'<div class="bridgeLinksRow">'
    +'<a class="studioBridgeLink" href="/bazi">八字排盤館 →</a>'
    +'<a class="studioBridgeLink" href="/ziwei">紫微斗數館 →</a>'
    +'<a class="studioBridgeLink" href="/natal">西洋星盤館 →</a>'
    +'</div></details>';
}

var LOCK_SVG='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

function deepHTML(world){var w=WORLDS[world];
  if(!state.unlocked){
    if(!state.chart)return '<div class="lockedBox"><div class="lbHead">'+LOCK_SVG+'判語與八章報告 · 都在登記簿裡</div>'+
    '<p class="lbTeaser">'+w.host+'說：「判語不先猜，報告也不亂寫。報上生辰，我照你的命盤、配上你今晚五幕選擇，先免費給你一句判語，再由你決定要不要翻開八章報告。」</p>'+
    tocHTML(REPORT_TOC[world])+
    '<button class="unlockBtn alt" data-birth="receipt">報上生辰 · 聽我的判語</button></div>';
    return '<div class="lockedBox"><div class="lbHead">'+LOCK_SVG+'今晚這一份八章報告 · 一煩惱一報告'+FREE_PAPER_TICKET+'</div>'+
    '<p class="lbTeaser"><b>'+w.host+'給你的判語：</b>「'+verdictLine(world)+'」<br>'+worry().teaser[world]+'</p>'+
    tocHTML(REPORT_TOC[world])+
    '<p class="blurText" aria-hidden="true">三脈圖譜、專題雙面鏡、十二月真實流年曲線、心理畫像與七日落地實驗，都在啟封後的八章報告裡。</p>'+
    '<button class="unlockBtn ticketBtn" data-unlock="1">'+FREE_BTN_HTML+'</button></div>';
  }
  var c=state.chart;
  var anchor=c?(world==="diner"?("日主"+c.dayMaster+(c.strengthLabel?" · "+c.strengthLabel:"")):world==="train"?((c.mingStars&&c.mingStars[0]?c.mingStars[0]:(c.ming?c.ming+"宮":c.animal))+" · "+(c.fiveElementsClass||"本命盤")):("太陽"+c.sun.replace("座","")+(c.moon?" · 月"+c.moon.replace("座",""):""))):"待校準";
  var meta='<div class="dossierMeta">'
    +'<div><small>今 晚 帶 進 門</small><b>'+worry().short+'</b></div>'
    +'<div><small>推 開 之 門</small><b>'+w.shortName+'</b></div>'
    +'<div><small>命 盤 錨 點</small><b>'+esc(anchor)+'</b></div>'
    +'</div>';
  var openTicket='<span class="freeTicketPaper"><span class="freeTicketMark">'+FREE_STAR_SVG+'<span>贈票</span></span><span class="freeTicketBody"><span>限時免費已啟封</span></span></span>';
  return '<div class="deepBox"><div class="lbHead">'+LOCK_SVG+'今晚這一份報告 · 八章全開'+openTicket+'</div>'+meta+repNavHTML()
    +repSec("一",REPORT_TOC[world][0],letterHTML(world))
    +repSec("二",REPORT_TOC[world][1],basisHTML(world))
    +repSec("三",REPORT_TOC[world][2],worryDeepHTML(world))
    +repSec("四",REPORT_TOC[world][3],crossSystemHTML(world))
    +repSec("五",REPORT_TOC[world][4],choicesHTML(world))
    +repSec("六",REPORT_TOC[world][5],timingHTML(world))
    +repSec("七",REPORT_TOC[world][6],actionsHTML(world))
    +repSec("八",REPORT_TOC[world][7],closingHTML(world))
    +'</div>';
}

function liveHTML(){if(!state.live)return "";
  var c=state.chart,f=FOCUS[state.focus];
  var first=c?("明早第一句，照你的日主"+c.dayMaster+"與「"+f.label+"」走：「先把自己放回中心，今天只做一件小事就好。」")
  :("明早第一句，照你今晚帶進門的「"+worry().short+"」走：「先把自己放回中心，今天只做一件小事就好。」");
  return '<div class="liveBox"><div class="lbHead">活盤 · 已啟動（30 天）</div><p>'+first+'</p>'+
  '<p>每天一句，時間自選、可全關，斷簽不催——活盤陪你把今晚的答案，慢慢活進日常。</p></div>';
}

/* ---------- 9. 付費牆與啟封儀式（覆蓋層） ---------- */
function planList(){var w=WORLDS[tonightDoor()];
if(state.paid>=399&&!state.live)return[{id:"live",name:"加活盤 30 天",price:100,tag:"補差價",
desc:"今晚報告已啟封，再加 30 天活盤：每天一句照你的節奏走的提醒，時間自選、可全關，斷簽不催。合計 NT$499。"}];
return[{id:"single",name:"今晚這一份八章報告",price:399,tag:"一煩惱一報告",
desc:"把「"+worry().short+"」寫透："+w.host+"親筆、三脈圖譜、專題深析、十二月曲線、心理畫像、七日實驗與封緘手札（八章）。一次買斷，可下載。"},
{id:"live",name:"今晚報告 + 活盤 30 天",price:499,tag:"陪你走完",
desc:"八章報告全開，再加 30 天活盤：每天一句提醒，時間自選、可全關，斷簽不催。"}]}

function openPaywall(){if(!state.chart){goBirth("receipt");return}
if($("paywall").classList.contains("show"))return;
state.paying=false;state.payPlan=(state.paid>=399&&!state.live)?"live":"single";
state.payOrigin=currentScreen;
var w=WORLDS[tonightDoor()];
$("pwTitle").textContent="把那句話，慢慢說完";
$("pwLead").innerHTML=w.host+"說：「判語已經免費給你了。"+
"今晚這一份八章報告，會把「"+worry().short+"」的來龍去脈、三脈印證與十二月節奏一頁頁寫給你。<b>其他門，留給下一個雨夜。</b>」";
$("pwBack").textContent="← "+(SCREEN_LABEL[state.payOrigin]||"返回查看");
$("pwBack").setAttribute("aria-label",(SCREEN_LABEL[state.payOrigin]||"返回上一頁")+"查看，方案選項會留在這裡");
renderPlans();
$("pwMain").style.display="block";$("pwSuccess").style.display="none";$("pwFoot").style.display="";
var sheet=$("paySheet");sheet.style.transform="";sheet.style.transition="";
$("pwDim").style.opacity="";
state.lastFocus=document.activeElement;
$("paywall").classList.add("show");pushOverlay("paywall");
$("pwScroll").scrollTop=0;
requestAnimationFrame(function(){$("pwScroll").scrollTop=0});
sheet.focus({preventScroll:true});setOverlayLock(true)}

function syncPlanUI(){var cur=planList().filter(function(x){return x.id===state.payPlan})[0];
if(!cur)return;
$("pwPay").textContent="即將開放收款 NT$"+cur.price;
$("pwSummary").textContent="已選："+cur.name+" · NT$"+cur.price}

function renderPlans(){var box=$("pwPlans");box.innerHTML="";
planList().forEach(function(pl,pi){var b=document.createElement("button");
b.className="plan"+(state.payPlan===pl.id?" on":"");b.style.setProperty("--i",pi);
b.setAttribute("role","radio");
b.setAttribute("aria-checked",state.payPlan===pl.id?"true":"false");
b.innerHTML='<span class="radio"></span><span class="pMain"><span class="pName">'+pl.name+'</span>'+
(pl.tag?'<span class="pTag">'+pl.tag+'</span>':"")+'<span class="pDesc">'+pl.desc+'</span></span>'+
'<span class="pPrice"><b>NT$'+pl.price+'</b></span>';
b.addEventListener("click",function(){if(state.payPlan===pl.id)return;state.payPlan=pl.id;buzz(6);
  box.querySelectorAll(".plan").forEach(function(x){var mine=x===b;
    x.classList.toggle("on",mine);x.setAttribute("aria-checked",mine?"true":"false")});
  syncPlanUI()});
box.appendChild(b)});
syncPlanUI()}

function closePaywall(){if(!$("paywall").classList.contains("show"))return;
state.paying=false;
$("paywall").classList.remove("show");setOverlayLock(false);
var focusBack=state.lastFocus;
if(state.paidChanged){state.paidChanged=false;
  if(state.payOrigin==="receiptScreen"){var y=$("receiptScreen").scrollTop;
    renderReceipt();$("receiptScreen").scrollTop=y;focusBack=$("receiptCard")}
  else if(state.payOrigin==="epiScreen"){var y2=$("epiScreen").scrollTop;
    renderEpi();$("epiScreen").scrollTop=y2;focusBack=$("epiCard")}
  else if(state.payOrigin==="verdictScreen"){
    $("verdictDeep").innerHTML=FREE_OPEN_HTML}
  showToast("報告已啟封 · 隨時回來慢慢看")}
if(focusBack&&focusBack.focus&&document.contains(focusBack))focusBack.focus({preventScroll:true})}
function requestClosePaywall(){closePaywall();consumeOverlayHistory()}

document.addEventListener("keydown",function(e){if(!document.contains(root))return;
var shareOpen=$("shareModal")&&$("shareModal").classList.contains("show");
var passOpen=$("passportModal")&&$("passportModal").classList.contains("show");
var ritualOpen=$("ritual").classList.contains("show"),payOpen=$("paywall").classList.contains("show");
if(shareOpen&&e.key==="Escape"){closeShareModal();consumeOverlayHistory();return}
if(passOpen&&e.key==="Escape"){closePassportModal();consumeOverlayHistory();return}
if(ritualOpen&&e.key==="Escape"){requestCloseRitual("restore");return}
if(payOpen&&e.key==="Escape"){requestClosePaywall();return}
if(e.key==="Enter"||e.key===" "){
  var mn=e.target&&e.target.closest?e.target.closest(".monthNode"):null;
  if(mn){e.preventDefault();selectMonth(Number(mn.getAttribute("data-month-idx")));return}
}
if(e.key!=="Tab"||(!ritualOpen&&!payOpen))return;
var scope=ritualOpen?$("ritualCard"):$("paySheet");
var vis=[];scope.querySelectorAll("button:not([disabled])").forEach(function(b){
  if(b.offsetParent!==null&&b.id!=="ritualGo"||b.classList.contains("show"))vis.push(b)});
vis=vis.filter(function(b){return getComputedStyle(b).display!=="none"});
if(!vis.length)return;var first=vis[0],last=vis[vis.length-1];
if(e.shiftKey&&(document.activeElement===first||document.activeElement===scope)){e.preventDefault();last.focus()}
else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}},{signal:sig});

$("pwBack").addEventListener("click",requestClosePaywall);
$("pwCloseX").addEventListener("click",requestClosePaywall);
$("pwDim").addEventListener("click",requestClosePaywall);

(function(){var head=$("pwHead"),sheet=$("paySheet"),drag=null;
head.addEventListener("pointerdown",function(e){
if(e.target.closest("button"))return;
drag={y:e.clientY,dy:0};sheet.style.transition="none";
try{head.setPointerCapture(e.pointerId)}catch(err){}});
head.addEventListener("pointermove",function(e){if(!drag)return;
drag.dy=Math.max(0,e.clientY-drag.y);
sheet.style.transform="translateY("+drag.dy+"px)";
$("pwDim").style.opacity=String(Math.max(.25,1-drag.dy/320))});
function endDrag(){if(!drag)return;var dy=drag.dy;drag=null;
if(dy>90){sheet.style.transition=reducedMotion()?"none":"transform .22s ease";
  sheet.style.transform="translateY(105%)";
  setTimeout(requestClosePaywall,reducedMotion()?0:200)}
else{sheet.style.transition=reducedMotion()?"none":"transform .28s cubic-bezier(.22,.9,.3,1)";
  sheet.style.transform="";$("pwDim").style.opacity=""}}
head.addEventListener("pointerup",endDrag);
head.addEventListener("pointercancel",endDrag)})();

$("pwPay").addEventListener("click",function(){if(state.paying)return;state.paying=true;
chime();buzz(12);
$("pwMain").style.display="none";$("pwFoot").style.display="none";
$("pwSuccessText").innerHTML=WORLDS[tonightDoor()].host+"把今晚這一份報告留好了。<br>"+
"收款通道還在審核，尚未開放付款——現在不會扣款，也不會假裝解鎖。<br>"+
"免費判語與小票你已經完整拿到了；開放那天，這一頁等你親手啟封。";
$("pwSuccess").style.display="block";$("pwScroll").scrollTop=0;
$("pwSuccessGo").focus({preventScroll:true})});
$("pwSuccessGo").addEventListener("click",function(){openRitual()});
$("pwSuccessBack").addEventListener("click",requestClosePaywall);

function openRitual(){var w=WORLDS[tonightDoor()];
$("paywall").classList.remove("show");state.paying=false;
$("ritualImg").src=imgVariant(w.img);$("ritualImg").alt=w.alt;
$("ritualTitle").textContent=w.host+"的今晚八章報告，為你留好了";
$("ritualText").innerHTML="掌櫃深讀、三脈交叉印證、專題雙面鏡、十二月真實流年曲線、心理畫像與七日實驗——<br>"+
"一煩惱一報告，都寫在這一頁裡。"+(state.live?"<br>活盤也啟動了，明早開始陪你走。":"")+"目前限時免費解鎖，輕按印章，親手翻開。";
var seal=$("sealBtn");seal.className="";seal.textContent=w.stamp;seal.style.display="";
$("ritualHint").textContent="輕按印章，把這一頁翻開";
$("ritualGo").className="bigBtn ticketBtn";$("ritualGo").innerHTML=FREE_OPEN_HTML;
$("ritual").classList.add("show");replaceOverlay("ritual");setOverlayLock(true);
$("ritualCard").scrollTop=0;
seal.focus({preventScroll:true})}

function closeRitual(dest){if(!$("ritual").classList.contains("show"))return;
$("ritual").classList.remove("show");setOverlayLock(false);
state.paidChanged=false;
showReceipt(dest==="deep",dest!=="deep");
setTimeout(function(){$("receiptCard").focus({preventScroll:true})},60)}
function requestCloseRitual(dest){closeRitual(dest);consumeOverlayHistory()}
$("sealBtn").addEventListener("click",function(){if(this.classList.contains("opened"))return;
this.classList.add("opened");chime();buzz(12);
state.unlocked=true;$("ritualHint").textContent="印章落下——這一頁，今晚就是你的了。";
var go=$("ritualGo");go.className="bigBtn ticketBtn show";go.focus({preventScroll:true});
setTimeout(function(){reveal(go)},60)});
$("ritualGo").addEventListener("click",function(){state.unlocked=true;requestCloseRitual("deep")});
$("ritualBack").addEventListener("click",function(){requestCloseRitual("restore")});
$("ritualX").addEventListener("click",function(){requestCloseRitual("restore")});

function selectMonth(idx){
  var c=state.chart;
  if(!c||!c.annualTransit||!c.annualTransit.monthlyRhythm)return;
  selectedMonthIdx=idx;
  var wrap=$("monthCurveWrap"),det=$("monthDetailCard");
  if(wrap)wrap.innerHTML=monthlyCurveSVG(c);
  if(det)det.outerHTML=monthDetailHTML(c,idx);
  buzz(6);
}

/* ---------- 9b. 雨夜護照與 3 款 Canvas 分享圖卡 ---------- */
function openPassportModal(){
  var modal=$("passportModal"),grid=$("passportGrid"),bonus=$("passportBonus"),lead=$("passportLead");
  if(!modal||!grid)return;
  var p=loadPassport(),keys=["diner","train","obs"],litCount=0;
  grid.innerHTML=keys.map(function(k){
    var w=WORLDS[k],rec=p.doors&&p.doors[k];
    if(rec)litCount++;
    return '<div class="passportItem'+(rec?" lit":"")+'">'
      +'<img src="'+w.charmImg+'" alt="'+w.shortName+'" loading="lazy" decoding="async" />'
      +'<b>'+w.shortName+'</b>'
      +'<small>'+(rec?("點亮於 "+esc(rec.date)+"<br>"+esc(rec.archetype||"")):"尚未造訪<br>留給下個雨夜")+'</small>'
      +(rec?'<button type="button" class="ppOpenBtn" data-pp-open="'+k+'">翻閱報告</button>':"")
      +'</div>';
  }).join("");
  if(lead)lead.textContent="目前已點亮 "+litCount+" / 3 扇門。紀錄只留在你的瀏覽器裡，不會上傳。";
  if(bonus){
    if(litCount===3){
      bonus.hidden=false;
      bonus.innerHTML='<b>三夜合卷彩蛋 · 已解鎖</b><p>你已走過深夜食堂、夜行列車與屋頂溫室。三套系統給你的共同提醒：照顧好眼前的自己，守住自己的節奏，願望與底氣都會按時抵達。</p>';
    }else{bonus.hidden=true;bonus.innerHTML=""}
  }
  modal.classList.add("show");pushOverlay("passport");setOverlayLock(true);
  $("passportCard").focus({preventScroll:true});
}
function closePassportModal(){
  var modal=$("passportModal");if(!modal||!modal.classList.contains("show"))return;
  modal.classList.remove("show");setOverlayLock(false);
}

var imgCache={};
function loadCanvasImg(src){
  if(imgCache[src])return Promise.resolve(imgCache[src]);
  return new Promise(function(resolve){
    var im=new Image();
    im.onload=function(){imgCache[src]=im;resolve(im)};
    im.onerror=function(){resolve(null)};
    im.src=src;
  });
}
function drawRoundedRect(ctx,x,y,w,h,r){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);
  ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
}
function wrapCanvasText(ctx,text,x,y,maxW,lineH,maxLines){
  var chars=Array.from(String(text||"")),line="",lines=[];
  for(var i=0;i<chars.length;i++){
    if(chars[i]==="\n"){lines.push(line);line="";continue}
    var test=line+chars[i];
    if(ctx.measureText(test).width>maxW&&line){lines.push(line);line=chars[i]}
    else{line=test}
  }
  if(line)lines.push(line);
  if(maxLines&&lines.length>maxLines){lines=lines.slice(0,maxLines);lines[maxLines-1]=lines[maxLines-1].slice(0,-1)+"…"}
  lines.forEach(function(ln,idx){ctx.fillText(ln,x,y+idx*lineH)});
  return y+lines.length*lineH;
}
function drawBrandMarkOnCanvas(ctx,cx,cy,size,darkMode){
  var s=size/40;
  ctx.save();
  ctx.translate(cx-size/2,cy-size/2);
  drawRoundedRect(ctx,0,0,size,size,size*0.2);
  ctx.fillStyle=darkMode?"#141311":"#3a6d66";
  ctx.fill();
  ctx.strokeStyle=darkMode?"rgba(223,199,154,0.4)":"rgba(60,110,103,0.4)";
  ctx.lineWidth=1.5;ctx.stroke();
  ctx.scale(s,s);
  if(typeof Path2D!=="undefined"){
    ctx.fillStyle=darkMode?"#dfc79a":"#f8f5ee";
    ctx.fill(new Path2D(GENSHU_ENSO_D));
    ctx.fill(new Path2D(GENSHU_TAIJI_D));
    ctx.fillStyle="#dc6046";ctx.beginPath();ctx.arc(21.55,15.24,2.22,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=darkMode?"#141311":"#3a6d66";ctx.beginPath();ctx.arc(18.45,24.76,1.70,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
}
function renderShareCanvas(){
  var cv=$("shareCanvas");if(!cv||!state.chart)return;
  var ctx=cv.getContext("2d");if(!ctx)return;
  var key=tonightDoor(),w=WORLDS[key],c=state.chart,arch=computeArchetype(key);
  var verdict=verdictLine(key),leftStr=getLeftItem(key),takeStr=getTakeItem(key);
  var tpl=shareTpl||"ticket";
  var W=1080,H=(tpl==="ticket")?1920:1350;
  cv.width=W;cv.height=H;
  cv.style.aspectRatio=W+" / "+H;
  loadCanvasImg(tpl==="poster"?w.hostImg:w.charmImg).then(function(art){
    var g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#0d1e25");g.addColorStop(0.55,"#0a161c");g.addColorStop(1,"#11100e");
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    ctx.fillStyle="rgba(233,185,110,0.08)";
    ctx.beginPath();ctx.arc(W*0.5,H*0.2,W*0.55,0,Math.PI*2);ctx.fill();

    if(tpl==="ticket"){
      var px=90,py=160,pw=W-180,ph=H-320;
      drawRoundedRect(ctx,px,py,pw,ph,28);
      var pg=ctx.createLinearGradient(px,py,px,py+ph);
      pg.addColorStop(0,"#f8f2e2");pg.addColorStop(1,"#ecdfc3");
      ctx.fillStyle=pg;ctx.fill();
      ctx.strokeStyle="#bd9a55";ctx.lineWidth=3;ctx.stroke();
      drawRoundedRect(ctx,px+14,py+14,pw-28,ph-28,20);
      ctx.strokeStyle="rgba(166,126,62,0.38)";ctx.lineWidth=1.5;ctx.stroke();

      drawBrandMarkOnCanvas(ctx,W/2-95,py+92,46,false);
      ctx.fillStyle="#211e1b";ctx.font="600 32px Georgia, serif";ctx.textAlign="left";
      ctx.fillText("GENSHU | 玄樞",W/2-58,py+104);

      ctx.textAlign="center";
      ctx.fillStyle="#7d7460";ctx.font="500 28px 'Noto Sans TC', sans-serif";
      ctx.fillText("夜間營業 · "+w.shortName+" · "+w.host+"親筆小票",W/2,py+168);

      if(art){
        ctx.save();drawRoundedRect(ctx,W/2-145,py+212,290,290,28);ctx.clip();
        ctx.drawImage(art,W/2-145,py+212,290,290);ctx.restore();
        drawRoundedRect(ctx,W/2-145,py+212,290,290,28);
        ctx.strokeStyle="#a67e3e";ctx.lineWidth=2.5;ctx.stroke();
      }
      ctx.fillStyle="#9a6a24";ctx.font="700 26px 'Noto Serif TC', serif";
      ctx.fillText("判 語 · 照 你 的 命 盤 說",W/2,py+568);

      ctx.fillStyle="#2e2412";ctx.font="700 44px 'Noto Serif TC', serif";
      var nextY=wrapCanvasText(ctx,"「"+verdict+"」",W/2,py+642,pw-120,72,5);

      ctx.strokeStyle="#cbb98f";ctx.lineWidth=2;ctx.setLineDash([10,8]);
      ctx.beginPath();ctx.moveTo(px+64,nextY+26);ctx.lineTo(px+pw-64,nextY+26);ctx.stroke();ctx.setLineDash([]);

      var boxY=nextY+74;
      ctx.textAlign="left";
      ctx.fillStyle="#3a6d66";ctx.font="700 24px 'Noto Sans TC', sans-serif";
      ctx.fillText("今晚帶走",px+72,boxY);
      ctx.fillStyle="#211e1b";ctx.font="700 32px 'Noto Serif TC', serif";
      wrapCanvasText(ctx,takeStr,px+72,boxY+48,pw-144,46,2);

      ctx.fillStyle="#8a5b1b";ctx.font="700 24px 'Noto Sans TC', sans-serif";
      ctx.fillText("留在店裡",px+72,boxY+144);
      ctx.fillStyle="#3c362f";ctx.font="500 30px 'Noto Serif TC', serif";
      wrapCanvasText(ctx,leftStr,px+72,boxY+192,pw-144,44,2);

      ctx.textAlign="center";
      drawRoundedRect(ctx,W/2-170,py+ph-250,340,62,31);
      ctx.fillStyle="#3a6d66";ctx.fill();
      ctx.fillStyle="#f8f5ee";ctx.font="700 28px 'Noto Sans TC', sans-serif";
      ctx.fillText("原型 · "+arch.name,W/2,py+ph-210);

      ctx.fillStyle="#7d7460";ctx.font="500 24px Georgia, serif";
      ctx.fillText("genshu.app/night",W/2,py+ph-86);
      ctx.fillStyle="#9a6a24";ctx.font="500 24px 'Noto Serif TC', serif";
      ctx.fillText(c.curYear+" 雨夜 · 一晚一件事 · 確定性實算",W/2,py+ph-126);
    }else if(tpl==="poster"){
      drawRoundedRect(ctx,54,54,W-108,H-108,28);
      ctx.strokeStyle="rgba(223,199,154,0.48)";ctx.lineWidth=2;ctx.stroke();

      drawBrandMarkOnCanvas(ctx,148,136,52,true);
      ctx.fillStyle="#dfc79a";ctx.font="600 30px Georgia, serif";ctx.textAlign="left";
      ctx.fillText("GENSHU | 玄樞",192,147);
      ctx.textAlign="right";ctx.fillStyle="#a9b3b0";ctx.font="500 24px 'Noto Sans TC', sans-serif";
      ctx.fillText("夜間營業 · "+w.shortName,W-98,145);

      if(art){
        ctx.save();ctx.beginPath();ctx.arc(W/2,410,165,0,Math.PI*2);ctx.clip();
        ctx.drawImage(art,W/2-165,245,330,330);ctx.restore();
        ctx.beginPath();ctx.arc(W/2,410,168,0,Math.PI*2);
        ctx.strokeStyle="#dfc79a";ctx.lineWidth=3.5;ctx.stroke();
      }
      ctx.textAlign="center";
      ctx.fillStyle="#dfc79a";ctx.font="500 26px 'Noto Sans TC', sans-serif";
      ctx.fillText(w.host+"留給你的那一句",W/2,642);

      ctx.fillStyle="#f7f2e8";ctx.font="700 46px 'Noto Serif TC', serif";
      wrapCanvasText(ctx,"「"+verdict+"」",W/2,730,W-210,74,5);

      drawRoundedRect(ctx,W/2-180,H-240,360,58,29);
      ctx.strokeStyle="rgba(223,199,154,0.55)";ctx.lineWidth=1.8;ctx.stroke();
      ctx.fillStyle="#f6d9a0";ctx.font="700 26px 'Noto Sans TC', sans-serif";
      ctx.fillText("人物原型 · "+arch.name,W/2,H-202);

      ctx.fillStyle="rgba(216,213,201,0.72)";ctx.font="500 24px Georgia, serif";
      ctx.fillText("genshu.app/night",W/2,H-110);
    }else{
      drawRoundedRect(ctx,54,54,W-108,H-108,28);
      ctx.fillStyle="#141311";ctx.fill();
      ctx.strokeStyle="rgba(223,199,154,0.48)";ctx.lineWidth=2;ctx.stroke();

      drawBrandMarkOnCanvas(ctx,148,132,48,true);
      ctx.fillStyle="#dfc79a";ctx.font="600 30px Georgia, serif";ctx.textAlign="left";
      ctx.fillText("GENSHU | 玄樞",190,143);
      ctx.textAlign="right";ctx.fillStyle="#87bcb2";ctx.font="500 24px 'Noto Sans TC', sans-serif";
      ctx.fillText("三脈命盤摘要卡",W-98,141);

      ctx.textAlign="left";
      ctx.fillStyle="#f7f2e8";ctx.font="700 44px 'Noto Serif TC', serif";
      ctx.fillText("今晚專題："+worry().short,98,250);
      ctx.fillStyle="#a9b3b0";ctx.font="500 26px 'Noto Sans TC', sans-serif";
      ctx.fillText(c.curYear+" · "+c.curGz+"年 · 人物原型："+arch.name,98,298);

      var rows=[
        ["八字子平","日主 "+c.dayMaster+(c.strengthLabel?"（"+c.strengthLabel+"）":""),"喜用 "+((c.xiYong&&c.xiYong.length)?c.xiYong.join("・"):c.weak)+" · 補"+TASTE[c.weak]],
        ["紫微斗數",c.ming?("命宮 "+((c.mingStars&&c.mingStars[0])||c.ming+"宮")):("生肖屬"+c.animal),c.fiveElementsClass||"本命局勢"],
        ["西洋占星","太陽 "+c.sun+" · 月亮 "+c.moon,c.rising?("上升 "+c.rising+" · 天頂 "+(c.midheaven||"")):"未填出生時辰"]
      ];
      rows.forEach(function(r,idx){
        var ry=365+idx*188;
        drawRoundedRect(ctx,96,ry,W-192,158,20);
        ctx.fillStyle="rgba(255,255,255,0.045)";ctx.fill();
        ctx.strokeStyle="rgba(223,199,154,0.28)";ctx.lineWidth=1.5;ctx.stroke();
        ctx.fillStyle="#87bcb2";ctx.font="500 24px 'Noto Sans TC', sans-serif";ctx.fillText(r[0],132,ry+48);
        ctx.fillStyle="#f7f2e8";ctx.font="700 36px 'Noto Serif TC', serif";ctx.fillText(r[1],132,ry+100);
        ctx.fillStyle="#dfc79a";ctx.font="500 24px 'Noto Sans TC', sans-serif";ctx.fillText(r[2],132,ry+138);
      });

      ctx.fillStyle="#f0e8d4";ctx.font="700 34px 'Noto Serif TC', serif";
      wrapCanvasText(ctx,"「"+verdict+"」",98,998,W-196,54,3);

      ctx.textAlign="center";
      ctx.fillStyle="rgba(216,213,201,0.72)";ctx.font="500 24px Georgia, serif";
      ctx.fillText("GENSHU 確定性實算 · genshu.app/night",W/2,H-106);
    }
  });
}
function openShareModal(){
  if(!state.chart){goBirth("verdict");return}
  var modal=$("shareModal");if(!modal)return;
  modal.classList.add("show");pushOverlay("share");setOverlayLock(true);
  var card=$("shareCard");if(card)card.scrollTop=0;
  root.querySelectorAll("[data-share-tpl]").forEach(function(b){
    var on2=(b.getAttribute("data-share-tpl")||"ticket")===shareTpl;
    b.classList.toggle("on",on2);b.setAttribute("aria-selected",on2?"true":"false");
  });
  renderShareCanvas();
  if(card)card.focus({preventScroll:true});
}
function closeShareModal(){
  var modal=$("shareModal");if(!modal||!modal.classList.contains("show"))return;
  modal.classList.remove("show");setOverlayLock(false);
}

/* 綁定 v2.0 互動按鈕 */
if($("resumeReportBtn"))$("resumeReportBtn").addEventListener("click",function(){
  var p=loadPassport();if(p.last&&p.last.chart){buzz(8);restoreSnapshot(p.last)}
});
if($("openPassportBtn"))$("openPassportBtn").addEventListener("click",function(){buzz(6);openPassportModal()});
if($("topPassportBtn"))$("topPassportBtn").addEventListener("click",function(){buzz(6);openPassportModal()});
if($("epiPassportBtn"))$("epiPassportBtn").addEventListener("click",function(){buzz(6);openPassportModal()});
if($("passportCloseX"))$("passportCloseX").addEventListener("click",function(){closePassportModal();consumeOverlayHistory()});
if($("passportCloseBtn"))$("passportCloseBtn").addEventListener("click",function(){closePassportModal();consumeOverlayHistory()});
if($("passportDim"))$("passportDim").addEventListener("click",function(){closePassportModal();consumeOverlayHistory()});
if($("verdictShareBtn"))$("verdictShareBtn").addEventListener("click",function(){buzz(8);openShareModal()});
if($("shareBtn"))$("shareBtn").addEventListener("click",function(){buzz(8);openShareModal()});
if($("epiShareBtn"))$("epiShareBtn").addEventListener("click",function(){buzz(8);openShareModal()});
if($("shareCloseX"))$("shareCloseX").addEventListener("click",function(){closeShareModal();consumeOverlayHistory()});
if($("shareCloseBtn"))$("shareCloseBtn").addEventListener("click",function(){closeShareModal();consumeOverlayHistory()});
if($("shareDim"))$("shareDim").addEventListener("click",function(){closeShareModal();consumeOverlayHistory()});
if($("shareDownloadBtn"))$("shareDownloadBtn").addEventListener("click",function(){
  var cv=$("shareCanvas");if(!cv)return;
  var a=document.createElement("a");
  a.href=cv.toDataURL("image/png");
  a.download="夜間營業-"+WORLDS[tonightDoor()].shortName+"-"+shareTpl+".png";
  document.body.appendChild(a);a.click();a.remove();
  showToast("已下載 PNG 分享圖卡");
});
if($("printBtn"))$("printBtn").addEventListener("click",function(){window.print()});
if($("applyStudioBtn"))$("applyStudioBtn").addEventListener("click",function(){
  var prof=window.__genshuNightBridge&&window.__genshuNightBridge.readStudioProfile();
  if(!prof)return;
  $("birthDate").value=prof.date;
  $("birthTime").value=prof.time||"";
  if($("birthShichen")&&!$("birthShichen").hidden){
    $("birthShichen").hidden=true;$("birthTime").hidden=false;
    if($("shichenToggle"))$("shichenToggle").textContent="改選十二時辰";
  }
  $("birthPlace").value=String(prof.cityIdx);
  state.gender=prof.gender;
  root.querySelectorAll("#genderChips .chip").forEach(function(x){
    var on=x.getAttribute("data-gender")===prof.gender;
    x.classList.toggle("on",on);x.setAttribute("aria-pressed",on?"true":"false");
  });
  buzz(8);showToast("已帶入你的玄樞命盤");
});
if($("shichenToggle"))$("shichenToggle").addEventListener("click",function(){
  var ti=$("birthTime"),sh=$("birthShichen");if(!ti||!sh)return;
  var toShichen=sh.hidden;
  sh.hidden=!toShichen;ti.hidden=toShichen;
  this.textContent=toShichen?"改填精確時間":"改選十二時辰";
  if(toShichen){sh.focus()}else{ti.value=sh.value||ti.value;ti.focus()}
});
if($("birthShichen"))$("birthShichen").addEventListener("change",function(){
  $("birthTime").value=this.value||"";
});

/* 初始化 40 城真太陽時選單 */
(function hydrateCities(){
  var sel=$("birthPlace");
  var cities=window.__genshuNightBridge&&window.__genshuNightBridge.cities;
  if(!sel||!cities||!cities.length)return;
  sel.innerHTML=cities.map(function(c){return '<option value="'+c.index+'">'+esc(c.name)+'</option>'}).join("");
})();

document.addEventListener("click",function(e){if(!root.contains(e.target))return;
var t=e.target.closest?e.target.closest("[data-unlock]"):null;
if(t){if(!state.chart){goBirth("receipt");return}state.unlocked=true;openRitual();return}
var b=e.target.closest?e.target.closest("[data-birth]"):null;
if(b){goBirth(b.getAttribute("data-birth"));return}
var rn=e.target.closest?e.target.closest("[data-rep]"):null;
if(rn){var nav=rn.closest(".repNav");if(nav)nav.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===rn)});
var sec=$("repSec"+rn.getAttribute("data-rep"));
if(sec)scrollReportTo(sec);return}
var dy=e.target.closest?e.target.closest("[data-day]"):null;
if(dy){var wk=tonightDoor(),dk=wk+"-"+dy.getAttribute("data-day");
state.checkedDays[dk]=!state.checkedDays[dk];buzz(6);
var on=!!state.checkedDays[dk];dy.classList.toggle("done",on);dy.setAttribute("aria-pressed",on?"true":"false");
var ab=dy.querySelector(".actBox");if(ab)ab.textContent=on?"✓":"";
var dc=0;for(var di=0;di<7;di++){if(state.checkedDays[wk+"-"+di])dc++}
var pt=$("actProgText"),pf=$("actProgFill");
if(pt)pt.textContent=dc+" / 7";if(pf)pf.style.width=Math.round((dc/7)*100)+"%";
saveNightProgress();return}
var mnClk=e.target.closest?e.target.closest(".monthNode"):null;
if(mnClk){selectMonth(Number(mnClk.getAttribute("data-month-idx")));return}
var ppOpen=e.target.closest?e.target.closest("[data-pp-open]"):null;
if(ppOpen){var pData=loadPassport(),rec=pData.doors&&pData.doors[ppOpen.getAttribute("data-pp-open")];
  if(rec&&rec.snap){closePassportModal();consumeOverlayHistory();restoreSnapshot(rec.snap)}return}
var shTab=e.target.closest?e.target.closest("[data-share-tpl]"):null;
if(shTab){shareTpl=shTab.getAttribute("data-share-tpl")||"ticket";
  root.querySelectorAll("[data-share-tpl]").forEach(function(b){var on2=b===shTab;b.classList.toggle("on",on2);b.setAttribute("aria-selected",on2?"true":"false")});
  renderShareCanvas();return}},{signal:sig});

/* ---------- 10. 雨聲與環境音 ---------- */
(function(){var cv=$("rainFx");if(!cv)return;var ctx=cv.getContext("2d");if(!ctx)return;var drops=[],W=0,H=0;
function resizeRain(){var rect=stageEl?stageEl.getBoundingClientRect():{width:window.innerWidth,height:window.innerHeight};
W=Math.max(1,Math.round(rect.width||window.innerWidth));H=Math.max(1,Math.round(rect.height||window.innerHeight));
var dpr=Math.min(window.devicePixelRatio||1,2);
cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=W+"px";cv.style.height=H+"px";
ctx.setTransform(dpr,0,0,dpr,0,0)}
resizeRain();window.addEventListener("resize",resizeRain,{signal:sig});
var dropN=SAVE_DATA?0:(window.innerWidth<=760?34:76);
for(var i=0;i<dropN;i++)drops.push({x:Math.random(),y:Math.random(),l:.02+Math.random()*.032,s:.010+Math.random()*.016});
function frame(){if(sig.aborted||!rainVisible||document.hidden){rainRaf=null;return}
ctx.clearRect(0,0,W,H);ctx.lineWidth=1;ctx.strokeStyle="rgba(198,224,230,.28)";ctx.beginPath();
for(var j=0;j<drops.length;j++){var d=drops[j],x=d.x*W,y=d.y*H;ctx.moveTo(x,y);ctx.lineTo(x-2.6,y+d.l*H);
  d.y+=d.s;d.x-=.0011;if(d.y>1){d.y=-0.05;d.x=Math.random()}}
ctx.stroke();rainRaf=requestAnimationFrame(frame)}
function startRain(){if(sig.aborted||reducedMotion()||SAVE_DATA||rainRaf||!rainVisible||document.hidden)return;rainRaf=requestAnimationFrame(frame)}
function stopRain(){if(rainRaf){cancelAnimationFrame(rainRaf);rainRaf=null}}
document.addEventListener("visibilitychange",function(){if(document.hidden)stopRain();else startRain()},{signal:sig});
if(typeof IntersectionObserver!=="undefined"&&stageEl){
rainObserver=new IntersectionObserver(function(entries){
rainVisible=!!(entries[0]&&entries[0].isIntersecting);
if(rainVisible)startRain();else stopRain()},{threshold:.05});
rainObserver.observe(stageEl)}
startRain()})();

var audio={ctx:null,on:false,gain:null,filter:null,mode:"cover"};
function stopRailPulse(){if(railTimer){clearInterval(railTimer);railTimer=null}}
function startRailPulse(){
  stopRailPulse();
  if(!audio.ctx||!audio.on||audio.mode!=="train")return;
  railTimer=setInterval(function(){
    if(!audio.ctx||!audio.on||audio.mode!=="train"){stopRailPulse();return}
    var t=audio.ctx.currentTime;
    [0,0.18].forEach(function(off){
      var o=audio.ctx.createOscillator(),g=audio.ctx.createGain();
      o.type="triangle";o.frequency.value=62;
      g.gain.setValueAtTime(0,t+off);
      g.gain.linearRampToValueAtTime(.022,t+off+.025);
      g.gain.exponentialRampToValueAtTime(.0001,t+off+.16);
      o.connect(g);g.connect(audio.ctx.destination);o.start(t+off);o.stop(t+off+.18);
    });
  },1250);
}
function setAmbience(mode){
  audio.mode=mode||"cover";
  if(audio.filter&&audio.ctx){
    var freq={cover:850,diner:560,train:740,obs:1180}[audio.mode]||850;
    try{audio.filter.frequency.setTargetAtTime(freq,audio.ctx.currentTime,.5)}catch(e){}
  }
  if(audio.mode==="train"&&audio.on)startRailPulse();else stopRailPulse();
}
$("soundBtn").addEventListener("click",function(){var btn=this;
if(!audio.ctx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio.ctx=new AC();
var len=audio.ctx.sampleRate*2,buf=audio.ctx.createBuffer(1,len,audio.ctx.sampleRate),data=buf.getChannelData(0),last=0;
for(var i=0;i<len;i++){var white=Math.random()*2-1;last=(last+.02*white)/1.02;data[i]=last*3.2}
var src=audio.ctx.createBufferSource();src.buffer=buf;src.loop=true;
var filter=audio.ctx.createBiquadFilter();filter.type="lowpass";filter.frequency.value={cover:850,diner:560,train:740,obs:1180}[audio.mode]||850;
audio.filter=filter;
audio.gain=audio.ctx.createGain();audio.gain.gain.value=0;
src.connect(filter);filter.connect(audio.gain);audio.gain.connect(audio.ctx.destination);src.start()}
audio.ctx.resume();audio.on=!audio.on;
audio.gain.gain.linearRampToValueAtTime(audio.on?.15:0,audio.ctx.currentTime+.8);
if(audio.on&&audio.mode==="train")startRailPulse();else stopRailPulse();
btn.classList.toggle("on",audio.on);
btn.setAttribute("aria-pressed",audio.on?"true":"false");
btn.setAttribute("aria-label",audio.on?"關閉雨聲":"開啟雨聲");
btn.querySelector(".wave").setAttribute("opacity",audio.on?"1":".35")});
function chime(){if(!audio.ctx||!audio.on)return;var t=audio.ctx.currentTime;
[880,1318].forEach(function(freq,i){var o=audio.ctx.createOscillator(),g=audio.ctx.createGain();
o.type="sine";o.frequency.value=freq;
g.gain.setValueAtTime(0,t+i*.09);
g.gain.linearRampToValueAtTime(.05,t+i*.09+.02);
g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+1.1);
o.connect(g);g.connect(audio.ctx.destination);o.start(t+i*.09);o.stop(t+i*.09+1.2)})}

syncDoors();
refreshCoverResume();
refreshStudioBanner();
return function unmountNightSpace(){
  ac.abort();
  stopRailPulse();
  if(repSpyObserver){repSpyObserver.disconnect();repSpyObserver=null}
  if(rainRaf){cancelAnimationFrame(rainRaf);rainRaf=null}
  if(rainObserver){rainObserver.disconnect();rainObserver=null}
  if(state.typing){clearInterval(state.typing);state.typing=null}
  if(toastTimer){clearTimeout(toastTimer);toastTimer=null}
  if(backTimer){clearTimeout(backTimer);backTimer=null}
  if(audio.ctx){try{audio.ctx.close()}catch(e){}audio.ctx=null;audio.gain=null;audio.filter=null;audio.on=false}
};
};
})();
