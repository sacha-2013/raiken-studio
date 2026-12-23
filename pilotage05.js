/* Pilotage des lumières existantes, mode test uniquement. */
(() => {
'use strict';
if (!new URLSearchParams(location.search).has('test')) return;
const api=window.PilotagePNJ;
function sources(){
 const t=window.T;if(!api?.pret()||!t?.scene)throw Error('Scène non initialisée');
 const d=t.scene.children.filter(x=>x.isDirectionalLight), h=t.scene.children.filter(x=>x.isHemisphereLight);
 if(d.length!==3||h.length!==1)throw Error('Configuration lumineuse inattendue');
 return {principale:d[0],contre:d[1],ambiante:h[0],face:d[2]};
}
function lireEclairage(){return Object.fromEntries(Object.entries(sources()).map(([k,l])=>[k,l.intensity]));}
function eclairage(reglages){
 if(!reglages||typeof reglages!=='object'||Array.isArray(reglages))throw TypeError('Réglages invalides');
 const s=sources(), entries=Object.entries(reglages);
 for(const [k,v] of entries)if(!Object.hasOwn(s,k)||!Number.isFinite(v)||v<0||v>4)throw RangeError('Lumière ou intensité invalide : '+k);
 for(const [k,v] of entries)s[k].intensity=v;
 return lireEclairage();
}
window.PilotagePNJ=Object.freeze({...api,lireEclairage,eclairage});
})();
