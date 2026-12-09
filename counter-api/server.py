import json, os, sqlite3, time, uuid, threading
from collections import defaultdict, deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DB=os.environ.get("COUNTER_DB","/var/data/counters.sqlite3")
ORIGINS={"https://himart-kimhyun.onrender.com","https://himart-jamsil.onrender.com"}
IDS=set("s10steam-tank s10steam-direct s10maxv-tank s10maxv-direct huezentte cuchen-titan z70 robot cuckoo mini dyson-new-origin-bluecopper robot-cabinet-install".split())
os.makedirs(os.path.dirname(DB) or ".",exist_ok=True)
def connect():
    conn=sqlite3.connect(DB,timeout=10)
    conn.execute("PRAGMA busy_timeout=10000")
    return conn
with connect() as c:
    c.execute("PRAGMA journal_mode=WAL")
    c.execute("CREATE TABLE IF NOT EXISTS counts(id TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0, consultations INTEGER NOT NULL DEFAULT 0)")
    c.execute("CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY, created INTEGER NOT NULL)")
    c.execute("CREATE INDEX IF NOT EXISTS event_time ON events(created)")
def snapshot(c):
    rows=c.execute("SELECT id,views,consultations FROM counts").fetchall()
    return {"revision":str(sum(r[1] for r in rows)),"items":{r[0]:{"views":str(r[1]),"remaining":25-r[2]%25} for r in rows}}
limits={}
lock=threading.Lock()
def allowed(client):
    now=time.monotonic()
    with lock:
        if len(limits)>10000:
            for k in list(limits):
                if not limits[k] or now-limits[k][-1]>60: del limits[k]
            if len(limits)>10000 and client not in limits: return False
        q=limits.setdefault(client,deque())
        while q and now-q[0]>60:q.popleft()
        if len(q)>=60:return False
        q.append(now)
        return True
class Handler(BaseHTTPRequestHandler):
    def send_json(self,status,data):
        b=json.dumps(data,separators=(",",":")).encode()
        self.send_response(status)
        origin=self.headers.get("Origin")
        if origin in ORIGINS:self.send_header("Access-Control-Allow-Origin",origin)
        self.send_header("Vary","Origin")
        self.send_header("Cache-Control","no-store")
        self.send_header("Content-Type","application/json; charset=utf-8")
        self.send_header("Content-Length",str(len(b)))
        self.end_headers()
        try:self.wfile.write(b)
        except (BrokenPipeError,ConnectionResetError):pass
    def do_GET(self):
        if self.path=="/health":
            try:
                with connect() as c:c.execute("SELECT 1")
                return self.send_json(200,{"ok":True})
            except sqlite3.Error:return self.send_json(503,{"ok":False})
        if self.path!="/api/counters":return self.send_json(404,{"error":"not found"})
        try:
            with connect() as c:data=snapshot(c)
            self.send_json(200,data)
        except sqlite3.Error:self.send_json(503,{"error":"database unavailable"})
    def do_POST(self):
        if self.path!="/api/counters":return self.send_json(404,{"error":"not found"})
        if self.headers.get("Origin") not in ORIGINS:return self.send_json(403,{"error":"origin"})
        if not allowed(self.headers.get("X-Forwarded-For",self.client_address[0]).split(",")[-1].strip()):
            return self.send_json(429,{"error":"rate limited"})
        try:
            size=int(self.headers.get("Content-Length","0"))
            if not 0<size<=1024:raise ValueError()
            d=json.loads(self.rfile.read(size))
            item=d["id"];kind=d["kind"];event=str(uuid.UUID(d["event"]))
            if item not in IDS or kind not in ("view","consult"):raise ValueError()
        except (ValueError,KeyError,TypeError,AttributeError):return self.send_json(400,{"error":"invalid event"})
        try:
            with connect() as c:
                c.execute("BEGIN IMMEDIATE")
                c.execute("DELETE FROM events WHERE created < ?",(int(time.time())-86400*7,))
                fresh=c.execute("INSERT OR IGNORE INTO events VALUES (?,?)",(event,int(time.time()))).rowcount
                if fresh:c.execute("INSERT INTO counts VALUES (?,1,?) ON CONFLICT(id) DO UPDATE SET views=views+1, consultations=consultations+excluded.consultations",(item,int(kind=="consult")))
                data=snapshot(c)
            self.send_json(200,data)
        except sqlite3.Error:self.send_json(503,{"error":"database unavailable"})
if __name__=="__main__":
    ThreadingHTTPServer(("0.0.0.0",int(os.environ.get("PORT","10000"))),Handler).serve_forever()
