/* Pilotage caméra, uniquement en mode test. */
(() => {
  'use strict';
  if (!new URLSearchParams(location.search).has('test')) return;
  const api = window.PilotagePNJ;
  const angles = Object.freeze({face:0, profilGauche:90, profilDroit:-90, troisQuartsGauche:45, troisQuartsDroit:-45});
  function camera(angle='face') {
    if (!Object.hasOwn(angles,angle)) throw new RangeError('Angle inconnu');
    const t=window.T;
    if (!api?.pret() || !t?.perso || !t.cam || !t.ctl) throw new Error('Caméra non initialisée');
    t.perso.g.updateMatrixWorld(true);
    t.cadrer('visage',true);
    const d=t.cam.position.distanceTo(t.ctl.target);
    const a=angles[angle]*Math.PI/180;
    t.cam.position.copy(t.ctl.target);
    t.cam.position.x+=Math.sin(a)*d;
    t.cam.position.z+=Math.cos(a)*d;
    t.ctl.update();
    t.cam.updateMatrixWorld(true);
    return {angle,position:t.cam.position.toArray(),cible:t.ctl.target.toArray(),distance:d};
  }
  window.PilotagePNJ=Object.freeze({...api,camera,anglesCamera:()=>Object.keys(angles)});
})();
