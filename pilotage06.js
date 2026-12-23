/* Capture PNG du moteur existant, mode test uniquement. */
(() => {
'use strict';
if (!new URLSearchParams(location.search).has('test')) return;
const api=window.PilotagePNJ;
function capturer(){
 const t=window.T;
 if(!api?.pret()||!t?.rendu||!t.scene||!t.cam)throw Error('Rendu non initialisé');
 const r=t.rendu,c=r.domElement;
 if(!c?.width||!c.height)throw Error('Surface de rendu vide');
 if(r.getRenderTarget()!==null)throw Error('Rendu hors écran en cours');
 t.cam.updateMatrixWorld(true);
 r.render(t.scene,t.cam);
 const png=c.toDataURL('image/png');
 if(!png.startsWith('data:image/png;base64,'))throw Error('Capture PNG impossible');
 return {png,largeur:c.width,hauteur:c.height,camera:api.lireCamera(),eclairage:api.lireEclairage()};
}
window.PilotagePNJ=Object.freeze({...api,capturer});
})();
