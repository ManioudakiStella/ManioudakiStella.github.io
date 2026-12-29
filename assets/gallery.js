(()=>{
const d=document.getElementById('lb'),img=d.querySelector('img'),count=d.querySelector('span');
const links=[...document.querySelectorAll('a[data-lb]')];let i=0,x=null;
function show(n){i=(n+links.length)%links.length;img.src=links[i].href;img.alt=links[i].querySelector('img').alt;
 count.textContent=links.length>1?`${i+1} / ${links.length}`:'';
 d.querySelectorAll('.p,.n').forEach(b=>b.hidden=links.length<2)}
links.forEach((a,n)=>a.addEventListener('click',e=>{e.preventDefault();show(n);d.showModal()}));
d.querySelector('.x').onclick=()=>d.close();
d.querySelector('.p').onclick=()=>show(i-1);
d.querySelector('.n').onclick=()=>show(i+1);
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
d.addEventListener('touchstart',e=>{x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
d.addEventListener('touchend',e=>{if(x===null)return;const m=e.changedTouches[0].clientX-x;if(Math.abs(m)>50)show(i+(m<0?1:-1));x=null},{passive:true});
})();
for(const type of ['contextmenu','dragstart'])document.addEventListener(type,e=>{if(e.target.closest('img,a.ph,dialog'))e.preventDefault()});
