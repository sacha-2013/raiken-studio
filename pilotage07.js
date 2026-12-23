/* Comparaison de captures, mode test uniquement. */
(() => {
'use strict';
if (!new URLSearchParams(location.search).has('test')) return;
const api=window.PilotagePNJ, clone=x=>JSON.parse(JSON.stringify(x));
function sauvegarderComparaison(angles=api.anglesCamera(),zoom=1){
 const personnage=api.lire(), serie=api.capturerSerie(angles,zoom);
 return clone({version:1,personnage,...serie});
}
function comparer(avant,apres){
 const valider=s=>{if(s?.version!==1||!Array.isArray(s.images)||!s.images.length||new Set(s.images.map(i=>i.angle)).size!==s.images.length)throw Error('Série invalide');};
 valider(avant);valider(apres);
 if(avant.zoom!==apres.zoom||avant.images.length!==apres.images.length)throw Error('Séries incompatibles');
 const proche=(a,b)=>typeof a==='number'&&typeof b==='number'?Math.abs(a-b)<1e-6:Array.isArray(a)&&Array.isArray(b)?a.length===b.length&&a.every((v,i)=>proche(v,b[i])):a&&b&&typeof a==='object'&&typeof b==='object'?Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&proche(a[k],b[k])):a===b;
 if(!proche(avant.eclairage,apres.eclairage))throw Error('Éclairage différent');
 return clone(avant.images.map(a=>{const b=apres.images.find(i=>i.angle===a.angle);if(!b||a.largeur!==b.largeur||a.hauteur!==b.hauteur||!proche(a.camera,b.camera)||!proche(a.eclairage,b.eclairage))throw Error('Capture incompatible : '+a.angle);return {angle:a.angle,avant:a.png,apres:b.png,largeur:a.largeur,hauteur:a.hauteur};}));
}
window.PilotagePNJ=Object.freeze({...api,sauvegarderComparaison,comparer});
})();
