
const $=i=>document.getElementById(i);
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LOGO="data:image/jpeg;base64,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";
const EM="\u{1F35B} \u{1F35A} \u{1F372} \u{1F958} \u{1F35C} \u{1F35D} \u{1F357} \u{1F356} \u{1F969} \u{1F953} \u{1F364} \u{1F373} \u{1F957} \u{1F959} \u{1F32F} \u{1F32E} \u{1F355} \u{1F354} \u{1F35F} \u{1F32D} \u{1F96A} \u{1F35E} \u{1F956} \u{1F950} \u{1F9C0} \u{1F95B} \u{1F9C8} \u{1F95A} \u{1F345} \u{1F336}\u{FE0F} \u{1F9C5} \u{1F9C4} \u{1F954} \u{1F955} \u{1F33D} \u{1F952} \u{1F96C} \u{1F34B} \u{1F34E} \u{1F34C} \u{1F349} \u{1F347} \u{1F353} \u{1F96D} \u{1F368} \u{1F367} \u{1F366} \u{1F370} \u{1F9C1} \u{1F36E} \u{1F36F} \u{1F369} \u{1F36A} \u{1F967} \u{1F36B} \u{1F36C} \u{1F9C3} \u{2615} \u{1F375} \u{1F964} \u{1F9CA} \u{1F9C2} \u{1F965} \u{1F95C} \u{1F37D}\u{FE0F} \u{1F4E6} \u{1F6E2}\u{FE0F} \u{1FAD3} \u{1F410} \u{1F404} \u{1F413} \u{1F41F} \u{1F990} \u{1F525} \u{2B50}".split(" ");
const D={Biryani:[["Beef Biryani","\u{1F35B}",1400],["Chicken Biryani","\u{1F357}",1200],["Mutton Biryani","\u{1F356}",2200],["Chana Biryani","\u{1F958}",800]],Pulao:[["Beef Pulao","\u{1F35A}",1300],["Chicken Pulao","\u{1F357}",1150],["Yakhni Pulao","\u{1F372}",1250]],Qorma:[["Chicken Qorma","\u{1F35B}",1500],["Beef Qorma","\u{1F969}",1900],["Mutton Qorma","\u{1F356}",2600]],Karhai:[["Chicken Karhai","\u{1F373}",1800],["Mutton Karhai","\u{1F525}",2900],["Namkeen Gosht","\u{1F958}",2700]],Desert:[["Kheer","\u{1F36E}",900],["Zarda","\u{1F36F}",850],["Gulab Jamun","\u{1F7E4}",600]],Haleem:[["Beef Haleem","\u{1F963}",1100],["Chicken Haleem","\u{1F372}",1000]]};
const money=n=>"Rs "+Math.round(n).toLocaleString("en-US");
const p2=n=>String(n).padStart(2,"0"),DAY=864e5,today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const iso=o=>{const d=new Date(today().getTime()+o*DAY);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())};
const now=()=>{const d=new Date();return iso(0)+" "+p2(d.getHours())+":"+p2(d.getMinutes())};
const MN="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const fD=d=>{if(!d)return"-";const a=d.split("-");return +a[2]+" "+MN[a[1]-1]+" "+a[0]};
const fT=t=>{if(!t)return"-";let a=t.split(":"),h=+a[0];const ap=h>=12?"PM":"AM";return (h%12||12)+":"+a[1]+" "+ap};
const fDT=s=>fD(s.slice(0,10))+", "+fT(s.slice(11,16));
const menu0={};for(const k in D)menu0[k]=D[k].map(x=>({n:x[0],e:x[1],u:x[0]=="Gulab Jamun"?"Dozen":"Kg",p:x[2],img:""}));
const inv0={"Meat & Dairy":[{n:"Ghost",e:"\u{1F969}",u:"Kg",s:150},{n:"Dhae",e:"\u{1F95B}",u:"Kg",s:40}],"Masala":[{n:"Garam Masala",e:"\u{1F336}\u{FE0F}",u:"Kg",s:6}],"General":[{n:"Baraf",e:"\u{1F9CA}",u:"Kg",s:200}]};
let S={menu:menu0,inv:inv0,units:["Kg","Plate","Dozen","Degh","Piece"],cart:[],orders:[],tab:"menu",cat:"Biryani",icat:"Meat & Dairy",n:105,theme:"",f:{},seeded:0,cs:170,logo:"",bg:"",bgo:.25,adm:"menu",rp:{mode:"day",from:iso(-30),to:iso(30)},users:[{u:"admin",p:"admin123",role:"admin"},{u:"operator",p:"op123",role:"operator"}],me:"",logs:[],flt:{m:"all",d:"",dir:"asc"},lgd:"",vendors:[],invlog:[],sld:""};
try{const r=localStorage.getItem("bph2");if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const it=(n,u,p,q)=>({n,u,p,q}),py=(d,t,a,n)=>({t:iso(d)+" "+t,a,n});
if(!S.seeded){S.seeded=1;S.orders=[
{id:100,cust:"Zubair Family",ph:"0302-5551212",addr:"PECHS",nb:"Tariq Road",per:120,disc:0,date:iso(-12),tm:"21:00",st:"done",pays:[py(-30,"15:05",20000,"Advance"),py(-13,"11:00",10000,"Payment"),py(-12,"22:40",6000,"Payment")],items:[it("Chicken Pulao","Kg",1150,30),it("Kheer","Kg",900,5)]},
{id:101,cust:"Ahmed Khan",ph:"0300-1234567",addr:"Gulshan, Karachi",nb:"Hasan Square",per:200,disc:0,date:iso(0),tm:"13:00",st:"conf",pays:[py(-6,"11:30",30000,"Advance")],items:[it("Chicken Biryani","Kg",1200,40),it("Kheer","Kg",900,10)]},
{id:102,cust:"Sana Traders",ph:"0321-7654321",addr:"Clifton",nb:"Do Talwar",per:80,disc:1000,date:iso(1),tm:"19:30",st:"conf",pays:[py(-3,"16:10",50000,"Advance"),py(-1,"12:45",21500,"Payment")],items:[it("Mutton Karhai","Kg",2900,25)]},
{id:103,cust:"Dawat Hall",ph:"0333-1112223",addr:"Nazimabad",nb:"Abbasi Hospital",per:300,disc:0,date:iso(2),tm:"20:00",st:"conf",pays:[py(-4,"10:20",50000,"Advance")],items:[it("Beef Biryani","Kg",1400,60),it("Beef Haleem","Kg",1100,15)]},
{id:104,cust:"Bilal Shadi",ph:"0345-9988776",addr:"DHA",nb:"",per:150,disc:0,date:iso(9),tm:"14:00",st:"quote",pays:[],items:[it("Mutton Qorma","Kg",2600,30)]}]}
if(!S.s3){S.s3=1;S.orders.forEach(o=>{if(!o.tm)o.tm="12:00";if(!o.pays)o.pays=o.adv?[{t:o.date+" 10:00",a:+o.adv,n:"Advance"}]:[];if(o.nb==null)o.nb="";if(o.id==100&&o.pays.length<2)o.pays=[py(-30,"15:05",20000,"Advance"),py(-13,"11:00",10000,"Payment"),py(-12,"22:40",6000,"Payment")]})}
if(!S.catIcons)S.catIcons={};if(!S.icons)S.icons={};if(!S.catBg)S.catBg={};if(!S.banners)S.banners=[];
let SRV=false,SV=0,pt=0,dirty=false;const SH=["menu","inv","units","orders","n","logo","bg","bgo","users","logs","vendors","invlog","seeded","s3","s4","catIcons","banners","icons","catBg"];const shared=()=>{const o={};SH.forEach(k=>o[k]=S[k]);return o};
if(!S.s4){S.s4=1;if(!S.vendors.length){S.vendors=[{id:1,n:"Al-Madina Meat Traders",ph:"0300-1112233",addr:"Lyari, Karachi",items:["Ghost"]},{id:2,n:"Fresh Dairy Farm",ph:"0321-4445566",addr:"Malir, Karachi",items:["Dhae","Baraf"]}];S.invlog=[{id:1,t:iso(-2)+" 10:15",cat:"Meat & Dairy",item:"Ghost",unit:"Kg",vid:1,vn:"Al-Madina Meat Traders",q:50,bill:42500,pays:[{t:iso(-2)+" 10:20",a:30000}]}]}}
const save=()=>{try{localStorage.setItem("bph2",JSON.stringify(S))}catch(e){toast("Storage full \u{2014} use smaller images")}if(SRV){dirty=true;clearTimeout(pt);pt=setTimeout(push,300)}};
const lg=()=>S.logo||LOGO,user=()=>S.users.find(u=>u.u==S.me),isAdm=()=>{const u=user();return !!u&&u.role=="admin"};
function ro(){if(isAdm())return false;toast("Operators cannot make changes");return true}
const paid=o=>(o.pays||[]).reduce((a,p)=>a+(+p.a||0),0),tot=i=>i.reduce((a,x)=>a+x.p*x.q,0),net=o=>Math.max(0,tot(o.items)-(+o.disc||0)),bal=o=>net(o)-paid(o);
const days=o=>Math.round((new Date(o.date+"T00:00:00")-today())/DAY);
const I=(kd,k,i)=>S[kd][k][i],hue=s=>[...s].reduce((a,c)=>a+c.charCodeAt(0)*7,0)%360;
function L(a,r,o,n){S.logs.unshift({t:now(),u:S.me,a,r,o:o==null?"":String(o),n:n==null?"":String(n)});if(S.logs.length>600)S.logs.length=600}
const sumO=o=>`${o.cust} | ${fD(o.date)} ${fT(o.tm)} | ${o.items.map(x=>x.n+" x"+x.q).join(", ")} | disc ${o.disc||0} | net ${net(o)}`;
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2800)}
function tagOf(o){const d=days(o);if(d<0)return["d0","Late by "+(-d)+" day(s)"];if(d==0)return["d0","TODAY'S ORDER!"];if(d==1)return["d1","TOMORROW'S ORDER"];if(d==2)return["d2","Order in 2 days"];return["ok","In "+d+" days"]}
function go(t){S.tab=t;S.copen=false;document.querySelector("header").classList.remove("nv");save();render()}
function theme(){S.theme?document.documentElement.dataset.theme=S.theme:delete document.documentElement.dataset.theme;render()}
function applyLook(){document.documentElement.style.setProperty("--cs",S.cs+"px");const b=$("bgl");b.style.backgroundImage=S.bg?`url(${S.bg})`:"none";b.style.opacity=S.bgo;$("hl").src=lg();$("ll").src=lg()}
function login(){const u=S.users.find(x=>x.u==$("lu").value.trim()&&x.p==$("lp").value);if(!u)return toast("Wrong username or password");S.me=u.u;L("Login","User: "+u.u,"","");S.tab="menu";$("lp").value="";save();render()}
function logout(){L("Logout","User: "+S.me,"","");S.me="";save();render()}
function render(){const __main=document.querySelector("main"),__mainTop=__main?.scrollTop||0,__scrollY=window.scrollY,__scrollX=window.scrollX,__catScroll=document.querySelector("#cats")?.scrollLeft||0;
const u=user();$("lgn").classList.toggle("on",!u);applyLook();if(!u){$("view").innerHTML="";return}
const ad=isAdm();if(S.tab=="admin"&&!ad)S.tab="menu";
const by=s=>S.orders.filter(o=>o.st==s),q=by("quote"),c=by("conf"),d=by("done"),pe=S.orders.filter(o=>o.st!="quote"&&bal(o)>0);
$("usr").innerHTML=`\u{1F464} ${E(u.u)} <small>(${u.role})</small> <button onclick="logout()">\u{23FB} Logout</button>`;$("srv").textContent=SRV?"\u{1F7E2} Server DB":"\u{26AA} Local mode";
$("th").innerHTML=[["","#8a1c1c"],["emerald","#14633f"],["sunset","#f76707"],["midnight","#1b2a49"]].map(t=>`<b title="${t[0]||"royal"}" style="background:${t[1]}" onclick="S.theme='${t[0]}';theme();save()"></b>`).join("");
$("nav").innerHTML=[["menu","\u{1F37D}\u{FE0F} Menu"],["inv","\u{1F4E6} Inventory"],["stock","\u{1F9FE} Stock Log"],["quote","\u{1F4DD} Quotations",q.length],["conf","\u{2705} Confirmed",c.length],["done","\u{1F9FE} Completed",d.length],["pend","\u{1F4B3} Pending",pe.length],["rep","\u{1F4CA} Reports"],ad&&["admin","\u{2699}\u{FE0F} Admin"]].filter(Boolean).map(t=>`<button class="${S.tab==t[0]?"on":""}" onclick="go('${t[0]}')"><span class="ic">${t[1].split(" ")[0]}</span><span class="lb">${t[1].split(" ").slice(1).join(" ")}</span>${t[2]?`<i>${t[2]}</i>`:""}</button>`).join("");
const on=$("nav").querySelector(".on .lb");$("mbtn").textContent="\u{2630} "+(on?on.textContent:"Menu");
const al=c.filter(o=>days(o)<=2).sort((a,b)=>days(a)-days(b));
$("bellb").innerHTML="\u{1F514}"+(al.length?`<i>${al.length}</i>`:"");$("bellb").classList.toggle("ring",al.length>0);
$("bp").innerHTML=`<h4>\u{1F514} Reminders</h4>`+(al.length?al.map(o=>{const t=tagOf(o);return`<div class="n ${t[0]}" onclick="go('conf');$('bp').classList.remove('on')"><b>${t[1]} \u{B7} ${fT(o.tm)}</b><small>${E(o.cust)} \u{B7} ${money(net(o))}</small></div>`}).join(""):'<div class="empty">No reminders</div>');
const T=S.tab;
$("view").innerHTML=T=="menu"?menuHTML():T=="inv"?invHTML():T=="stock"?stockHTML():T=="admin"?adminHTML():T=="rep"?repHTML():listPage(T);
$("fabn").textContent=S.cart.reduce((a,x)=>a+x.q,0);$("fab").style.display=T=="menu"&&ad?"":"none";fitCats();requestAnimationFrame(()=>{if(__main)__main.scrollTop=__mainTop;window.scrollTo(__scrollX,__scrollY);const __c=document.querySelector("#cats");if(__c)__c.scrollLeft=__catScroll})}
const NM={quote:"Quotations",conf:"Confirmed Orders",done:"Completed Orders",pend:"Pending Payments"};
function getList(tab){let l=S.orders.filter(o=>tab=="pend"?o.st!="quote"&&bal(o)>0:o.st==tab);const f=S.flt;if(f.m=="today")l=l.filter(o=>o.date==iso(0));else if(f.m=="tom")l=l.filter(o=>o.date==iso(1));else if(f.m=="date"&&f.d)l=l.filter(o=>o.date==f.d);const k=o=>o.date+" "+(o.tm||"00:00");return l.sort((a,b)=>(k(a)<k(b)?-1:k(a)>k(b)?1:0)*(f.dir=="desc"?-1:1))}
const lbl=()=>{const f=S.flt;return f.m=="today"?"Today ("+fD(iso(0))+")":f.m=="tom"?"Tomorrow ("+fD(iso(1))+")":f.m=="date"&&f.d?fD(f.d):"All days"};
function listPage(tab){const l=getList(tab),f=S.flt,bt=l.reduce((a,o)=>a+bal(o),0);
return`<div class="pnl tb"><select onchange="S.flt.m=this.value;save();render()">${[["all","All days"],["today","Today's orders"],["tom","Tomorrow's orders"],["date","Select date"]].map(x=>`<option value="${x[0]}" ${f.m==x[0]?"selected":""}>${x[1]}</option>`).join("")}</select>${f.m=="date"?`<input type="date" value="${f.d}" onchange="S.flt.d=this.value;save();render()">`:""}<select onchange="S.flt.dir=this.value;save();render()"><option value="asc" ${f.dir=="asc"?"selected":""}>Date + Time \u{2191} (oldest first)</option><option value="desc" ${f.dir=="desc"?"selected":""}>Date + Time \u{2193} (newest first)</option></select><button class="sm" onclick="listPrint('${tab}')">\u{1F5A8} Print List</button><button class="sm g" onclick="listDl('${tab}')">\u{2B07} Download</button></div>
<div class="pnl"><b>${NM[tab]} \u{2014} ${lbl()}: ${l.length} orders${tab=="pend"?` \u{B7} Total Balance ${money(bt)}`:""}</b></div>`+(l.length?l.map(ordHTML).join(""):`<div class="empty">\u{1F60C} Nothing here yet</div>`)}
function listPrint(tab){const l=getList(tab),sum=k=>l.reduce((a,o)=>a+k(o),0);
open2(`${xb}${hdr()}<h3 style="text-align:center;margin:8px 0">${NM[tab]} \u{2014} ${lbl()}</h3><div style="font-size:13px;margin-bottom:6px">Total Orders: <b>${l.length}</b> \u{B7} Printed: ${fDT(now())}</div>${l.map(o=>`<div class="ob"><b>#${o.id} \u{B7} ${fD(o.date)} \u{B7} ${fT(o.tm)}</b> \u{2014} ${E(o.cust)} \u{B7} \u{1F4DE} ${E(o.ph)||"-"}<br>\u{1F4CD} ${E(o.addr)||"-"}${o.nb?` (Near: ${E(o.nb)})`:""} \u{B7} \u{1F465} ${E(o.per)||"-"} persons<br>${o.items.map(x=>`${E(x.n)} ${x.q} ${E(x.u)}`).join(", ")}<br>Net ${money(net(o))} \u{B7} Received ${money(paid(o))} \u{B7} <b>Balance ${money(bal(o))}</b></div>`).join("")||"<p>No orders</p>"}<div class="gt">Total Net: ${money(sum(net))} \u{B7} Received: ${money(sum(paid))}<br><b>Total Balance: ${money(sum(bal))}</b></div>${FOOT}<button class="btn noprint" onclick="window.print()">\u{1F5A8} Print</button>`,"a4")}
const q2=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
async function dl(fn,csv){csv="\ufeff"+csv;try{const d=window.claude&&await claude.use("downloads");if(d){await d.save({filename:fn,data:csv});return}}catch(e){if(e&&e.code=="declined")return}
const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));l.download=fn;document.body.appendChild(l);l.click();l.remove()}
function listDl(tab){const rows=[["Order#","Status","Date","Time","Customer","Mobile","Address","Nearby","Persons","Items","Net","Received","Balance","Payments (date time: amount)"]].concat(getList(tab).map(o=>[o.id,o.st,o.date,o.tm,o.cust,o.ph,o.addr,o.nb,o.per,o.items.map(x=>x.n+" x"+x.q+" "+x.u).join("; "),net(o),paid(o),bal(o),(o.pays||[]).map(p=>p.t+": "+p.a).join("; ")]));
dl(`BPH-${tab}-${S.flt.m=="date"?S.flt.d:S.flt.m}.csv`,rows.map(r=>r.map(q2).join(",")).join("\n"))}
const sizeBar=()=>`<label class="rng">\u{1F50D} Box size <input type="range" min="110" max="300" value="${S.cs}" oninput="S.cs=this.value;applyLook()" onchange="save()"></label>`;
function setCat(kd,k){if(!S[kd]||!Object.prototype.hasOwnProperty.call(S[kd],k))return;kd=="menu"?S.cat=k:S.icat=k;try{localStorage.setItem("bph2",JSON.stringify(S))}catch(e){}render()}
function catsHTML(kd){const cur=kd=="menu"?S.cat:S.icat;if(!S[kd][cur])return"";return`<div class="cats" id="cats" data-kind="${kd}">${Object.keys(S[kd]).map(k=>`<button class="cb ${k==cur?"on":""}" data-k="${E(k)}" onclick="setCat('${kd}',this.dataset.k)">${E(k)}</button>`).join("")}</div>`}
function fitCats(){const c=$("cats");if(!c)return;const bs=[...c.querySelectorAll(".cb")],W=c.clientWidth;if(bs.reduce((a,b)=>a+b.offsetWidth+8,0)<=W)return;
let w=0;const hid=[];bs.forEach(b=>{w+=b.offsetWidth+8;if(w>W-95)hid.push(b)});hid.forEach(b=>b.style.display="none");
const mw=document.createElement("div");mw.className="mw";mw.innerHTML=`<button class="cb ${hid.some(b=>b.classList.contains("on"))?"on":""}" onclick="this.parentNode.classList.toggle('on')">More \u{25BE} (${hid.length})</button><div class="md2"></div>`;
hid.forEach(b=>{const n=b.cloneNode(true);n.style.display="";mw.lastChild.appendChild(n)});c.appendChild(mw)}
function cardHTML(kd,m,i){const bg=m.img?`background-image:url(${m.img})`:`background:linear-gradient(135deg,hsl(${hue(m.n)} 65% 38%),hsl(${(hue(m.n)+50)%360} 70% 55%))`,ad=isAdm();
const k=kd=="menu"&&S.cart.find(x=>x.n==m.n);
const ov=kd=="menu"?`<div class="pr">${money(m.p)} per ${E(m.u)}</div>${ad?`<button class="add" onclick="add(${i},event)">+ ADD</button>`:""}`:`<div class="pr">Stock: ${m.s} ${E(m.u)}</div>${ad?`<div class="q"><button onclick="stk(${i},-1,event)">\u{2212}</button><button onclick="stk(${i},1,event)">+</button></div>`:""}`;
return`<div class="item" style="animation-delay:${i*50}ms" onclick="this.classList.toggle('sel')">${k?`<span class="badge">${k.q}</span>`:""}<div class="img" style="${bg}">${m.img?"":m.e}</div><div class="nm">${E(m.n)}</div><div class="ov2"><b>${E(m.n)}</b>${ov}</div></div>`}
function menuHTML(){if(!S.menu[S.cat])S.cat=Object.keys(S.menu)[0]||"";const ad=isAdm();
const its=(S.menu[S.cat]||[]).map((m,i)=>cardHTML("menu",m,i)).join("");
return`<div class="grid" ${ad?"":'style="grid-template-columns:1fr"'}><section><div class="bar">${sizeBar()}</div>${catsHTML("menu")}<div class="items">${its||'<div class="empty">No items in this category yet</div>'}</div></section>${ad?cartHTML():""}</div>`}
function invHTML(){if(!S.inv[S.icat])S.icat=Object.keys(S.inv)[0]||"";
return`${isAdm()?rsPanel():""}<div class="bar">${sizeBar()}</div>${catsHTML("inv")}<div class="items">${((S.inv[S.icat])||[]).map((m,i)=>cardHTML("inv",m,i)).join("")||'<div class="empty">Inventory is empty \u{2014} add items from Admin</div>'}</div>`}
function stk(i,d,ev){ev.stopPropagation();if(ro())return;const m=S.inv[S.icat][i],o=m.s;m.s=Math.max(0,+((+m.s||0)+d).toFixed(2));L("Item stock","Inventory: "+S.icat+" / "+m.n,o,m.s);save();render();const c=document.querySelectorAll(".item")[i];c&&c.classList.add("sel")}
const cobj=()=>({items:S.cart,disc:S.f.dis,pays:S.f.adv?[{a:S.f.adv}]:[]});
function cartHTML(){const f=S.f,o=cobj();
const rows=S.cart.map((x,i)=>`<div class="row"><div><b>${E(x.n)}</b><small>${money(x.p)} / ${E(x.u)}</small></div><div class="q"><button onclick="qty(${i},-1)">\u{2212}</button><input class="qi" value="${x.q}" onchange="setq(${i},this.value)" onkeydown="qk(event,${i})" inputmode="decimal"><button onclick="qty(${i},1)">+</button></div><div><b id="ra${i}">${money(x.p*x.q)}</b> <button class="sm o" onclick="S.cart.splice(${i},1);render()">\u{2715}</button></div></div>`).join("");
return`<aside class="cart ${S.copen?"open":""}" id="cartbox"><h3>CART <button class="cx" onclick="S.copen=false;render()">\u{2715} Close</button></h3>
<div class="pnl" style="padding:10px;margin:8px 0"><b>\u{1F399}\u{FE0F} Voice Order Assistant</b><div class="two" style="margin-top:7px"><select id="voiceLang"><option value="en-PK">English / Roman Urdu</option><option value="ur-PK">Urdu</option></select><button class="sm g" id="voiceBtn" onclick="voiceToggle()">${voiceListening?"\u{23F9} Stop Listening":"\u{1F3A4} Start Listening"}</button></div><small id="voiceStatus" style="display:block;margin-top:7px;color:var(--mut)">${E(voiceLastStatus||"Bol kar item ya customer details add karein. Har command ke baad sunna jari rahega.")}</small></div>
<div class="cl">${rows||'<div class="empty">Cart is empty</div>'}</div>
<div class="sum"><span>Sub Total</span><span id="s1">${money(tot(S.cart))}</span></div><div class="sum"><span>Discount</span><span id="s2">\u{2212} ${money(+f.dis||0)}</span></div><div class="sum g"><span>Net Total</span><span id="s3">${money(net(o))}</span></div><div class="sum"><span>Advance</span><span id="s4">\u{2212} ${money(+f.adv||0)}</span></div><div class="sum g" style="font-size:16px"><span>Balance</span><span id="s5">${money(bal(o))}</span></div>
<input class="f" placeholder="Customer Name" value="${E(f.cn)}" oninput="S.f.cn=this.value"><input class="f" placeholder="Mobile Number" value="${E(f.cp)}" oninput="S.f.cp=this.value" inputmode="tel"><input class="f" placeholder="Address" value="${E(f.ca)}" oninput="S.f.ca=this.value"><input class="f" placeholder="Near By (landmark)" value="${E(f.nb)}" oninput="S.f.nb=this.value">
<div class="two"><input placeholder="Person No. (Optional)" type="number" value="${E(f.cpe)}" oninput="S.f.cpe=this.value"><input placeholder="Discount (Rs)" type="number" value="${E(f.dis)}" oninput="S.f.dis=this.value;updCart()"></div>
<div class="two" style="margin-top:6px"><input placeholder="Advance (Rs)" type="number" value="${E(f.adv)}" oninput="S.f.adv=this.value;updCart()"><input type="time" title="Event Time" value="${f.ct||"12:00"}" onchange="S.f.ct=this.value"></div>
<input class="f" type="date" style="margin-top:6px" title="Event Date" value="${f.cd||iso(3)}" onchange="S.f.cd=this.value">
<button class="btn" ${S.cart.length?"":"disabled"} onclick="mkQuote()">Create Quotation</button></aside>`}function updCart(){const f=S.f,o=cobj();S.cart.forEach((x,i)=>{const e=$("ra"+i);if(e)e.textContent=money(x.p*x.q)});$("s1").textContent=money(tot(S.cart));$("s2").textContent="\u{2212} "+money(+f.dis||0);$("s3").textContent=money(net(o));$("s4").textContent="\u{2212} "+money(+f.adv||0);$("s5").textContent=money(bal(o));$("fabn").textContent=S.cart.reduce((a,x)=>a+x.q,0)}
function qk(e,i){if(e.key!="Enter")return;e.preventDefault();const qs=[...document.querySelectorAll("#cartbox .qi")],n=qs[i+1];if(n){n.focus();n.select()}else e.target.blur()}
function add(i,ev){ev.stopPropagation();if(ro())return;const m=S.menu[S.cat][i];const k=S.cart.find(x=>x.n==m.n);k?k.q++:S.cart.push({n:m.n,u:m.u,p:m.p,q:1});
const el=ev.target.closest(".item").querySelector(".img").getBoundingClientRect(),tg=(innerWidth<860?$("fab"):$("cartbox")).getBoundingClientRect();
const f=document.createElement("span");f.className="fly";f.textContent=m.e;f.style.left=el.left+el.width/2+"px";f.style.top=el.top+el.height/2+"px";document.body.appendChild(f);
f.animate([{transform:"scale(1)",opacity:1},{transform:`translate(${tg.left+30-el.left-el.width/2}px,${tg.top+20-el.top-el.height/2}px) scale(.3) rotate(360deg)`,opacity:.3}],{duration:700,easing:"cubic-bezier(.5,-.3,.7,1)"}).onfinish=()=>{f.remove();save();render()}}
function qty(i,d){S.cart[i].q=Math.max(1,+(S.cart[i].q+d).toFixed(2));save();render()}
function setq(i,v){v=parseFloat(v);S.cart[i].q=v>0?v:1;save();updCart()}
let voiceRecognition=null,voiceListening=false,voiceLastStatus="";
function voiceStatus(message){voiceLastStatus=message;const el=$("voiceStatus");if(el)el.textContent=message}
function voiceNorm(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g,"").replace(/[^a-z0-9\\s.:-]/g," ").replace(/\\s+/g," ").trim()}
function voiceCommand(raw){
  const original=String(raw||"").trim(),t=voiceNorm(original);if(!t)return;
  let changed=[],handled=false;
  const phone=t.match(/(?:mobile(?: number)?|phone(?: number)?|number)\\s*(?:is\\s*)?([0-9 +()-]{10,24})/);
  if(phone){const digits=phone[1].replace(/\\D/g,"");if(digits.length>=10&&digits.length<=13){S.f.cp=digits;changed.push("Mobile number");handled=true}}
  const name=t.match(/(?:customer name|name|naam)\\s+(?:is\\s+)?(.+?)(?=\\s+(?:mobile|phone|number|address|event|date|time|person)\\b|$)/);
  if(name){S.f.cn=name[1].trim();changed.push("Customer name");handled=true}
  const address=t.match(/address\\s+(?:is\\s+)?(.+?)(?=\\s+(?:event date|event time|date|time|person|mobile|phone|customer name|name)\\b|$)/);
  if(address){S.f.ca=address[1].trim();changed.push("Address");handled=true}
  const person=t.match(/(?:person(?:s)?|people)\\s*(?:no|number)?\\s*(?:is\\s*)?(\\d+)/);
  if(person){S.f.cpe=person[1];changed.push("Person No.");handled=true}
  let dm=t.match(/(?:event date|date)\\s*(?:is\\s*)?(\\d{1,2})[\\/-](\\d{1,2})[\\/-](\\d{2,4})/);
  if(dm){let y=+dm[3];if(y<100)y+=2000;S.f.cd=y+"-"+String(+dm[2]).padStart(2,"0")+"-"+String(+dm[1]).padStart(2,"0");changed.push("Event Date");handled=true}
  else{
    dm=t.match(/(?:event date|date)\\s*(?:is\\s*)?(\\d{1,2})\\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?:\\s+(\\d{4}))?/);
    if(dm){const months=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],mi=months.findIndex(x=>dm[2].startsWith(x));S.f.cd=(dm[3]||new Date().getFullYear())+"-"+String(mi+1).padStart(2,"0")+"-"+String(+dm[1]).padStart(2,"0");changed.push("Event Date");handled=true}
  }
  const tm=t.match(/(?:event time|time)\\s*(?:is\\s*)?(\\d{1,2})(?::(\\d{2}))?\\s*(am|pm)?/);
  if(tm){let h=+tm[1],m=+(tm[2]||0);if(tm[3]=="pm"&&h<12)h+=12;if(tm[3]=="am"&&h==12)h=0;if(h<24&&m<60){S.f.ct=String(h).padStart(2,"0")+":"+String(m).padStart(2,"0");changed.push("Event Time");handled=true}}
  const menuItems=Object.values(S.menu||{}).flat().slice().sort((a,b)=>String(b.n).length-String(a.n).length);
  const found=menuItems.find(item=>t.includes(voiceNorm(item.n)));
  if(found){
    const qmatch=t.match(/(\\d+(?:\\.\\d+)?)\\s*(kg|kilo(?:s)?|kilogram(?:s)?|plate(?:s)?|dozen|piece(?:s)?|degh)/)||t.match(/(?:quantity|qty)\\s*(\\d+(?:\\.\\d+)?)/);
    const qty=qmatch?+(qmatch[1]||qmatch[2]):0;
    const idx=S.cart.findIndex(x=>x.n===found.n);
    if(/\\b(remove|delete|hatao|nikal do)\\b/.test(t)&&idx>=0){S.cart.splice(idx,1);changed.push(found.n+" removed")}
    else if(qty>0){if(idx>=0)S.cart[idx].q=qty;else S.cart.push({n:found.n,u:found.u,p:found.p,q:qty});changed.push(found.n+" "+qty+" "+(found.u||""))}
    else{if(idx>=0)S.cart[idx].q=+(S.cart[idx].q+1).toFixed(2);else S.cart.push({n:found.n,u:found.u,p:found.p,q:1});changed.push(found.n+" added")}
    handled=true;
  }
  if(/quotation bana do|create quotation|make quotation|quotation create/.test(t)){
    voiceStatus("Details tayyar hain. Save karne se pehle cart check karein aur Create Quotation dabayein.");render();return;
  }
  if(handled){save();render();voiceStatus("Samajh gaya: "+changed.join(", ")+". Agla command bol sakte hain.");}
  else voiceStatus("Command samajh nahi aaya: "+original+". Menu ka exact item name ya field ka naam bol kar dobara try karein.");
}
function voiceToggle(){
  if(voiceListening&&voiceRecognition){voiceRecognition.stop();voiceListening=false;voiceStatus("Listening band kar di.");const b=$("voiceBtn");if(b)b.textContent="🎤 Start Listening";return}
  const API=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!API){voiceStatus("Is browser mein voice recognition available nahi. Latest Google Chrome use karein.");return toast("Chrome voice recognition is not available")}
  try{
    const rec=new API();voiceRecognition=rec;rec.lang=$("voiceLang")?.value||"en-PK";rec.continuous=true;rec.interimResults=false;
    rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)voiceCommand(e.results[i][0].transcript)}};
    rec.onerror=e=>voiceStatus("Microphone error: "+(e.error||"permission issue")+". Browser microphone permission check karein.");
    rec.onend=()=>{voiceListening=false;voiceRecognition=null;const b=$("voiceBtn");if(b)b.textContent="🎤 Start Listening"};
    rec.start();voiceListening=true;voiceStatus("Sun raha hoon... ab command boliye.");const b=$("voiceBtn");if(b)b.textContent="⏹ Stop Listening";
  }catch(e){voiceListening=false;voiceStatus("Microphone start nahi hua. Browser permission check karein.")}
}

