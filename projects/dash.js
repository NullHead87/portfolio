// Shared by the dashboards: language, tooltip and small helpers
const $=s=>document.querySelector(s),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let lang='fi';const L=a=>a[lang==='fi'?0:1];
document.querySelectorAll('[data-en]').forEach(e=>e.dataset.fi=e.innerHTML);
function setLang(l,titles,render){lang=l;document.documentElement.lang=l;document.title=L(titles);document.querySelectorAll('[data-en]').forEach(e=>e.innerHTML=e.dataset[l]);const b=$('#lang');b.textContent=l==='fi'?'EN':'FI';b.setAttribute('aria-label',l==='fi'?'Switch to English':'Vaihda suomeksi');render()}
function start(titles,render){let s;try{s=localStorage.getItem('lang')}catch{}setLang((new URLSearchParams(location.search).get('lang')||s)==='en'?'en':'fi',titles,render);
$('#lang').onclick=()=>{setLang(lang==='fi'?'en':'fi',titles,render);try{localStorage.setItem('lang',lang)}catch{}}}
const tip=document.body.appendChild(Object.assign(document.createElement('div'),{className:'tip'}));
function place(x,y){tip.style.display='block';const r=tip.getBoundingClientRect();tip.style.left=Math.max(8,Math.min(x+14,innerWidth-r.width-8))+'px';tip.style.top=(y+r.height+24>innerHeight?y-r.height-12:y+16)+'px'}
addEventListener('pointermove',e=>{const t=e.target.closest?.('[data-tip]');if(!t){tip.style.display='none';return}tip.textContent=t.dataset.tip;place(e.clientX,e.clientY)});
addEventListener('focusin',e=>{const t=e.target.closest?.('[data-tip]');if(!t){tip.style.display='none';return}tip.textContent=t.dataset.tip;const r=t.getBoundingClientRect();place(r.left,r.bottom)});
addEventListener('scroll',()=>tip.style.display='none',{passive:true});
