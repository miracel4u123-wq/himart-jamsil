/* Compact mobile shopping list; data remains in index.html for the admin editor. */
(function(){
'use strict';
const cards=document.getElementById('cards');
if(!cards||typeof products==='undefined')return;
const style=document.createElement('style');
style.textContent='.cards#cards{display:flex;flex-direction:column;gap:0;background:#fff;border-top:3px solid #e84219;border-bottom:1px solid #e5e7eb;border-radius:0;overflow:hidden}.cards#cards .product{display:grid;grid-template-columns:minmax(100px,25%) minmax(0,1fr);gap:15px;padding:14px 10px;border:0;border-bottom:1px solid #e5e7eb;border-radius:0;box-shadow:none;align-items:start;min-width:0;background:#fff}.cards#cards .product:last-child{border-bottom:0}.cards#cards .product[hidden]{display:none!important}.list-media{min-width:0}.list-date{font-size:11px;font-weight:750;color:#b52220;background:#fff0ed;text-align:center;padding:6px 2px;border-radius:4px;margin-bottom:5px;line-height:1.35}.cards#cards .photo{display:block;width:100%;aspect-ratio:1/1;background:#f6f6f6;border:0;border-radius:5px;padding:0;overflow:hidden}.cards#cards .photo img{width:100%;height:100%;object-fit:contain}.cards#cards .photo .dyson-poster-wrap{height:100%;display:block;position:relative}.list-zoom{display:block;color:#707070;font-size:10px;text-align:center;margin-top:5px}.cards#cards .content{display:flex;flex-direction:column;min-width:0;padding:0;gap:5px}.list-title{background:none;border:0;padding:0;text-align:left;line-height:1.35;font-weight:750;font-size:clamp(15px,2vw,20px);color:#1b1b1b;cursor:pointer;word-break:keep-all;overflow-wrap:anywhere}.list-title:hover{color:#d71920;text-decoration:underline}.list-sub{font-size:11px;color:#666;line-height:1.35}.list-price{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.list-percent{background:#e91d22;color:white;font-size:15px;font-weight:850;padding:7px 6px;border-radius:4px;min-width:42px;text-align:center}.list-old{font-size:12px;color:#777;line-height:1.3}.list-sale{font-size:clamp(21px,4vw,29px);font-weight:900;letter-spacing:-.7px;color:#d71920;line-height:1.2;white-space:nowrap}.list-sale small{font-size:11px;color:#d71920;font-weight:600;margin-left:5px;letter-spacing:0}.list-perk{color:#17733e;font-size:12px;font-weight:700;line-height:1.4}.list-meter{display:flex;align-items:center;gap:7px;margin-top:3px}.list-track{flex:1;background:#faf3d5;height:7px;border-radius:9px;overflow:hidden}.list-fill{height:100%;background:#ffcb00;border-radius:9px;transition:width .2s}.list-count{font-size:10px;color:#555;white-space:nowrap}.list-cycle{font-size:10px;color:#b52220;font-weight:600;line-height:1.2}.cards#cards .actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:5px}.cards#cards .actions .btn{min-height:35px;padding:6px 4px;font-size:12px;border-radius:5px;white-space:nowrap}.list-detail-link{font-size:12px;color:#1764a0;text-align:left;align-self:flex-start;text-decoration:underline}.list-sort-note{font-size:11px;color:#666;line-height:1.6;margin:8px 0 0}.list-no-photo{display:flex;align-items:center;justify-content:center;aspect-ratio:1;background:#f4f4f4;color:#666;text-align:center;font-size:12px;padding:8px}.list-detail-body .features{display:grid}.list-detail-body .gift-promo{font-size:13px}.list-detail-body .actions{margin-top:12px}.list-detail-body .actions .btn{padding:10px 5px}.list-detail-body .detail-original{display:block;text-align:center;margin-top:12px}.list-detail-body .model{margin-bottom:8px}@media(max-width:760px){.cards#cards .product{grid-template-columns:minmax(0,34%) minmax(0,1fr);gap:10px;padding:12px 6px}.cards#cards .content{gap:4px}.list-sale{font-size:clamp(19px,5vw,25px)}.list-date{font-size:10px}.list-percent{font-size:13px;min-width:36px;padding:6px 5px}.list-sub{font-size:10px}.list-count{font-size:9px}.list-cycle{font-size:9px}.list-perk{font-size:11px}.list-sale small{font-size:10px}.list-title{font-size:15px}.cards#cards .actions .btn{font-size:11px;white-space:normal;word-break:keep-all;overflow-wrap:anywhere;line-height:1.3}.list-price{gap:5px}}';
style.textContent += '.cards#cards .actions{grid-template-columns:repeat(3,minmax(0,1fr))}.cards#cards .actions .list-share{background:#fff;border-color:#d9d5ce;color:#191816;white-space:normal;line-height:1.3;word-break:keep-all}.cards#cards .product{scroll-margin-top:16px}.cards#cards .product:target{outline:2px solid #d71920;outline-offset:-2px}@media(max-width:420px){.cards#cards .actions{gap:4px}.cards#cards .actions .btn{font-size:10px;padding:6px 2px}}';
style.textContent += '.cards#cards .list-highlights{list-style:none;padding:0;margin:3px 0 2px;display:grid;gap:3px;color:#343434;font-size:12px;line-height:1.45;font-weight:550}.cards#cards .list-highlights li{position:relative;padding-left:15px;overflow-wrap:anywhere}.cards#cards .list-highlights li::before{content:"✓";position:absolute;left:0;color:#17733e;font-weight:800}@media(max-width:760px){.cards#cards .list-highlights{font-size:11px;gap:2px}.cards#cards .list-highlights li{padding-left:13px}}';
style.textContent += '.list-cabinet-prices{display:grid;gap:3px;min-width:0;max-width:100%;font-size:clamp(16px,3.1vw,27px);white-space:normal;word-break:keep-all;overflow-wrap:anywhere;line-height:1.3}.list-cabinet-prices span{display:block;min-width:0}@media(max-width:760px){.list-cabinet-prices{font-size:clamp(15px,4.2vw,23px)}}';
document.head.appendChild(style);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('ko-KR');
const validUrl=u=>{try{const a=new URL(u,location.href);return ['https:','http:'].includes(a.protocol)?a.href:''}catch(e){return ''}};
const list=[];
products.forEach((p,i)=>{
 if(p.adminHidden)return;
 if((p.id==='s10steam'||p.id==='s10maxv')&&Array.isArray(p.variants)){
  p.variants.forEach((v,j)=>{
   const tank=j===0;
   const label=tank?'물통형':p.id==='s10maxv'?'직배수형 (블랙)':'직배수형';
   const variantFeatures=(p.features||[]).filter(s=>!/^물통형 1,|^직배수형 \(블랙\) 1,/.test(s)&&(!tank||!/^화이트 직배수형/.test(s)));
   list.push({...p,id:p.id+(tank?'-tank':'-direct'),sourceId:p.id,name:p.name+' '+label,model:label,price:v.price,old:v.old??null,variants:null,features:variantFeatures,description:p.name+' '+label+' 공동구매 안내. '+(tank?'물통형 모델입니다.':p.id==='s10maxv'?'일반 S10 직배수형은 블랙만 구매 가능하며, 화이트 직배수형은 Steam 모델로 문의해 주세요.':'직배수형 모델입니다. 설치 조건은 상담해 주세요.'),order:i*10+j});
  });
 }else{list.push({...p,sourceId:p.id,order:i*10})}
});
if(typeof adminCabinet!=='undefined'&&adminCabinet&&!adminCabinet.adminHidden){
 const c=adminCabinet;
 list.push({...c,sourceId:c.id,brand:'',order:(Number(c.position)||2)*10-1,tag:'장시공 단독 구매 가능',description:'인테리어 전문가가 직접 시공합니다. 직배수 로봇청소기 장시공만 단독 구매도 가능합니다.',features:['700mm 이하 빌트인 시공 250,000원','보강작업 시 320,000원','700mm 초과 수납장 리폼 시공 320,000원'],condition:'설치 환경 및 추가 시공 조건 문의'});
}
list.sort((a,b)=>a.order-b.order);
const byId=new Map(list.map(p=>[p.id,p]));
const API='https://himart-kimhyun-api.junjun3000.workers.dev';
const target=25;
const stats=new Map();
let loaded=false, offline=false, syncing=false;
const noteBase='전체 고객 상품 클릭수 순 · 상품명/사진/상세보기/전화 문의/구매 상담/제품 사양/문의 내용 복사/공유 클릭 집계 · 상담 목표는 25회마다 초기화되며 실제 판매량·재고와 무관합니다.';
const count=id=>stats.get(id)?.views??0;
const remaining=id=>target-(stats.get(id)?.consults??0)%target;
function merge(row){
 if(!row||!byId.has(row.id)||!Number.isSafeInteger(row.views)||row.views<0||!Number.isSafeInteger(row.consults)||row.consults<0||row.consults>row.views)return;
 const old=stats.get(row.id);
 stats.set(row.id,{views:Math.max(old?.views??0,row.views),consults:Math.max(old?.consults??0,row.consults)});
}
function update(){
 const children=Array.from(cards.children);
 children.forEach(el=>{
  const id=el.dataset.item;
  const known=loaded||stats.has(id);
  const n=count(id),left=remaining(id);
  el.querySelector('.list-fill').style.width=known?(left/target*100)+'%':'0%';
  el.querySelector('.list-count').textContent=known?'상품 클릭수 '+n.toLocaleString('ko-KR')+'회':offline?'상품 클릭수 확인 불가':'상품 클릭수 불러오는 중';
  el.querySelector('.list-cycle').textContent=known?'구매 가능 수량 '+left+'회':offline?'상담 수량 확인 불가':'상담 수량 불러오는 중';
 });
 if(loaded){
  children.sort((a,b)=>count(b.dataset.item)-count(a.dataset.item)||byId.get(a.dataset.item).order-byId.get(b.dataset.item).order);
  children.forEach((el,i)=>{if(cards.children[i]!==el)cards.insertBefore(el,cards.children[i]||null)});
 }
 note.textContent=noteBase+(offline?' · 서버 연결 지연: 마지막으로 확인한 수치만 표시합니다.':!loaded?' · 집계 확인 중':'');
}
async function refresh(){
 if(syncing)return;
 syncing=true;
 try{
  const res=await fetch(API+'/stats',{cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!res.ok)throw Error('stats unavailable');
  const rows=await res.json();
  if(!Array.isArray(rows))throw Error('invalid stats');
  rows.forEach(merge);
  loaded=true;offline=false;
 }catch(e){offline=true}
 finally{syncing=false;update()}
}
async function track(id,isConsult=false){
 try{
  const res=await fetch(API+'/event',{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({id,action:isConsult?'consult':'view'}),keepalive:true});
  if(!res.ok)throw Error('event unavailable');
  const row=await res.json();
  if(row.id!==id||!Number.isSafeInteger(row.views)||!Number.isSafeInteger(row.consults))throw Error('invalid event');
  merge(row);offline=false;
 }catch(e){offline=true}
 update();
}
function date(p){
 if(p.sourceId==='s10steam'||p.sourceId==='s10maxv')return '12/11~17 사은품 행사';
 if(/2026\.12\.31/.test(p.condition||''))return '12/31까지';
 return '';
}
function title(p){
 if(p.sourceId==='robot')return '에코백스 '+p.name;
 return p.name;
}
function msg(p){return '안녕하세요, 김현 부점장님. 12월 공동구매 사이트를 보고 문의드립니다.\n상품: '+title(p)+(p.name.includes(p.model||'\u0000')?'':p.model?' ('+p.model+')':'')+'\n행사가: '+(p.price==null?'상담 문의':fmt(p.price)+'원')+'\n재고 및 구매 조건 안내 부탁드립니다.'}
function prices(p){
 if(p.id==='robot-cabinet-install')return '<div class="list-sale list-cabinet-prices"><span>한칸장 시공 250,000원</span><span>두칸장 시공 320,000원</span></div>';
 if(p.price==null)return '<div class="list-sale">시공 상담</div>';
 const old=Number(p.old),sale=Number(p.price),pct=old>sale?Math.floor((old-sale)/old*100):0;
 return '<div class="list-price">'+(pct?'<span class="list-percent">'+pct+'%</span>':'')+'<div>'+(old>sale?'<div class="list-old">정상가 <s>'+fmt(old)+'원</s></div>':'')+'<div class="list-sale">'+fmt(sale)+'원<small>행사가</small></div></div></div>';
}
function perk(p){return p.giftTotal?'사은품 '+fmt(p.giftTotal)+'원 상당 증정':p.tag||''}
const cardHighlights={"s10steam-tank":["최대 36,000Pa 흡입력","도크 고온 스팀 물걸레 관리","DuoDivide 엉킴 방지 브러시","AI 장애물 회피","물통형 올인원 자동 관리"],"s10steam-direct":["최대 36,000Pa 흡입력","도크 고온 스팀 물걸레 관리","DuoDivide 엉킴 방지 브러시","AI 장애물 회피","자동 급수·배수 직배수형"],"s10maxv-tank":["최대 36,000Pa 흡입력","100℃ 온수 물걸레 세척","DuoDivide 엉킴 방지 브러시","자동 먼지비움·물걸레 건조","물통형 올인원 스테이션"],"s10maxv-direct":["최대 36,000Pa 흡입력","100℃ 온수 물걸레 세척","DuoDivide 엉킴 방지 브러시","자동 먼지비움·물걸레 건조","자동 급수·배수 직배수형"],"huezentte":["온풍으로 따뜻한 욕실","환기 기능","제습 기능","샤워 후 건조 기능","드라이 기능"],"cuchen-titan":["가족 식사용 6인 용량","티타늄 내솥","눌어붙음 부담을 줄인 설계","저당 트레이 활용 취사","교체용 패킹 증정"],"z70":["접이식 5축 AI 로봇 팔","머리카락 엉킴 방지 브러시","AI 장애물 인식·회피","모서리 확장 브러시·물걸레","자동 급수·배수 직배수형"],"robot":["흡입·물걸레 동시 청소","롤러형 물걸레","온수 물걸레 자동 세척","자동 먼지비움","자동 급수·배수 직배수형"],"cuckoo":["최대 100℃ 끓인 물","냉수·온수·정수 출수","6단계 온수 조절","전기분해 자동 살균","3년 필터 제공·설치비 포함"],"mini":["폭 16.2cm 초슬림","최대 100℃ 끓인 물","10mL 단위 출수","냉수 4단계·온수 7단계","인앤아웃 자동 살균"],"dyson-new-origin-bluecopper":["코안다 공기 흐름 스타일링","과도한 열 손상 방지 설계","컬·웨이브 연출","드라이 및 모발 정돈","제조사 2년 + 추가 A/S 3년"],"robot-cabinet-install":["인테리어 전문가 직접 시공","직배수 로봇청소기 맞춤 장시공","장시공 단독 구매 가능","700mm 이하 빌트인 시공","700mm 초과 수납장 리폼 시공"]};
function highlights(p){const items=cardHighlights[p.id]||[];return items.length?'<ul class="list-highlights" aria-label="상품 특장점">'+items.map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>':'';}
function imageMarkup(p){
 if(!p.img)return '<div class="list-no-photo">상품 이미지 준비 중</div>';
 return '<button type="button" class="photo" data-list-action="photo" aria-label="'+esc(title(p))+' 이미지 확대">'+renderPoster({...p,id:p.sourceId})+'</button><span class="list-zoom">사진 확대 ↗</span>';
}
cards.innerHTML=list.map(p=>'<article class="product" data-category="'+esc(p.category)+'" data-item="'+esc(p.id)+'" id="product-'+esc(p.id)+'"><div class="list-media">'+(date(p)?'<div class="list-date">'+esc(date(p))+'</div>':'')+imageMarkup(p)+'</div><div class="content"><button type="button" class="list-title" data-list-action="detail">'+esc(title(p))+'</button><div class="list-sub">'+esc(p.model||'')+'</div>'+prices(p)+highlights(p)+'<div class="list-perk">'+esc(perk(p))+'</div><div class="list-meter"><div class="list-track" aria-hidden="true"><div class="list-fill"></div></div><span class="list-count"></span></div><div class="list-cycle"></div><div class="actions"><button type="button" class="btn outline" data-list-action="detail">상품 상세보기</button><a class="btn primary" data-list-action="sms" href="'+esc(sms(msg(p)))+'">구매 상담 문의</a><button type="button" class="btn outline list-share" data-list-action="share" aria-label="'+esc(title(p))+' 공유하기 URL 복사">공유하기 URL 복사</button></div></div></article>').join('');
const stickySms=document.getElementById('sticky-sms');if(stickySms)stickySms.textContent='문자 상담 문의';
const note=document.createElement('p');note.className='list-sort-note';note.textContent=noteBase;cards.before(note);
const allTab=document.querySelector('.tab[data-filter="all"]');if(allTab)allTab.textContent='전체 '+list.length;
const section=document.querySelector('.sectiontop p');if(section)section.textContent='상품명을 누르면 상세설명, 사진을 누르면 원본을 확대할 수 있습니다.';
const d=document.getElementById('detail'), body=document.getElementById('modal-content');
const pd=document.getElementById('poster-dialog'), full=document.getElementById('poster-full');
let focusBack=null;
function showDetail(p){
 const u=validUrl(p.detailUrl);
 body.innerHTML='<div class="list-detail-body"><div class="modal-head"><div><h2 id="modal-title">'+esc(title(p))+'</h2><div class="model">'+esc(p.model||'')+'</div></div><button class="close" aria-label="닫기">×</button></div>'+prices(p)+'<p>'+esc(p.description||'')+'</p><ul class="features">'+(p.features||[]).map(f=>'<li>'+esc(f)+'</li>').join('')+'</ul>'+(p.gifts?.length?'<div class="gift-promo">'+p.gifts.map(g=>'<div>'+esc(g)+'</div>').join('')+'</div>':'')+'<p>'+esc(p.condition||'')+'</p><div class="actions"><a class="btn outline" href="tel:01085059699">전화 문의</a><a class="btn primary" data-detail-consult href="'+esc(sms(msg(p)))+'">구매 상담 문의</a></div>'+(u?'<a class="btn outline detail-original" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">제품 사양 상세보기 ↗</a>':'')+'<button class="btn outline copy">문의 내용 복사</button><div class="copy-status" aria-live="polite"></div></div>';
 body.querySelector('.close').onclick=()=>d.close();
 body.querySelector('a[href="tel:01085059699"]').addEventListener('click',()=>track(p.id));
 body.querySelector('[data-detail-consult]').addEventListener('click',()=>track(p.id,true));
 const specLink=body.querySelector('.detail-original');
 if(specLink)specLink.addEventListener('click',()=>track(p.id));
 body.querySelector('.copy').onclick=async()=>{void track(p.id);try{await navigator.clipboard.writeText(msg(p));body.querySelector('.copy-status').textContent='문의 내용 복사 완료'}catch(e){window.prompt('문의 내용을 복사해 주세요.',msg(p))}};
 d.showModal();
}
let productShareTimer;
function shareProductText(p){
 const url=["s10steam-tank","s10steam-direct","s10maxv-tank","s10maxv-direct","huezentte","cuchen-titan","z70","robot","cuckoo","mini","dyson-new-origin-bluecopper","robot-cabinet-install"].includes(p.id)?'https://himart-kimhyun.onrender.com/share/v2/'+encodeURIComponent(p.id)+'.html':'https://himart-kimhyun.onrender.com/#product-'+encodeURIComponent(p.id);
 const dates=[];
 const explicit=String(p.condition||'').match(/\b\d{4}\.\d{1,2}\.\d{1,2}까지/g)||[];
 explicit.forEach(v=>dates.push(v));
 const displayed=date(p);
 if(displayed&&!(explicit.length&&displayed==='12/31까지'))dates.push(displayed);
 if(!dates.length&&/12월 연말행사/.test(p.tag||''))dates.push('12월 연말행사');
 const price=p.price==null?'상담 문의':fmt(p.price)+'원';
 return ['하이마트 공동 구매 행사 추천 합니다!','',title(p),'행사가: '+price,'행사기간: '+(dates.length?dates.join(' / '):'문의'),'',url].join('\n');
}
async function copyProductLink(p){
 const message=shareProductText(p);
 let copied=false;
 try{await navigator.clipboard.writeText(message);copied=true}catch(e){
  const field=document.createElement('textarea');field.value=message;field.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(field);field.select();try{copied=document.execCommand('copy')}catch(err){}field.remove();
 }
 if(!copied){window.prompt('상품 정보와 링크를 복사해 공유하세요.',message);return}
 const toast=document.getElementById('share-toast');if(toast){clearTimeout(productShareTimer);toast.textContent='상품 정보와 URL이 복사되었습니다.';productShareTimer=setTimeout(()=>{if(toast.textContent==='상품 정보와 URL이 복사되었습니다.')toast.textContent=''},3000)}
}
function openSharedProduct(){
 const hash=location.hash;if(!hash.startsWith('#product-'))return;
 let id;try{id=decodeURIComponent(hash.slice(9))}catch(e){return}
 if(!byId.has(id))return;
 const card=document.getElementById('product-'+id);
 if(!card)return;
 if(card.hidden)document.querySelector('.tab[data-filter="all"]')?.click();
 card.scrollIntoView({block:'start',behavior:'instant'});
}
window.addEventListener('hashchange',openSharedProduct);
cards.addEventListener('click',e=>{
 const action=e.target.closest('[data-list-action]');if(!action)return;
 const item=action.closest('[data-item]');const p=byId.get(item.dataset.item);if(!p)return;
 if(action.dataset.listAction==='share'){void track(p.id);void copyProductLink(p);return}
 track(p.id,action.dataset.listAction==='sms');
 if(action.dataset.listAction==='detail'){focusBack=action;showDetail(p)}
 if(action.dataset.listAction==='photo'){focusBack=action;full.src=p.img;full.alt=title(p)+' 행사 포스터';document.getElementById('poster-warranty-art').innerHTML=p.sourceId==='dyson-new-origin-bluecopper'&&!p.adminImageChanged?dysonWarrantyArt('list-modal'):'';pd.showModal()}
});
d.addEventListener('close',()=>{focusBack?.focus();focusBack=null});
pd.addEventListener('close',()=>{focusBack?.focus();focusBack=null});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
window.addEventListener('online',refresh);
setInterval(()=>{if(!document.hidden)refresh()},30000);
update();
if(location.hash.startsWith('#product-')){
 let interacted=false;
 const mark=()=>{interacted=true};
 ['pointerdown','touchstart','wheel','keydown'].forEach(event=>window.addEventListener(event,mark,{once:true,passive:true}));
 requestAnimationFrame(openSharedProduct);
 refresh().then(()=>{if(!interacted)openSharedProduct()});
}else{refresh()}
})();
