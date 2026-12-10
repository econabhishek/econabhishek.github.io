// Swipe left/right on touch screens to turn to the next/previous page.
(()=>{
const ORDER=['index.html','research.html','cs.html','software.html','maps.html','CV.html','contact.html'];
const here=location.pathname.split('/').pop()||'index.html', i=ORDER.indexOf(here);
if(i<0) return;
let s=null, going=false;
// Ignore swipes that start on something that scrolls sideways itself (the tab row).
const scrollsSideways=el=>{for(;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
  if(el.scrollWidth>el.clientWidth+2&&/(auto|scroll)/.test(getComputedStyle(el).overflowX))return true}return false};
addEventListener('touchstart',e=>{
  if(e.touches.length!==1||scrollsSideways(e.target)){s=null;return}
  const t=e.touches[0]; s={x:t.clientX,y:t.clientY,lx:t.clientX,ly:t.clientY,t:Date.now()};
},{passive:true});
addEventListener('touchmove',e=>{
  if(!s)return; if(e.touches.length!==1){s=null;return}
  const t=e.touches[0]; s.lx=t.clientX; s.ly=t.clientY;
},{passive:true});
const finish=e=>{
  if(!s||going)return; const t=e.changedTouches&&e.changedTouches[0];
  const x=t?t.clientX:s.lx, y=t?t.clientY:s.ly, dx=x-s.x, dy=y-s.y, dt=Date.now()-s.t; s=null;
  if(dt>1500) return;                                   // a slow drag is reading, not turning
  if(Math.abs(dx)<Math.max(45,innerWidth*.12)) return;  // too short
  if(Math.abs(dx)<Math.abs(dy)*1.15) return;            // mostly vertical: that's scrolling
  const j=dx<0?i+1:i-1; if(j<0||j>=ORDER.length) return;
  going=true; location.href=ORDER[j];
};
addEventListener('touchend',finish,{passive:true});
addEventListener('touchcancel',finish,{passive:true});
addEventListener('pageshow',()=>{going=false;s=null});
})();
