// 신규 상품 변경 전후 미리보기 및 검색 파일 준비 전용. 이 모듈은 저장/배포를 수행하지 않습니다.
function prepareProduct(source,draft,imagePath){
 const marker="const products=",start=source.indexOf(marker),end=source.indexOf("; const won=",start);
 if(start<0||end<0||!source.includes("/*admin-render-v1*/"))throw Error("홈페이지 구조가 변경되어 저장을 중단합니다.");
 const pos=start+marker.length,raw=source.slice(pos,end),products=JSON.parse(raw);
 if(!Array.isArray(products)||products.some(p=>!p.id))throw Error("기존 상품 데이터 확인 실패");
 if(!draft||typeof draft!=="object")throw Error("상품 정보 필요");
 const clean=(v,max,required=false)=>{if(typeof v!=="string"||v.trim().length>max||(required&&!v.trim()))throw Error("상품 정보 누락 또는 길이 초과");return v.trim()};
 const esc=v=>v.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const id=clean(draft.id,80,true),name=clean(draft.name,100,true),model=clean(draft.model??"",180),brand=clean(draft.brand??"HIMART",80,true),category=clean(draft.category,20,true),detailUrl=clean(draft.detailUrl,2048,true);
 if(!/^assistant-[a-z0-9-]+$/.test(id)||!["robot","water","bath","kitchen","beauty"].includes(category))throw Error("상품 ID 또는 분류 오류");
 if(!/^https:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?(?:[/?#][^\s<>"\\]*)?$/i.test(detailUrl))throw Error("HTTPS 상세보기 링크 확인 필요");
 if(typeof imagePath!=="string"||!new RegExp("^\\./uploads/"+id+"-[a-f0-9]{12,64}\\.(jpg|png|webp)$").test(imagePath))throw Error("검증한 이미지 경로 필요");
 if(products.some(p=>p.id===id||p.name===esc(name)&&p.model===esc(model)||model&&p.model===esc(model)&&p.detailUrl===detailUrl))throw Error("중복 상품: 기존 상품 수정 여부 확인");
 const price=draft.price;
 if(price!==null&&(!Number.isSafeInteger(price)||price<=0||price>100000000))throw Error("확정 가격 또는 null(가격 상담) 필요");
 const features=draft.features??[];if(!Array.isArray(features)||features.length>10)throw Error("특장점 형식 오류");
 const p={id,category,brand:esc(brand),name:esc(name),model:esc(model),price,features:features.map(x=>esc(clean(x,150,true))),description:esc(clean(draft.description??"",500)),condition:esc(clean(draft.condition??"행사기간 및 구매 조건 문의",180)),detailUrl,img:imagePath};
 if(draft.old!==undefined){if(!Number.isSafeInteger(draft.old)||price===null||draft.old<=price||draft.old>100000000)throw Error("기준가 확인 필요");p.old=draft.old}
 const close=raw.lastIndexOf("]");if(close<0||raw.slice(close+1).trim())throw Error("상품 목록 형식 오류");
 const inserted=(products.length?",":"")+JSON.stringify(p).replace(/</g,"\\u003c");
 const next=source.slice(0,pos+close)+inserted+source.slice(pos+close);
 const verified=JSON.parse(next.slice(pos,next.indexOf("; const won=",pos)));
 if(verified.length!==products.length+1||products.some((x,i)=>JSON.stringify(x)!==JSON.stringify(verified[i])))throw Error("기존 상품 변경 감지");
 const search=generateSearchFiles(next);
 if(!search["seo-product-"+id+".html"]||!search["sitemap.xml"].includes("seo-product-"+id+".html"))throw Error("신규 검색 페이지 누락");
 return {index:next,search,product:p,preview:{before:{count:products.length,newProduct:null},after:{count:verified.length,name,model,price,detailUrl,imagePath,features,condition:draft.condition??"행사기간 및 구매 조건 문의"},existingProductsUnchanged:true,approvalRequired:true}};
}
function generateSearchFiles(source){
 const base="https://himart-kimhyun.onrender.com/", store="롯데하이마트 메가스토어 잠실점", label=store+" 김현 부점장";
 const a=source.indexOf("const products="),b=source.indexOf("; const won=",a);
 if(a<0||b<0)throw Error("상품 데이터 구간 확인 실패");
 const products=JSON.parse(source.slice(a+"const products=".length,b));
 if(!Array.isArray(products))throw Error("상품 데이터 형식 오류");
 const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const json=o=>JSON.stringify(o).replace(/</g,"\\u003c");
 const validUrl=s=>{if(typeof s!=="string"||!s)return "";if(/^https?:\/\/[^\s<>"\x27]+$/i.test(s))return s;if(/^\.?\/[a-z0-9][a-z0-9_./?=&%\-]*$/i.test(s)&&!s.includes("..")&&!s.startsWith("//"))return base+s.replace(/^\.?\//,"");return ""};
 const numeric=n=>typeof n==="number"&&Number.isFinite(n)&&n>0;
 const format=n=>n.toLocaleString("ko-KR")+"원";
 const files={}, listing=[], seen=new Set();
 const webPage=(path,title,desc,body,schema)=>'<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+base+path+'"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+base+path+'"><scr'+'ipt type="application/ld+json">'+json(schema)+'</scr'+'ipt><style>body{margin:0;background:#f6f4ef;color:#191816;font:16px/1.65 system-ui,sans-serif;word-break:keep-all}main{max-width:760px;margin:auto;padding:24px}article{background:#fff;padding:24px;border:1px solid #e7e3da;border-radius:12px}h1{font-size:clamp(24px,5vw,34px);line-height:1.3}h2{font-size:20px}a{color:#aa1520}img{max-width:100%;max-height:420px;object-fit:contain}.price{color:#d71920;font-size:22px;font-weight:700}.note{font-size:14px;color:#555}li{margin:5px 0}</style></head><body><main><nav><a href="/">공동구매 홈페이지</a> · <a href="/seo-catalog.html">상품 안내</a></nav><article>'+body+'</article><footer><p>'+esc(label)+' · 서울 송파구 올림픽로 240 · 10:30~21:00<br>매장 대표전화 02-420-2800 · <a href="tel:01085059699">김현 부점장 상담 010-8505-9699</a></p><p class="note">상품 안내 및 상담용 사이트입니다. 온라인 결제 기능은 제공하지 않습니다.</p></footer></main></body></html>';
 for(const p of products){
  if(p.adminHidden)continue;
  if(!/^[a-z0-9][a-z0-9-]*$/i.test(p.id||"")||seen.has(p.id)||typeof p.name!=="string"||!p.name.trim())throw Error("상품 ID/상품명 확인 필요");
  seen.add(p.id);
  const name=p.id==="robot"&&!p.name.includes("에코백스")?"에코백스 "+p.name:p.name;
  const path="seo-product-"+p.id+".html",url=base+path;
  const model=String(p.model??""), condition=String(p.condition??"");
  const features=Array.isArray(p.features)?p.features.filter(x=>typeof x==="string"&&x.trim()):[];
  const detailDescription=typeof p.description==='string'&&!/\d[\d,]*(?:\.\d+)?\s*(?:만\s*원|천\s*원|원|KRW)/i.test(p.description)?p.description:'';
  const description=[name,model,detailDescription,condition].filter(Boolean).join(" · ");
  const image=validUrl(p.img),detail=validUrl(p.detailUrl);
  const variants=Array.isArray(p.variants)&&p.variants.length?p.variants.filter(v=>numeric(v.price)).map(v=>({name:String(v.label??""),price:v.price})):numeric(p.price)?[{price:p.price}]:[];
  const end=condition.match(/(20\d{2})[.-](\d{1,2})[.-](\d{1,2})\s*까지/);
  const until=end?end[1]+"-"+end[2].padStart(2,"0")+"-"+end[3].padStart(2,"0"):null;
  const expired=until&&until<new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  const offers=variants.map(v=>({"@type":"Offer",...(v.name?{name:v.name}:{}),price:v.price,priceCurrency:"KRW",url,...(until?{priceValidUntil:until}:{})}));
  const product={"@context":"https://schema.org","@type":"Product","@id":url+"#product",name,description,url,sku:p.id,...(model?{model}:{}),...(p.brand&&p.brand!=="HIMART"?{brand:{"@type":"Brand",name:String(p.brand)}}:{}),...(image?{image}:{}),...(!expired&&offers.length?{offers:offers.length===1?offers[0]:offers}:{})};
  const price=variants.length?(expired?"게시 당시 행사가 (행사 종료)":"표시 행사가")+": "+variants.map(v=>(v.name?v.name+" ":"")+format(v.price)).join(" / "):"가격 및 구매 조건 상담";
  const body='<h1>'+esc(name)+'</h1><p>'+esc(model)+'</p>'+(image?'<img src="'+esc(image)+'" alt="'+esc(name)+' 행사 안내 이미지" loading="lazy">':'')+'<p class="price">'+esc(price)+'</p>'+(detailDescription?'<p>'+esc(detailDescription)+'</p>':'')+(features.length?'<h2>제품 특장점</h2><ul>'+features.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':'')+(p.giftTotal&&numeric(p.giftTotal)?'<p>사은품 '+esc(format(p.giftTotal))+' 상당 안내</p>':'')+(Array.isArray(p.gifts)&&p.gifts.length?'<ul>'+p.gifts.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':'')+'<p>'+esc([p.tag,condition].filter(Boolean).join(" · "))+'</p><p class="note">가격, 행사 기간, 재고 및 설치 조건은 구매 전 상담으로 확인해 주세요.</p><p><a href="/#product-'+esc((p.id==="s10steam"||p.id==="s10maxv")&&Array.isArray(p.variants)?p.id+"-tank":p.id)+'">공동구매 홈페이지에서 상품 및 상담 확인</a></p>'+(detail?'<p><a href="'+esc(detail)+'" rel="noopener noreferrer">제품 상세 정보</a></p>':'');
  files[path]=webPage(path,name+" | "+label,description.slice(0,155),body,product);
  listing.push({path,url,name,model,price});
 }
 const catalog="seo-catalog.html";
 const body='<h1>잠실 가전 공동구매 상품 안내</h1><p>'+esc(label)+'의 공개 상품 안내입니다. 로봇청소기, 주방가전, 정수기, 생활가전 등 상품별 모델명과 표시 행사가를 확인하세요.</p><p>잠실 가전 구매, 이사·혼수 가전 상담은 매장 또는 담당자에게 문의해 주세요.</p><ul>'+listing.map(p=>'<li><a href="/'+esc(p.path)+'">'+esc(p.name)+'</a><br>'+esc(p.model)+' · '+esc(p.price)+'</li>').join("")+'</ul>';
 files[catalog]=webPage(catalog,"잠실 가전 공동구매 상품 안내 | "+label,"잠실·송파 가전 구매 상담, 상품별 모델명, 행사가, 제품 특장점 및 구매 조건 안내.",body,{"@context":"https://schema.org","@type":"ItemList",itemListElement:listing.map((p,i)=>({"@type":"ListItem",position:i+1,url:p.url,name:p.name}))});
 files["sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[base,base+catalog,...listing.map(p=>p.url)].map(u=>'  <url><loc>'+esc(u)+'</loc></url>').join("\n")+'\n</urlset>\n';
 return files;
}

export { prepareProduct, generateSearchFiles };
