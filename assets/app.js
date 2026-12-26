/* بيت الحاج — نموذج طلب أونلاين (بيانات وهمية، بدون سيرفر) */
(function(){
'use strict';
var CATS=[
  {id:'all',n:'كل المنيو'},
  {id:'koshari',n:'الكشري'},
  {id:'tagen',n:'طواجن وملوخية'},
  {id:'mahshi',n:'المحشي'},
  {id:'feteer',n:'الفطير'},
  {id:'sandwish',n:'سندوتشات'},
  {id:'helw',n:'حلو'}
];
var SIZES=[{n:'صغير',p:0},{n:'وسط',p:15},{n:'كبير',p:30}];
var ITEMS=[
  {id:'k1',c:'koshari',n:'كشري بيت الحاج',d:'أرز ومكرونة وعدس، صلصة حارة، دقة وشطة على الجنب.',p:65,img:'koshari.jpg',tag:'الأكثر طلبًا',
   ex:[{n:'زوّد دقة',p:5},{n:'زوّد صلصة',p:5},{n:'جبنة رومي',p:10}]},
  {id:'k2',c:'koshari',n:'كشري باللحمة',d:'نفس الكشري مع قطع لحمة بلدي مستوية على الفحم.',p:120,img:'koshari.jpg',
   ex:[{n:'زوّد دقة',p:5},{n:'لحمة زيادة',p:35}]},
  {id:'k3',c:'koshari',n:'كشري سادة',d:'الطبق الأساسي بدون إضافات — للطلب الخفيف.',p:45,img:'koshari.jpg',ex:[{n:'زوّد صلصة',p:5}]},

  {id:'t1',c:'tagen',n:'ملوخية بالأرانب',d:'ملوخية خضرا مقطعة بالسكين مع أرنب بلدي طري.',p:140,img:'molokhia.jpg',tag:'توصية الشيف',
   ex:[{n:'أرز أبيض',p:15},{n:'عيش بلدي',p:5}]},
  {id:'t2',c:'tagen',n:'ملوخية سادة',d:'ملوخية بالثوم والكزبرة، جاهزة على النار.',p:55,img:'molokhia.jpg',ex:[{n:'أرز أبيض',p:15}]},
  {id:'t3',c:'tagen',n:'طاجن لحمة بالبطاطس',d:'لحمة بلدي بالبطاطس في طاجن فخار على الفرن.',p:175,img:'tagen.jpg',
   ex:[{n:'أرز بالخلطة',p:20},{n:'سلطة بلدي',p:15}]},

  {id:'m1',c:'mahshi',n:'محشي ورق عنب',d:'ورق عنب ملفوف بالإيد، 20 قطعة مع عيش.',p:95,img:'mahshi.jpg',
   ex:[{n:'5 قطع زيادة',p:25},{n:'زبادي',p:10}]},
  {id:'m2',c:'mahshi',n:'محشي كوسة وفلفل',d:'كوسة وفلفل محشي أرز بالخلطة في الصلصة.',p:85,img:'mahshi.jpg',ex:[{n:'زوّد صلصة',p:5}]},
  {id:'m3',c:'mahshi',n:'أرز بالخلطة',d:'أرز بالمكسرات والتوابل — طبق جانبي مثالي.',p:40,img:'mahshi.jpg',ex:[]},

  {id:'f1',c:'feteer',n:'فطير مشلتت باللحمة',d:'فطير طالع من الفرن، محشي لحمة مفرومة ومشرّح.',p:160,img:'feteer.jpg',tag:'جديد',
   ex:[{n:'جبنة رومي',p:20},{n:'عسل أسود',p:10}]},
  {id:'f2',c:'feteer',n:'فطير بالجبنة القديمة',d:'فطير بالجبنة الرومي القديمة والمش.',p:95,img:'feteer.jpg',ex:[{n:'زوّد جبنة',p:20}]},
  {id:'f3',c:'feteer',n:'فطير سادة',d:'فطير مشلتت سادة يتحشي في البيت زي ما تحب.',p:40,img:'feteer.jpg',ex:[]},

  {id:'s1',c:'sandwish',n:'حواوشي بلدي',d:'عيش بلدي محشي لحمة مفرومة بالبهارات على الفحم.',p:45,img:'hawawshi.jpg',tag:'الأكثر طلبًا',
   ex:[{n:'جبنة موتزاريلا',p:10},{n:'شطة',p:0}]},
  {id:'s2',c:'sandwish',n:'حواوشي بالجبنة',d:'حواوشي بلدي مع جبنة سايحة وشطة خفيفة.',p:55,img:'hawawshi.jpg',ex:[{n:'زوّد جبنة',p:10}]},
  {id:'s3',c:'sandwish',n:'سندوتش كبدة',d:'كبدة إسكندراني بالفلفل والليمون في عيش فينو.',p:40,img:'hawawshi.jpg',ex:[{n:'زوّد كبدة',p:15}]},

  {id:'h1',c:'helw',n:'أم علي',d:'طبق أم علي بالمكسرات واللبن، تتقدم سخنة.',p:55,img:'omali.jpg',ex:[{n:'مكسرات زيادة',p:10}]},
  {id:'h2',c:'helw',n:'رز بلبن',d:'رز بلبن بالقشطة والقرفة.',p:35,img:'omali.jpg',ex:[]},
  {id:'h3',c:'helw',n:'بسبوسة بالمكسرات',d:'قطعة بسبوسة بالسمن البلدي واللوز.',p:45,img:'omali.jpg',ex:[]}
];
var STORE='matam_state_v1';
var S={cart:[],mode:'delivery',order:null};
function load(){try{var x=JSON.parse(localStorage.getItem(STORE)||'null');if(x&&typeof x==='object'){S.cart=x.cart||[];S.mode=x.mode||'delivery';S.order=x.order||null;}}catch(e){}}
function save(){try{localStorage.setItem(STORE,JSON.stringify(S));}catch(e){}}
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function item(id){return ITEMS.filter(function(i){return i.id===id;})[0];}
function money(n){return n.toLocaleString('en-US');}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on');},2200);}
function lineTotal(l){
  var it=item(l.id); if(!it)return 0;
  var sz=SIZES.filter(function(s){return s.n===l.size;})[0];
  var ex=(l.ex||[]).reduce(function(a,n){var e=(it.ex||[]).filter(function(x){return x.n===n;})[0];return a+(e?e.p:0);},0);
  return (it.p+(sz?sz.p:0)+ex)*l.qty;
}
function cartCount(){return S.cart.reduce(function(a,l){return a+l.qty;},0);}
function subtotal(){return S.cart.reduce(function(a,l){return a+lineTotal(l);},0);}
function fee(){return S.mode==='pickup'?0:(subtotal()>=250?0:25);}
function grand(){return subtotal()+fee();}

var cat='all', q='';
function renderChips(){
  $('#chips').innerHTML=CATS.map(function(c){
    return '<button class="chip'+(c.id===cat?' on':'')+'" data-cat="'+c.id+'">'+esc(c.n)+'</button>';}).join('');
}
function renderMenu(){
  var list=ITEMS.filter(function(i){
    if(cat!=='all'&&i.c!==cat)return false;
    if(q){var s=(i.n+' '+i.d).toLowerCase();if(s.indexOf(q.toLowerCase())<0)return false;}
    return true;
  });
  var box=$('#menuBox');
  if(!list.length){box.innerHTML='<div class="empty"><b>مفيش نتايج</b>جرّب كلمة تانية زي «كشري» أو «فطير».</div>';return;}
  var groups={};
  list.forEach(function(i){(groups[i.c]=groups[i.c]||[]).push(i);});
  var html='';
  Object.keys(groups).forEach(function(cid){
    var c=CATS.filter(function(x){return x.id===cid;})[0];
    html+='<section class="cat"><div class="cat__hd"><h2>'+esc(c?c.n:cid)+'</h2><span>'+groups[cid].length+' أطباق</span></div><div class="grid">';
    groups[cid].forEach(function(i){
      html+='<article class="dish" data-item="'+i.id+'">'+
        '<div class="dish__img">'+(i.tag?'<span class="tag">'+esc(i.tag)+'</span>':'')+'<img src="img/'+i.img+'" alt="'+esc(i.n)+'" loading="lazy"></div>'+
        '<div class="dish__b"><h3>'+esc(i.n)+'</h3><p>'+esc(i.d)+'</p>'+
        '<div class="dish__f"><span class="price">'+money(i.p)+' <small>ج.م</small></span>'+
        '<span class="addbtn">+</span></div></div></article>';
    });
    html+='</div></section>';
  });
  box.innerHTML=html;
}

/* ---------- item sheet ---------- */
var sheetState={id:null,size:'وسط',ex:[],qty:1};
function openItem(id){
  var it=item(id); if(!it)return;
  sheetState={id:id,size:(SIZES.filter(function(s){return s.n==='وسط';})[0]?'وسط':'صغير'),ex:[],qty:1};
  drawSheet();
  $('#sheet').classList.add('on');
}
function sheetPrice(){
  var it=item(sheetState.id);
  var sz=SIZES.filter(function(s){return s.n===sheetState.size;})[0];
  var ex=sheetState.ex.reduce(function(a,n){var e=it.ex.filter(function(x){return x.n===n;})[0];return a+(e?e.p:0);},0);
  return (it.p+(sz?sz.p:0)+ex)*sheetState.qty;
}
function drawSheet(){
  var it=item(sheetState.id);
  var h='<div class="sheet__img"><img src="img/'+it.img+'" alt="'+esc(it.n)+'"><button class="sheet__x" data-sheetx="1">×</button></div>';
  h+='<div class="sheet__in"><h2>'+esc(it.n)+'</h2><p class="desc">'+esc(it.d)+'</p>';
  if(SIZES.length){
    h+='<div class="opt"><div class="opt__t">الحجم <span>'+esc(sheetState.size)+'</span></div><div class="opts">'+
      SIZES.map(function(s){
        return '<label class="optrow"><input type="radio" name="sz" data-size="'+s.n+'"'+(s.n===sheetState.size?' checked':'')+'>'+esc(s.n)+
          '<b>'+(s.p?'+'+s.p+' ج.م':'السعر الأساسي')+'</b></label>';}).join('')+'</div></div>';
  }
  if(it.ex&&it.ex.length){
    h+='<div class="opt"><div class="opt__t">إضافات <span>اختياري</span></div><div class="opts">'+
      it.ex.map(function(e){
        return '<label class="optrow"><input type="checkbox" data-ex="'+esc(e.n)+'"'+(sheetState.ex.indexOf(e.n)>-1?' checked':'')+'>'+esc(e.n)+
          '<b>'+(e.p?'+'+e.p+' ج.م':'مجانًا')+'</b></label>';}).join('')+'</div></div>';
  }
  h+='<div class="opt"><div class="opt__t">الكمية</div><div class="qty"><button data-q="-1">−</button><b>'+sheetState.qty+'</b><button data-q="1">+</button></div></div>';
  h+='</div><div class="sheet__foot"><button class="btn btn--full" data-add="1">أضف للسلة · '+money(sheetPrice())+' ج.م</button></div>';
  $('#sheetBody').innerHTML=h;
}

/* ---------- cart ---------- */
function renderCartBar(){
  var n=cartCount();
  $('#cartCount').textContent=n?n+' · '+money(subtotal())+' ج.م':'السلة';
  $('#barCount').textContent=n;
  $('#barTotal').textContent=money(grand())+' ج.م';
  var show=n>0&&$('#view-menu').classList.contains('on');
  $('#cartbar').classList.toggle('on',show);
}
function renderCart(){
  var box=$('#cartBox');
  $('#cartCount2').textContent=cartCount()+' عناصر';
  if(!S.cart.length){
    box.innerHTML='<div class="empty"><b>السلة فاضية</b>اختار أطباقك من المنيو وأضفها هنا.</div>'+
      '<button class="btn btn--full" style="margin-top:14px" data-back="menu">ارجع للمنيو</button>';
    return;
  }
  var h='<div class="card">';
  S.cart.forEach(function(l,idx){
    var it=item(l.id);
    var ex=(l.ex||[]).length?' + '+l.ex.join(' + '):'';
    h+='<div class="cartline"><div class="cartline__img"><img src="img/'+it.img+'" alt=""></div>'+
      '<div class="cartline__i"><b>'+esc(it.n)+'</b><span>'+esc(l.size)+ex+'</span>'+
      '<span class="price" style="margin-top:4px;display:inline-block">'+money(lineTotal(l))+' ج.م</span></div>'+
      '<div class="stepper"><button data-dec="'+idx+'">−</button><b>'+l.qty+'</b><button data-inc="'+idx+'">+</button></div></div>';
  });
  h+='</div>';
  h+='<div class="card"><div class="sum">'+
     '<div><span>المجموع</span><b>'+money(subtotal())+' ج.م</b></div>'+
     '<div><span>التوصيل</span><b>'+(fee()?money(fee())+' ج.م':'مجانًا')+'</b></div>'+
     '<div class="tot"><span>الإجمالي</span><b>'+money(grand())+' ج.م</b></div></div></div>';
  h+='<button class="btn btn--full" style="margin-top:12px" data-back="checkout">كمّل الطلب</button>';
  h+='<button class="btn btn--ghost btn--full" style="margin-top:8px" data-back="menu">أضف أطباق تانية</button>';
  box.innerHTML=h;
}

/* ---------- checkout ---------- */
function renderCheckout(){
  $$('#modeBox button').forEach(function(b){b.classList.toggle('on',b.dataset.mode===S.mode);});
  $('#addrField').classList.toggle('hide',S.mode==='pickup');
  $('#checkoutSum').innerHTML='<div class="sum">'+
    S.cart.map(function(l){var it=item(l.id);return '<div><span>'+l.qty+' × '+esc(it.n)+'</span><b>'+money(lineTotal(l))+' ج.م</b></div>';}).join('')+
    '<div style="border-top:1px dashed var(--line);margin-top:6px;padding-top:8px"><span>التوصيل</span><b>'+(fee()?money(fee())+' ج.م':'مجانًا')+'</b></div>'+
    '<div class="tot"><span>الإجمالي</span><b>'+money(grand())+' ج.م</b></div></div>';
}
function renderConfirm(){
  var o=S.order; if(!o){showView('menu');return;}
  $('#orderNo').textContent='#'+o.no;
  $('#etaBox').innerHTML='<span style="font-size:20px">⏱</span><span>وقت الوصول المتوقع <b>'+(o.mode==='pickup'?'20 دقيقة استلام':'45–60 دقيقة')+'</b> · '+(o.mode==='pickup'?'استلام من الفرع':'توصيل للعنوان')+'</span>';
  $('#confirmSum').innerHTML='<div class="sum">'+o.lines.map(function(l){return '<div><span>'+l.qty+' × '+esc(l.name)+'</span><b>'+money(l.total)+' ج.م</b></div>';}).join('')+
    '<div class="tot"><span>الإجمالي</span><b>'+money(o.total)+' ج.م</b></div></div>';
}
var STEPS=['تم استلام الطلب','في المطبخ','مع المندوب','تم التوصيل'];
function renderTrack(){
  var o=S.order; if(!o)return;
  $('#trackNo').textContent='#'+o.no;
  $('#steps').innerHTML=STEPS.map(function(t,i){
    var cls=i<o.status?'done':(i===o.status?'now':'');
    return '<div class="step '+cls+'"><span class="step__d">'+(i<o.status?'✓':i+1)+'</span><span class="step__t"><b>'+t+'</b>'+
      '<span>'+(i<o.status?'تم':(i===o.status?'جاري الآن':'في الانتظار'))+'</span></span></div>';}).join('');
  $('#trackEta').innerHTML='<span style="font-size:18px">🕒</span><span>'+(o.status>=3?'طلبك وصل — بالهنا والشفا':'متوقع خلال <b>'+(o.mode==='pickup'?'20 دقيقة':'45–60 دقيقة')+'</b>')+'</span>';
}

/* ---------- views ---------- */
function showView(v){
  $$('.view').forEach(function(s){s.classList.toggle('on',s.id==='view-'+v);});
  if(v==='menu'){renderMenu();renderChips();}
  if(v==='cart')renderCart();
  if(v==='checkout')renderCheckout();
  if(v==='confirm')renderConfirm();
  if(v==='track')renderTrack();
  renderCartBar();
  window.scrollTo({top:0,behavior:'instant'});
}

/* ---------- order ---------- */
function placeOrder(){
  var name=$('#fName'),phone=$('#fPhone'),addr=$('#fAddr');
  var digits=(phone.value||'').replace(/\D/g,'');
  var bad=false;
  function mark(el,on){var f=el.closest('.field');if(f)f.classList.toggle('err',on);return on;}
  bad=mark(name,(name.value||'').trim().length<3)||bad;
  bad=mark(phone,!(/^(?:20)?0?1[0125]\d{8}$/.test(digits)))||bad;
  if(S.mode==='delivery')bad=mark(addr,(addr.value||'').trim().length<8)||bad;
  if(bad){var f=document.querySelector('.field.err input');if(f)f.focus();return;}
  var pay=(document.querySelector('input[name=pay]:checked')||{}).value||'cash';
  var lines=S.cart.map(function(l){var it=item(l.id);return {name:it.n+(l.size?' ('+l.size+')':'')+(l.ex&&l.ex.length?' + '+l.ex.join(' + '):''),qty:l.qty,total:lineTotal(l)};});
  S.order={
    no:String(Math.floor(1000+Math.random()*9000)),
    mode:S.mode,status:0,total:grand(),fee:fee(),
    name:name.value.trim(),phone:phone.value.trim(),
    addr:S.mode==='delivery'?addr.value.trim():'استلام من الفرع',
    note:($('#fNote').value||'').trim(),pay:pay,lines:lines,
    at:new Date().toLocaleString('ar-EG',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'long'})
  };
  S.cart=[];save();
  showView('confirm');
  toast('تم إرسال طلبك للمطبخ');
}
function waText(){
  var o=S.order; if(!o)return '';
  var t='طلب جديد من موقع بيت الحاج\n';
  t+='رقم الطلب: #'+o.no+'\n';
  o.lines.forEach(function(l){t+='• '+l.qty+' × '+l.name+' — '+money(l.total)+' ج.م\n';});
  t+='التوصيل: '+(o.fee?money(o.fee)+' ج.م':'مجانًا')+'\n';
  t+='الإجمالي: '+money(o.total)+' ج.م\n';
  t+='النوع: '+(o.mode==='pickup'?'استلام':'توصيل')+'\n';
  t+='الاسم: '+o.name+'\nالموبايل: '+o.phone+'\n';
  if(o.mode==='delivery')t+='العنوان: '+o.addr+'\n';
  if(o.note)t+='ملاحظات: '+o.note+'\n';
  t+='الدفع: '+(o.pay==='cash'?'كاش عند الاستلام':'بطاقة');
  return t;
}
function waLink(){return 'https://wa.me/201000000000?text='+encodeURIComponent(waText());}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-item],[data-cat],[data-back],[data-mode],[data-inc],[data-dec],[data-add],[data-sheetx],[data-q]');
  if(e.target.closest('#sheet')&&!e.target.closest('.sheet__b')){$('#sheet').classList.remove('on');return;}
  if(!t)return;
  var d=t.dataset;
  if(d.cat){cat=d.cat;renderChips();renderMenu();return;}
  if(d.item){openItem(d.item);return;}
  if(d.back){if(d.back==='menu'){$('#sheet').classList.remove('on');}showView(d.back);return;}
  if(d.mode){S.mode=d.mode;save();renderCheckout();return;}
  if(d.inc!==undefined){S.cart[+d.inc].qty++;save();renderCart();renderCartBar();return;}
  if(d.dec!==undefined){var l=S.cart[+d.dec];l.qty--;if(l.qty<1)S.cart.splice(+d.dec,1);save();renderCart();renderCartBar();return;}
  if(d.q){sheetState.qty=Math.max(1,sheetState.qty+ +d.q);drawSheet();return;}
  if(d.sheetx){$('#sheet').classList.remove('on');return;}
  if(d.add){
    var ex=sheetState.ex.slice();
    S.cart.push({id:sheetState.id,size:sheetState.size,ex:ex,qty:sheetState.qty});
    save();$('#sheet').classList.remove('on');renderCartBar();
    toast('تمت إضافة '+item(sheetState.id).n+' للسلة');
    return;
  }
});
document.addEventListener('change',function(e){
  var t=e.target;
  if(t.dataset.size){sheetState.size=t.dataset.size;drawSheet();}
  if(t.dataset.ex!==undefined&&t.type==='checkbox'){
    var n=t.dataset.ex,i=sheetState.ex.indexOf(n);
    if(t.checked&&i<0)sheetState.ex.push(n); if(!t.checked&&i>-1)sheetState.ex.splice(i,1);
    drawSheet();
  }
});
$('#q').addEventListener('input',function(e){q=e.target.value.trim();renderMenu();});
$('#openCart').addEventListener('click',function(){showView('cart');});
$('#barGo').addEventListener('click',function(){showView('cart');});
$('#heroOrder').addEventListener('click',function(){$('#menuBox').scrollIntoView({behavior:'smooth',block:'start'});});
$('#heroMenu').addEventListener('click',function(){$('#menuBox').scrollIntoView({behavior:'smooth',block:'start'});});
$('#searchBtn').addEventListener('click',function(){$('#q').focus();window.scrollTo({top:220,behavior:'smooth'});});
$('#placeOrder').addEventListener('click',placeOrder);
$('#waOrder').addEventListener('click',function(){window.open(waLink(),'_blank');});
$('#waTrack').addEventListener('click',function(){window.open(waLink(),'_blank');});
$('#trackBtn').addEventListener('click',function(){showView('track');});
$('#advance').addEventListener('click',function(){
  if(!S.order)return;
  S.order.status=Math.min(3,S.order.status+1);save();renderTrack();
  toast(STEPS[S.order.status]);
});
$$('#modeBox button').forEach(function(b){b.addEventListener('click',function(){S.mode=b.dataset.mode;save();renderCheckout();});});
document.addEventListener('input',function(e){
  if(e.target.closest('.field')){var f=e.target.closest('.field');f.classList.remove('err');}
});

/* ---------- boot ---------- */
function boot(){
  load();
  renderChips();renderMenu();renderCartBar();
  var v=(location.search.match(/[?&]view=([a-z]+)/)||[])[1];
  if(v&&$('#view-'+v))showView(v);
  if(/[?&]seed/.test(location.search)&&!S.cart.length){
    S.cart=[{id:'k1',size:'كبير',ex:['زوّد دقة'],qty:2},{id:'s1',size:'وسط',ex:[],qty:3},{id:'h1',size:'وسط',ex:[],qty:1}];
    save();renderCartBar();
    if(v)showView(v);
  }
}
if(document.readyState!=='loading')boot();else document.addEventListener('DOMContentLoaded',boot);
})();