function mkQuote(){if(ro())return;const f=S.f,adv=+f.adv||0;const o={id:S.n++,cust:f.cn||"Walk-in Customer",ph:f.cp||"",addr:f.ca||"",nb:f.nb||"",per:f.cpe||"",disc:+f.dis||0,date:f.cd||iso(3),tm:f.ct||"12:00",st:"quote",pays:adv?[{t:now(),a:adv,n:"Advance"}]:[],items:S.cart};S.orders.push(o);L("Quotation create","Order #"+o.id,"",sumO(o));S.cart=[];S.f={};S.tab="quote";S.copen=false;save();render();show(o.id)}
function ordHTML(o){const ad=isAdm(),t=o.st=="conf"?tagOf(o):["ok",o.st=="quote"?"Quotation":"Complete"],b0=bal(o);
const pt=o.st=="quote"?(paid(o)?`<span class="tag d2">Adv ${money(paid(o))}</span>`:""):`<span class="tag ${b0>0?"d1":""}">${b0>0?"Balance "+money(b0):"Paid \u{2714}"}</span>`;
let b="";if(ad){if(o.st!="done")b+=`<button class="sm e" onclick="edit(${o.id})">\u{270F}\u{FE0F} Edit</button>`;
if(o.st=="quote")b+=`<button class="sm g" onclick="st(${o.id},'conf')">Confirm</button><button class="sm o" onclick="delO(${o.id})">Delete</button>`;
else{if(b0>0)b+=`<button class="sm e" onclick="pay(${o.id})">\u{1F4B0} Payment</button>`;if(o.st=="conf")b+=days(o)<=0?`<button class="sm g" onclick="st(${o.id},'done')">Order Complete</button>`:`<button class="sm o" disabled title="Can only be completed on the order date">\u{1F512} Complete (${fD(o.date)})</button>`}}
return`<div class="ord ${o.st=="conf"?t[0]:o.st=="done"?"ok":""}"><div class="m"><b>#${o.id} \u{2014} ${E(o.cust)}</b><br><small>\u{1F4C5} ${fD(o.date)} \u{23F0} ${fT(o.tm)} \u{B7} \u{1F465} ${E(o.per)||"-"} \u{B7} \u{1F4DE} ${E(o.ph)||"-"}<br>Net ${money(net(o))} \u{B7} Received ${money(paid(o))}</small></div><span class="tag ${t[0]}">${t[1]}</span>${pt}<button class="sm" onclick="show(${o.id})">${o.st=="done"?"A4 Bill":"Quotation"}</button>${b}</div>`}
function delO(id){if(ro())return;const o=S.orders.find(o=>o.id==id);L("Quotation delete","Order #"+id,sumO(o),"");S.orders=S.orders.filter(x=>x.id!=id);save();render()}
function st(id,s){if(ro())return;const o=S.orders.find(o=>o.id==id);if(s=="done"&&days(o)>0)return toast("An order can only be completed on its order date ("+fD(o.date)+")");L("Status change","Order #"+id,o.st,s);o.st=s;S.tab=s;save();render();if(s=="done")show(id)}
function open2(h,c){$("md").className=c;$("md").innerHTML=h;$("ov").classList.add("on")}
const xb=`<button class="cl2 noprint" onclick="$('ov').classList.remove('on')">\u{2715}</button>`;
const hdr=()=>`<img src="${lg()}" alt=""><h2>Boss Pakwan House</h2><div class="tag2">\u{2726} We Sell Flavours \u{2726}</div>`;
const FOOT=`<div class="ft">\u{1F4DE} For Booking &amp; Contact: 0311-2114142<br>Plot # G-36/11, near Arif Autos, Liaquat Square, Malir Town, Karachi, Pakistan</div>`;
const prn=`<button class="btn noprint" onclick="window.print()">\u{1F5A8} Print</button><div class="two noprint"><button class="btn" onclick="saveSlip('pdf')">\u{1F4C4} Save PDF</button><button class="btn" onclick="saveSlip('img')">\u{1F5BC} Save Image</button></div>`;
function payRows(o){return(o.pays||[]).map(p=>`<tr><td>${fDT(p.t)}</td><td>${E(p.n||"Payment")}</td><td style="text-align:right">${money(p.a)}</td></tr>`).join("")}
function pay(id){if(ro())return;const o=S.orders.find(o=>o.id==id);open2(`${xb}<h3 style="margin-top:0">\u{1F4B0} Payment \u{2014} #${o.id} ${E(o.cust)}</h3><div class="sum"><span>Net Total</span><b>${money(net(o))}</b></div><div class="sum"><span>Received so far</span><b>${money(paid(o))}</b></div><div class="sum g"><span>Balance</span><span>${money(bal(o))}</span></div>
<table class="rt"><tr><th>Date / Time</th><th>Detail</th><th style="text-align:right">Amount</th></tr>${payRows(o)||'<tr><td colspan="3">No payments yet</td></tr>'}</table>
<div class="two"><input class="f" id="pa" type="number" placeholder="Payment (Rs)" value="${Math.max(0,bal(o))}"><input class="f" id="pd" type="number" placeholder="Extra Discount (Rs)"></div><button class="btn" onclick="payOk(${id})">Receive Payment</button>`,"ed")}
function payOk(id){if(ro())return;const o=S.orders.find(o=>o.id==id),a=+$("pa").value||0,d=+$("pd").value||0,ob=bal(o);if(!a&&!d)return toast("Enter an amount or discount");
if(d){L("Discount (final)","Order #"+id,"Discount "+(o.disc||0),"Discount "+((+o.disc||0)+d));o.disc=(+o.disc||0)+d}
if(a){o.pays=o.pays||[];o.pays.push({t:now(),a,n:"Payment"})}L("Payment received","Order #"+id+" ("+o.cust+")","Balance "+ob,"Balance "+bal(o)+" (received "+a+")");save();$("ov").classList.remove("on");render()}
function show(id){const o=S.orders.find(o=>o.id==id),bill=o.st=="done";
if(bill){open2(`${xb}${hdr()}<h3 style="text-align:center;margin:6px 0;letter-spacing:3px">BILL</h3>
<div style="display:flex;justify-content:space-between;font-size:13px;gap:10px"><span>Bill #: ${o.id}<br>Customer: <b>${E(o.cust)}</b><br>Mobile: ${E(o.ph)||"-"}<br>Address: ${E(o.addr)||"-"}${o.nb?`<br>Near: ${E(o.nb)}`:""}</span><span style="text-align:right">Event: ${fD(o.date)}, ${fT(o.tm)}<br>Persons: ${E(o.per)||"-"}<br>Printed: ${fDT(now())}</span></div>
<table><tr><th>#</th><th>Item</th><th>Unit</th><th>Rate</th><th>Qty</th><th style="text-align:right">Amount</th></tr>${o.items.map((x,i)=>`<tr><td>${i+1}</td><td>${E(x.n)}</td><td>${E(x.u)}</td><td>${x.p}</td><td>${x.q}</td><td style="text-align:right">${money(x.p*x.q)}</td></tr>`).join("")}</table>
<div class="gt">Sub Total: ${money(tot(o.items))}<br>Discount: \u{2212} ${money(+o.disc||0)}<br><b>Net Total: ${money(net(o))}</b><br>Received: ${money(paid(o))}<br><b>Balance Due: ${money(bal(o))}</b></div>
${o.pays&&o.pays.length?`<table><tr><th>Payment Date / Time</th><th>Detail</th><th style="text-align:right">Amount</th></tr>${payRows(o)}</table>`:""}${FOOT}${prn}`,"a4")}
else open2(`${xb}${hdr()}<div class="dsh">QUOTATION</div><div class="tl">No: #${o.id}<br>Date: ${fD(o.date)}  Time: ${fT(o.tm)}<br>Name: ${E(o.cust)}<br>Mobile: ${E(o.ph)||"-"}<br>Address: ${E(o.addr)||"-"}${o.nb?`<br>Near: ${E(o.nb)}`:""}<br>Persons: ${E(o.per)||"-"}</div><div class="dsh"></div>
${o.items.map(x=>`<div class="tr1"><b>${E(x.n)}</b><span>${x.q} ${E(x.u)} \u{D7} ${x.p}</span><span class="am">${money(x.p*x.q)}</span></div>`).join("")}<div class="dsh"></div>
<div class="tr2"><span>Sub Total</span><span>${money(tot(o.items))}</span></div><div class="tr2"><span>Discount</span><span>\u{2212} ${money(+o.disc||0)}</span></div><div class="tr2 bd"><span>NET TOTAL</span><span>${money(net(o))}</span></div><div class="tr2"><span>Advance</span><span>\u{2212} ${money(paid(o))}</span></div><div class="tr2 bd"><span>BALANCE</span><span>${money(bal(o))}</span></div><div class="dsh"></div>${FOOT}${prn}`,"thermal")}
let X=null,ALL=[];
function edit(id){if(ro())return;X=JSON.parse(JSON.stringify(S.orders.find(o=>o.id==id)));X.pays=X.pays||[];drawEdit()}
function eiAdd(){const m=ALL[$("ea").value];X.items.push({n:m.n,u:m.u,p:m.p,q:1});drawEdit()}
function xpAdd(){const a=+$("xp").value;if(!a)return;X.pays.push({t:now(),a,n:"Payment"});drawEdit()}
function updEd(){X.items.forEach((x,i)=>{const e=$("ex"+i);if(e)e.textContent=money(x.p*x.q)});$("en").textContent="Net "+money(net(X));$("eb").textContent="Balance "+money(bal(X))}
function drawEdit(){ALL=[];for(const k in S.menu)S.menu[k].forEach(m=>ALL.push(m));
open2(`${xb}<h3 style="margin-top:0">\u{270F}\u{FE0F} Edit ${X.st=="conf"?"Order":"Quotation"} #${X.id}</h3>
<div class="two"><input value="${E(X.cust)}" placeholder="Customer" oninput="X.cust=this.value"><input value="${E(X.ph)}" placeholder="Mobile" oninput="X.ph=this.value"></div>
<input class="f" style="margin-top:6px" value="${E(X.addr)}" placeholder="Address" oninput="X.addr=this.value"><input class="f" value="${E(X.nb)}" placeholder="Near By" oninput="X.nb=this.value"><div class="two"><input type="number" value="${E(X.per)}" placeholder="Persons" oninput="X.per=this.value"><input type="date" value="${X.date}" oninput="X.date=this.value"></div><input class="f" style="margin-top:6px" type="time" value="${X.tm||"12:00"}" oninput="X.tm=this.value">
${X.items.map((x,i)=>`<div class="row"><div><b>${E(x.n)}</b><small>${money(x.p)} / ${E(x.u)}</small></div><div class="q"><button onclick="X.items[${i}].q=Math.max(0.5,X.items[${i}].q-1);drawEdit()">\u{2212}</button><input class="xi" value="${x.q}" onchange="X.items[${i}].q=parseFloat(this.value)||1;updEd()" onkeydown="if(event.key=='Enter'){event.preventDefault();const a=[...document.querySelectorAll('.xi')],n=a[${i}+1];n?(n.focus(),n.select()):event.target.blur()}"><button onclick="X.items[${i}].q++;drawEdit()">+</button></div><div><b id="ex${i}">${money(x.p*x.q)}</b> <button class="sm o" onclick="X.items.splice(${i},1);drawEdit()">\u{2715}</button></div></div>`).join("")}
<div class="two" style="margin-top:10px"><select id="ea">${ALL.map((m,i)=>`<option value="${i}">${E(m.n)} \u{2014} ${money(m.p)}/${E(m.u)}</option>`).join("")}</select><button class="sm g" onclick="eiAdd()">+ Item Add</button></div>
<input class="f" style="margin-top:8px" type="number" value="${X.disc||""}" placeholder="Discount (Rs)" oninput="X.disc=+this.value||0;updEd()">
<table class="rt"><tr><th>Payment Date / Time</th><th>Detail</th><th>Amount</th><th></th></tr>${X.pays.map((p,i)=>`<tr><td>${fDT(p.t)}</td><td>${E(p.n)}</td><td>${money(p.a)}</td><td><button class="sm o" onclick="X.pays.splice(${i},1);drawEdit()">\u{2715}</button></td></tr>`).join("")||'<tr><td colspan="4">No payments</td></tr>'}</table>
<div class="two"><input id="xp" type="number" placeholder="New payment (Rs)"><button class="sm g" onclick="xpAdd()">+ Payment Add</button></div>
<div class="sum g" style="margin-top:8px"><span id="en">Net ${money(net(X))}</span><span id="eb">Balance ${money(bal(X))}</span></div>
<button class="btn" onclick="saveEd()">\u{1F4BE} Save Changes</button>`,"ed")}
function saveEd(){const i=S.orders.findIndex(o=>o.id==X.id),o=S.orders[i];L("Order edit","Order #"+X.id+" ("+o.st+")",sumO(o)+" | paid "+paid(o),sumO(X)+" | paid "+paid(X));S.orders[i]=X;save();render();show(X.id)}
function adminHTML(){const a=S.adm;
return`<div class="subt">${[["menu","\u{1F37D}\u{FE0F} Menu Items"],["inv","\u{1F4E6} Inventory Items"],["set","\u{1F6E0} Settings"],["usr","\u{1F465} Users"],["ven","\u{1F69A} Vendors"],["log","\u{1F4DC} Logs"]].map(t=>`<button class="${a==t[0]?"on":""}" onclick="S.adm='${t[0]}';save();render()">${t[1]}</button>`).join("")}</div>`+(a=="set"?setHTML():a=="usr"?usersHTML():a=="log"?logsHTML():a=="ven"?vendHTML():itemsAdm(a))}
function unitOpts(u){return S.units.map(x=>`<option ${x==u?"selected":""}>${E(x)}</option>`).join("")}
function pickEmoji(cb){window._ec=cb;open2(`${xb}<h3 style="margin-top:0">Choose an emoji</h3><div class="eg">${EM.map(e=>`<button onclick="window._ec('${e}');$('ov').classList.remove('on')">${e}</button>`).join("")}</div><small style="color:var(--mut)">Need more? Copy an emoji from emojipedia.org or getemoji.com and paste it into the emoji field.</small>`,"ed")}
function emRow(kd,k,i){pickEmoji(e=>chI(kd,k,i,"e",e))}
function chI(kd,k,i,f,v){if(ro())return;const m=I(kd,k,i),old=m[f];if(f=="p"||f=="s")v=+v||0;m[f]=v;const nm={p:"price",s:"stock",u:"unit",e:"emoji",img:"image"}[f];
L("Item "+nm,(kd=="menu"?"Menu: ":"Inventory: ")+k+" / "+m.n,f=="img"?(old?"image":"none"):old,f=="img"?(v?"new image":"removed"):v);save();if(f!="p"&&f!="s"&&f!="u")render()}
function itemsAdm(kd){const ks=Object.keys(S[kd]),mn=kd=="menu",fk=mn?"p":"s";
return`${mn?`<div class="pnl"><h3>📊 Menu Excel Import / Export</h3><p style="color:var(--mut);margin:4px 0 10px">Excel file mein Category, Item Name, Price, Unit aur Emoji columns rakhein. Import se categories khud ban jayengi; existing item ki image preserve rahegi.</p><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn" onclick="exportMenuExcel()">⬇ Export All Menu Items</button><label class="btn" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">⬆ Import Excel File<input type="file" accept=".xlsx,.xls" hidden onchange="importMenuExcel(this)"></label></div><small style="display:block;margin-top:8px;color:var(--mut)">Import existing category + item name ko match karke price/unit/emoji update karega; new items add honge.</small></div>`:""}<div class="pnl"><h3>\u{1F4C2} ${mn?"Menu":"Inventory"} Categories</h3>${ks.map(k=>`<span class="chip">${mn?catIc(k):""}${E(k)} (${S[kd][k].length})${mn?catIcBtn(k)+catBgBtn(k):""}<button class="sm o" title="Rename category" data-k="${E(k)}" onclick="renameCat('${kd}',this.dataset.k)">\u{270F}</button><button data-k="${E(k)}" onclick="delCat('${kd}',this.dataset.k)">\u{2715}</button></span>`).join("")}<br><input id="nc" placeholder="New category"> <button class="sm g" onclick="addC('${kd}')">Add Category</button></div>
<div class="pnl"><h3>\u{2795} New Item</h3><div class="two"><select id="ic">${ks.map(k=>`<option>${E(k)}</option>`).join("")}</select><input id="in" placeholder="Item name"></div><div class="two" style="margin-top:6px"><select id="iu">${unitOpts()}</select><input id="ip" type="number" placeholder="${mn?"Price (Rs)":"Stock"}"></div><div class="two" style="margin-top:6px"><div style="display:flex;gap:6px"><input id="ie" placeholder="Emoji" maxlength="4"><button class="sm o" onclick="pickEmoji(e=>{$('ie').value=e})">\u{1F600}</button></div><input id="ii" type="file" accept="image/*"></div><button class="btn" onclick="addI('${kd}')">Save Item</button></div>
${ks.map(k=>`<div class="pnl"><h3>${E(k)}</h3>${S[kd][k].map((m,i)=>`<div class="ai"><div class="th2" style="${m.img?`background-image:url(${m.img})`:`background:hsl(${hue(m.n)} 60% 45%)`}">${m.img?"":m.e}</div><b>${E(m.n)}</b><button class="sm o" title="Edit item name" data-k="${E(k)}" onclick="renameItem('${kd}',this.dataset.k,${i})">\u{270F} Name</button><input class="emo" value="${E(m.e)}" maxlength="4" data-k="${E(k)}" onchange="chI('${kd}',this.dataset.k,${i},'e',this.value)"><button class="sm o" data-k="${E(k)}" onclick="emRow('${kd}',this.dataset.k,${i})">\u{1F600}</button><select data-k="${E(k)}" onchange="chI('${kd}',this.dataset.k,${i},'u',this.value)">${unitOpts(m.u)}</select><input type="number" style="width:90px" title="${mn?"Price":"Stock"}" value="${m[fk]}" data-k="${E(k)}" onchange="chI('${kd}',this.dataset.k,${i},'${fk}',this.value)"><label class="sm o">\u{1F4F7} ${m.img?"Change":"Upload"}<input type="file" accept="image/*" hidden data-k="${E(k)}" onchange="pic(this.files[0],u=>chI('${kd}',this.dataset.k,${i},'img',u),360)"></label>${m.img?`<button class="sm e" data-k="${E(k)}" onclick="chI('${kd}',this.dataset.k,${i},'img','')">Image \u{2715}</button>`:""}<button class="sm" data-k="${E(k)}" onclick="delItem('${kd}',this.dataset.k,${i})">\u{1F5D1}</button></div>`).join("")||'<div class="empty">No items</div>'}</div>`).join("")}`}
function renameCat(kd,k){if(ro())return;const v=prompt("New category name:",k);if(v==null)return;const n=v.trim();if(!n||n==k)return;if(Object.prototype.hasOwnProperty.call(S[kd],n))return toast("This category already exists");const entries=Object.entries(S[kd]).map(([key,val])=>[key==k?n:key,val]);S[kd]=Object.fromEntries(entries);if(kd=="menu"){if(S.cat==k)S.cat=n;if(S.catIcons[k]){S.catIcons[n]=S.catIcons[k];delete S.catIcons[k]}if(S.catBg[k]){S.catBg[n]=S.catBg[k];delete S.catBg[k]}}else if(S.icat==k)S.icat=n;L("Category rename",kd=="menu"?"Menu":"Inventory",k,n);save();render()}
function renameItem(kd,k,i){if(ro())return;const m=I(kd,k,i),old=m.n,v=prompt("New item name:",old);if(v==null)return;const n=v.trim();if(!n||n==old)return;if(S[kd][k].some((x,j)=>j!=i&&x.n.toLowerCase()==n.toLowerCase()))return toast("This item name already exists in this category");m.n=n;if(kd=="menu"){S.cart.forEach(x=>{if(x.n==old)x.n=n})}else{S.vendors.forEach(x=>{x.items=(x.items||[]).map(y=>y==old?n:y)})}L("Item rename",(kd=="menu"?"Menu: ":"Inventory: ")+k,old,n);save();render()}
function delItem(kd,k,i){if(ro())return;const m=I(kd,k,i);L("Item delete",(kd=="menu"?"Menu: ":"Inventory: ")+k+" / "+m.n,(kd=="menu"?m.p:m.s)+" "+m.u,"");S[kd][k].splice(i,1);save();render()}
function setHTML(){return slidePanel()+iconPanel()+`<div class="pnl"><h3>\u{1F5BC}\u{FE0F} Logo</h3><img src="${lg()}" alt="" style="width:80px;height:80px;border-radius:50%;object-fit:cover;vertical-align:middle;background:#fff"> <label class="sm g">Logo Upload / Change<input type="file" accept="image/*" hidden onchange="pic(this.files[0],u=>{L('Logo change','Settings','','new logo');S.logo=u;save();render()},240)"></label> ${S.logo?`<button class="sm o" onclick="L('Logo change','Settings','custom logo','default');S.logo='';save();render()">Default Logo</button>`:""}</div>
<div class="pnl"><h3>\u{1F304} Background Image</h3>${S.bg?`<div style="height:90px;border-radius:10px;background:url(${S.bg}) center/cover;margin-bottom:8px;opacity:${Math.max(.3,S.bgo)}"></div>`:'<div class="empty" style="padding:8px">No background</div>'}<label class="sm g">Upload / Change<input type="file" accept="image/*" hidden onchange="pic(this.files[0],u=>{L('Background change','Settings','','new image');S.bg=u;save();render()},1280,.6)"></label> ${S.bg?`<button class="sm o" onclick="L('Background change','Settings','image','removed');S.bg='';save();render()">Remove</button>`:""}
<div style="margin-top:10px">Opacity: <b id="bgv">${Math.round(S.bgo*100)}%</b><br><input type="range" min="0" max="100" value="${Math.round(S.bgo*100)}" style="width:100%" oninput="S.bgo=this.value/100;$('bgv').textContent=this.value+'%';applyLook()" onchange="L('Background opacity','Settings','','${'$'}{S.bgo}');save()"></div></div>
<div class="pnl"><h3>\u{1F50D} Item Box Size</h3>${sizeBar()}</div>
<div class="pnl"><h3>\u{1F9F9} Reset Data</h3><button class="sm" onclick="clearDemo()">Delete all demo orders, stock log, vendors and logs</button></div><div class="pnl"><h3>\u{1F4CF} Unit of Measure</h3>${S.units.map((u,i)=>`<span class="chip">${E(u)}<button onclick="delU(${i})">\u{2715}</button></span>`).join("")}<br><input id="nu" placeholder="New unit (e.g. Degh)"> <button class="sm g" onclick="addU()">Add Unit</button></div>`}
function addU(){if(ro())return;const v=$("nu").value.trim();if(v&&!S.units.includes(v)){S.units.push(v);L("Unit add","Units","",v);save();render()}}
function delU(i){if(ro())return;L("Unit delete","Units",S.units[i],"");S.units.splice(i,1);save();render()}
function addC(kd){if(ro())return;const v=$("nc").value.trim();if(v&&!S[kd][v]){S[kd][v]=[];L("Category add",(kd=="menu"?"Menu":"Inventory"),"",v);save();render()}}
function delCat(kd,k){if(ro())return;L("Category delete",(kd=="menu"?"Menu":"Inventory"),k+" ("+S[kd][k].length+" items)","");delete S[kd][k];delete S.catIcons[k];delete S.catBg[k];save();render()}
const catIc=k=>S.catIcons[k]?`<img src="${S.catIcons[k]}" alt="" style="width:22px;height:22px;object-fit:contain;vertical-align:middle;margin-right:4px">`:"";
const catIcBtn=k=>`<label class="sm o" title="Customer page category icon">\u{1F5BC} ${S.catIcons[k]?"Icon change":"Icon"}<input type="file" accept="image/*" hidden data-k="${E(k)}" onchange="pic(this.files[0],u=>setCatIc(this.dataset.k,u),120,.9,'image/png')"></label>${S.catIcons[k]?`<button class="sm e" data-k="${E(k)}" onclick="setCatIc(this.dataset.k,'')">Icon \u{2715}</button>`:""}`;
function setCatIc(k,u){if(ro())return;if(u)S.catIcons[k]=u;else delete S.catIcons[k];L("Category icon","Menu: "+k,"",u?"new icon":"removed");save();render()}
function addBn(u){if(ro())return;S.banners.push({img:u,t:""});L("Slider add","Settings","","new slide");save();render()}
function delBn(i){if(ro())return;L("Slider delete","Settings","slide "+(i+1),"");S.banners.splice(i,1);save();render()}
function setBn(i,f,v){if(ro())return;S.banners[i][f]=v;save()}
function slidePanel(){return`<div class="pnl"><h3>\u{1F39E}\u{FE0F} Customer Page Slider</h3>${S.banners.map((b,i)=>`<div class="ai"><div class="th2" style="width:90px;border-radius:8px;background:url(${b.img}) center/cover"></div><input value="${E(b.t||"")}" placeholder="Slide heading (optional)" onchange="setBn(${i},'t',this.value)"><button class="sm" onclick="delBn(${i})">\u{1F5D1}</button></div>`).join("")||'<div class="empty" style="padding:8px">No slides - default slides dikhengi</div>'}<label class="sm g">+ Add Slide Image<input type="file" accept="image/*" hidden onchange="pic(this.files[0],u=>addBn(u),1400,.8)"></label><small style="display:block;color:var(--mut);margin-top:6px">Wide image behtar rehti hai (jaise 1400 x 600).</small><div style="margin-top:10px">\u{1F517} Customer page link: <b>${location.origin}/customer.html</b> <button class="sm o" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.origin+'/customer.html');toast('Link copied')">Copy</button></div></div>`}
const catBgBtn=k=>`<label class="sm o" title="Customer page heading background">\u{1F3A8} ${S.catBg[k]?"Heading BG change":"Heading BG"}<input type="file" accept="image/*" hidden data-k="${E(k)}" onchange="pic(this.files[0],u=>setCatBg(this.dataset.k,u),1200,.75)"></label>${S.catBg[k]?`<button class="sm e" data-k="${E(k)}" onclick="setCatBg(this.dataset.k,'')">BG \u{2715}</button>`:""}`;
function setCatBg(k,u){if(ro())return;if(u)S.catBg[k]=u;else delete S.catBg[k];L("Heading background","Menu: "+k,"",u?"new image":"removed");save();render()}
const icRow=(k,l)=>`<div class="ai"><div class="th2" style="width:44px;height:44px;border-radius:50%;background:#92202f ${S.icons[k]?`url(${S.icons[k]}) center/60% no-repeat`:""}"></div><b>${l}</b><label class="sm g">Upload / Change<input type="file" accept="image/*" hidden onchange="pic(this.files[0],u=>setIc('${k}',u),120,.9,'image/png')"></label>${S.icons[k]?`<button class="sm o" onclick="setIc('${k}','')">Default</button>`:""}</div>`;
function setIc(k,u){if(ro())return;if(u)S.icons[k]=u;else delete S.icons[k];L("Page icon","Settings: "+k,"",u?"new icon":"default");save();render()}
function iconPanel(){return`<div class="pnl"><h3>\u{1F3AF} Customer Page Icons</h3>${icRow("search","Search icon")}${icRow("cart","Cart icon")}<small style="display:block;color:var(--mut);margin-top:6px">Use a simple white or transparent PNG icon.</small></div>`}
function pic(f,cb,mx,ql,ty){
  if(!f)return;
  const reader=new FileReader();
  reader.onerror=()=>toast("Image read nahi ho saki. Dobara try karein.");
  reader.onload=()=>{
    const im=new Image();
    im.onerror=()=>toast("Image file valid nahi hai.");
    im.onload=async()=>{
      try{
        const canvas=document.createElement("canvas"),scale=Math.min(1,mx/Math.max(im.width,im.height));
        canvas.width=Math.max(1,Math.round(im.width*scale));canvas.height=Math.max(1,Math.round(im.height*scale));
        canvas.getContext("2d").drawImage(im,0,0,canvas.width,canvas.height);
        const image=canvas.toDataURL(ty||"image/jpeg",ql||.75);
        const response=await fetch("/api/upload-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({image})});
        const result=await response.json().catch(()=>({}));
        if(!response.ok||!result.ok||!result.url)throw new Error(result.error||"Cloudinary upload failed");
        cb(result.url);
        toast("Image Cloudinary par upload ho gayi.");
      }catch(error){
        console.error("Image upload failed:",error);
        toast(error.message||"Image cloud par upload nahi hui. Dobara try karein.");
      }
    };
    im.src=reader.result;
  };
  reader.readAsDataURL(f);
}
function addI(kd){if(ro())return;const n=$("in").value.trim();if(!n)return;const mn=kd=="menu",v=+$("ip").value||0,m={n,e:$("ie").value||(mn?"\u{1F37D}\u{FE0F}":"\u{1F4E6}"),u:$("iu").value,img:""};m[mn?"p":"s"]=v;const k=$("ic").value;
const fin=()=>{S[kd][k].push(m);L("Item add",(mn?"Menu: ":"Inventory: ")+k+" / "+n,"",v+" "+m.u);save();render()};const f=$("ii").files[0];f?pic(f,u=>{m.img=u;fin()},360):fin()}

function exportMenuExcel(){
 if(typeof XLSX==="undefined")return toast("Excel library load nahi hui. Page refresh karke dobara try karein.");
 const rows=[["Category","Item Name","Price","Unit","Emoji"]];
 Object.entries(S.menu||{}).forEach(([cat,items])=>(items||[]).forEach(m=>rows.push([cat,m.n,m.p,m.u,m.e||""])));
 const ws=XLSX.utils.aoa_to_sheet(rows);ws["!cols"]=[{wch:24},{wch:30},{wch:14},{wch:14},{wch:12}];
 const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Menu Items");
 XLSX.writeFile(wb,"Boss-Pakwan-Menu-Items.xlsx");
 toast("Menu Excel export download ho raha hai.");
}
function importMenuExcel(input){
 const file=input.files&&input.files[0];if(!file)return;
 if(ro()){input.value="";return}
 if(typeof XLSX==="undefined"){input.value="";return toast("Excel library load nahi hui. Page refresh karke dobara try karein.")}
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const wb=XLSX.read(reader.result,{type:"array"}),ws=wb.Sheets[wb.SheetNames[0]];
   const data=XLSX.utils.sheet_to_json(ws,{defval:"",raw:false});
   if(!data.length)throw new Error("Excel sheet khaali hai.");
   const norm=s=>String(s??"").trim().toLowerCase().replace(/[ _-]+/g,"");
   const keyMap={category:["category","cat"],name:["itemname","item","name"],price:["price","rate"],unit:["unit","uom"],emoji:["emoji","icon"]};
   const headers=Object.keys(data[0]);const findKey=k=>headers.find(h=>keyMap[k].includes(norm(h)));
   const cols={};Object.keys(keyMap).forEach(k=>cols[k]=findKey(k));
   if(!cols.category||!cols.name||!cols.price||!cols.unit)throw new Error("Columns lazmi hain: Category, Item Name, Price, Unit. Emoji optional hai.");
   const parsed=[],errors=[];
   data.forEach((row,i)=>{
    const cat=String(row[cols.category]??"").trim(),name=String(row[cols.name]??"").trim(),priceText=String(row[cols.price]??"").trim(),unit=String(row[cols.unit]??"").trim();
    if(!cat&&!name&&!priceText&&!unit)return;
    const price=Number(priceText.replace(/,/g,""));
    if(!cat||!name||!unit||priceText===""||!Number.isFinite(price)||price<0){errors.push(i+2);return}
    parsed.push({cat,name,price,unit,emoji:cols.emoji?String(row[cols.emoji]??"").trim():""});
   });
   if(errors.length)throw new Error("Excel rows "+errors.join(", ")+" mein category/name/unit ya valid price missing/invalid hai. Koi item import nahi hua.");
   if(!parsed.length)throw new Error("Import ke liye valid items nahi mile.");
   const duplicate=new Set();for(const x of parsed){const k=x.cat.toLowerCase()+"::"+x.name.toLowerCase();if(duplicate.has(k))throw new Error("Excel mein duplicate item: "+x.cat+" / "+x.name);duplicate.add(k)}
   const summary={added:0,updated:0,categories:0};
   parsed.forEach(x=>{
    if(!S.menu[x.cat]){S.menu[x.cat]=[];summary.categories++}
    const list=S.menu[x.cat],old=list.find(m=>String(m.n).trim().toLowerCase()===x.name.toLowerCase());
    if(old){old.p=x.price;old.u=x.unit;if(x.emoji)old.e=x.emoji;summary.updated++}
    else{list.push({n:x.name,p:x.price,u:x.unit,e:x.emoji||"🍽️",img:""});summary.added++}
   });
   L("Menu Excel import","Menu items", "",summary.added+" added, "+summary.updated+" updated, "+summary.categories+" categories");
   save();render();toast("Import complete: "+summary.added+" new, "+summary.updated+" updated, "+summary.categories+" new categories.");
  }catch(err){toast(err.message||"Excel import failed.");}
  finally{input.value=""}
 };
 reader.onerror=()=>{input.value="";toast("Excel file read nahi ho saki.")};
 reader.readAsArrayBuffer(file);
}
function usersHTML(){return`<div class="pnl"><h3>\u{1F465} Users</h3>${S.users.map((u,i)=>`<div class="ai"><b>${E(u.u)}</b><select onchange="setRole(${i},this.value)"><option ${u.role=="admin"?"selected":""} value="admin">Admin</option><option ${u.role=="operator"?"selected":""} value="operator">Operator</option></select><input id="pw${i}" placeholder="New password" style="width:130px"><button class="sm g" onclick="setPw(${i})">Password Change</button>${u.u==S.me?"":`<button class="sm" onclick="delUser(${i})">\u{1F5D1}</button>`}</div>`).join("")}</div>
<div class="pnl"><h3>\u{2795} New User</h3><div class="two"><input id="nun" placeholder="Username"><input id="nup" placeholder="Password"></div><div class="two" style="margin-top:6px"><select id="nur"><option value="operator">Operator (view only)</option><option value="admin">Admin (full access)</option></select><button class="sm g" onclick="addUser()">User Add</button></div></div>`}
function addUser(){if(ro())return;const u=$("nun").value.trim(),p=$("nup").value;if(!u||!p||S.users.find(x=>x.u==u))return toast("Check username and password");S.users.push({u,p,role:$("nur").value});L("User add","User: "+u,"",$("nur").value);save();render()}
function setRole(i,r){if(ro())return;const u=S.users[i];if(u.u==S.me&&r!="admin")return toast("You cannot demote yourself"),render();L("User role","User: "+u.u,u.role,r);u.role=r;save();render()}
function setPw(i){if(ro())return;const v=$("pw"+i).value;if(!v)return;L("Password change","User: "+S.users[i].u,"****","****");S.users[i].p=v;save();toast("Password changed");render()}
function delUser(i){if(ro())return;L("User delete","User: "+S.users[i].u,S.users[i].role,"");S.users.splice(i,1);save();render()}
const logRows=()=>S.logs.filter(l=>!S.lgd||l.t.slice(0,10)==S.lgd);
function logsHTML(){const r=logRows();return`<div class="pnl"><h3>\u{1F4DC} Change Logs</h3><div class="two"><input type="date" value="${S.lgd}" onchange="S.lgd=this.value;save();render()"><button class="sm o" onclick="S.lgd='';save();render()">Show all</button></div><div style="margin:8px 0;display:flex;gap:6px"><button class="sm" onclick="logPrint()">\u{1F5A8} Print</button><button class="sm g" onclick="logDl()">\u{2B07} Download</button><small style="align-self:center;color:var(--mut)">${r.length} entries</small></div>
<div style="overflow-x:auto"><table class="rt"><tr><th>Date / Time</th><th>User</th><th>Action</th><th>Record</th><th>Old value</th><th>New value</th></tr>${r.map(l=>`<tr><td>${fDT(l.t)}</td><td>${E(l.u)}</td><td>${E(l.a)}</td><td>${E(l.r)}</td><td>${E(l.o)}</td><td>${E(l.n)}</td></tr>`).join("")||'<tr><td colspan="6">No logs</td></tr>'}</table></div></div>`}
function logPrint(){open2(`${xb}${hdr()}<h3 style="text-align:center">Change Logs ${S.lgd?"\u{2014} "+fD(S.lgd):""}</h3><table style="font-size:11px"><tr><th>Time</th><th>User</th><th>Action</th><th>Record</th><th>Old</th><th>New</th></tr>${logRows().map(l=>`<tr><td>${fDT(l.t)}</td><td>${E(l.u)}</td><td>${E(l.a)}</td><td>${E(l.r)}</td><td>${E(l.o)}</td><td>${E(l.n)}</td></tr>`).join("")}</table>${prn}`,"a4")}
function logDl(){dl("BPH-logs"+(S.lgd?"-"+S.lgd:"")+".csv",[["Date Time","User","Action","Record","Old value","New value"]].concat(logRows().map(l=>[l.t,l.u,l.a,l.r,l.o,l.n])).map(r=>r.map(q2).join(",")).join("\n"))}
function repRows(){const r=S.rp,g={};S.orders.filter(o=>o.st!="quote"&&o.date>=r.from&&o.date<=r.to).forEach(o=>{const k=r.mode=="day"?o.date:o.date.slice(0,7);const x=g[k]=g[k]||{k,n:0,s:0,r:0};x.n++;x.s+=net(o);x.r+=paid(o)});return Object.values(g).sort((a,b)=>a.k<b.k?-1:1)}
function repHTML(){const r=S.rp,R=repRows(),T=R.reduce((a,x)=>({n:a.n+x.n,s:a.s+x.s,r:a.r+x.r}),{n:0,s:0,r:0});
return`<div class="pnl"><h3>\u{1F4CA} Sales Report</h3><div class="two" style="grid-template-columns:repeat(3,minmax(0,1fr))"><select onchange="S.rp.mode=this.value;save();render()"><option value="day" ${r.mode=="day"?"selected":""}>Day wise</option><option value="month" ${r.mode=="month"?"selected":""}>Month wise</option></select><input type="date" value="${r.from}" onchange="S.rp.from=this.value;save();render()"><input type="date" value="${r.to}" onchange="S.rp.to=this.value;save();render()"></div>
<small style="color:var(--mut)">Confirmed + Completed orders (by event date)</small><div style="overflow-x:auto"><table class="rt"><tr><th>${r.mode=="day"?"Date":"Month"}</th><th>Orders</th><th>Sales</th><th>Received</th><th>Balance</th></tr>${R.map(x=>`<tr><td>${x.k}</td><td>${x.n}</td><td>${money(x.s)}</td><td>${money(x.r)}</td><td>${money(x.s-x.r)}</td></tr>`).join("")||'<tr><td colspan="5" class="empty">No orders in this period</td></tr>'}<tr class="tt"><td>Total</td><td>${T.n}</td><td>${money(T.s)}</td><td>${money(T.r)}</td><td>${money(T.s-T.r)}</td></tr></table></div><button class="btn" onclick="dlRep()">\u{2B07}\u{FE0F} Report Download (CSV / Excel)</button></div>`}
function dlRep(){const r=S.rp;dl(`BPH-report-${r.mode}-${r.from}_${r.to}.csv`,[["Period","Orders","Sales","Received","Balance"]].concat(repRows().map(x=>[x.k,x.n,Math.round(x.s),Math.round(x.r),Math.round(x.s-x.r)])).map(a=>a.map(q2).join(",")).join("\n"))}
let INVL=[];
const vFor=n=>S.vendors.filter(v=>(v.items||[]).includes(n));
const vOpts=n=>{const v=vFor(n);return v.length?v.map(x=>`<option value="${x.id}">${E(x.n)}</option>`).join(""):'<option value="">\u{2014} No vendor linked (Admin \u{2192} Vendors) \u{2014}</option>'};
const vp=e=>(e.pays||[]).reduce((a,p)=>a+(+p.a||0),0);
function ask(msg,fn){window._af=fn;open2(`${xb}<h3 style="margin-top:0">Are you sure?</h3><p>${msg}</p><div class="two"><button class="sm o" onclick="$('ov').classList.remove('on')">Cancel</button><button class="sm g" onclick="$('ov').classList.remove('on');window._af()">OK</button></div>`,"ed")}
function rsPanel(){INVL=[];for(const c in S.inv)S.inv[c].forEach((m,i)=>INVL.push({c,i,m}));if(!INVL.length)return"";
return`<div class="pnl"><h3>\u{1F4E5} Receive Stock</h3><div class="two"><select id="rs_i" onchange="rsVend()">${INVL.map((x,k)=>`<option value="${k}">${E(x.c)} / ${E(x.m.n)}</option>`).join("")}</select><select id="rs_v">${vOpts(INVL[0].m.n)}</select></div><div class="two" style="margin-top:6px"><input id="rs_q" type="number" step="any" placeholder="Quantity (type manually)"><input id="rs_b" type="number" placeholder="Bill amount (Rs)"></div><div class="two" style="margin-top:6px"><input id="rs_p" type="number" placeholder="Paid now (Rs)"><button class="sm g" onclick="rsAsk()">Add Stock</button></div><small style="color:var(--mut)">Date and time are recorded automatically.</small></div>`}
function rsVend(){$("rs_v").innerHTML=vOpts(INVL[$("rs_i").value].m.n)}
function rsAsk(){if(ro())return;const x=INVL[$("rs_i").value],q=+$("rs_q").value,b=+$("rs_b").value||0,p=+$("rs_p").value||0;if(!(q>0))return toast("Enter a quantity");const v=S.vendors.find(y=>y.id==+$("rs_v").value);
ask(`Add <b>${q} ${E(x.m.u)} ${E(x.m.n)}</b> to stock?<br>Vendor: ${v?E(v.n):"-"}<br>Bill: ${money(b)} \u{B7} Paid: ${money(p)}`,()=>rsOk(x.c,x.i,q,b,p,v))}
function rsOk(c,i,q,b,p,v){const m=S.inv[c][i],o=m.s;m.s=+((+m.s||0)+q).toFixed(2);const e={id:Date.now(),t:now(),cat:c,item:m.n,unit:m.u,vid:v?v.id:0,vn:v?v.n:"",q,bill:b,pays:p?[{t:now(),a:p}]:[]};S.invlog.unshift(e);L("Stock received","Inventory: "+c+" / "+m.n,o+" "+m.u,m.s+" "+m.u+" (+"+q+", vendor "+(e.vn||"-")+", bill "+b+", paid "+p+")");save();render();toast("Stock added")}
const stRows=()=>S.invlog.filter(e=>!S.sld||e.t.slice(0,10)==S.sld);
function stockHTML(){const r=stRows(),T=r.reduce((a,e)=>({b:a.b+e.bill,p:a.p+vp(e)}),{b:0,p:0}),ad=isAdm();
return`<div class="pnl"><h3>\u{1F9FE} Stock Log</h3><div class="tb"><input type="date" value="${S.sld}" onchange="S.sld=this.value;save();render()"><button class="sm o" onclick="S.sld=iso(0);save();render()">Today</button><button class="sm o" onclick="S.sld='';save();render()">All dates</button><button class="sm" onclick="stPrint()">\u{1F5A8} Print</button><button class="sm g" onclick="stDl()">\u{2B07} Download</button></div><div style="margin:8px 0"><b>${r.length} entries \u{B7} Total bill ${money(T.b)} \u{B7} Paid ${money(T.p)} \u{B7} Balance ${money(T.b-T.p)}</b></div><div style="overflow-x:auto"><table class="rt"><tr><th>Date / Time</th><th>Item</th><th>Vendor</th><th>Qty</th><th>Bill</th><th>Paid</th><th>Balance</th>${ad?"<th></th>":""}</tr>${r.map(e=>`<tr><td>${fDT(e.t)}</td><td>${E(e.item)}</td><td>${E(e.vn)||"-"}</td><td>${e.q} ${E(e.unit)}</td><td>${money(e.bill)}</td><td>${money(vp(e))}</td><td>${money(e.bill-vp(e))}</td>${ad?`<td><button class="sm e" onclick="vPay(${e.id})">\u{1F4B0} Bill / Pay</button></td>`:""}</tr>`).join("")||'<tr><td colspan="8">No stock entries</td></tr>'}</table></div></div>`}
function stPrint(){const r=stRows(),b=r.reduce((a,e)=>a+e.bill,0),p=r.reduce((a,e)=>a+vp(e),0);open2(`${xb}${hdr()}<h3 style="text-align:center">Stock Received \u{2014} ${S.sld?fD(S.sld):"All dates"}</h3><table><tr><th>Date / Time</th><th>Item</th><th>Vendor</th><th>Qty</th><th>Bill</th><th>Paid</th><th>Balance</th></tr>${r.map(e=>`<tr><td>${fDT(e.t)}</td><td>${E(e.item)}</td><td>${E(e.vn)||"-"}</td><td>${e.q} ${E(e.unit)}</td><td>${money(e.bill)}</td><td>${money(vp(e))}</td><td>${money(e.bill-vp(e))}</td></tr>`).join("")}</table><div class="gt">Total Bill: ${money(b)} \u{B7} Paid: ${money(p)}<br><b>Balance: ${money(b-p)}</b></div>${FOOT}${prn}`,"a4")}
function stDl(){dl("BPH-stock-log"+(S.sld?"-"+S.sld:"")+".csv",[["Date Time","Item","Vendor","Qty","Unit","Bill","Paid","Balance","Payments"]].concat(stRows().map(e=>[e.t,e.item,e.vn,e.q,e.unit,e.bill,vp(e),e.bill-vp(e),(e.pays||[]).map(p=>p.t+": "+p.a).join("; ")])).map(r=>r.map(q2).join(",")).join("\n"))}
function vPay(id){if(ro())return;const e=S.invlog.find(x=>x.id==id);open2(`${xb}<h3 style="margin-top:0">\u{1F4B0} ${E(e.item)} \u{2014} ${E(e.vn)||"No vendor"}</h3><div class="sum"><span>Received</span><b>${fDT(e.t)} \u{B7} ${e.q} ${E(e.unit)}</b></div><small>Bill amount (Rs)</small><input class="f" id="vb" type="number" value="${e.bill}"><table class="rt"><tr><th>Payment Date / Time</th><th>Amount</th></tr>${(e.pays||[]).map(p=>`<tr><td>${fDT(p.t)}</td><td>${money(p.a)}</td></tr>`).join("")||'<tr><td colspan="2">No payments yet</td></tr>'}</table><div class="sum g"><span>Balance</span><span>${money(e.bill-vp(e))}</span></div><input class="f" id="vq" type="number" placeholder="Amount paid now (Rs)"><button class="btn" onclick="vSave(${id})">Save</button>`,"ed")}
function vSave(id){if(ro())return;const e=S.invlog.find(x=>x.id==id),nb=+$("vb").value||0,a=+$("vq").value||0;if(nb!=e.bill){L("Stock bill change","Stock: "+e.item+" ("+e.vn+")",e.bill,nb);e.bill=nb}if(a){e.pays=e.pays||[];e.pays.push({t:now(),a});L("Vendor payment","Stock: "+e.item+" ("+e.vn+")","paid "+(vp(e)-a),"paid "+vp(e))}save();$("ov").classList.remove("on");render()}
const invNames=()=>{const s=[];for(const c in S.inv)S.inv[c].forEach(m=>{if(!s.includes(m.n))s.push(m.n)});return s};
function vendHTML(){const names=invNames();
return`<div class="pnl"><h3>\u{1F69A} New Vendor</h3><div class="two"><input id="vn" placeholder="Vendor name"><input id="vm" placeholder="Mobile no" inputmode="tel"></div><input class="f" style="margin-top:6px" id="va" placeholder="Address"><div style="margin:6px 0">Supplies these items:<br>${names.map(n=>`<label class="chk"><input type="checkbox" class="nvi" value="${E(n)}"> ${E(n)}</label>`).join("")||"<small>Add inventory items first.</small>"}</div><button class="btn" onclick="venAsk()">Add Vendor</button></div>`+S.vendors.map((v,i)=>`<div class="pnl"><div class="two"><input value="${E(v.n)}" onchange="chV(${i},'n',this.value)"><input value="${E(v.ph)}" onchange="chV(${i},'ph',this.value)"></div><input class="f" style="margin-top:6px" value="${E(v.addr)}" onchange="chV(${i},'addr',this.value)"><div>${names.map(n=>`<label class="chk"><input type="checkbox" ${(v.items||[]).includes(n)?"checked":""} data-n="${E(n)}" onchange="togV(${i},this.dataset.n,this.checked)"> ${E(n)}</label>`).join("")}</div><button class="sm" style="margin-top:6px" onclick="venDel(${i})">\u{1F5D1} Delete Vendor</button></div>`).join("")}
function venAsk(){if(ro())return;const n=$("vn").value.trim();if(!n)return toast("Enter vendor name");const items=[...document.querySelectorAll(".nvi:checked")].map(x=>x.value),ph=$("vm").value.trim(),addr=$("va").value.trim();
ask(`Add vendor <b>${E(n)}</b>?<br>Mobile: ${E(ph)||"-"}<br>Items: ${E(items.join(", "))||"-"}`,()=>{S.vendors.push({id:Date.now(),n,ph,addr,items});L("Vendor add","Vendor: "+n,"",items.join(", "));save();render()})}
function chV(i,f,v){if(ro())return;const x=S.vendors[i];L("Vendor "+({n:"name",ph:"mobile",addr:"address"}[f]),"Vendor: "+x.n,x[f],v);x[f]=v;save()}
function togV(i,n,on){if(ro())return;const x=S.vendors[i],o=(x.items||[]).join(", ");x.items=(x.items||[]).filter(y=>y!=n);if(on)x.items.push(n);L("Vendor items","Vendor: "+x.n,o,x.items.join(", "));save()}
function venDel(i){if(ro())return;const x=S.vendors[i];ask(`Delete vendor <b>${E(x.n)}</b>?`,()=>{L("Vendor delete","Vendor: "+x.n,x.items.join(", "),"");S.vendors.splice(i,1);save();render()})}
function clearDemo(){if(ro())return;ask("Delete ALL orders, stock log, vendors and change logs? Menu, inventory items and users stay.",()=>{S.orders=[];S.invlog=[];S.vendors=[];S.logs=[];S.n=1;L("Data reset","All demo data","cleared","");save();render()})}
async function initSrv(){try{const r=await fetch("api/state",{cache:"no-store"});if(!r.ok)throw 0;const j=await r.json();SRV=true;SV=j.v;if(j.state){SH.forEach(k=>{if(j.state[k]!==undefined)S[k]=j.state[k]});try{localStorage.setItem("bph2",JSON.stringify(S))}catch(e){}}else push();render();setInterval(poll,5000)}catch(e){SRV=false;render()}}
let pushRunning=false,pushAgain=false;
async function push(){
  if(pushRunning){pushAgain=true;return}
  pushRunning=true;
  try{
    do{
      pushAgain=false;
      const snapshot=JSON.stringify(shared());
      const expectedVersion=SV;
      const r=await fetch("api/state",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({state:JSON.parse(snapshot),expectedVersion})});
      let j={};try{j=await r.json()}catch(e){}
      if(r.status===409){
        dirty=true;
        toast("Database kisi aur device par update hui hai. Aapki changes overwrite nahi ki gayin; page refresh karke dobara try karein.");
        break;
      }
      if(!r.ok||j.ok!==true||typeof j.v!=="number")throw new Error(j.error||"Save failed");
      SV=j.v;
      if(JSON.stringify(shared())===snapshot){dirty=false}
      else{dirty=true;pushAgain=true}
    }while(pushAgain);
  }catch(e){
    dirty=true;
    toast("Cloud save nahi hua. Aapki changes is device par hain; refresh na karein.");
  }finally{pushRunning=false}
}
let __lastScrollAt=0;window.addEventListener("scroll",()=>{__lastScrollAt=Date.now()},true);
async function poll(){if(Date.now()-__lastScrollAt<2500||dirty||document.querySelector(".ov.on")||/INPUT|SELECT|TEXTAREA/.test((document.activeElement||{}).tagName||""))return;try{const j=await(await fetch("api/v",{cache:"no-store"})).json();if(j.v!=SV){const r=await(await fetch("api/state",{cache:"no-store"})).json();SV=r.v;SH.forEach(k=>{if(r.state&&r.state[k]!==undefined)S[k]=r.state[k]});render()}}catch(e){}}

