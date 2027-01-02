// Puts the commands (worker.js) at Cloudflare and tells Discord about them. GitHub runs this by itself whenever they change. Made by TreeFifty.
// Needs two secrets: DISCORD_BOT_TOKEN and CLOUDFLARE_API_TOKEN. What happened is written to deploy.json, without the secrets.
import {readFileSync,writeFileSync} from "node:fs";
import {COMMANDS} from "./commands.mjs";
const E=process.env,D=(E.DISCORD_BOT_TOKEN||"").trim(),C=(E.CLOUDFLARE_API_TOKEN||"").trim(),out=process.argv[2]||"deploy.json",API=E.TKN_DISCORD||"https://discord.com/api/v10",CF=E.TKN_CF||"https://api.cloudflare.com/client/v4",NAME="tarkin-nerds-bot",here=new URL("./worker.js",import.meta.url),wait=ms=>new Promise(r=>setTimeout(r,E.TKN_FAST?5:ms));
const clean=t=>{t=String(t);for(const s of[D,C])if(s)t=t.split(s).join("***");return t.slice(0,500)},done=(o)=>{writeFileSync(out,JSON.stringify({at:new Date().toISOString(),...o},null,1));console.log(JSON.stringify(o))};
async function dc(m,p,b){for(let n=0;n<5;n++){const r=await fetch(API+p,{method:m,headers:{Authorization:"Bot "+D,"Content-Type":"application/json","User-Agent":"DiscordBot (https://github.com/TreeFifty/tarkin-nerds-tool, 1)"},body:b?JSON.stringify(b):undefined}),j=await r.json().catch(()=>null);if(r.status===429){await wait(((j&&j.retry_after)||2)*1000);continue}if(!r.ok)throw Error("Discord "+m+" "+p.replace(/\d{15,}/g,"…")+" said "+r.status+" "+JSON.stringify(j&&(j.errors||j.message)||""));return j}throw Error("Discord stayed busy")}
async function cf(m,p,b,soft){const form=b instanceof FormData,r=await fetch(CF+p,{method:m,headers:{Authorization:"Bearer "+C,...(b&&!form?{"Content-Type":"application/json"}:{})},body:b?form?b:JSON.stringify(b):undefined}),j=await r.json().catch(()=>({}));if(!r.ok||j.success===false){if(soft)return null;throw Error("Cloudflare "+m+" "+p.replace(/[0-9a-f]{32}/g,"…")+" said "+r.status+" "+(j.errors||[]).map(e=>e.code+" "+e.message).join("; "))}return j.result}
let step="start";try{
 if(!D||!C){done({ok:false,why:"waiting for "+[!D&&"DISCORD_BOT_TOKEN",!C&&"CLOUDFLARE_API_TOKEN"].filter(Boolean).join(" and ")});process.exit(0)}
 step="discord app";const app=await dc("GET","/applications/@me");
 step="cloudflare account";const acc=(await cf("GET","/accounts?per_page=5"))[0];if(!acc)throw Error("the Cloudflare token sees no account");const A="/accounts/"+acc.id+"/workers";
 step="cloudflare address";let sub=((await cf("GET",A+"/subdomain",null,true))||{}).subdomain;if(!sub){sub="tarkin-nerds-"+Math.random().toString(36).slice(2,7);sub=((await cf("PUT",A+"/subdomain",{subdomain:sub}))||{}).subdomain||sub}
 step="upload";const f=new FormData();f.append("metadata",new Blob([JSON.stringify({main_module:"worker.js",compatibility_date:"2026-06-01",bindings:[{type:"plain_text",name:"PUBLIC_KEY",text:app.verify_key}]})],{type:"application/json"}));f.append("worker.js",new Blob([readFileSync(here)],{type:"application/javascript+module"}),"worker.js");await cf("PUT",A+"/scripts/"+NAME,f);
 step="switch on";await cf("POST",A+"/scripts/"+NAME+"/subdomain",{enabled:true,previews_enabled:false});const url=E.TKN_URL||"https://"+NAME+"."+sub+".workers.dev";
 step="wait for it";let up=false;for(let n=0;n<60&&!up;n++){try{up=/Made by TreeFifty/.test(await(await fetch(url)).text())}catch(e){}if(!up)await wait(5000)}if(!up)throw Error(url+" doesn't answer yet. Run this again in a few minutes");
 step="commands";const G=await dc("GET","/users/@me/guilds");for(const g of G)await dc("PUT","/applications/"+app.id+"/guilds/"+g.id+"/commands",COMMANDS);
 step="connect";let err="";for(let n=0;n<4;n++){try{await dc("PATCH","/applications/@me",{interactions_endpoint_url:url});err="";break}catch(e){err=e;await wait(15000)}}if(err)throw err;
 done({ok:true,url,servers:G.length});
}catch(e){done({ok:false,step,why:clean(e&&e.message||e)});process.exitCode=1}
