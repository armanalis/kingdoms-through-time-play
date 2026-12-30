import{a as e,d as t,f as n,i as r,t as i}from"./src-Biel8ik-.js";import{n as a}from"./html-Bqv-zxzM.js";var o=e=>Object.entries(e).filter(([,e])=>e).map(([e,t])=>`${t} ${e}`).join(`, `);function s(s,c=``,l){let u=c,d=()=>{let c=e.map(e=>{let s=e=>!e||u===``||e===u,c=n.filter(t=>t.epoch===e.id&&s(t.nation)),l=i.filter(t=>t.epoch===e.id&&s(t.nation)),d=t.filter(t=>t.epoch===e.id&&s(t.nation)),f=(e,t,n,r)=>`<li class="tt-card" title="${a(n)}"><span class="tt-kind">${e}</span>${a(t)}${r?` <em>${a(r)}</em>`:``}</li>`;return`<div class="tt-col" data-epoch="${a(e.id)}">
          <h3>${a(e.name)}</h3>
          <ul>
            ${c.map(e=>f(`Unit`,e.name,`${e.name}: ${o(e.cost)} · ${e.trainSeconds}s`,e.nation?r.find(t=>t.id===e.nation)?.name:void 0)).join(``)}
            ${l.map(e=>f(`Building`,e.name,`${e.name}: ${o(e.cost)} · ${e.buildSeconds}s`,e.nation?r.find(t=>t.id===e.nation)?.name:void 0)).join(``)}
            ${d.map(e=>f(`Tech`,e.name,`${e.description} Cost: ${o(e.cost)}`,e.nation?r.find(t=>t.id===e.nation)?.name:void 0)).join(``)}
          </ul>
        </div>`}).join(``);s.innerHTML=`
      <div class="tech-tree">
        ${l?`<button class="back" data-back>← Back</button>`:`<button class="back" data-close>← Close</button>`}
        <h1>Tech tree</h1>
        <label class="tt-nation">Nation
          <select name="nation">
            <option value="">All nations</option>
            ${r.map(e=>`<option value="${a(e.id)}"${e.id===u?` selected`:``}>${a(e.name)}</option>`).join(``)}
          </select>
        </label>
        <p class="hint">Ages across. Unique units, buildings and techs are marked with the nation name.</p>
        <div class="tt-scroll">${c}</div>
      </div>`,s.querySelector(`[name=nation]`).addEventListener(`change`,e=>{u=e.target.value,d()}),s.querySelector(`[data-back]`)?.addEventListener(`click`,()=>l?.()),s.querySelector(`[data-close]`)?.addEventListener(`click`,()=>{s.hidden=!0,s.innerHTML=``})};d()}export{s as renderTechTree};