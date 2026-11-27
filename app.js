(function(){
const CATS=[['الكل','✨'],['إلكترونيات','📱'],['أزياء','👗'],['أحذية','👟'],['منزل','🛋️'],['جمال','💄'],['سوبر ماركت','🛒'],['ألعاب','🧸'],['رياضة','⚽']];
const BG=['#efe6f8','#fff0dc','#e4f4ee','#fde7ea','#e6eefc','#f5ecdc'];
const P=[
['سماعة بلوتوث لاسلكية','🎧','إلكترونيات','تك هاوس',450,299,4.7,'hot'],
['ساعة ذكية رياضية','⌚','إلكترونيات','تك هاوس',1200,849,4.5,'hot'],
['تيشيرت قطن أوفر سايز','👕','أزياء','ستايل ستور',250,180,4.4,''],
['فستان سهرة أنيق','👗','أزياء','ستايل ستور',900,650,4.8,'new'],
['كوتشي رياضي خفيف','👟','أحذية','سبورت زون',800,560,4.6,'hot'],
['شنطة ظهر للجامعة','🎒','أزياء','ستايل ستور',420,0,4.3,'new'],
['كنبة مودرن مريحة','🛋️','منزل','بيتي',6500,5200,4.5,''],
['طقم أكواب زجاج','🥛','منزل','بيتي',180,0,4.2,'new'],
['روج مات طويل الثبات','💄','جمال','لمسة',220,150,4.7,'hot'],
['عطر شرقي فاخر','🧴','جمال','لمسة',700,0,4.9,'new'],
['عسل نحل طبيعي 1 كجم','🍯','سوبر ماركت','السوق الأخضر',280,240,4.8,''],
['قهوة تركي محوّجة','☕','سوبر ماركت','السوق الأخضر',120,95,4.6,''],
['دبدوب كبير للهدايا','🧸','ألعاب','عالم الأطفال',350,260,4.7,'hot'],
['كورة قدم أصلية','⚽','رياضة','سبورت زون',300,0,4.4,'new'],
['موبايل ذكي 128 جيجا','📱','إلكترونيات','تك هاوس',9500,8700,4.6,''],
['لاب توب للدراسة','💻','إلكترونيات','تك هاوس',21000,18900,4.5,'']
];
const STORES=[['تك هاوس','📱','#3c0070,#7a2bd0',4.8,'إلكترونيات'],['ستايل ستور','👗','#ff8a00,#ff5e3a',4.6,'أزياء'],['سبورت زون','👟','#0f766e,#14b8a6',4.5,'رياضة'],['بيتي','🛋️','#3c0070,#ff8a00',4.7,'منزل'],['لمسة','💄','#be185d,#f472b6',4.9,'جمال'],['السوق الأخضر','🛒','#15803d,#4ade80',4.6,'سوبر ماركت']];
const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString('ar-EG');
let cart=0,favs=new Set(),cat='الكل',query='';
const heart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-9.5-9.2C1.3 8.6 3 5.5 6.2 5.5c1.9 0 3.2 1 3.8 2.2h4c.6-1.2 1.9-2.2 3.8-2.2 3.2 0 4.9 3.1 3.7 6.3C19.5 16.4 12 21 12 21Z"/></svg>';
const plus='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
function card(p,i){
  const [n,e,c,s,old,price,r,t]=p,now=price||old,disc=price?Math.round((1-price/old)*100):0;
  const tag=disc?`<span class="tagp">-${disc}%</span>`:(t==='new'?'<span class="tagp new">جديد</span>':(t==='hot'?'<span class="tagp hot">الأكثر طلباً</span>':''));
  return `<article class="card" data-i="${i}"><div class="img" style="background:${BG[i%BG.length]}"><span>${e}</span>${tag}
  <button class="fav ${favs.has(i)?'on':''}" data-fav="${i}" aria-label="أضف للمفضلة">${heart}</button></div>
  <div class="body"><span class="store-n">${s}</span><h4>${n}</h4><div class="rate"><b>★</b> ${r.toLocaleString('ar-EG')}</div>
  <div class="price-row"><div class="price">${disc?`<span class="old">${fmt(old)} ج.م</span>`:''}${fmt(now)} <small>ج.م</small></div>
  <button class="add" data-add="${i}" aria-label="أضف للسلة">${plus}</button></div></div></article>`;
}
function renderCats(){ $('#cats').innerHTML=CATS.map(([n,e])=>`<button class="cat ${n===cat?'on':''}" data-cat="${n}"><div class="ic">${e}</div><span>${n}</span></button>`).join(''); }
function renderRows(){
  $('#offerRow').innerHTML=P.map((p,i)=>[p,i]).filter(([p])=>p[5]).slice(0,8).map(([p,i])=>card(p,i)).join('');
  $('#newRow').innerHTML=P.map((p,i)=>[p,i]).filter(([p])=>p[7]==='new'||p[3]==='لمسة').slice(0,8).map(([p,i])=>card(p,i)).join('');
  $('#stores').innerHTML=STORES.map(([n,e,g,r,c],k)=>`<div class="store"><div class="cover" style="background:linear-gradient(120deg,${g})"></div><div class="av">${e}</div><div class="info"><h4>${n}</h4><div class="meta"><span>★ <b>${r.toLocaleString('ar-EG')}</b></span><span>${c}</span><span>🕒 ٣٠ د</span></div><button class="follow" data-follow="${k}">+ متابعة</button></div></div>`).join('');
}
function renderGrid(){
  const list=P.map((p,i)=>[p,i]).filter(([p])=>(cat==='الكل'||p[2]===cat)&&(!query||(p[0]+p[3]).includes(query)));
  $('#grid').innerHTML=list.length?list.map(([p,i])=>card(p,i)).join(''):'<div class="empty">😕 مفيش منتجات مطابقة، جرّب كلمة تانية</div>';
  $('#gridTitle').textContent=cat==='الكل'?'منتجات تعجبك':cat;
  $('#gridCount').textContent=fmt(list.length)+' منتج';
}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),1600)}
function counts(){[['#cartN',cart],['#cartN2',cart],['#favN',favs.size]].forEach(([q,v])=>{const el=$(q);el.textContent=fmt(v);el.style.display=v?'':'none'})}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'),f=e.target.closest('[data-fav]'),c=e.target.closest('[data-cat]'),fo=e.target.closest('[data-follow]');
  if(a){cart++;counts();toast('✅ اتضاف للسلة: '+P[a.dataset.add][0])}
  if(f){const i=+f.dataset.fav;favs.has(i)?favs.delete(i):favs.add(i);counts();document.querySelectorAll(`[data-fav="${i}"]`).forEach(b=>b.classList.toggle('on',favs.has(i)))}
  if(c){cat=c.dataset.cat;renderCats();renderGrid();document.getElementById('gridTitle').scrollIntoView({behavior:'smooth',block:'center'})}
  if(fo){fo.classList.toggle('on');fo.textContent=fo.classList.contains('on')?'✓ بتتابعه':'+ متابعة'}
});
$('#q').addEventListener('input',e=>{query=e.target.value.trim();renderGrid()});
// slider (RTL: positive translate moves next slide in)
const sl=$('#slides'),n=sl.children.length;let cur=0,timer;
$('#dots').innerHTML=[...Array(n)].map((_,i)=>`<button aria-label="شريحة ${i+1}"></button>`).join('');
function go(i){cur=(i+n)%n;sl.style.transform=`translateX(${cur*100}%)`;[...$('#dots').children].forEach((d,k)=>d.classList.toggle('on',k===cur))}
function auto(){clearInterval(timer);timer=setInterval(()=>go(cur+1),4500)}
$('#dots').addEventListener('click',e=>{const k=[...$('#dots').children].indexOf(e.target);if(k>=0){go(k);auto()}});
let sx=null;const s=$('#slider');
s.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
s.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){go(cur+(d>0?-1:1));auto()}sx=null});
go(0);auto();renderCats();renderRows();renderGrid();counts();
})();
