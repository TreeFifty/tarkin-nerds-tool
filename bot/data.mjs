// Gets prices, ammo and boss chances from tarkov.dev and makes small files of them for the Discord bot. Made by TreeFifty.
// The two big functions are the same ones the app uses.
import {writeFileSync} from "node:fs";
const BASE=process.env.TKN_DATA||"https://json.tarkov.dev/";
globalThis.onmessage=null;globalThis.postMessage=null;
function prWork(){onmessage=async e=>{const{base,mode}=e.data;let lm="";
 const get=async(p,must)=>{try{const r=await fetch(base+mode+"/"+p,{cache:"no-cache",signal:AbortSignal.timeout(90000)});if(!r.ok)throw Error(r.status===404?"404":"HTTP "+r.status);if(p==="items")lm=r.headers.get("last-modified")||"";return(await r.json()).data}catch(x){if(must)throw x;return null}};
 try{const[d,en,tr,trEn,fx,cr,hi,hiEn]=await Promise.all([get("items",1),get("items_en",1),get("traders"),get("traders_en"),get("prices"),get("crafts"),get("hideout"),get("hideout_en")]);
  const items=d.items||{},all=Object.values(items),fm=d.fleaMarket||{},cats=d.itemCategories||{},num=v=>typeof v==="number"&&v>0&&isFinite(v)?v:0,R=Math.round;
  if(!all.length)throw Error("empty");
  const nice=s=>String(s).split("-").map(w=>w[0]?w[0].toUpperCase()+w.slice(1):w).join(" "),label=(o,t,no)=>{const n=o&&((t||{})[o.name]||(o.normalizedName&&nice(o.normalizedName)));return n||no};
  const T=[],tIdx={},trader=id=>{if(!(id in tIdx)){tIdx[id]=T.length;T.push(label((tr||{})[id],trEn,"a trader"))}return tIdx[id]};
  // most of the time the flea is in rubles; when a mode uses another money, turn it into rubles with the cheapest price a trader sells that money for
  const codes={USD:"5696686a4bdc2da3298b456a",EUR:"569668774bdc2da2298b4568",...((fx||{}).currencies||{})},rate={RUB:1};
  for(const c in codes){if(c==="RUB")continue;const m=items[codes[c]];if(!m)continue;const p=(m.buyFromTrader||[]).map(o=>num(o.priceRUB)).filter(Boolean),v=p.length?Math.min(...p):num(m.basePrice);if(v)rate[c]=v}
  const ok=(fm.allowedCurrencies||[]).length?["RUB","USD","EUR"].filter(c=>fm.allowedCurrencies.includes(c)):["RUB","USD","EUR"],main=ok.includes("RUB")||!ok.length?"RUB":ok[0];
  const flea=i=>{const own=((fx||{}).prices||{})[i.id]||{};let c=main,p=main==="RUB"?i:own[main]||i;if(main==="RUB"&&!num(i.lastLowPrice)&&!num(i.avg24hPrice)){const o=ok.find(k=>k!=="RUB"&&own[k]);if(o){c=o;p=own[o]}}
   const k=rate[c]||0,m=v=>R(num(v)*k),avg=m(p.avg24hPrice);let now=m(p.lastLowPrice)||avg;if(avg&&now>3*avg)now=avg; // one lonely crazy offer isn't the price
   return[now,avg,m(p.low24hPrice),m(p.high24hPrice),typeof p.changeLast48hPercent==="number"?R(p.changeLast48hPercent*10):null]};
  const NOLOOT=["gun","preset","keys","container","unLootable","markedOnly","quest"],at={},open=fm.enabled!==false,offers={};
  const I=all.map((i,n)=>{at[i.id]=n;const ty=i.types||[],cn=(i.categories||[]).map(c=>(cats[c]||{}).normalizedName||""),no=!open||ty.includes("noFlea"),f=no?[0,0,0,0,null]:flea(i);
   let s=null,b=null;for(const o of i.sellToTrader||[])if(num(o.priceRUB)&&(!s||o.priceRUB>s.priceRUB))s=o;
   for(const o of i.buyFromTrader||[])if(num(o.priceRUB)&&(!b||!!o.taskUnlock<!!b.taskUnlock||!!o.taskUnlock===!!b.taskUnlock&&o.priceRUB<b.priceRUB))b=o;
   if(b&&!b.taskUnlock)offers[n]=(i.buyFromTrader||[]).filter(o=>num(o.priceRUB)&&!o.taskUnlock);
   const loot=!ty.some(t=>NOLOOT.includes(t))&&!cn.some(c=>/(^|-)(key|keycard|weapon)$/.test(c));
   return[i.id,en[i.name]||en[i.id+" Name"]||(i.normalizedName?nice(i.normalizedName):"Unnamed item"),en[i.shortName]||en[i.id+" ShortName"]||"",Math.max(1,(i.width||1)*(i.height||1)),...f,s?trader(s.trader):-1,s?R(s.priceRUB):0,b?trader(b.trader):-1,b?R(b.priceRUB):0,b?b.minTraderLevel||1:0,(no?1:0)|(loot?2:0)|(b&&b.taskUnlock?4:0),R(num(i.basePrice)),i.normalizedName||"",num(i.minLevelForFlea),num(i.lastOfferCount)]});
  // hideout crafts: s station, l level, t seconds, o what you get [item, how many], q what you buy [item, how many, price for one, trader or -1 for the flea], x tools you keep, k 1 = after a task
  const S=[],sIdx={},C=[];let left=0;
  for(const c of Object.values(cr||{})){const q=[],x=[];let bad=!(c.duration>0);
   for(const r of c.requiredItems||[]){const n=at[r.item],a=r.attributes||{},tool=Array.isArray(a)?a.some(y=>(y.type||y.name)==="tool"):!!a.tool;if(n===undefined){bad=true;continue}if(tool){x.push(n);continue}
    const cnt=r.count||r.quantity||1;let p=I[n][5]||I[n][4],w=-1;for(const o of offers[n]||[])if((!o.buyLimit||o.buyLimit>=cnt)&&(!p||o.priceRUB<=p)){p=R(o.priceRUB);w=trader(o.trader)}if(!p)bad=true;q.push([n,cnt,p,w])}
   const o=(c.rewardItems||(c.productItem?[c.productItem]:[])).map(r=>[at[r.item],r.count||r.quantity||1]);if(bad||!o.length||o.some(r=>r[0]===undefined||!I[r[0]][4]&&!I[r[0]][10])){left++;continue}
   if(!(c.station in sIdx)){sIdx[c.station]=S.length;S.push(label((hi||{})[c.station],hiEn,"Hideout"))}C.push({s:sIdx[c.station],l:c.level||1,t:c.duration,o,q,x,k:c.taskUnlock?1:0})}
  postMessage({ok:{mode,lm,at:Date.now(),ti:fm.sellOfferFeeRate??.03,tr:fm.sellRequirementFeeRate??.03,lvl:fm.minPlayerLevel||0,open:open?1:0,cur:main,T,S,I,C:cr?C:null,left}})}
 catch(x){postMessage({err:String(x&&x.message||x)})}}}
