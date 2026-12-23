/* Rapport de comparaison, mode test uniquement. */
(() => {
'use strict';
if (!new URLSearchParams(location.search).has('test')) return;
const api=window.PilotagePNJ;
function rapportComparaison(avant,apres){
 const images=api.comparer(avant,apres), changements=[];
 function diff(a,b,p=''){
  if(Object.is(a,b))return;
  if(a&&b&&typeof a==='object'&&typeof b==='object'&&Array.isArray(a)===Array.isArray(b)){
   for(const k of new Set([...Object.keys(a),...Object.keys(b)]))diff(a[k],b[k],p?p+'.'+k:k);
  }else changements.push({parametre:p,avant:a??null,apres:b??null});
 }
 diff(avant.personnage,apres.personnage);
 return {images,changements};
}
function afficherComparaison(avant,apres){
 const rapport=rapportComparaison(avant,apres);
 const panneau=document.createElement('section');
 panneau.style.cssText='position:fixed;inset:5%;overflow:auto;background:#202124;color:white;padding:20px;z-index:99999;font:16px sans-serif';
 const ajouter=(parent,tag,texte)=>{const e=document.createElement(tag);if(texte!==undefined)e.textContent=texte;parent.appendChild(e);return e;};
 const fermer=ajouter(panneau,'button','Fermer');fermer.onclick=()=>panneau.remove();
 ajouter(panneau,'h2','Comparaison avant / après');
 for(const vue of rapport.images){
  ajouter(panneau,'h3',vue.angle);
  const ligne=ajouter(panneau,'div');ligne.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:12px';
  for(const [label,src] of [['Avant',vue.avant],['Après',vue.apres]]){
   if(typeof src!=='string'||!src.startsWith('data:image/png;base64,'))throw Error('PNG invalide');
   const figure=ajouter(ligne,'figure');figure.style.margin='0';ajouter(figure,'figcaption',label);const img=ajouter(figure,'img');img.src=src;img.alt=label+' — '+vue.angle;img.style.width='100%';
  }
 }
 ajouter(panneau,'h3','Paramètres modifiés : '+rapport.changements.length);
 for(const c of rapport.changements)ajouter(panneau,'p',`${c.parametre} : ${JSON.stringify(c.avant)} → ${JSON.stringify(c.apres)}`);
 document.body.appendChild(panneau);return rapport;
}
window.PilotagePNJ=Object.freeze({...api,rapportComparaison,afficherComparaison});
})();