$("ov").onclick=e=>{if(e.target==$("ov"))$("ov").classList.remove("on")};
$("lp").onkeydown=e=>{if(e.key=="Enter")login()};
document.addEventListener("click",e=>{if(!e.target.closest(".bw"))$("bp").classList.remove("on");if(!e.target.closest(".mw")){const m=document.querySelector(".mw");m&&m.classList.remove("on")}});
let lw=innerWidth;addEventListener("resize",()=>{if(innerWidth!=lw){lw=innerWidth;clearTimeout(window.rz);window.rz=setTimeout(render,200)}});
theme();initSrv();

// Poori slip capture karke PDF ya image save karo
async function saveSlip(kind){
  const src=$("md"),th=src.classList.contains("thermal"),n=src.cloneNode(true);
  n.removeAttribute("id");n.querySelectorAll(".noprint").forEach(e=>e.remove());
  n.style.cssText="position:absolute;left:-10000px;top:0;animation:none;max-height:none;overflow:visible;max-width:none;width:"+(th?302:640)+"px";
  document.body.appendChild(n);
  try{
    const c=await html2canvas(n,{scale:th?3:2,backgroundColor:"#ffffff",windowWidth:800});
    const name="BossPakwan-"+(th?"Quotation":"Slip")+"-"+Date.now();
    if(kind=="img"){const a=document.createElement("a");a.href=c.toDataURL("image/png");a.download=name+".png";document.body.appendChild(a);a.click();a.remove()}
    else{const w=th?80:210,h=Math.max(th?40:297,w*c.height/c.width);
      const p=new jspdf.jsPDF({unit:"mm",format:[w,h],orientation:h<w?"l":"p"});
      p.addImage(c.toDataURL("image/jpeg",.95),"JPEG",0,0,w,w*c.height/c.width);p.save(name+".pdf")}
    toast("Saved - check your Downloads folder");
  }catch(e){toast("Could not save")}
  finally{n.remove()}
}
// Mouse se bhi left-right drag (touch phone par khud slide hota hai)
(()=>{let el,x,s,moved;
addEventListener("pointerdown",e=>{moved=false;if(e.pointerType!="mouse")return;el=e.target.closest(".navin,.cats,.items");if(el){x=e.clientX;s=el.scrollLeft}});
addEventListener("pointermove",e=>{if(!el)return;if(Math.abs(e.clientX-x)>6){moved=true;el.style.scrollSnapType="none";el.scrollLeft=s-(e.clientX-x)}});
addEventListener("pointerup",()=>{el=null});
addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);})();