function ammoWork(){onmessage=async e=>{const{base,mode}=e.data;
 const get=async(p,must)=>{try{const r=await fetch(base+mode+"/"+p,{cache:"no-cache",signal:AbortSignal.timeout(90000)});if(!r.ok)throw Error(r.status===404?"404":"HTTP "+r.status);return(await r.json()).data}catch(x){if(must)throw x;return null}};
 try{const[d,en,tr,trEn,cr,ba,hi,hiEn]=await Promise.all([get("items",1),get("items_en",1),get("traders"),get("traders_en"),get("crafts"),get("barters"),get("hideout"),get("hideout_en")]);
  const all=Object.values((d||{}).items||{}).filter(i=>i&&i.id),N=en||{},fm=(d||{}).fleaMarket||{},open=fm.enabled!==false,num=v=>{v=+v;return v>0&&isFinite(v)?v:0},list=v=>Array.isArray(v)?v.filter(Boolean):v&&typeof v==="object"?Object.values(v).filter(Boolean):[],idOf=v=>v&&typeof v==="object"?v.id:v;
  const nice=s=>String(s).split("-").map(w=>w[0]?w[0].toUpperCase()+w.slice(1):w).join(" "),name=i=>String(N[i.name]||N[i.id+" Name"]||(i.normalizedName?nice(i.normalizedName):"Unnamed")),short=i=>String(N[i.shortName]||N[i.id+" ShortName"]||"");
  const label=(o,t,no)=>String(o&&((t||{})[o.name]||(o.normalizedName&&nice(o.normalizedName)))||no),T=[],tI={},S=[],sI={};
  const trader=id=>{if(!(id in tI)){tI[id]=T.length;T.push(label((tr||{})[id],trEn,"a trader"))}return tI[id]},station=id=>{if(!(id in sI)){sI[id]=S.length;S.push(label((hi||{})[id],hiEn,"your hideout"))}return sI[id]};
  const of=(i,k)=>{const v=(i.properties||{})[k];return v===undefined||v===null?i[k]:v},kind=i=>(i.properties||{}).propertiesType||i.propertiesType||"",types=i=>list(i.types);
  // rounds. Grenades, flares and toys are left out: they don't work against armor this way
  const A=[],at={};
  for(const i of all){const c=of(i,"caliber");if(!c||!(kind(i)==="ItemPropertiesAmmo"||!kind(i)&&types(i).includes("ammo")&&of(i,"penetrationPower")!=null))continue;if(/26x75|40x46|40mm|30x29|20x1mm|Caliber725/.test(c)||/grenade|flash/i.test(of(i,"ammoType")||""))continue;
   const v=+of(i,"initialSpeed")||0;at[i.id]=A.length;A.push({i:i.id,n:name(i),s:short(i),c:String(c),p:num(of(i,"penetrationPower")),d:num(of(i,"damage")),k:Math.max(1,Math.round(num(of(i,"projectileCount")))),t:of(i,"tracer")===true?1:0,u:v>0&&v<343?1:0,b:[],f:null,m:0,h:null,w:null})}
  if(!A.length)throw Error("empty");
  // where to get them, loose or in a pack
  const from={};for(const i of all){if(i.id in at)from[i.id]=[at[i.id],1];else{const c=list(i.containsItems);if(c.length!==1)continue;const n=at[idOf(c[0].item)],q=num(c[0].count||c[0].quantity);if(n!==undefined&&q>1)from[i.id]=[n,q]}}
  for(const i of all){if(!from[i.id])continue;const[n,q]=from[i.id],r=A[n];
   for(const o of list(i.buyFromTrader)){const p=num(o.priceRUB)||(!o.currency||o.currency==="RUB"?num(o.price):0);if(p)r.b.push([trader(o.trader),p/q,num(o.minTraderLevel)||1,idOf(o.taskUnlock)||"",q>1?q:0])}
   if(open&&!types(i).includes("noFlea")){r.m=1;const a=num(i.avg24hPrice);let p=num(i.lastLowPrice)||a;if(a&&p>3*a)p=a;p/=q;if(p&&(!r.f||p<r.f[0]))r.f=[p,q>1?q:0,Math.max(num(i.minLevelForFlea),num(fm.minPlayerLevel))]}}
  // the easiest craft and the easiest swap: no task first, then the lowest level
  const easy=(a,b)=>!a||!!b[2]<!!a[2]||!!b[2]===!!a[2]&&b[1]<a[1],gives=o=>list(o.rewardItems||[o.productItem||o.offeredItem]).map(r=>from[idOf(r.item)]).filter(Boolean);
  for(const c of list(cr))for(const[n]of gives(c)){const x=[station(idOf(c.station)),num(c.level)||1,idOf(c.taskUnlock)||""];if(easy(A[n].h,x))A[n].h=x}
  for(const c of list(ba))for(const[n]of gives(c)){const x=[trader(idOf(c.trader)),num(c.minTraderLevel||c.level)||1,idOf(c.taskUnlock)||""];if(easy(A[n].w,x))A[n].w=x}
  const has=new Set(A.map(r=>r.c)),G=[];for(const i of all){if(kind(i)!=="ItemPropertiesWeapon")continue;let c=of(i,"caliber");if(!c){const n=at[idOf(of(i,"defaultAmmo"))];c=n===undefined?"":A[n].c}if(has.has(c))G.push([i.id,name(i),short(i),c])}
  postMessage({ok:{mode,at:Date.now(),T,S,A,G}})}
 catch(x){postMessage({err:String(x&&x.message||x)})}}}
