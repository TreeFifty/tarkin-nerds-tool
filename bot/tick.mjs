// The Tarkin Nerds Tool bot in Discord. GitHub starts this every 10 minutes: it looks what's new, posts it, and remembers what it posted. Made by TreeFifty.
// It needs one secret, DISCORD_BOT_TOKEN. Without it, it only gets the data.
import {readFileSync,writeFileSync,existsSync,appendFileSync} from "node:fs";
import {prices,ammo,bosses} from "./data.mjs";
const E=process.env,dir=process.argv[2]||"d",REPO="TreeFifty/tarkin-nerds-tool",API=E.TKN_DISCORD||"https://discord.com/api/v10",GH=E.TKN_GITHUB||"https://api.github.com",STEAM=E.TKN_STEAM||"https://api.steampowered.com",TARKOV=E.TKN_DATA||"https://json.tarkov.dev/",LOGO="https://raw.githubusercontent.com/"+REPO+"/main/logo.png";
const now=E.TKN_NOW?+E.TKN_NOW:Date.now(),wait=ms=>new Promise(r=>setTimeout(r,E.TKN_FAST?5:ms)),token=(E.DISCORD_BOT_TOKEN||"").trim();
let S={};try{S=JSON.parse(readFileSync(dir+"/state.json","utf8"))}catch(e){}
const before=JSON.stringify(S);S.err=S.err||{};S.ch=S.ch||{};let push=!existsSync(dir+"/state.json");
const safe=e=>{let t=String(e&&e.message||e).slice(0,300);if(token)t=t.split(token).join("***");return t};
async function part(name,f){try{await f();delete S.err[name]}catch(e){const t=safe(e);console.log(name+": "+t);if(!S.err[name]||S.err[name].t!==t)S.err[name]={t,at:new Date(now).toISOString()}}}
async function get(u,h={}){const r=await fetch(u,{headers:{"User-Agent":"TarkinNerdsTool (https://github.com/"+REPO+")",...h},signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error(u.split("?")[0]+" said "+r.status);return r}
const gh=async p=>(await get(GH+p,{Accept:"application/vnd.github+json",...(E.GH_TOKEN?{Authorization:"Bearer "+E.GH_TOKEN}:{})})).json();
async function dc(m,p,b){for(let n=0;n<6;n++){const r=await fetch(API+p,{method:m,headers:{Authorization:"Bot "+token,"Content-Type":"application/json","User-Agent":"DiscordBot (https://github.com/"+REPO+", 1)"},body:b?JSON.stringify(b):undefined,signal:AbortSignal.timeout(30000)}),t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}
  if(r.status===429){await wait(((j&&j.retry_after)||2)*1000+200);continue}if(r.status>=500&&n<3){await wait(2000);continue}if(!r.ok)throw Error("Discord "+m+" "+p.replace(/\d{15,}/g,"…")+" said "+r.status+" "+(j&&j.message||""));return j}throw Error("Discord stayed busy")}
const cut=(s,n)=>{s=String(s||"").trim();return s.length>n?s.slice(0,n-1).trimEnd()+"…":s},noping={allowed_mentions:{parse:[]}};
const post=async(ch,b)=>{if(!ch)throw Error("the channel is gone");const m=await dc("POST","/channels/"+ch+"/messages",{...b,...noping});push=true;return m.id};
const card=(title,description,color,more={})=>({embeds:[{title:cut(title,250),description:cut(description,4000),color,...more}]});
const RED=0xd9534f,GREEN=0x3fa45b,GOLD=0xf0b440,BLUE=0x4a90ff;

// ---- what it reads: the servers, the official posts on Steam, the bosses
const GAME=/^(authentication|launcher|group lobby|trading|matchmaking|friends and msg|inventory operations|global)$/i,WORD={1:"being updated",2:"unstable",3:"down"};
const look=async()=>{const d=(await(await get(TARKOV+"status")).json()).data||{},L=(d.currentStatuses||[]).filter(s=>s&&+s.status>0&&GAME.test(s.name||"")),named=L.filter(s=>!/^global$/i.test(s.name));return{bad:(named.length?named:L).map(s=>({n:/^global$/i.test(s.name)?"Game servers":s.name,w:WORD[s.status]||String(s.statusCode||"having trouble").toLowerCase()})),msgs:(d.messages||[]).filter(m=>m&&m.content).map(m=>({t:Date.parse(m.time)||0,c:m.content,over:!!m.solveTime}))}};
async function patches(){const N=((await(await get(STEAM+"/ISteamNews/GetNewsForApp/v2/?appid=3932890&count=15&maxlength=400&feeds=steam_community_announcements")).json()).appnews||{}).newsitems||[];return N.filter(n=>(n.tags||[]).includes("patchnotes")||/\bpatch|\bupdate|hot-?fix|maintenance|\bwipe|\d+\.\d+\.\d+/i.test(n.title)).sort((a,b)=>a.date-b.date);}
function bossText(B){const P=S.boss||{},one=(m,w,[a,b])=>{const o=P[m]&&P[m][w];return w+" "+(a===b?a+"%":a?b?a+"% (PvE "+b+"%)":a+"% (not in PvE)":b+"% (only PvE)")+(S.boss&&!o?" 🆕":o&&o[0]!==a?" (was "+o[0]+"%)":"")};return Object.keys(B).sort().map(m=>"**"+m+"**\n"+Object.entries(B[m]).sort((a,b)=>Math.max(...b[1])-Math.max(...a[1])).map(([w,v])=>one(m,w,v)).join(", ")).join("\n");}

// ---- the data the commands answer with
const old=(k,ms)=>now-(S[k]||0)>ms;
if(old("prices",25*6e4))await part("prices",async()=>{const n=await prices(dir);S.prices=now;S.items=n;push=true});
if(old("ammo",3*36e5))await part("ammo",async()=>{await ammo(dir);S.ammo=now;push=true});

if(token){
  // ---- where to post: the server with a patch-notes channel. Found once by name, then known by id, so renaming a channel is fine
  await part("channels",async()=>{let g=S.guild;if(!g){for(const q of await dc("GET","/users/@me/guilds")){const C=await dc("GET","/guilds/"+q.id+"/channels");if(C.some(c=>/patch-?notes/.test(c.name))){g=q.id;break}}if(!g)throw Error("the bot isn't in a server with a patch-notes channel");S.guild=g}
    const C=await dc("GET","/guilds/"+g+"/channels"),has=id=>C.some(c=>c.id===id),find=re=>(C.find(c=>(c.type===0||c.type===5)&&re.test(c.name))||{}).id;
    for(const[k,re]of[["notes",/patch-?notes/],["told",/announcements/],["staff",/staff-?chat/],["news",/tarkov-?news/]])if(!S.ch[k]){const id=find(re);if(id)S.ch[k]=id}else if(!has(S.ch[k]))S.ch[k]="gone";
    if(!S.ch.news){const p=C.find(c=>c.id===S.ch.notes),made=await dc("POST","/guilds/"+g+"/channels",{name:"tarkov-news",type:p.type,topic:"Server status, game patches and boss chances. Posted by the bot",parent_id:p.parent_id,position:(p.position||0)+1,permission_overwrites:(p.permission_overwrites||[]).map(({id,type,allow,deny})=>({id,type,allow,deny}))});S.ch.news=made.id;push=true}});
  const at=k=>S.ch[k]&&S.ch[k]!=="gone"?S.ch[k]:null;

  // ---- are the Tarkov servers up?
  if(at("news"))await part("status",async()=>{let q=await look();if(q.bad.length&&!S.down){await wait(40000);q=await look()}
    const lines=q.bad.map(b=>"**"+b.n+"** is "+b.w).join("\n"),fresh=q.msgs.filter(m=>m.t>(S.msgT??now)&&!m.over).sort((a,b)=>b.t-a.t)[0];S.msgT=Math.max(S.msgT||now,...q.msgs.map(m=>m.t));const said=fresh?"\n\n> "+cut(fresh.c,600).replace(/\n+/g,"\n> "):"";
    if(q.bad.length){const b=card("Tarkov has server trouble",lines+said+"\n\nI'll post here when it's over. [Official status](https://status.escapefromtarkov.com)",RED);if(!S.down)S.down={at:now,key:lines,id:await post(at("news"),b)};else if(S.down.key!==lines||said){S.down.key=lines;await dc("PATCH","/channels/"+at("news")+"/messages/"+S.down.id,{...b,...noping}).catch(()=>{})}}
    else if(S.down){const m=Math.max(1,Math.round((now-S.down.at)/6e4)),h=Math.floor(m/60);await post(at("news"),card("The Tarkov servers are back","Everything is green again after about "+(h?h+" h ":"")+(m%60||!h?m%60+" min":"").trim()+".",GREEN));delete S.down}
    else if(said)await post(at("news"),card("News from the Tarkov servers",said.trim(),GOLD))});

  // ---- a new patch of the game: the official posts on Steam
  if(at("news"))await part("news",async()=>{const L=await patches();if(!L.length)return;
    const from=S.news??now/1000-7*86400,T=L.filter(n=>n.date>from).slice(S.news===undefined?-1:-3);for(const n of T)await post(at("news"),{content:"**New from Battlestate: "+cut(n.title,200)+"**\n"+(n.gid?"https://store.steampowered.com/news/app/3932890/view/"+encodeURIComponent(n.gid):String(n.url).replace(/^http:/,"https:").replace(/\s/g,"%20"))});S.news=Math.max(S.news||0,...L.map(n=>n.date))});

  // ---- which boss is where: every Friday at noon in New York, and once at the start
  if(at("news"))await part("bosses",async()=>{const d=new Date(now),week=Math.floor((now/864e5-1)/7);if(S.bossWeek!==undefined&&(S.bossWeek===week||d.getUTCDay()<5&&d.getUTCDay()>0||d.getUTCDay()===5&&d.getUTCHours()<17))return;
    const B=await bosses(),text=bossText(B);await post(at("news"),card("Boss chances this week",text,GOLD,{footer:{text:"Numbers from tarkov.dev"}}));S.bossWeek=week;S.boss=B});

  // ---- patch notes of the app. Waits until the update has reached everyone, and keeps quiet when somebody posted them already
  if(at("notes"))await part("notes",async()=>{const C=(await gh("/repos/"+REPO+"/commits?path=updates/update.json&per_page=1"))[0],when=Date.parse(C.commit.committer.date),text=readFileSync("updates/patch-notes.md","utf8").trim(),v=(/\d+\.\d+\.\d+/.exec(text)||[])[0],live=JSON.parse(JSON.parse(readFileSync("updates/update.json","utf8")).data).v;if(!v||v!==live||S.notes===v)return;if(now-when<9*6e4){if(E.GITHUB_EVENT_NAME!=="push")return;await wait(9*6e4-(now-when)+5000)}
    const L=await dc("GET","/channels/"+at("notes")+"/messages?limit=5"),last=Math.max(0,...L.map(m=>Date.parse(m.timestamp)));if(last<when){const P=[""];for(const l of text.split("\n")){if(P[P.length-1].length+l.length>1900)P.push("");P[P.length-1]+=l.slice(0,1900)+"\n"}for(const p of P){const id=await post(at("notes"),{content:p.trim()});await dc("POST","/channels/"+at("notes")+"/messages/"+id+"/crosspost").catch(()=>{})}}S.notes=v;push=true});

  // ---- somebody reported something on GitHub
  if(at("staff"))await part("issues",async()=>{const L=(await gh("/repos/"+REPO+"/issues?state=open&sort=created&direction=desc&per_page=10")).filter(i=>!i.pull_request),top=Math.max(0,...L.map(i=>i.number));if(S.issue===undefined){S.issue=top;return}
    for(const i of L.filter(i=>i.number>S.issue).reverse())await post(at("staff"),card("New on GitHub: "+i.title,cut(i.body||"No text.",900)+"\n\n[Open it on GitHub]("+i.html_url+")",BLUE,{footer:{text:"From "+i.user.login}}));S.issue=Math.max(S.issue,top)});

  // ---- milestones: downloads of the installer, and people in the server
  const STEPS=[10,25,50,100,250,500,1000,2500,5000,10000,25000,50000,100000],step=n=>STEPS.filter(s=>s<=n).pop()||0;
  if(at("told"))await part("milestones",async()=>{const R=await gh("/repos/"+REPO+"/releases?per_page=100"),d=R.flatMap(r=>r.assets||[]).filter(a=>/\.exe$/i.test(a.name)).reduce((n,a)=>n+a.download_count,0),g=await dc("GET","/guilds/"+S.guild+"?with_counts=true"),m=g.approximate_member_count||0;
    for(const[k,n,t,s]of[["dl",d,c=>c.toLocaleString("en-US")+" downloads!","Tarkin Nerds Tool has been downloaded "],["mem",m,c=>"We're "+c.toLocaleString("en-US")+" people now!","This server has "]]){const q=step(n);if(S[k]!==undefined&&q>S[k])await post(at("told"),card("🎉 "+t(q),k==="dl"?s+n.toLocaleString("en-US")+" times. Thank you!":s+n.toLocaleString("en-US")+" members. Thanks for being here!",GOLD));S[k]=Math.max(S[k]||0,q)}S.dlNow=d});
  delete S.preview;
}else{console.log("DISCORD_BOT_TOKEN isn't set yet, so nothing is posted.");
  // so it can be checked before it goes live: what it would say
  if(!S.preview||old("seen",864e5))await part("preview",async()=>{S.preview={status:await look(),patches:(await patches()).slice(-5).map(n=>[n.title,n.date,n.url]),bosses:bossText(await bosses())};S.seen=now})}
S.token=!!token;if(JSON.stringify(S)!==before)push=true;writeFileSync(dir+"/state.json",JSON.stringify(S,null,1));if(E.GITHUB_OUTPUT)appendFileSync(E.GITHUB_OUTPUT,"push="+push+"\n");
