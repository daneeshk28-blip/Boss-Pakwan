// Boss Pakwan House - tiny local server (Node.js only)
const http=require("http"),fs=require("fs"),path=require("path"),os=require("os");
const PORT=process.env.PORT||3000,DIR=__dirname,DB=path.join(DIR,"data","db.json");
fs.mkdirSync(path.dirname(DB),{recursive:true});
let db={v:0,state:null};try{db=JSON.parse(fs.readFileSync(DB,"utf8"))}catch(e){}
function persist(){const day=new Date().toISOString().slice(0,10),bk=path.join(path.dirname(DB),"backup-"+day+".json");
  fs.writeFileSync(DB+".tmp",JSON.stringify(db));fs.renameSync(DB+".tmp",DB);fs.copyFileSync(DB,bk)}
const types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".svg":"image/svg+xml"};
const send=(r,c,b,t)=>{r.writeHead(c,{"Content-Type":t||"application/json","Cache-Control":"no-store"});r.end(b)};
http.createServer((q,r)=>{
  const u=decodeURIComponent(q.url.split("?")[0]);
  if(u==="/api/v")return send(r,200,JSON.stringify({v:db.v}));
  if(u==="/api/state"){
    if(q.method==="GET")return send(r,200,JSON.stringify(db));
    if(q.method==="POST"){const b=[];q.on("data",c=>b.push(c));q.on("end",()=>{try{const j=JSON.parse(Buffer.concat(b));db={v:db.v+1,state:j.state};persist();send(r,200,JSON.stringify({v:db.v}))}catch(e){send(r,400,'{"error":"bad request"}')}});return}
  }
  const rel=u==="/" ? "index.html" : u.replace(/^\/+/,"");
  const file=path.resolve(DIR,rel);
  if(!file.startsWith(DIR+path.sep))return send(r,403,"Forbidden","text/plain");
  fs.readFile(file,(e,d)=>e?send(r,404,"Not found","text/plain"):send(r,200,d,types[path.extname(file).toLowerCase()]||"application/octet-stream"));
}).listen(PORT,"0.0.0.0",()=>{
  console.log("\n Boss Pakwan House is running.\n");
  console.log(" This laptop :  http://localhost:"+PORT);
  Object.values(os.networkInterfaces()).flat().filter(i=>i.family==="IPv4"&&!i.internal).forEach(i=>console.log(" Other devices (same Wi-Fi/LAN):  http://"+i.address+":"+PORT));
  console.log("\n Data is stored in:  "+DB+"\n Keep this window open. Press Ctrl+C to stop.\n");
});
