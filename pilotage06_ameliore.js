/* Série de captures reproductibles, mode test uniquement. */
(() => {
'use strict';
if (!new URLSearchParams(location.search).has('test')) return;
const api=window.PilotagePNJ;
function capturerSerie(angles=api.anglesCamera(),zoom=1){
 if(!Array.isArray(angles)||!angles.length||angles.length>5||new Set(angles).size!==angles.length||angles.some(a=>!api.anglesCamera().includes(a)))throw RangeError('Angles invalides');
 if(!Number.isFinite(zoom)||zoom<0.5||zoom>2)throw RangeError('Zoom invalide');
 const initial=api.lireCamera(), lumiere=api.lireEclairage(), images=[];
 try {
  for(const angle of angles){
   api.cadrage(angle,zoom);
   const image=api.capturer();
   if(images.length&&(image.largeur!==images[0].largeur||image.hauteur!==images[0].hauteur))throw Error('Résolution modifiée');
   if(Object.keys(lumiere).some(k=>image.eclairage[k]!==lumiere[k]))throw Error('Éclairage modifié');
   images.push({...image,angle});
  }
  return {images,zoom,eclairage:lumiere};
 } finally {api.restaurerCamera(initial);}
}
window.PilotagePNJ=Object.freeze({...api,capturerSerie});
})();
