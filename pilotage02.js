/* Pilotage local : modification d'un réglage anatomique. */
(() => {
  'use strict';
  if (!new URLSearchParams(location.search).has('test')) return;
  const api = window.PilotagePNJ;
  if (!api) throw new Error('Pilotage 01 absent');
  function modifier(cle, valeur) {
    const t = window.T;
    if (!api.pret() || typeof t.change !== 'function') throw new Error('Outil non initialisé');
    const r = api.catalogue().find(x => x.k === cle);
    if (!r) throw new RangeError('Réglage inconnu');
    if (typeof valeur !== 'number' || !Number.isFinite(valeur) || valeur < r.min || valeur > r.max) throw new RangeError('Valeur hors limites');
    const v = Math.round(valeur * 50) / 50;
    const avant = t.P().r[cle] || 0;
    if (avant !== v) t.change(() => { if (Math.abs(v)<.02) delete t.P().r[cle]; else t.P().r[cle]=v; });
    return {cle, avant, valeur:t.P().r[cle] || 0};
  }
  window.PilotagePNJ = Object.freeze({...api, version:2, modifier});
})();
