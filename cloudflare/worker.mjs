const ORIGIN = 'https://himart-kimhyun.onrender.com';
const IDS = new Set(['robot-cabinet-install','s10steam-tank','s10steam-direct','s10maxv-tank','s10maxv-direct','huezentte','cuchen-titan','z70','robot','cuckoo','mini','dyson-new-origin-bluecopper']);
export default {
 async fetch(request,env) {
  const origin=request.headers.get('Origin');
  const headers={'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store','Vary':'Origin','Content-Type':'application/json; charset=utf-8'};
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
  if(origin && origin!==ORIGIN)return json({error:'origin not allowed'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  try {
   const path=new URL(request.url).pathname;
   if(path==='/stats' && request.method==='GET'){
    const [m,s]=await env.DB.batch([env.DB.prepare('SELECT product_id, CAST(views AS TEXT) AS views, CAST(consults AS TEXT) AS consults FROM metrics'),env.DB.prepare('SELECT product_id, available, total FROM inventory')]);
    return json({metrics:m.results,inventory:s.results});
   }
   if(path==='/event' && request.method==='POST'){
    if(origin!==ORIGIN)return json({error:'origin required'},403);
    const raw=await request.text();if(raw.length>1024)return json({error:'request too large'},413);
    let event;try{event=JSON.parse(raw)}catch{return json({error:'invalid JSON'},400)}
    const {id,kind}=event||{};
    if(!IDS.has(id)||!['view','consult'].includes(kind))return json({error:'invalid event'},400);
    const view=kind==='view'?1:0,consult=kind==='consult'?1:0;
    const row=await env.DB.prepare('INSERT INTO metrics(product_id,views,consults) VALUES(?,?,?) ON CONFLICT(product_id) DO UPDATE SET views=views+excluded.views,consults=consults+excluded.consults RETURNING product_id,CAST(views AS TEXT) AS views,CAST(consults AS TEXT) AS consults').bind(id,view,consult).first();
    return json({metric:row});
   }
   return json({error:'not found'},404);
  } catch(err){console.error('D1 request failed',String(err));return json({error:'temporarily unavailable'},503)}
 }
};
