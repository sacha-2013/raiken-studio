/* Cadrage reproductible, mode test uniquement. */
(() => {
'use strict';
if (!new URLSearchParams(location.search).has('test')) return;
const api=window.PilotagePNJ;
function scene(){const t=window.T;if(!api?.pret()||!t?.cam||!t.ctl)throw Error('Caméra non initialisée');return t;}
function lireCamera(){const t=scene();return {position:t.cam.position.toArray(),cible:t.ctl.target.toArray(),zoom:t.cam.zoom};}
function restaurerCamera(s){
 const t=scene();
 const valide=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
 if(!s||!valide(s.position)||!valide(s.cible)||!Number.isFinite(s.zoom)||s.zoom<=0||s.zoom>10||Math.hypot(...s.position.map((v,i)=>v-s.cible[i]))<1e-6)throw RangeError('Cadrage invalide');
 t.cam.position.fromArray(s.position);t.ctl.target.fromArray(s.cible);t.cam.zoom=s.zoom;t.cam.updateProjectionMatrix();t.ctl.update();t.cam.updateMatrixWorld(true);return lireCamera();
}
function cadrage(angle='face',facteur=1){
 if(!Number.isFinite(facteur)||facteur<0.5||facteur>2)throw RangeError('Zoom hors limites');
 api.camera(angle);const s=lireCamera();s.zoom=facteur;return restaurerCamera(s);
}
window.PilotagePNJ=Object.freeze({...api,lireCamera,restaurerCamera,cadrage});
})();
