/* Comparaison interactive, mode test uniquement. */
(()=>{'use strict';
if(!new URLSearchParams(location.search).has('test'))return;
const api=window.PilotagePNJ;
function rapportComparaison(avant,apres){const r=api.rapportComparaison(avant,apres);return {...r,changements:r.changements.map(c=>({...c,ecart:typeof c.avant==='number'&&typeof c.apres==='number'?c.apres-c.avant:null}))};}
function afficherComparaison(avant,apres){
 const r=rapportComparaison(avant,apres);
 for(const v of r.images)for(const s of [v.avant,v.apres])if(typeof s!=='string'||!s.startsWith('data:image/png;base64,'))throw Error('PNG invalide');
 const p=document.createElement('section');p.style.cssText='position:fixed;inset:5%;overflow:auto;background:#202124;color:white;padding:20px;z-index:99999;font:16px sans-serif';
 const el=(parent,tag,t)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;parent.appendChild(e);return e;};
 el(p,'button','Fermer').onclick=()=>p.remove();el(p,'h2','Avant / après');
 const select=el(el(p,'label','Angle : '),'select');for(const v of r.images){const o=el(select,'option',v.angle);o.value=v.angle;}
 const zoom=el(el(p,'label',' Zoom : '),'input');zoom.type='range';zoom.min='1';zoom.max='3';zoom.step='0.1';zoom.value='1';
 const ligne=el(p,'div');ligne.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px';
 const imgs=['Avant','Après'].map(t=>{const f=el(ligne,'figure');f.style.margin='0';el(f,'figcaption',t);const viewport=el(f,'div');viewport.style.overflow='hidden';const i=el(viewport,'img');i.alt=t;i.style.cssText='display:block;width:100%;transform-origin:center';return i;});
 function actualiser(){const v=r.images.find(v=>v.angle===select.value)||r.images[0];imgs[0].src=v.avant;imgs[1].src=v.apres;for(const i of imgs)i.style.transform=`scale(${Number(zoom.value)})`;}
 select.onchange=actualiser;zoom.oninput=actualiser;actualiser();
 el(p,'h3',`Paramètres modifiés : ${r.changements.length}`);for(const c of r.changements)el(p,'p',`${c.parametre} : ${JSON.stringify(c.avant)} → ${JSON.stringify(c.apres)}${c.ecart===null?'':` (Δ ${Number(c.ecart.toPrecision(8))})`}`);
 document.body.appendChild(p);return r;
}
window.PilotagePNJ=Object.freeze({...api,rapportComparaison,afficherComparaison});})();
