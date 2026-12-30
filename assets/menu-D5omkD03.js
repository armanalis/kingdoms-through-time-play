const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./icons-DS9QQg0z.js","./models-5ingohPx.js","./src-Biel8ik-.js","./tech-tree-BGBoWnca.js","./html-Bqv-zxzM.js","./game-yGfdPhzL.js","./main-sDJvSoVY.js","./main-CaYFy1dF.css","./src-DoZOc5cC.js","./terrain-CiuMsE2I.js","./overlays-DdgbKxV9.js"])))=>i.map(i=>d[i]);
import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,u as s}from"./src-Biel8ik-.js";import{C as c,D as l,E as u,S as d,_ as f,a as p,b as m,c as h,d as g,f as _,g as v,h as y,i as b,k as ee,l as x,m as S,n as te,o as ne,p as re,r as C,s as ie,t as w,u as T,v as E,w as D,x as O,y as k}from"./main-sDJvSoVY.js";import{g as A,i as ae,n as j}from"./src-DoZOc5cC.js";import{n as M,t as N}from"./html-Bqv-zxzM.js";import{a as P,c as oe,d as se,l as ce,o as le,t as ue,u as de}from"./overlays-DdgbKxV9.js";function fe(){return[`5173`,`5199`,`4173`].includes(location.port)?`ws://${location.hostname}:8080/ws`:`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/ws`}var pe=class e{ws;handlers=new Map;unheard=[];onClose=()=>{};constructor(e){this.ws=e,e.addEventListener(`message`,e=>{let t;try{t=JSON.parse(String(e.data))}catch{return}let n=this.handlers.get(t.t);n?n(t):this.unheard.length<5e3&&this.unheard.push(t)}),e.addEventListener(`close`,()=>this.onClose())}static connect(t){return new Promise((n,r)=>{let i;try{i=new WebSocket(t)}catch(e){return r(e)}let a=()=>{r(Error(`Can't reach the server at ${t}`)),i.close()},o=setTimeout(a,5e3);i.addEventListener(`open`,()=>{clearTimeout(o),n(new e(i))},{once:!0}),i.addEventListener(`error`,a,{once:!0}),i.addEventListener(`close`,a,{once:!0})})}on(e,t){this.handlers.set(e,t);let n=this.unheard.filter(t=>t.t===e);if(n.length!==0){this.unheard.splice(0,this.unheard.length,...this.unheard.filter(t=>t.t!==e));for(let e of n)t(e)}}send(e){this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}close(){this.ws.close()}},F=e=>e.reduce((e,t)=>e+(a.find(e=>e.id===t)?.points??0),0),I=[{size:96,name:`Small (96)`},{size:128,name:`Medium (128)`},{size:192,name:`Large (192)`},{size:256,name:`Huge (256)`}],L=[{value:`easy`,name:`Computer: Easy`},{value:`medium`,name:`Computer: Medium`},{value:`hard`,name:`Computer: Hard`},{value:``,name:`Does nothing`}],R=[{value:null,name:`Standard`},{value:500,name:`Medium (500 each)`},{value:1e3,name:`High (1000 each)`},{value:5e3,name:`Very high (5000 each)`}],z=(e,t)=>e.map(e=>`<option value="${e.value}"${String(e.value)===String(t)?` selected`:``}>${M(e.name)}</option>`).join(``);function B(e,t){return _(e,t).map(t=>`<option value="${t.value}"${t.value===e?` selected`:``}${t.disabled?` disabled`:``} style="color:${N(p[t.value])}">${M(t.name)}</option>`).join(``)}function V(e){return`<span class="swatch" style="background:${N(p[e]??16777215)}" aria-hidden="true"></span>`}function H(e,t){let n=x(e,t);return z(h(t,n),n)}function U(){return`<fieldset class="nations-guide"><legend>What the nations do</legend><dl class="nations">${n.map(e=>`<dt>${M(e.name)}</dt><dd>${M(e.summary)}</dd>`).join(``)}</dl></fieldset>`}function me(){let e=document.getElementById(`menu`);e.hidden=!1;let t=new URLSearchParams(location.search);if(t.has(`rejoin`))return void Z(e);let n=t.get(`skirmish`);n===null?W(e):K(e,`custom:${n}`)}function W(t){t.innerHTML=`
    <div class="screen menu-home">
      <div class="hills" aria-hidden="true"></div>
      <header class="mast">
        <h1 class="logo">Kingdoms <br>Through Time</h1>
        <p class="tagline">Lead your people from the Stone Age to the Nano Age.</p>
      </header>
      <nav class="stack">
        <div class="menu-play">
          ${P()?``:`<button data-go="tutorial">Tutorial: learn to play</button>`}
          <button data-go="campaign">Campaign</button>
          <button data-go="skirmish">Skirmish</button>
          <button data-go="multiplayer">Multiplayer</button>
        </div>
        <div class="menu-more">
          <button data-go="load">Load game</button>
          <button data-go="replays">Replays</button>
          <button data-go="civ">Civ Builder</button>
          <button data-go="techtree">Tech tree</button>
          <button data-go="editor">Map Editor</button>
          <button data-go="options">Options</button>
          <button data-go="credits">Credits</button>
          ${P()?`<button data-go="tutorial">Tutorial</button>`:``}
        </div>
      </nav>
      <ol class="ages">${e.map(e=>`<li>${M(e.name.replace(/ Age$/,``))}</li>`).join(``)}</ol>
    </div>`,w(async()=>{let{iconOf:e}=await import(`./icons-DS9QQg0z.js`).then(e=>e.n);return{iconOf:e}},__vite__mapDeps([0,1,2]),import.meta.url).then(({iconOf:n})=>{t.querySelectorAll(`.ages li`).forEach((t,r)=>{let i=n(`town_center`,p[0],se(e[r].order));i&&t.insertAdjacentHTML(`afterbegin`,`<img src="${i}" alt="">`)})}),t.querySelector(`nav`).addEventListener(`click`,e=>{let n=e.target.closest(`[data-go]`)?.getAttribute(`data-go`);n===`tutorial`&&(l(le(localStorage.getItem(`oe-name`)||`You`)),location.assign(`${location.pathname}?play`)),n===`campaign`&&ge(t),n===`skirmish`&&K(t),n===`multiplayer`&&q(t),n===`load`&&$(t,`save`),n===`replays`&&$(t,`replay`),n===`civ`&&_e(t),n===`techtree`&&he(t),n===`editor`&&location.assign(`${location.pathname}?editor`),n===`options`&&ve(t),n===`credits`&&ye(t)})}function he(e){w(async()=>{let{renderTechTree:e}=await import(`./tech-tree-BGBoWnca.js`);return{renderTechTree:e}},__vite__mapDeps([3,2,4]),import.meta.url).then(({renderTechTree:t})=>{e.innerHTML=``;let n=document.createElement(`div`);n.className=`screen`,e.append(n),t(n,`english`,()=>W(e))})}function G(e){return setTimeout(()=>e.querySelector(`[data-back]`)?.addEventListener(`click`,()=>W(e))),`<button class="back" data-back>← Back</button>`}function ge(e){let t=ce();e.innerHTML=`
    <div class="screen">
      ${G(e)}
      <h1>Campaign</h1>
      <p class="hint">Set games with their own goals. Win one to mark it done.</p>
      <ol class="missions">${r.map(e=>`<li class="mission">
            <h2>${M(e.name)}${t.includes(e.id)?` <span class="ready-yes">✓ done</span>`:``}</h2>
            <p>${M(e.intro)}</p>
            <ul>${e.objectives.map(t=>`<li>${M(de(t,e.enemies.map(e=>e.name)))}</li>`).join(``)}</ul>
            <button class="primary" data-mission="${M(e.id)}">Play ${M(e.name.replace(/^\d+\.\s*/,``))}</button>
          </li>`).join(``)}</ol>
    </div>`,e.querySelector(`.missions`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-mission]`)?.dataset.mission,n=r.find(e=>e.id===t);n&&(l(oe(n,localStorage.getItem(`oe-name`)||`You`)),location.assign(`${location.pathname}?play`))})}function K(n,r){let a=re(),u=k();r&&u.some(e=>`custom:${e.name}`===r)&&(a.mapType=r),a.players.forEach((e,n)=>{e.civ.length===0&&(e.civ=t(n),e.nation=o(n))}),a.seed=Math.floor(Math.random()*1e6);let p=m(),h=()=>{let r=e.map(e=>({value:e.id,name:e.name}));n.innerHTML=`
      <div class="screen">
        ${G(n)}
        <h1>Skirmish</h1>

        <form class="setup">
          <div class="setup-cols">
            <fieldset><legend>Map</legend>
              <label>Type <select name="mapType">${z([...i.map(e=>({value:e.id,name:e.name})),...u.map(e=>({value:`custom:${e.name}`,name:`My map: ${e.name} (${e.starts.length} players)`}))],a.mapType)}</select></label>
              <label>Size <select name="mapSize">${z(I.map(e=>({value:e.size,name:e.name})),a.mapSize)}</select></label>
              <label>Seed <span class="pair"><input name="seed" type="number" value="${a.seed}"><button type="button" data-do="reseed" title="New random map">🎲</button></span></label>
              <label><input type="checkbox" name="revealMap"${a.revealMap?` checked`:``}> Reveal map (no fog of war)</label>
            </fieldset>
            <fieldset><legend>Rules</legend>
              <p class="presets" role="group" aria-label="Game length">
                ${C.map(e=>{let t=f(a)===e.id;return`<button type="button" data-length="${e.id}" aria-pressed="${t}" title="${M(e.hint)}">${M(e.name)}</button>`}).join(` `)}
              </p>
              <p class="hint length-hint">${M(C.find(e=>e.id===f(a))?.hint??`Custom ages / time limit`)}</p>
              <label>Starting resources <select name="startResources">${z(R.map(e=>({value:e.value??``,name:e.name})),a.startResources??``)}</select></label>
              <label>Start epoch <select name="startEpoch">${z(r,a.startEpoch)}</select></label>
              <label>End epoch <select name="endEpoch">${z(r,a.endEpoch)}</select></label>
              <label>Game speed <select name="speed">${z([.5,1,1.5,2,3].map(e=>({value:e,name:`×${e}`})),a.speed)}</select></label>
              <label>Time limit <select name="timeLimitMinutes">${z([0,15,20,30,40,60,90].map(e=>({value:e,name:e?`${e} minutes (highest score wins)`:`None`})),a.timeLimitMinutes)}</select></label>
              <label><input type="checkbox" name="wonder"${a.wonder?` checked`:``}> Wonder victory (a finished Wonder standing ${s.wonderSeconds/60} min wins)</label>
              <label><input type="checkbox" name="capturePoints"${a.capturePoints?` checked`:``}> Capture points (flags on the map pay gold and score)</label>
            </fieldset>
          </div>
          <fieldset class="players"><legend>Players</legend>
            <p class="presets" role="group" aria-label="Match presets">
              ${b.map(e=>`<button type="button" data-preset="${e.id}">${M(e.name)}</button>`).join(` `)}
            </p>
            <table class="skirmish-table">
              <colgroup><col class="col-name"><col class="col-who"><col class="col-civ"><col class="col-color"><col class="col-team"><col class="col-act"></colgroup>
              <tr><th>Name</th><th>Player</th><th>Nation</th><th>Color</th><th>Team</th><th></th></tr>
              ${a.players.map((e,t)=>`<tr data-player="${t}">
                    <td><input name="name" value="${M(e.name)}" maxlength="20"></td>
                    <td>${t===0?`You`:`<select name="ai">${z(L,e.ai??``)}</select>`}</td>
                    <td><select name="civ">${H(e.civ,p)}</select></td>
                    <td><span class="color-pick">${V(e.color)}<select name="color">${B(e.color,a.players.map(e=>e.color))}</select></span></td>
                    <td><select name="team">${z([1,2,3,4].map(e=>({value:e-1,name:`Team ${e}`})),e.team)}</select></td>
                    <td>${t>1?`<button type="button" data-do="remove" data-i="${t}" aria-label="Remove player ${t+1}">✕</button>`:``}</td>
                  </tr>`).join(``)}
            </table>
            ${a.players.length<4?`<button type="button" data-do="add">+ Add computer player</button>`:``}
          </fieldset>
          ${U()}
          <p class="error" hidden aria-live="polite"></p>
          <div class="form-actions"><button type="submit" class="primary">Start game</button></div>
        </form>
      </div>`;let c=n.querySelector(`form`);c.addEventListener(`change`,e=>{g(),e.target.getAttribute(`name`)===`color`&&h()}),c.addEventListener(`click`,e=>{let n=e.target.closest(`[data-do], [data-preset], [data-length]`);if(!n)return;g();let r=n.dataset.preset;r&&ie(a,r);let i=n.dataset.length;i&&ne(a,i),n.dataset.do===`reseed`&&(a.seed=Math.floor(Math.random()*1e6)),n.dataset.do===`add`&&a.players.length<4&&a.players.push({name:`Computer ${a.players.length}`,color:v(a.players.map(e=>e.color)),team:a.players.length,civ:t(a.players.length),nation:o(a.players.length),ai:`medium`}),n.dataset.do===`remove`&&a.players.splice(Number(n.dataset.i),1),h()}),c.addEventListener(`submit`,t=>{t.preventDefault(),g();let n=c.querySelector(`.error`),r=new Set(a.players.map(e=>e.team)).size<2?`Put at least two different teams in the game.`:a.customMap&&j(a.customMap,a.players.length)?`“${a.customMap.name}”: ${j(a.customMap,a.players.length)}.`:e.find(e=>e.id===a.startEpoch).order>e.find(e=>e.id===a.endEpoch).order?`The start epoch must not be after the end epoch.`:``;n.textContent=r,n.hidden=!r,!r&&(l(a),location.assign(`${location.pathname}?play`))})};function g(){let e=n.querySelector(`form`),t=t=>e.elements.namedItem(t).value,r=t=>e.elements.namedItem(t).checked;a.mapType=t(`mapType`),a.customMap=u.find(e=>`custom:${e.name}`===a.mapType),a.customMap||delete a.customMap,a.mapSize=Number(t(`mapSize`)),a.seed=Math.floor(Number(t(`seed`)))||0,a.revealMap=r(`revealMap`),a.startResources=t(`startResources`)===``?null:Number(t(`startResources`)),a.startEpoch=t(`startEpoch`),a.endEpoch=t(`endEpoch`),a.speed=Number(t(`speed`)),a.wonder=r(`wonder`),a.capturePoints=r(`capturePoints`),a.timeLimitMinutes=Number(t(`timeLimitMinutes`)),e.querySelectorAll(`[data-player]`).forEach(e=>{let t=a.players[Number(e.dataset.player)],n=t=>e.querySelector(`[name=${t}]`).value,r=Number(e.dataset.player);t.name=n(`name`).trim()||`Player ${r+1}`;let i=n(`civ`);if(t.civ=T(i,p,t.civ),t.nation=d(i),t.color=c(t.color,Number(n(`color`)),a.players.filter((e,t)=>t!==r).map(e=>e.color)),t.team=Number(n(`team`)),Number(e.dataset.player)>0){let e=n(`ai`);t.ai=e===`easy`||e===`medium`||e===`hard`?e:null}})}h()}function _e(e){let t=[],n=``,r=()=>{let i=F(t),o=m();e.innerHTML=`
      <div class="screen">
        ${G(e)}
        <h1>Civ Builder</h1>
        <p>Spend up to <b>${s.civPoints}</b> points on bonuses. Points used: <b class="points">${i} / ${s.civPoints}</b></p>
        <div class="bonuses">
          ${a.map(e=>{let n=t.includes(e.id),r=!n&&i+e.points>s.civPoints;return`<label class="bonus${n?` on`:``}"><input type="checkbox" value="${e.id}"${n?` checked`:``}${r?` disabled`:``}>
                <b>${M(e.name)}</b> <span class="cost">${e.points} pt${e.points>1?`s`:``}</span><br><span class="hint">${M(e.description)}</span></label>`}).join(``)}
        </div>
        <p class="civ-save"><label>Civ name <input name="civName" value="${M(n)}" maxlength="24" placeholder="e.g. River Folk"></label>
        <button data-do="save" class="primary"${t.length&&n.trim()?``:` disabled`}>Save civ</button></p>
        <h2>Saved civs</h2>
        ${o.length?`<ul class="saved">${o.map((e,t)=>`<li><b>${M(e.name)}</b>: ${e.bonuses.map(e=>a.find(t=>t.id===e)?.name??e).join(`, `)} <button data-do="delete" data-i="${t}" aria-label="Delete ${M(e.name)}">✕</button></li>`).join(``)}</ul>`:`<p class="hint">None yet.</p>`}
      </div>`,e.querySelector(`.bonuses`).addEventListener(`change`,e=>{let n=e.target;t=n.checked?ae([...t,n.value]):t.filter(e=>e!==n.value),r()});let c=e.querySelector(`[name=civName]`);c.addEventListener(`input`,()=>{n=c.value,e.querySelector(`[data-do=save]`).disabled=!(t.length&&n.trim())}),e.querySelector(`.screen`).addEventListener(`click`,e=>{let i=e.target.closest(`[data-do]`);if(i?.dataset.do===`save`){let e=[...o.filter(e=>e.name!==n.trim()),{name:n.trim(),bonuses:t}];u(e),t=[],n=``,r()}i?.dataset.do===`delete`&&(o.splice(Number(i.dataset.i),1),u(o),r())})};r()}function ve(e){e.innerHTML=`<div class="screen">${G(e)}<h1>Options</h1><div class="options"></div></div>`,ue(e.querySelector(`.options`),O(),()=>{})}function ye(e){e.innerHTML=`
    <div class="screen prose">
      ${G(e)}
      <h1>Credits</h1>
      <p>Kingdoms Through Time is a free, non-commercial hobby game. All game content (names, numbers, text) is original.</p>
      <p>All visuals are simple shapes made in code; no art assets are used yet (see CREDITS.md).</p>
      <p>Built with three.js (MIT), Vite (MIT), TypeScript (Apache-2.0), ws (MIT), Vitest (MIT) and Playwright (Apache-2.0).</p>
    </div>`}function q(e,t=``){e.innerHTML=`
      <div class="screen">
        ${G(e)}
        <h1>Multiplayer</h1>
        <p class="hint">This online copy is for playing alone: Campaign, Skirmish, Map Editor.</p>
        <p class="hint">To play with friends, one player hosts the game with <code>npm run host</code> and everyone opens that address (see HOSTING.md).</p>
      </div>`}var J=`oe-rejoin`;function Y(){try{return JSON.parse(localStorage.getItem(J)??`null`)}catch{return null}}function X(e,t,n,r,i,a,o){localStorage.setItem(J,JSON.stringify({room:n.id,token:a})),e.hidden=!0;let{customMap:s,...c}=n.settings,l={...c,...s?{customMap:s}:{},players:n.players.map(e=>({name:e.name,color:e.color,team:e.team,civ:e.civ,nation:e.nation??null,ai:e.ai}))},u=o?{kind:`save`,format:1,dataVersion:A,savedAt:new Date().toISOString(),match:l,world:o,tick:0}:void 0;w(async()=>{let{startGame:e}=await import(`./game-yGfdPhzL.js`);return{startGame:e}},__vite__mapDeps([5,0,1,2,6,7,8,9,4,10]),import.meta.url).then(({startGame:a})=>a(l,{net:t,me:r,delay:i,host:!!n.players[r]?.host,onLobbyReturn:(n,r)=>{e.hidden=!1,Q(e,t,n,r)}},u))}var be=2e3,xe=30;async function Z(e){history.replaceState(null,``,location.pathname);let t=Y(),n=localStorage.getItem(`oe-server`)??fe(),r=!!t,i=t=>{e.innerHTML=`<div class="screen">${G(e)}<h1>Back to your game</h1><p aria-live="polite">${M(t)}</p>${r?``:`<button class="primary" data-do="again">Try again</button>`}</div>`,e.querySelector(`[data-back]`).addEventListener(`click`,()=>r=!1),e.querySelector(`[data-do=again]`)?.addEventListener(`click`,()=>void Z(e))};if(!t)return i(`There is no online game to go back to.`);let a=``;for(let o=0;o<xe&&r;o++){i(`Connection lost. Connecting again… (${o+1})`);let s=await pe.connect(n).catch(()=>null);if(s&&r){if(await new Promise(n=>{s.on(`error`,e=>{a=e.message,n(!1)}),s.on(`rejoined`,t=>{n(!0),X(e,s,t.room,t.you,t.delay,t.token,t.state)}),s.onClose=()=>n(!1),setTimeout(()=>n(!1),15e3),s.send({t:`hello`,name:localStorage.getItem(`oe-name`)??``}),s.send({t:`rejoin`,...t})}))return;if(s.close(),a.startsWith(`Can't rejoin`))break}await new Promise(e=>setTimeout(e,be))}r&&(r=!1,i(a||`Can't reach the server at ${n}.`))}function Se(e,t){e.innerHTML=`
    <div class="screen">
      <button class="back" data-do="disconnect">← Disconnect</button>
      <h1>Multiplayer</h1>
      <form class="setup create">
        <h2>Host match</h2>
        <label>Room name <input name="room" maxlength="30" placeholder="e.g. Friday game"></label>
        <label>Password (optional) <input name="hostPassword" type="password" maxlength="40" autocomplete="new-password"></label>
        <button type="submit" class="primary">Host match</button>
      </form>
      <form class="setup join-code">
        <h2>Join by code</h2>
        <label>Room code <input name="code" maxlength="8" placeholder="e.g. AB3K9Q" style="text-transform:uppercase"></label>
        <label>Password <input name="joinPassword" type="password" maxlength="40" autocomplete="current-password" placeholder="if the room has one"></label>
        <button type="submit" class="primary">Join</button>
      </form>
      <h2>Open rooms</h2>
      <ul class="rooms"><li class="hint">Looking…</li></ul>
      <p class="error" hidden aria-live="polite"></p>
    </div>`;let n=e.querySelector(`.rooms`),r=setInterval(()=>t.send({t:`list`}),2e3),i=()=>clearInterval(r);t.send({t:`list`}),t.on(`rooms`,e=>{let t=Y();n.innerHTML=e.rooms.length?e.rooms.map(e=>{let n=e.hasPassword?` 🔒`:``,r=e.started?t?.room===e.id?`<button data-rejoin="${M(e.id)}">Rejoin your game</button>`:`<span class="hint">playing</span>`:`<button data-join-code="${M(e.code)}">Join ${M(e.code)}</button>`;return`<li><span class="row-main"><b>${M(e.name)}</b>${n}<span class="hint">${M(e.code)} · ${e.players}/8</span></span>${r}</li>`}).join(``):`<li class="hint">No rooms yet. Host one!</li>`}),t.on(`rejoined`,n=>{i(),X(e,t,n.room,n.you,n.delay,n.token,n.state)}),t.on(`room`,n=>{n.room&&(i(),Q(e,t,n.room,n.you))}),t.on(`error`,t=>{let n=e.querySelector(`.error`);n&&(n.textContent=t.message,n.hidden=!1)}),e.querySelector(`.create`).addEventListener(`submit`,n=>{n.preventDefault();let r=e.querySelector(`[name=hostPassword]`).value;t.send({t:`create`,name:e.querySelector(`[name=room]`).value,...r?{password:r}:{}})}),e.querySelector(`.join-code`).addEventListener(`submit`,n=>{n.preventDefault();let r=e.querySelector(`[name=code]`).value.trim().toUpperCase(),i=e.querySelector(`[name=joinPassword]`).value;r&&t.send({t:`join`,code:r,...i?{password:i}:{}})}),e.querySelector(`.screen`).addEventListener(`click`,n=>{let r=n.target,a=r.closest(`[data-join-code]`)?.dataset.joinCode;if(a){let n=e.querySelector(`[name=joinPassword]`).value;t.send({t:`join`,code:a,...n?{password:n}:{}})}let o=r.closest(`[data-rejoin]`)?.dataset.rejoin;o&&t.send({t:`rejoin`,room:o,token:Y()?.token??``}),r.closest(`[data-do=disconnect]`)&&(i(),t.onClose=()=>{},t.close(),q(e))})}function Q(t,n,r,a){let o=m(),s=k(),l=E(`save`);t.innerHTML=`
    <div class="screen">
      <button class="back" data-do="leave">← Leave room</button>
      <h1 class="room-name"></h1>
      <p class="hint room-code"></p>
      <div class="lobby-grid">
        <div>
          <form class="setup settings"></form>
          <fieldset class="players"><legend>Players (max 4)</legend><table class="slot-table"></table>
            <p class="presets host-only" role="group" aria-label="Match presets">
              ${b.map(e=>`<button type="button" data-layout="${e.id}">${M(e.name)}</button>`).join(` `)}
            </p>
            <p class="add-ai host-only">
              <button type="button" data-do="addOpen">+ Open seat</button>
              <label>Add computer <select name="aiLevel"><option value="easy">Easy</option><option value="medium" selected>Medium</option><option value="hard">Hard</option></select></label>
              <button type="button" data-do="addAi">Add</button>
            </p>
          </fieldset>
          ${U()}
          <p class="ready-row"><label><input type="checkbox" name="ready"> I'm ready</label> <button data-do="start" class="primary">Start game</button></p>
          <p class="error" hidden aria-live="polite"></p>
        </div>
        <div>
          <h2>Chat</h2>
          <div class="chat-log"></div>
          <form class="chat"><input name="say" maxlength="200" placeholder="Say something…"> <button>Send</button></form>
        </div>
      </div>
    </div>`;let u=e=>t.querySelector(e),p=a,h=r,_=n=>{h=n;let r=n.players[p],a=!!r?.host,c=n.settings,d=a?``:` disabled`,m=e.map(e=>({value:e.id,name:e.name}));u(`.room-name`).textContent=n.name,u(`.room-code`).innerHTML=`Room code: <b>${M(n.code)}</b>${n.hasPassword?` 🔒`:``} — friends join with this code on this host.`;let _=f(c);u(`.settings`).innerHTML=`
      <fieldset><legend>Game${a?``:` (set by the host)`}</legend>
        <p class="presets" role="group" aria-label="Game length">
          ${C.map(e=>{let t=_===e.id;return`<button type="button" data-length="${e.id}" aria-pressed="${t}" title="${M(e.hint)}"${d}>${M(e.name)}</button>`}).join(` `)}
        </p>
        <p class="hint length-hint">${M(C.find(e=>e.id===_)?.hint??`Custom ages / time limit`)} — Short is the default for friend games.</p>
        <label>Map <select name="mapType"${d}>${z([...i.map(e=>({value:e.id,name:e.name})),...s.filter(e=>e.name!==c.customMap?.name).map(e=>({value:`custom:${e.name}`,name:`My map: ${e.name}`})),...c.customMap?[{value:`custom:${c.customMap.name}`,name:`Map: ${c.customMap.name} (${c.customMap.starts.length} players)`}]:[]],c.mapType)}</select></label>
        <label>Size <select name="mapSize"${d}>${z(I.map(e=>({value:e.size,name:e.name})),c.mapSize)}</select></label>
        <label>Seed <input name="seed" type="number" value="${c.seed}"${d}></label>
        <label>Resources <select name="startResources"${d}>${z(R.map(e=>({value:e.value??``,name:e.name})),c.startResources??``)}</select></label>
        <label>Start <select name="startEpoch"${d}>${z(m,c.startEpoch)}</select></label>
        <label>End <select name="endEpoch"${d}>${z(m,c.endEpoch)}</select></label>
        <label>Speed <select name="speed"${d}>${z([.5,1,1.5,2].map(e=>({value:e,name:`×${e}`})),c.speed)}</select></label>
        <label>Time limit <select name="timeLimitMinutes"${d}>${z([0,15,20,30,40,60,90].map(e=>({value:e,name:e?`${e} min`:`None`})),c.timeLimitMinutes)}</select></label>
        <label><input type="checkbox" name="wonder"${c.wonder?` checked`:``}${d}> Wonder victory</label>
        <label><input type="checkbox" name="capturePoints"${c.capturePoints?` checked`:``}${d}> Capture points</label>
        <label><input type="checkbox" name="revealMap"${c.revealMap?` checked`:``}${d}> Reveal map</label>
        ${a?`<label>Carry on a saved game <select name="savedGame"><option value="">No, a new game</option>${l.map((e,t)=>`<option value="${t}"${S(e.file)===n.loaded?` selected`:``}>${M(S(e.file))}</option>`).join(``)}</select></label>`:``}
        ${n.loaded?`<p class="hint">Carrying on a saved game: <b>${M(n.loaded)}</b> (map and rules come from it).</p>`:``}
      </fieldset>`,u(`.players table`).innerHTML=`<colgroup><col class="col-name"><col class="col-civ"><col class="col-color"><col class="col-team"><col class="col-ready"></colgroup><tr><th>Name</th><th>Nation</th><th>Color</th><th>Team</th><th>Ready</th></tr>`+n.players.map((e,t)=>{let r=a&&!e.connected?` <button type="button" data-set-seat="${t}" data-seat="closed" aria-label="Remove seat">✕</button>`:``,i=e.open?`Open — waiting${a?` <button type="button" data-set-seat="${t}" data-seat="medium">Fill with AI</button>${r}`:``}`:e.ai?`computer${a?` <button type="button" data-set-seat="${t}" data-seat="open">Make Open</button>${r}`:``}`:`${e.ready?`<span class="ready-yes">✓ ready</span>`:`…`}${e.host?` (host)`:``}${e.connected?``:` (left)`}`,s=`<span class="color-pick">${V(e.color)}${t===p?`<select name="color">${B(e.color,n.players.map(e=>e.color))}</select>`:M(te[e.color]??``)}</span>`;return t===p?`<tr class="me">
            <td><input name="slotName" value="${M(e.name)}" maxlength="20"></td>
            <td><select name="civ">${H(e.civ,o)}</select></td>
            <td>${s}</td>
            <td><select name="team">${z([1,2,3,4].map(e=>({value:e-1,name:`Team ${e}`})),e.team)}</select></td>
            <td>${i}</td></tr>`:`<tr><td>${M(e.name)}</td><td>${e.open||e.ai?`—`:M(g(e.civ,o))}</td><td>${s}</td><td>Team ${e.team+1}</td><td>${i}</td></tr>`}).join(``),u(`[name=ready]`).checked=!!r?.ready,t.querySelectorAll(`.host-only`).forEach(e=>{e.hidden=!a});let v=a&&n.players.length<4;u(`.add-ai`).hidden=!v;let y=n.players.filter(e=>e.connected||e.ai),b=u(`[data-do=start]`);b.hidden=!a,b.disabled=!(y.length>=2&&n.players.filter(e=>e.connected).every(e=>e.ready))};_(r),n.on(`room`,e=>{if(!e.room)return Se(t,n);p=e.you,_(e.room)}),n.on(`chat`,e=>{let t=u(`.chat-log`),n=document.createElement(`p`);n.innerHTML=`${e.team?`<span class="team-tag">[team]</span> `:``}<b>${M(e.from)}:</b> ${M(e.text)}`,t.append(n),t.scrollTop=t.scrollHeight}),n.on(`error`,e=>{u(`.error`).textContent=e.message,u(`.error`).hidden=!1}),n.on(`started`,e=>X(t,n,e.room,e.you,e.delay,e.token,e.load)),u(`.settings`).addEventListener(`change`,e=>{let t=e.target;if(t.name===`savedGame`){let e=l[Number(t.value)];return n.send({t:`loadSave`,name:e?S(e.file):``,state:t.value===``||!e?null:e.file.world})}if(t.name===`mapType`&&t.value.startsWith(`custom:`)){let e=s.find(e=>`custom:${e.name}`===t.value);return e&&n.send({t:`settings`,settings:{customMap:e}})}let r=t.type===`checkbox`?t.checked:t.value,i=t.name===`startResources`?r===``?null:Number(r):[`mapSize`,`seed`,`speed`,`timeLimitMinutes`].includes(t.name)?Number(r):r;n.send({t:`settings`,settings:{[t.name]:i}})}),u(`.players`).addEventListener(`change`,e=>{let t=e.target;if(t.name===`slotName`&&n.send({t:`slot`,name:t.value}),t.name===`civ`&&n.send({t:`slot`,civ:T(t.value,o,h.players[p]?.civ??[]),nation:d(t.value)}),t.name===`color`){let e=h.players[p]?.color??0,r=c(e,Number(t.value),h.players.filter((e,t)=>t!==p).map(e=>e.color));if(r!==Number(t.value))return _(h);n.send({t:`slot`,color:r})}t.name===`team`&&n.send({t:`slot`,team:Number(t.value)})}),u(`[name=ready]`).addEventListener(`change`,e=>n.send({t:`ready`,ready:e.target.checked})),u(`.chat`).addEventListener(`submit`,e=>{e.preventDefault();let t=u(`[name=say]`);t.value.trim()&&n.send({t:`chat`,text:t.value}),t.value=``}),t.querySelector(`.screen`).addEventListener(`click`,e=>{let t=e.target;t.closest(`[data-do=start]`)&&n.send({t:`start`}),t.closest(`[data-do=addAi]`)&&n.send({t:`addAi`,level:u(`[name=aiLevel]`).value}),t.closest(`[data-do=addOpen]`)&&n.send({t:`addOpen`});let r=t.closest(`[data-length]`)?.dataset.length;if(r){let e=C.find(e=>e.id===r);e&&n.send({t:`settings`,settings:{startEpoch:e.startEpoch,endEpoch:e.endEpoch,timeLimitMinutes:e.timeLimitMinutes}})}let i=t.closest(`[data-layout]`)?.dataset.layout;i&&n.send({t:`layout`,preset:i});let a=t.closest(`[data-set-seat]`);if(a?.dataset.setSeat!==void 0&&a.dataset.seat){let e=a.dataset.seat;n.send({t:`setSeat`,player:Number(a.dataset.setSeat),seat:e})}t.closest(`[data-do=leave]`)&&n.send({t:`leave`})})}function $(e,t,n=``){let r=E(t),i=t===`save`?`Load`:`Watch`;e.innerHTML=`
    <div class="screen">
      ${G(e)}
      <h1>${t===`save`?`Load game`:`Replays`}</h1>
      <p class="hint">${t===`save`?`Save from the in-game menu (Esc → Save game).`:`Save a replay from the in-game menu or the end screen. A replay replays every order, so it shows the whole game exactly as it happened.`}</p>
      ${r.length?`<ul class="rooms">${r.map(({key:e,file:t},n)=>`<li><span class="row-main"><b>${M(new Date(t.savedAt).toLocaleString())}</b><span>${M(S(t))}${t.dataVersion===A?``:` <span class="warn">(made with older game data)</span>`}</span></span><span class="row-actions"><button data-open="${n}">${i}</button> <button data-download="${n}">Download</button> <button data-delete="${M(e)}" aria-label="Delete">✕</button></span></li>`).join(``)}</ul>`:`<p class="hint">Nothing saved yet.</p>`}
      <p class="file-open"><label>Open a file <input type="file" accept=".json,application/json"></label></p>
      <p class="error" aria-live="polite"${n?``:` hidden`}>${M(n)}</p>
    </div>`;let a=e=>{ee(e),location.assign(`${location.pathname}?play&from=${t}`)};e.querySelector(`.screen`).addEventListener(`click`,n=>{let i=n.target,o=i.closest(`[data-open]`)?.dataset.open,s=i.closest(`[data-download]`)?.dataset.download,c=i.closest(`[data-delete]`)?.dataset.delete;o!==void 0&&a(r[Number(o)].file),s!==void 0&&y(r[Number(s)].file),c!==void 0&&(D(c),$(e,t))}),e.querySelector(`input[type=file]`).addEventListener(`change`,async n=>{let r=n.target.files?.[0];if(r)try{let e=JSON.parse(await r.text());if(e.kind!==t||e.format!==1)throw Error();a(e)}catch{$(e,t,`That isn't an Kingdoms Through Time ${t===`save`?`saved game`:`replay`} file.`)}})}export{me as showMenu};