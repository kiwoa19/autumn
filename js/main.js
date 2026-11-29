/* ===== LOAD GUARD — shows a clear message if css/ or js/ files were not found ===== */
(function(){
  const bad=typeof CONFIG==="undefined"||getComputedStyle(document.getElementById("stage")).position!=="fixed";
  if(bad){document.body.innerHTML='<p style="font:16px/2 Tahoma,sans-serif;padding:32px;text-align:center;direction:rtl">فایل‌های <b>css/styles.css</b> و <b>js/config.js</b> پیدا نشدند. پوشه‌های <b>css</b> و <b>js</b> و <b>fonts</b> باید کنار index.html باشند، و در VS Code خودِ پوشهٔ پروژه را باز کنید.</p>';throw new Error("lastone: css/js files not found")}
})();


/* Helpers (CONFIG comes from js/config.js) */
const $=id=>document.getElementById(id), sleep=ms=>new Promise(r=>setTimeout(r,ms));
const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== SECTION 2: INTRO SCREEN (JS) — START ======================================== */
let revealed=false;
async function typeIntro(){
  const box=$("typed"),caret=document.createElement("span");caret.className="caret";
  for(const line of CONFIG.intro){
    if(revealed)return;
    const p=document.createElement("p");box.appendChild(p);p.appendChild(caret);
    const t=document.createTextNode("");p.insertBefore(t,caret);
    for(const ch of line){if(revealed)return;t.nodeValue+=ch;await sleep(REDUCED?0:CONFIG.typeSpeedMs)}
    await sleep(REDUCED?0:CONFIG.linePauseMs);
  }
  $("cue").classList.add("on");
}
$("cueText").textContent=CONFIG.cueText;
$("cue").classList.add("on");           // cue is available immediately so the page is never stuck
typeIntro();
/* ===== SECTION 2: INTRO SCREEN (JS) — END ========================================== */

/* ===== SECTION 3: CIRCULAR REVEAL TRANSITION (JS) — START =========================
   Triggers: swipe/drag up (circle grows with your finger), tap/click, wheel down, Enter/Space/↓.
   Circle origin = cue button (or click point).                                         */
const stage=$("stage"),intro=$("intro"),THRESH=110;
let y0=null,dy=0,t0=0,moved=false;
const origin=(x,y)=>{stage.style.setProperty("--ox",x+"px");stage.style.setProperty("--oy",y+"px")};
const cueOrigin=()=>{const r=$("cue").getBoundingClientRect();origin(r.left+r.width/2,r.top+r.height/2)};
const full=()=>Math.hypot(innerWidth,innerHeight)*1.05;
function reveal(x,y){
  if(revealed)return;revealed=true;unlockAudio();
  if(x==null)cueOrigin();else origin(x,y);
  stage.classList.add("open");stage.style.transition="clip-path 1.2s cubic-bezier(.22,.8,.2,1)";
  requestAnimationFrame(()=>stage.style.clipPath=`circle(${full()}px at var(--ox) var(--oy))`);
  setTimeout(()=>{intro.style.visibility="hidden";stage.style.clipPath="none";stage.style.transition="";startTopText()},REDUCED?10:1250);
  try{history.replaceState(null,"","#open")}catch(_){}
}
function follow(){cueOrigin();stage.classList.add("open");stage.style.transition="none";stage.style.clipPath=`circle(${dy*1.6}px at var(--ox) var(--oy))`}
function dragStart(y){if(revealed)return;y0=y;dy=0;t0=Date.now();moved=false}
function dragMove(y){if(y0===null)return;dy=Math.max(0,y0-y);if(dy>6)moved=true;if(moved)follow()}
function dragEnd(){
  if(y0===null)return;const fast=dy/(Date.now()-t0||1)>.5&&dy>30;y0=null;
  if(dy>THRESH||fast){stage.style.transition="";reveal()}
  else if(moved){stage.style.transition="clip-path .5s cubic-bezier(.22,.8,.2,1)";stage.style.clipPath="circle(0px at var(--ox) var(--oy))";setTimeout(()=>stage.classList.remove("open"),520)}
  dy=0;
}
intro.addEventListener("touchstart",e=>dragStart(e.touches[0].clientY),{passive:true});
intro.addEventListener("touchmove",e=>{dragMove(e.touches[0].clientY);if(e.cancelable)e.preventDefault()},{passive:false});  // blocks iOS scroll/pull-to-refresh while swiping
intro.addEventListener("touchend",dragEnd);intro.addEventListener("touchcancel",dragEnd);
intro.addEventListener("mousedown",e=>dragStart(e.clientY));
addEventListener("mousemove",e=>{if(y0!==null&&e.buttons)dragMove(e.clientY)});
addEventListener("mouseup",()=>{if(y0!==null)dragEnd()});
intro.addEventListener("click",e=>{if(!moved)reveal(e.clientX,e.clientY);moved=false});
addEventListener("wheel",e=>{if(e.deltaY>8)reveal()},{passive:true});
addEventListener("keydown",e=>{if(!revealed&&["ArrowDown","PageDown"," ","Enter"].includes(e.key)){e.preventDefault();reveal()}});
if(location.hash==="#open"){stage.classList.add("open");revealed=true;intro.style.visibility="hidden";stage.style.clipPath="none";requestAnimationFrame(()=>{startTopText()})}
/* ===== SECTION 3: CIRCULAR REVEAL TRANSITION (JS) — END =========================== */

