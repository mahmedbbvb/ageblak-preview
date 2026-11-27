(function(){
const CATS=[['الكل','fa-border-all'],['إلكترونيات','fa-mobile-screen'],['أزياء','fa-shirt'],['أحذية','fa-shoe-prints'],['منزل','fa-couch'],['جمال','fa-wand-magic-sparkles'],['سوبر ماركت','fa-basket-shopping'],['ألعاب','fa-puzzle-piece'],['رياضة','fa-futbol']];
const P=[
['سماعة بلوتوث لاسلكية','headphones','إلكترونيات','تك هاوس',450,299,4.7,'hot'],
['ساعة ذكية رياضية','watch','إلكترونيات','تك هاوس',1200,849,4.5,'hot'],
['تيشيرت قطن أوفر سايز','tshirt','أزياء','ستايل ستور',250,180,4.4,''],
['فستان سهرة أنيق','dress','أزياء','ستايل ستور',900,650,4.8,'new'],
['كوتشي رياضي خفيف','sneakers','أحذية','سبورت زون',800,560,4.6,'hot'],
['شنطة ظهر للجامعة','backpack','أزياء','ستايل ستور',420,0,4.3,'new'],
['كنبة مخمل مريحة','sofa','منزل','بيتي',6500,5200,4.5,''],
['مج سيراميك أبيض','glasses','منزل','بيتي',180,0,4.2,'new'],
['روج وطلاء أظافر','lipstick','جمال','لمسة',220,150,4.7,'hot'],
['عطر شرقي فاخر','perfume','جمال','لمسة',700,0,4.9,'new'],
['بطيخ بلدي طازج','honey','سوبر ماركت','السوق الأخضر',120,95,4.8,''],
['بن برازيلي محمّص 500 جم','coffee','سوبر ماركت','السوق الأخضر',280,240,4.6,''],
['دبدوب كبير للهدايا','teddy','ألعاب','عالم الأطفال',350,260,4.7,'hot'],
['كورة قدم أصلية','football','رياضة','سبورت زون',300,0,4.4,'new'],
['موبايل ذكي 128 جيجا','phone','إلكترونيات','تك هاوس',9500,8700,4.6,''],
['لاب توب للدراسة','laptop','إلكترونيات','تك هاوس',21000,18900,4.5,''],
['كارديجان صوف شتوي','knit','أزياء','ستايل ستور',600,450,4.5,'new']
];
const STORES=[['تك هاوس','fa-microchip','phone','إلكترونيات',4.8],['ستايل ستور','fa-shirt','knit','أزياء',4.6],['سبورت زون','fa-futbol','sneakers','رياضة',4.5],['بيتي','fa-couch','sofa','منزل',4.7],['لمسة','fa-wand-magic-sparkles','lipstick','جمال',4.9],['السوق الأخضر','fa-leaf','coffee','سوبر ماركت',4.6]];
const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString('ar-EG');
let cart=0,favs=new Set(),cat='الكل',query='';
const heart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7.5-4.6-9.5-9.2C1.3 8.6 3 5.5 6.2 5.5c1.9 0 3.2 1 3.8 2.2h4c.6-1.2 1.9-2.2 3.8-2.2 3.2 0 4.9 3.1 3.7 6.3C19.5 16.4 12 21 12 21Z"/></svg>';
const plus='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
function card(p,i){
  const [n,e,c,s,old,price,r,t]=p,now=price||old,disc=price?Math.round((1-price/old)*100):0;
  const tag=disc?`<span class="tagp">-${disc}%</span>`:(t==='new'?'<span class="tagp new">جديد</span>':(t==='hot'?'<span class="tagp hot">الأكثر طلباً</span>':''));
  return `<article class="card" data-i="${i}"><div class="img"><img src="img/${e}.jpg" alt="${n}" loading="lazy" width="600" height="600">${tag}
  <button class="fav ${favs.has(i)?'on':''}" data-fav="${i}" aria-label="أضف للمفضلة">${heart}</button></div>
  <div class="body"><span class="store-n">${s}</span><h4>${n}</h4><div class="rate"><b><i class="fa-solid fa-star"></i></b> ${r.toLocaleString('ar-EG')}</div>
  <div class="price-row"><div class="price">${disc?`<span class="old">${fmt(old)} ج.م</span>`:''}${fmt(now)} <small>ج.م</small></div>
  <button class="add" data-add="${i}" aria-label="أضف للسلة">${plus}</button></div></div></article>`;
}
function renderCats(){ $('#cats').innerHTML=CATS.map(([n,e])=>`<button class="cat ${n===cat?'on':''}" data-cat="${n}"><div class="ic"><i class="fa-solid ${e}"></i></div><span>${n}</span></button>`).join(''); }
function renderRows(){
  $('#offerRow').innerHTML=P.map((p,i)=>[p,i]).filter(([p])=>p[5]).slice(0,8).map(([p,i])=>card(p,i)).join('');
  $('#newRow').innerHTML=P.map((p,i)=>[p,i]).filter(([p])=>p[7]==='new'||p[3]==='لمسة').slice(0,8).map(([p,i])=>card(p,i)).join('');
  $('#stores').innerHTML=STORES.map(([n,ic,img,c,r],k)=>`<div class="store"><div class="cover" style="background-image:linear-gradient(120deg,rgba(60,0,112,.78),rgba(60,0,112,.25)),url(img/${img}.jpg)"></div><div class="av"><i class="fa-solid ${ic}"></i></div><div class="info"><h4>${n}</h4><div class="meta"><span><i class="fa-solid fa-star" style="color:var(--orange)"></i> <b>${r.toLocaleString('ar-EG')}</b></span><span>${c}</span><span><i class="fa-regular fa-clock"></i> ٣٠ د</span></div><button class="follow" data-follow="${k}">+ متابعة</button></div></div>`).join('');
}
function renderGrid(){
  const list=P.map((p,i)=>[p,i]).filter(([p])=>(cat==='الكل'||p[2]===cat)&&(!query||(p[0]+p[3]).includes(query)));
  $('#grid').innerHTML=list.length?list.map(([p,i])=>card(p,i)).join(''):'<div class="empty"><i class="fa-regular fa-face-frown" style="font-size:2rem;display:block;margin-bottom:8px"></i>مفيش منتجات مطابقة، جرّب كلمة تانية</div>';
  $('#gridTitle').textContent=cat==='الكل'?'منتجات تعجبك':cat;
  $('#gridCount').textContent=fmt(list.length)+' منتج';
}
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),1600)}
function counts(){[['#cartN',cart],['#cartN2',cart],['#favN',favs.size]].forEach(([q,v])=>{const el=$(q);el.textContent=fmt(v);el.style.display=v?'':'none'})}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-add]'),f=e.target.closest('[data-fav]'),c=e.target.closest('[data-cat]'),fo=e.target.closest('[data-follow]');
  if(a){cart++;counts();toast('تمت الإضافة للسلة: '+P[a.dataset.add][0])}
  if(f){const i=+f.dataset.fav;favs.has(i)?favs.delete(i):favs.add(i);counts();document.querySelectorAll(`[data-fav="${i}"]`).forEach(b=>b.classList.toggle('on',favs.has(i)))}
  if(c){cat=c.dataset.cat;renderCats();renderGrid();document.getElementById('gridTitle').scrollIntoView({behavior:'smooth',block:'center'})}
  if(fo){fo.classList.toggle('on');fo.innerHTML=fo.classList.contains('on')?'<i class="fa-solid fa-check"></i> بتتابعه':'+ متابعة'}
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