const CAL={Caliber556x45NATO:"5.56x45",Caliber545x39:"5.45x39",Caliber762x39:"7.62x39",Caliber9x19PARA:"9x19",Caliber12g:"12 gauge",Caliber762x51:"7.62x51",Caliber762x35:".300 Blackout",Caliber762x54R:"7.62x54R",Caliber46x30:"4.6x30",Caliber57x28:"5.7x28",Caliber9x39:"9x39",Caliber1143x23ACP:".45 ACP",Caliber9x18PM:"9x18",Caliber366TKM:".366 TKM",
 Caliber68x51:"6.8x51",Caliber58x42:"5.8x42",Caliber9x21:"9x21",Caliber762x25TT:"7.62x25 TT",Caliber127x55:"12.7x55",Caliber20g:"20 gauge",Caliber23x75:"23x75",Caliber86x70:".338 Lapua",Caliber9x33R:".357 Magnum",Caliber127x33:".50 AE",Caliber127x99:".50 BMG",Caliber93x64:"9.3x64",Caliber784x49:".308 ME"};
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[×*]/g,"x").replace(/[^\p{L}\p{N}.]+/gu," ").trim();
const ask=(work,mode)=>new Promise((yes,no)=>{work();const job=globalThis.onmessage;globalThis.postMessage=m=>m.ok?yes(m.ok):no(Error(m.err));job({data:{base:BASE,mode}})});
const json=async p=>{const r=await fetch(BASE+p,{signal:AbortSignal.timeout(90000)});if(!r.ok)throw Error(p+" "+r.status);return(await r.json()).data};