/* ===== SECTION 4: TOP TEXT REVEAL (JS) — START ==================================== */
$("title").textContent=CONFIG.title;document.title=CONFIG.title;
CONFIG.topLines.forEach(t=>{const p=document.createElement("p");p.textContent=t;$("top").appendChild(p)});
async function startTopText(){
  for(const p of $("top").children){p.classList.add("show");await sleep(REDUCED?0:CONFIG.topLineGapMs)}
}
/* ===== SECTION 4: TOP TEXT REVEAL (JS) — END ====================================== */

/* ===== SECTION 5: VIDEO & DOWNLOAD (JS) — START ===================================== */
$("vid").src=CONFIG.videoSrc;if(CONFIG.videoPoster)$("vid").poster=CONFIG.videoPoster;
$("vhint").textContent=CONFIG.videoHint;$("vdl").textContent=CONFIG.videoDownloadLabel;$("vdl").href=CONFIG.videoSrc;
/* Shared download helper (also used by Section 7). Cross-origin URLs ignore the download attribute,
   so fetch a blob first; if the host blocks that, open the file in a new tab. */
function wireDownload(id,name){$(id).addEventListener("click",async e=>{
  const a=e.currentTarget;if(!/^https?:/.test(a.href)||a.href.startsWith(location.origin))return;
  e.preventDefault();try{const b=await (await fetch(a.href)).blob(),u=URL.createObjectURL(b),l=document.createElement("a");
  l.href=u;l.download=name+(a.href.split("?")[0].match(/\.\w+$/)||[""])[0];l.click();URL.revokeObjectURL(u)}catch(_){window.open(a.href,"_blank","noopener")}})}
wireDownload("vdl","video");
/* ===== SECTION 5: VIDEO & DOWNLOAD (JS) — END ======================================= */

/* ===== SECTION 6: SPOTIFY PLAYLIST (JS) — START ===================================== */
$("spt").textContent=CONFIG.spotifyTitle;$("spsub").textContent=CONFIG.spotifySub;
$("spl").textContent=CONFIG.spotifyButton;$("spl").href=CONFIG.spotifyUrl;$("spa").href=CONFIG.spotifyUrl;   // icon + button open the same playlist
/* ===== SECTION 6: SPOTIFY PLAYLIST (JS) — END ======================================= */

/* ===== SECTION 7: AUDIO PLAYER (JS) — START ========================================= */
$("aut").textContent=CONFIG.audioTitle;$("ausub").textContent=CONFIG.audioSub;
$("aud").src=CONFIG.audioSrc;$("adl").textContent=CONFIG.audioDownloadLabel;$("adl").href=CONFIG.audioSrc;
wireDownload("adl","track");
/* iOS only allows audio after a user gesture: the first swipe/tap (reveal) "unlocks" it silently,
   so later taps on the player's play button always work. Also: only one media plays at a time. */
function unlockAudio(){const a=$("aud");try{a.muted=true;const p=a.play();(p&&p.then?p:Promise.resolve()).then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{a.muted=false})}catch(_){a.muted=false}}
$("aud").addEventListener("play",()=>$("vid").pause());
$("vid").addEventListener("play",()=>$("aud").pause());
/* ===== SECTION 7: AUDIO PLAYER (JS) — END =========================================== */

/* ===== SECTION 8: BOTTOM NOTE (JS) — START ========================================= */
$("note").textContent=CONFIG.bottomNote;$("note").hidden=!CONFIG.bottomNote;
/* ===== SECTION 8: BOTTOM NOTE (JS) — END =========================================== */

