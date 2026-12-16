(() => {
'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const photos=/* MEDIA */{};
const file=k=>photos[k]||'media/'+k+'.webp';
const items=[
 {key:'long',jp:'長財布',en:'Long wallet',sku:'YFP001',id:1782,price:38500,dims:[190,90,24],weight:132,count:8,size:84,shade:2,
  intro:'よく使うカードは手前に、お札は奥に。領収書やチケットはふたつのマルチポケットへ。高さを90mmに抑え、片手で包みやすくしました。',spec:'札入れ1、小銭入れ1、カードポケット8、マルチポケット2',benefit:'お札を折らず<br>整理したい',alt:['片手に収まる大きさ','カードを手前に、お札を奥にしまえる内装']},
 {key:'half',jp:'二つ折り財布',en:'Bi-fold wallet',sku:'YFP002',id:1786,price:33000,dims:[115,92,23],weight:80,count:5,size:64,shade:1,
  intro:'留め具をつけずに、すっきりと。3つの財布の中で最も薄く、軽い一品です。小銭入れは深めに仕立て、大きく開くようにしました。',spec:'札入れ1、小銭入れ1、カードポケット5',benefit:'薄く、軽く<br>持ちたい',alt:['ホックのない二つ折り財布の横顔','深めの小銭入れを開いた様子']},
 {key:'triple',jp:'三つ折り財布',en:'Tri-fold wallet',sku:'YFP003',id:1790,price:35200,dims:[96,78,31],weight:87,count:7,size:58,shade:3,
  intro:'横幅はわずか96mm。小さなバッグに収まるサイズに、7つのカードポケットを備えました。小銭入れと本体のふたは、手ざわりでも区別できる形です。',spec:'札入れ1、小銭入れ1、カードポケット7',benefit:'小さな鞄に<br>収めたい',alt:['お札を入れた様子','小銭入れの丸いふた']},
 {key:'card',jp:'名刺入れ',en:'Card case',sku:'YFP004',id:1794,price:13200,dims:[114,73,15],weight:40,size:72,shade:0,
  intro:'メインポケットには名刺が約30枚。受け取った名刺をすっと挟めるよう、かぶせにも曲線のポケットを設けました。',spec:'カードポケット3、名刺約30枚収納可能',alt:['かぶせの内側の収納','名刺を曲線のポケットに差し込む様子']},
 {key:'key',jp:'キーケース',en:'Key case',sku:'YFP005',id:1798,price:9900,dims:[106,50,21],weight:40,size:73,shade:2,
  intro:'片手に収まる細身のかたち。鍵をまとめる4つのフックには、開いても元の形に戻りやすいバネ材を使っています。',spec:'4連キー金具1',alt:['手のひらで握ったときのサイズ','鍵を取り付ける4連の金具']}
];
const shades=[['ブラック','#292628','A'],['ダークブラウン','#62483e','B'],['ワイン','#713137','E'],['ベージュ','#c7aa92','F']];
const selected=items.map(o=>o.shade);
const shopLink=(i,c)=>'https://www.bambi-online.com/view/item/'+String(items[i].id+c).padStart(12,'0')+'?category_page_id=ct425';
const format=n=>n.toLocaleString('ja-JP')+'円';
const price=o=>'<span class="price">'+format(o.price)+'<small>税込</small></span>';
const icon=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const makeHead=label=>'<div class="dialogHead"><span lang="en">'+label+'</span><button class="dismiss" aria-label="閉じる">'+icon('close')+'</button></div>';
const swatches=i=>'<div class="colors" role="group" aria-label="'+items[i].jp+'のカラー">'+shades.map(([name,col],c)=>'<button data-i="'+i+'" data-color="'+c+'" aria-label="'+name+'" aria-pressed="'+(c===selected[i])+'"><i style="--color:'+col+'"></i></button>').join('')+'</div>';
const ring=$('.rings');
for(let i=0;i<5;i++){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');
 const t=i*9;
 p.setAttribute('d','M 310 '+(25+t)+' C '+(182+t*.32)+' '+(2+t)+' '+(64+t*1.25)+' '+(70+t*.7)+' '+(73+t*1.2)+' '+(182-t*.12)+' S '+(228+t)+' '+(329-t*2.1)+' 321 '+(279-t));
 p.style.animationDelay=(-i*1.1)+'s';ring.appendChild(p);
}
const menu=$('#menu'), product=$('#product'),comparison=$('#comparison');
const stage=$('.stage'),slides=$$('.slide');
let slideIndex=0,active=-1,view=0,backToCompare=false;
const sunlight=$('#sunlight');
let timer,lightStop,stageVisible=true,holding=false;
function syncLight(){
 const play=stageVisible&&!reduced.matches&&!document.hidden&&!$('dialog[open]');
 clearTimeout(lightStop);
 if(!play){
   sunlight.pause();
   if(reduced.matches)sunlight.removeAttribute('data-ready');
   return
 }
 // Keep the light moving until the last frame of the crossfade.
 if(slideIndex!==0){
   if(!sunlight.paused)lightStop=setTimeout(()=>sunlight.pause(),790);
   return
 }
 if(!sunlight.paused||sunlight.error)return;
 sunlight.muted=true;
 sunlight.play().catch(()=>{if(sunlight.paused)sunlight.removeAttribute('data-ready')});
}
sunlight.addEventListener('playing',()=>sunlight.setAttribute('data-ready',''));
sunlight.addEventListener('error',()=>sunlight.removeAttribute('data-ready'));
function schedule(){
 clearTimeout(timer);
 syncLight();
 if(reduced.matches||stage.querySelector(".slide:focus-visible")||!stageVisible||holding||document.hidden||$('dialog[open]'))return;
 timer=setTimeout(()=>goSlide(slideIndex+1),2600);
}
function goSlide(n){
 // Start fading only on navigation, so a slow first paint never adds all three images.
 stage.classList.add('cycling');
 slideIndex=(n+slides.length)%slides.length;
 slides.forEach((el,i)=>{el.inert=i!==slideIndex;el.classList.toggle('selected',!el.inert)});
 // A timed transition must never change a shopper's chosen colour.
 schedule();
}
stage.addEventListener('pointerdown',()=>{holding=true;clearTimeout(timer)});
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,()=>{
 if(holding){holding=false;schedule()}
});
stage.addEventListener('focusin',schedule);
stage.addEventListener('focusout',()=>requestAnimationFrame(schedule));
if('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{
  stageVisible=entry.intersectionRatio>=.2;schedule();
 },{threshold:[0,.2]}).observe(stage);
}
schedule();
function swipe(el,fn){
 let x,y,swiped=false;
 el.addEventListener('touchstart',e=>{swiped=false;x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)>42&&Math.abs(dx)>1.6*Math.abs(dy)){swiped=true;fn(dx<0?1:-1);}
 },{passive:true});
 el.addEventListener('click',e=>{if(swiped&&e.detail){e.preventDefault();e.stopPropagation();swiped=false}},true)
}
swipe($('#slides'),d=>goSlide(slideIndex+d));
// Keep the labels and lines tied to the scroll position in both directions.
function installScrollEffects(){
 const printMode=matchMedia('print');
 const labels=$$('.finish');
 const rules=$$('.kicker, .jump, .collection .compare, main details, .guide details a');
 const blocks=$$('[data-fade], .text > :not(.interiors), .still figcaption, .lineupHead, #shelf > *, .collection .compare, .delivery, .guide > *, .closing > *, footer a');
 const clamp=n=>Math.min(1,Math.max(0,n));
 const set=(el,prop,n)=>{
  const v=clamp(n).toFixed(3);
  if(el.style.getPropertyValue(prop)!==v)el.style.setProperty(prop,v)
 };
 let frame=0;
 function draw(){
  frame=0;
  const h=window.innerHeight;
  const reducedOrPrint=reduced.matches||printMode.matches;
  const span=Math.min(h*.205,175);
  const bounds=rules.concat(labels).map(el=>el.getBoundingClientRect());
  rules.forEach((el,i)=>{
   const rect=bounds[i],y=rect.top+Math.min(48,rect.height*.65);
   set(el,'--draw',reducedOrPrint?1:(h*.985-y)/span);
  });
  labels.forEach((el,i)=>{
   const rect=bounds[rules.length+i];
   const p=reducedOrPrint?1:(h*.96-rect.top-rect.height*.5)/Math.min(h*.22,190);
   set(el,'--legend',p*1.7);
   set(el,'--draw',(p-.2)/.73);
   set(el,'--dot',(p-.83)/.17);
  });
 }
 function requestDraw(){if(!frame)frame=requestAnimationFrame(draw)}
 rules.forEach(el=>el.classList.add('with-rule'));
 if(!reduced.matches&&'IntersectionObserver' in window){
  const mediaThreshold=.22;
  const observer=new IntersectionObserver(entries=>{
   let order=0;
   for(const entry of entries){
    if(!entry.isIntersecting)continue;
    const el=entry.target;
    if(el.hasAttribute('data-fade')&&entry.intersectionRatio<mediaThreshold)continue;
    el.style.setProperty('--delay',Math.min(order++*.08,.24)+'s');
    el.classList.replace('waiting','in-view');
    observer.unobserve(el)
   }
  },{threshold:[0,mediaThreshold]});
  blocks.forEach(el=>{el.classList.add('waiting');observer.observe(el)})
 }
 window.addEventListener('scroll',requestDraw,{passive:true});
 window.addEventListener('resize',requestDraw);
 window.addEventListener('pageshow',requestDraw);
 document.addEventListener('toggle',requestDraw,true);
 reduced.addEventListener('change',requestDraw);
 printMode.addEventListener('change',draw);
 if('ResizeObserver' in window)new ResizeObserver(requestDraw).observe(document.body);
 draw();
}
const film=$('#light');
let visible=false;
function motionState(){
 schedule();
 const play=visible&&!reduced.matches&&!document.hidden&&!$('dialog[open]');
 if(!play){film.pause();return}
 film.muted=true;
 film.hidden=false;
 // If autoplay is unavailable keep just the still photo.
 film.play().catch(()=>{if(film.paused)film.hidden=true});
}
film.onerror=()=>{film.hidden=true};
if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting;motionState()
},{threshold:.1}).observe(film.parentElement);
else{visible=true;motionState()}
document.addEventListener('visibilitychange',motionState);
reduced.addEventListener('change',motionState);
function openModal(d){
 if(!d.open)d.showModal();
 d.scrollTop=0;
 motionState()
}
$('.burger').onclick=()=>openModal(menu);
$$('dialog').forEach(d=>{
 d.addEventListener('close',motionState);
 d.addEventListener('click',e=>{
  if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}
  if(e.target.closest('.dismiss'))d.close();
 })
});
$$('#menu a').forEach(a=>a.onclick=()=>menu.close());
const shelf=$('#shelf');
shelf.innerHTML=items.map((o,i)=>'<article class="item" data-item="'+i+'" style="--sz:'+o.size+'%"><button data-open="'+i+'" aria-haspopup="dialog"><div class="itemImg"><img src="'+file(o.key+o.shade)+'" alt="'+o.jp+' '+shades[o.shade][0]+'" loading="lazy"></div><h3>'+o.jp+icon('forth')+'</h3>'+price(o)+'</button>'+swatches(i)+'</article>').join('')+'<div class="shelfNote"><img loading="lazy" src="'+file('all')+'" alt="小石とともに並ぶイシトの革小物"></div>';
function update(i,c){
 selected[i]=c;
 const card=$('[data-item="'+i+'"]');
 const shot=$('img',card);shot.src=file(items[i].key+c);shot.alt=items[i].jp+' '+shades[c][0];
 $$('[data-i="'+i+'"]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.color)===c));
 if(product.open&&active===i){
  $('.colorLabel',product).textContent='カラー　'+shades[c][0];
  $('.buy',product).href=shopLink(i,c);
  $('.buy span',product).textContent=shades[c][0]+'を公式ストアで見る';
  $('.sku',product).textContent=items[i].sku+shades[c][2];
  showFrame(0);
 }
}
function showFrame(index){
 view=(index+3)%3;
 const o=items[active],c=selected[active]; const pic=$('.productPic',product),img=$('img',pic);
 img.src=file(o.key+[c,'a','b'][view]);
 img.alt=view===0?o.jp+' '+shades[c][0]:o.alt[view-1]+'（使用例）';
 pic.classList.toggle('detail',view>0);
 $$('.frameIndex button').forEach((b,n)=>b.setAttribute('aria-pressed',n===view));
 $('.imgHint',product).textContent=view===0?'':o.alt[view-1]+'（参考写真）';
}
function detail(i,c=selected[i]){
 active=i;const o=items[i];selected[i]=c;
 product.innerHTML=makeHead(o.en)+'<div class="productPic" style="--sz:'+o.size+'%"><button class="picNav" data-delta="-1" aria-label="前の画像"><svg viewBox="0 0 16 24"><path d="M13 2 3 12l10 10"/></svg></button><img alt=""><button class="picNav" data-delta="1" aria-label="次の画像"><svg viewBox="0 0 16 24"><path d="M13 2 3 12l10 10"/></svg></button></div>'+
 '<div class="frameIndex">'+['外観','使用例1','使用例2'].map((t,j)=>'<button data-index="'+j+'" aria-label="'+t+'"><i></i></button>').join('')+'</div><div class="imgHint" aria-live="polite"></div>'+
 '<div class="productInfo"><div class="productHead"><h2>'+o.jp+'</h2>'+price(o)+'</div><p class="intro">'+o.intro+'</p><p class="colorLabel" aria-live="polite"></p>'+swatches(i)+
 '<details><summary>サイズ・収納・素材</summary><dl><dt>サイズ</dt><dd>幅'+o.dims[0]+' × 高さ'+o.dims[1]+' × 厚さ'+o.dims[2]+' mm</dd><dt>重さ</dt><dd>約'+o.weight+' g</dd><dt>収納</dt><dd>'+o.spec+'</dd><dt>素材</dt><dd>外装・内装ともに牛革</dd><dt>品番</dt><dd class="sku"></dd></dl></details>'+
 '<p class="extra">全国送料無料　｜　3営業日以内に発送<br><a href="https://www.bambi-online.com/view/guide#guide05" target="_blank" rel="noopener">返品・交換について</a></p></div>'+
 '<div class="productNext"><a class="buy" rel="noopener" target="_blank"><span></span>'+icon('out')+'</a></div>';
 openModal(product); update(i,c);swipe($('.productPic',product),d=>showFrame(view+d))
}
function compare(){
 if(menu.open)menu.close();
 const row=(name,fn,cls='')=>'<tr class="'+cls+'"><th scope="row">'+name+'</th>'+items.slice(0,3).map((o,i)=>'<td>'+fn(o,i)+'</td>').join('')+'</tr>';
 comparison.innerHTML=makeHead('Wallets')+'<h2>3つの財布を比べる</h2><table><thead><tr><th style="width:17%"></th>'+items.slice(0,3).map((o,i)=>'<th scope="col"><button data-open="'+i+'"><span class="comparePic" style="--sz:'+o.size+'%"><img alt="" src="'+file(o.key+selected[i])+'"></span><strong>'+o.jp.replace('折り財布','折り')+'</strong></button></th>').join('')+'</tr></thead><tbody>'+
 row('用途',o=>o.benefit,'benefit')+row('幅',o=>o.dims[0]+' mm')+row('高さ',o=>o.dims[1]+' mm')+row('厚さ',o=>o.dims[2]+' mm')+row('重さ',o=>'約'+o.weight+' g')+row('カード',o=>o.count+'か所')+row('税込',o=>format(o.price))+row('',(o,i)=>'<button data-open="'+i+'" aria-label="'+o.jp+'を見る">詳細を見る</button>')+'</tbody></table><p class="help">カードはポケットの数です。中に入れるものによって、財布の厚みは変わります。</p>';
 openModal(comparison);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.open!=null){backToCompare=comparison.open;if(backToCompare)comparison.close();detail(+d.open)}
 else if(d.photo){const [i,c]=d.photo.split('-').map(Number);detail(i,c)}
 else if(d.color!=null)update(+d.i,+d.color);
 else if(d.delta)showFrame(view+(+d.delta));
 else if(d.index!=null)showFrame(+d.index);
 else if(b.matches('.compare'))compare()
});
product.addEventListener('close',()=>{if(backToCompare){backToCompare=false;compare()}});
document.addEventListener('keydown',e=>{
 const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d)return;
 if(product.open)showFrame(view+d);else if(e.target.closest('.stage'))goSlide(slideIndex+d)
});
$$('a[href^="https://"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
// Keep anchors local in the self-contained phone preview.
if(window.parent!==window){
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
   const dest=document.getElementById(a.getAttribute('href').slice(1));
   if(!dest)return;
   e.preventDefault();
   dest.scrollIntoView({block:'start'});
  }));
}
installScrollEffects();
const q=new URLSearchParams(location.search),target=items.findIndex(o=>o.key===q.get('item')),clr=['black','brown','wine','beige'].indexOf(q.get('color'));
if(target>=0){const c=clr>=0?clr:selected[target];update(target,c);if(!target&&c>=2)goSlide(c===2?1:2);else {document.documentElement.style.scrollBehavior='auto';$('#collection').scrollIntoView();document.documentElement.style.scrollBehavior='';detail(target,c)}}
})();