// prices.txt: a line with the time and T traders, the names for searching, an empty line, then the items [name, short name, slots, PvP, PvE]; a mode is [flea now, average, change in 48 h in tenths of a percent, trader, he pays, seller, his price, his level, 1 not on the flea + 4 after a task]
export async function prices(dir){const T=[],t=n=>{let i=T.indexOf(n);if(i<0){i=T.length;T.push(n)}return i},by={};
  for(const[k,mode]of[[3,"regular"],[4,"pve"]]){const d=await ask(prWork,mode);for(const i of d.I){if(!(i[4]||i[5]||i[10]||i[12])||/^Unnamed/.test(i[1]))continue;const x=by[i[0]]||(by[i[0]]=[i[1],i[2],i[3],0,0]);x[k]=[i[4],i[5],i[8],i[9]<0?-1:t(d.T[i[9]]),i[10],i[11]<0?-1:t(d.T[i[11]]),i[12],i[13],i[14]&5]}}
  const I=Object.values(by);if(I.length<500&&!process.env.TKN_DATA)throw Error("only "+I.length+" items");writeFileSync(dir+"/prices.txt",JSON.stringify({at:Date.now(),T})+"\n"+I.map(i=>norm(i[1])+"|"+norm(i[0])).join("\n")+"\n\n"+I.map(i=>JSON.stringify(i)).join("\n"));return I.length}

// ammo.json: [caliber, guns, rounds]; a round is [name, penetration, damage of the whole shot, pellets, PvP, PvE], a mode is [price, where] or 0
export async function ammo(dir){const C={};
  for(const[k,mode]of[[4,"regular"],[5,"pve"]]){const d=await ask(ammoWork,mode),first={};for(const r of d.A)first[r.c]=first[r.c]||r.n;const cal=c=>CAL[c]||(/^(\.\d+ \S+|\S*\d\S*)/.exec(first[c]||"")||[])[1]||c.replace(/^Caliber/,"");
    for(const r of d.A){const c=C[r.c]||(C[r.c]={n:cal(r.c),g:new Set,r:{}}),x=c.r[r.i]||(c.r[r.i]=[r.s||r.n,r.p,r.d*r.k,r.k,0,0]),B=[...r.b.map(b=>[b[1],d.T[b[0]]+" "+b[2]+(b[3]?", after a task":""),b[3]?1:0]),...(r.f?[[r.f[0],"flea",0]]:[])].sort((a,b)=>a[2]-b[2]||a[0]-b[0])[0];if(B)x[k]=[Math.round(B[0]),B[1]]}
    for(const g of d.G)if(C[g[3]])C[g[3]].g.add(g[2]||g[1])}
  const L=Object.values(C).map(c=>[c.n,[...c.g].sort(),Object.values(c.r).sort((a,b)=>b[1]-a[1]||b[2]-a[2])]).sort((a,b)=>b[1].length-a[1].length);if(!L.length)throw Error("no ammo");writeFileSync(dir+"/ammo.json",JSON.stringify({at:Date.now(),L}));return L.length}

// boss chances: {map: {boss: [PvP, PvE]}}
const SKIP=/tutorial|^ground-zero-21$|^night-factory$/;
export async function bosses(){const out={};for(const[k,mode]of["regular","pve"].entries()){const[m,en]=await Promise.all([json(mode+"/maps"),json(mode+"/maps_en")]);
  for(const q of Object.values(m.maps)){if(!q||!q.name||SKIP.test(q.normalizedName||""))continue;const n=en[q.name]||q.name,o=out[n]||(out[n]={});for(const b of q.bosses||[]){const c=+b.spawnChance;if(!/^boss|^sectantPriest$/.test(b.mob||"")||!(c>0))continue;const w=b.mob==="bossKnight"?"Goons":b.mob==="sectantPriest"?"Cultists":String(en[b.mob]||b.mob.replace(/^boss/,"")).replace(/\s+/g," ").trim();const v=o[w]||(o[w]=[0,0]);v[k]=Math.max(v[k],Math.round(c*100))}}}
  for(const n in out)if(!Object.keys(out[n]).length)delete out[n];if(!Object.keys(out).length)throw Error("no bosses");return out}
