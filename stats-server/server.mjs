import http from 'node:http';
import {readFileSync} from 'node:fs';
import pg from 'pg';
const {Pool}=pg;
if(!process.env.DATABASE_URL) throw new Error('DATABASE_URL required');
const pool=new Pool({connectionString:process.env.DATABASE_URL,max:5,connectionTimeoutMillis:5000,statement_timeout:5000});
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const ids=new Set([...html.matchAll(/["']id["']\s*:\s*["']([a-zA-Z0-9_-]{1,80})["']/g)].map(m=>m[1]));
for(const id of ['s10steam','s10maxv']) if(ids.has(id)){ids.add(id+'-tank');ids.add(id+'-direct');}
const origins=new Set(['https://himart-kimhyun.onrender.com','https://himart-jamsil.onrender.com']);
const rate=new Map();
const prune=setInterval(()=>{const now=Date.now();for(const [k,v] of rate) if(now-v.start>60000)rate.delete(k)},60000);prune.unref();
await pool.query('CREATE TABLE IF NOT EXISTS product_stats (id TEXT PRIMARY KEY, views NUMERIC NOT NULL DEFAULT 0 CHECK (views >= 0), consults NUMERIC NOT NULL DEFAULT 0 CHECK (consults >= 0))');
const json=(res,status,body)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body))};
const row=r=>({id:r.id,views:String(r.views),consults:String(r.consults)});
const server=http.createServer(async(req,res)=>{
 const origin=req.headers.origin;
 if(origins.has(origin)){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');}
 if(req.method==='OPTIONS') {res.writeHead(origins.has(origin)?204:403);res.end();return;}
 try{
  if(req.url==='/health'&&req.method==='GET'){await pool.query('SELECT 1');return json(res,200,{ok:true});}
  if(req.url!=='/api/stats')return json(res,404,{error:'not found'});
  if(req.method==='GET'){const q=await pool.query('SELECT id, views, consults FROM product_stats');return json(res,200,{items:q.rows.filter(r=>ids.has(r.id)).map(row)});}
  if(req.method!=='POST')return json(res,405,{error:'method not allowed'});
  if(!origins.has(origin))return json(res,403,{error:'origin not allowed'});
  const ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',').at(-1).trim();
  const now=Date.now(), prev=rate.get(ip);
  if(prev&&now-prev.start<60000){if(prev.n>=120)return json(res,429,{error:'too many requests'});prev.n++;}
  else {if(rate.size>=10000)return json(res,503,{error:'busy'});rate.set(ip,{start:now,n:1});}
  let body='';for await(const chunk of req){body+=chunk;if(body.length>1024){return json(res,413,{error:'too large'});}}
  let data;try{data=JSON.parse(body)}catch{return json(res,400,{error:'invalid JSON'});}
  if(!data||!ids.has(data.id)||!['view','consult'].includes(data.action))return json(res,400,{error:'invalid event'});
  const q=await pool.query('INSERT INTO product_stats(id, views, consults) VALUES ($1,1,$2) ON CONFLICT(id) DO UPDATE SET views=product_stats.views+1, consults=product_stats.consults+EXCLUDED.consults RETURNING id, views, consults',[data.id,data.action==='consult'?1:0]);
  return json(res,200,{item:row(q.rows[0])});
 }catch(err){console.error('stats request failed',err.code||err.name);return json(res,503,{error:'temporarily unavailable'});}
});
server.requestTimeout=10000;server.listen(Number(process.env.PORT)||10000,'0.0.0.0');
