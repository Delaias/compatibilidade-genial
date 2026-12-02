const A={
 zuxo:["Zuxo Player","ZX","Aplicativo oficial para este sistema.","https://zuxoplayer.com/","","assets/zuxo.ico"],
 classe:["Classe Play","CP","Aplicativo oficial para este sistema.","https://www.classeplay.com.br/baixar","","assets/classe.png"],
 lotus:["Lótus","LT","Aplicativo oficial para este sistema.","https://lotus.cymru/","","assets/lotus.png"],
 quick:["Quick Player","QP","Disponível na loja do aparelho.","https://www.quickplayer.net/download/","","assets/quick.ico"],
 quickpro:["Quick Pro","Q+","Disponível na loja do aparelho.","https://www.samsung.com/us/tvs/smart-tv/samsung-tv-apps-detail/?appId=3202508040975","",null],
 qplay:["QPlay","Q","Procure pelo nome exato na loja do aparelho.",null,"",null],
 big:["Big Player","BP","Procure pelo nome exato na loja do aparelho.",null,"",null],
 cortex:["Cortex Player","CX","Aplicativo e ativação oficial.","https://cortexplayer.online/","","assets/cortex.png"],
 legacy:["Legacy Genial","LG","APK para Android TV e TV Box.","https://up.geniu.vip/legacy.apk","ntDown 63848 · Downloader 8958707",null],
 xc:["APP XC","XC","APK para Android TV e TV Box.","https://up.geniu.vip/xc.apk","ntDown 61324 · Downloader 449337",null],
 smarters:["Smarters","SM","APK para Android celular, TV ou TV Box.","https://up.geniu.vip/smarters_v3.apk","ntDown 17584 · Downloader 121015",null],
 ibo:["IBO Pro","IB","APK para Android TV e TV Box.","https://up.geniu.vip/ibo.apk","ntDown 72831 · Downloader 1868300",null],
 spro:["Smarters PRO","SP","Versão para equipamentos com controle.","https://up.geniu.vip/smarters_pro.apk","ntDown 62766 · Downloader 118508",null],
 next:["NEXT","NX","Versão para equipamentos com controle.","https://up.geniu.vip/next.apk","ntDown 72354 · Downloader 664483",null],
 tivimate:["TiviMate","TV","Alternativa para Android TV e Google TV.","https://tivimate.com/","",null],
 iptvx:["IPTVX","IX","Alternativa para o ecossistema Apple.","https://iptvx.app/","",null],
 vlc:["VLC","VLC","Player gratuito para computador.","https://www.videolan.org/vlc/","",null],
 kodi:["Kodi","K","Central multimídia gratuita para computador.","https://kodi.tv/download/","",null]
};
const partnerIds=["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe","legacy","xc","smarters","ibo","spro","next"];
const androidPartners=["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next"];
const rokuPartners=["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"];
const confirmedByOption={
 samsung:["quick","quickpro","qplay","big","lotus","classe"],
 lg:["quick","quickpro","qplay","big","lotus","zuxo","cortex"],
 "tcl-google":androidPartners,"philips-google":androidPartners,"philco-google":androidPartners,"hisense-google":androidPartners,"semp-google":androidPartners,"sony-google":androidPartners,"toshiba-google":androidPartners,"android-tv":androidPartners,
 "tcl-roku":rokuPartners,"philips-roku":rokuPartners,"philco-roku":rokuPartners,"aoc-roku":rokuPartners,"semp-roku":rokuPartners,roku:rokuPartners,
 "android-phone":["quick","quickpro","qplay","big","lotus","zuxo","cortex","smarters"],ios:["zuxo"]
};
const downloadOverrides={
 windows:{zuxo:"https://apps.microsoft.com/detail/9nhbl2h0g9fv"},
 mac:{zuxo:"https://apps.apple.com/br/app/zuxo-player/id6782688104?platform=mac"},
 linux:{zuxo:"https://zuxoplayer.com/linux/"}
};
const devices=[["tv","Televisão","Smart TV, Android TV, TV Box, Roku e Fire TV","▰"],["mobile","Celular e tablet","Android, iPhone e iPad","▯"],["computer","Computador","Windows, macOS e Linux","⌨"]];
const options={
 tv:[
  ["samsung","Samsung","Tizen",["quick","quickpro","qplay","big","lotus","classe"]],
  ["lg","LG","webOS",["quick","quickpro","qplay","big","lotus","zuxo","cortex"]],
  ["tcl-google","TCL — Google TV","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["tcl-roku","TCL — Roku TV","Roku TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"]],
  ["philips-google","Philips — Google TV","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["philips-roku","Philips — Roku TV","Roku TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"]],
  ["philco-google","Philco — Google TV","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["philco-roku","Philco — Roku TV","Roku TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"]],
  ["aoc-roku","AOC","Roku TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"]],
  ["hisense-google","Hisense — Google TV","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["semp-google","SEMP — Google TV","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["semp-roku","SEMP — Roku TV","Roku TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"]],
  ["sony-google","Sony","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["toshiba-google","Toshiba — Google TV","Google TV / Android TV",["quick","quickpro","qplay","big","lotus","zuxo","cortex","legacy","xc","smarters","ibo","spro","next","tivimate"]],
  ["roku","Roku Express / Roku TV","Roku OS",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe"]],
  ["other-tv","Outras marcas","Não encontrei minha TV",[]]
 ],
 mobile:[
  ["android-phone","Android","Celular ou tablet Android",["quick","quickpro","qplay","big","lotus","zuxo","cortex","classe","smarters"]],
  ["ios","Apple","iPhone ou iPad",["zuxo","classe","iptvx"]]
 ],
 computer:[
  ["windows","Windows","Windows 10 ou 11",["zuxo","lotus","classe","cortex","vlc","kodi"]],
  ["mac","Apple","macOS",["zuxo","lotus","iptvx","vlc","kodi"]],
  ["linux","Linux","Ubuntu, Mint, Debian, Fedora e similares",["zuxo","lotus","vlc","kodi"]],
  ["web","Navegador","WebPlayer, sem instalar aplicativo",[]]
 ]
};
const base={id:"genial",name:"Genial",provider:"Sigma",partnerApps:partnerIds};
let servers=[base,...JSON.parse(localStorage.getItem("compat-servers")||"[]")];
let favorites=new Set(JSON.parse(localStorage.getItem("compat-favorites")||"[]"));
let state={sid:"genial",device:null,opt:null};
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const current=()=>servers.find(s=>s.id===state.sid)||base,label=s=>s.provider?`${s.name} — ${s.provider}`:s.name;
function serverSelect(){$("#servers").innerHTML=servers.map(s=>`<option value="${esc(s.id)}">${esc(label(s))}</option>`).join("");$("#servers").value=state.sid;$("#active").textContent=label(current())}
function setSteps(n){document.querySelectorAll(".steps button").forEach((b,i)=>{b.classList.toggle("on",i===n);b.classList.toggle("done",i<n);b.disabled=i>n})}
function renderDevices(){setSteps(0);$("#panel").innerHTML=`<div class="head"><p class="over">ETAPA 1 DE 3</p><h2>Onde o cliente vai assistir?</h2><p>Comece pelo tipo de dispositivo.</p></div><div class="grid">${devices.map(d=>`<button class="choice" data-device="${d[0]}"><span class="ico">${d[3]}</span><span><h3>${d[1]}</h3><p>${d[2]}</p></span><em>→</em></button>`).join("")}</div>`}
function renderSystems(){setSteps(1);const isTv=state.device==="tv";$("#panel").innerHTML=`<div class="nav-actions"><button class="back" data-back="devices">← Trocar dispositivo</button></div><div class="head"><p class="over">ETAPA 2 DE 3</p><h2>${isTv?"Qual é a marca da TV?":"Qual é o sistema do aparelho?"}</h2><p>${isTv?"Escolha a marca ou a linha indicada na TV. O sistema correto já está identificado para você.":"O sistema determina quais aplicativos aparecem na loja."}</p></div><div class="systems">${options[state.device].map(o=>`<button class="system" data-opt="${o[0]}"><b class="initial">${o[1].replace(/[^A-Za-zÀ-ÿ]/g,"").slice(0,2).toUpperCase()}</b><span><strong>${o[1]}</strong><small>${o[2]}</small></span>→</button>`).join("")}</div>`}
function appCard(id,isPartner){const a=A[id],fav=favorites.has(id),logo=a[5]?`<img src="${a[5]}" alt="">`:esc(a[1]),url=downloadOverrides[state.opt]?.[id]||a[3];return `<article class="app"><div class="logo">${logo}</div><div><div class="app-name"><h3>${esc(a[0])}</h3><button class="favorite ${fav?"selected":""}" data-favorite="${id}" aria-label="${fav?"Remover dos":"Adicionar aos"} favoritos" title="Favoritar">${fav?"★":"☆"}</button></div><p>${esc(a[2])}</p><div class="badges"><span class="badge ${isPartner?"partner":""}">${isPartner?"Parceiro do Genial":"Alternativa externa"}</span><span class="badge">${url?"Link verificado":"Disponível na loja"}</span></div>${a[4]?`<div class="codes">${esc(a[4])}</div>`:""}</div>${url?`<a class="btn download" href="${url}" target="_blank" rel="noopener">Onde baixar ↗</a>`:`<span class="btn download disabled">Buscar na loja</span>`}</article>`}
function group(title,ids,confirmed=new Set()){return `<section class="group"><div class="group-title"><h2>${title}</h2><span class="count">${ids.length}</span></div><div class="list">${ids.length?ids.map(i=>appCard(i,confirmed.has(i))).join(""):'<div class="empty">Nenhum aplicativo nesta seção.</div>'}</div></section>`}
function renderApps(){setSteps(2);const o=options[state.device].find(x=>x[0]===state.opt),s=current(),all=o[3],confirmed=state.sid==="genial"?new Set(confirmedByOption[state.opt]||[]):new Set(s.partnerApps),fav=all.filter(x=>favorites.has(x)),rest=all.filter(x=>!favorites.has(x)),p=rest.filter(x=>confirmed.has(x)),other=rest.filter(x=>!confirmed.has(x));const web=state.opt==="web"?`<div class="notice">WebPlayer principal: <a href="http://webgeni.net" target="_blank">webgeni.net</a> · Secundário: <a href="http://genial.webplayer.one" target="_blank">genial.webplayer.one</a></div>`:"";const contact=state.opt==="other-tv"?`<div class="compat-alert"><strong>Vamos verificar o modelo da TV.</strong><p>Entre em contato com o atendimento e informe a marca e o modelo do aparelho. Assim você recebe a indicação correta sem correr o risco de instalar um aplicativo incompatível.</p></div>`:"";$("#panel").innerHTML=`<div class="nav-actions"><button class="back" data-back>← Trocar marca</button><button class="restart" data-restart>Recomeçar</button></div><div class="head"><p class="over">ETAPA 3 DE 3 · ${esc(label(s).toUpperCase())}</p><h2>${o[1]}</h2><p>${state.opt==="other-tv"?"A compatibilidade será confirmada pelo atendimento.":`${esc(o[2])} identificado automaticamente. A lista abaixo respeita as compatibilidades informadas pelo servidor.`}</p></div>${web}${contact}${fav.length?group("Seus favoritos",fav,confirmed):""}${all.length?group("Parceiros confirmados pela Genial",p,confirmed):""}${other.length?group("Outros compatíveis",other):""}`}
function saveHistory(){history.pushState({...state},"")}
function goDevices(push=true){state.device=null;state.opt=null;if(push)saveHistory();renderDevices()}
function goSystems(push=true){state.opt=null;if(push)saveHistory();renderSystems()}
$("#panel").onclick=e=>{const fav=e.target.closest("[data-favorite]");if(fav){const id=fav.dataset.favorite;favorites.has(id)?favorites.delete(id):favorites.add(id);localStorage.setItem("compat-favorites",JSON.stringify([...favorites]));renderApps();return}if(e.target.closest("[data-back]")){history.back();return}if(e.target.closest("[data-restart]")){goDevices();return}const d=e.target.closest("[data-device]");if(d){state.device=d.dataset.device;state.opt=null;saveHistory();renderSystems();return}const o=e.target.closest("[data-opt]");if(o){state.opt=o.dataset.opt;saveHistory();renderApps()}};
document.querySelectorAll("[data-go]").forEach((b,i)=>b.onclick=()=>i===0?goDevices():i===1?goSystems():renderApps());
$("#servers").onchange=e=>{state.sid=e.target.value;serverSelect();if(state.opt)renderApps()};
$("#add").onclick=()=>$("#dialog").showModal();$("#close").onclick=$("#cancel").onclick=()=>$("#dialog").close();
$("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),s={id:String(Date.now()),name:f.get("name").trim(),provider:f.get("provider").trim(),partnerApps:[]};servers.push(s);localStorage.setItem("compat-servers",JSON.stringify(servers.slice(1)));state.sid=s.id;serverSelect();$("#dialog").close();$("#toast").textContent="Servidor adicionado.";$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2200)};
window.onpopstate=e=>{state=e.state||{sid:state.sid,device:null,opt:null};serverSelect();state.opt?renderApps():state.device?renderSystems():renderDevices()};
serverSelect();history.replaceState({...state},"");renderDevices();

