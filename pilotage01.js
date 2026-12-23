/* API locale de pilotage, lecture seule. Disponible avec ?test. */
(() => {
  'use strict';
  if (!new URLSearchParams(location.search).has('test')) return;
  const clone = x => JSON.parse(JSON.stringify(x));
  const obtenir = () => {
    const t = window.T;
    if (!Array.isArray(t?.C?.H?.reglages) || typeof t.P !== 'function' || typeof t.Q?.DEFAUT !== 'function') throw new Error('Outil non initialisé');
    return t;
  };
  const catalogue = t => t.C.H.reglages.map(x => ({...x, min:x.m ? -1 : 0, max:1, pas:.02, defaut:0}));
  window.PilotagePNJ = Object.freeze({
    version: 1.1,
    pret: () => { try { obtenir(); return true; } catch { return false; } },
    lire: () => clone(obtenir().P()),
    reglages: () => clone(obtenir().C.H.reglages),
    defaut: () => clone(obtenir().Q.DEFAUT()),
    catalogue: () => clone(catalogue(obtenir())),
    instantane: () => { const t=obtenir(); return clone({version:1.1, personnage:t.P(), reglages:catalogue(t), defaut:t.Q.DEFAUT()}); },
    attendre: async (delai=10000) => {
      if (!Number.isFinite(delai) || delai<0 || delai>60000) throw new RangeError('Délai invalide');
      const fin=Date.now()+delai;
      do { try { obtenir(); return true; } catch {} if(Date.now()>=fin) break; await new Promise(r=>setTimeout(r,Math.min(50,Math.max(0,fin-Date.now())))); } while(true);
      throw new Error('Délai de chargement dépassé');
    }
  });
})();
