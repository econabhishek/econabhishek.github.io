// Swipe left/right on touch screens to turn to the next/previous page.
(()=>{
const ORDER=['index.html','research.html','cs.html','software.html','maps.html','CV.html','contact.html'];
const here=location.pathname.split('/').pop()||'index.html', i=ORDER.indexOf(here);
if(i<0) return;
let x0=null,y0=0,t0=0;
const scrollsSideways=el=>{for(;el&&el!==document.body;el=el.parentElement){if(el.scrollWidth>el.clientWidth+2&&/(auto|scroll)/.test(getComputedStyle(el).overflowX))return true}return false};
addEventListener('touchstart',e=>{if(e.touches.length!==1||scrollsSideways(e.target)){x0=null;return}
  x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now()},{passive:true});
addEventListener('touchend',e=>{if(x0===null)return;const t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;
  if(Date.now()-t0>800||Math.abs(dx)<Math.max(60,innerWidth*.18)||Math.abs(dx)<Math.abs(dy)*1.8)return;
  const j=dx<0?i+1:i-1; if(j>=0&&j<ORDER.length) location.href=ORDER[j];},{passive:true});
})();
