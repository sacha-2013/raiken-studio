/* Application atomique des réglages anatomiques, mode test. */
(() => {
 'use strict';
 if (!new URLSearchParams(location.search).has('test')) return;
 const api=window.PilotagePNJ;
 if (!api?.lireValeur) throw new Error('Pilotage 02 amélioré absent');
 function appliquerReglages(configuration){
   if(!api.pret() || typeof window.T.change!=='function') throw new Error('Outil non initialisé');
   if(!configuration || typeof configuration!=='object' || Array.isArray(configuration)) throw new TypeError('Configuration invalide');
   const catalogue=new Map(api.catalogue().map(x=>[x.k,x]));
   const changements=Object.entries(configuration).map(([cle,valeur])=>{
     const r=catalogue.get(cle);
     if(!r || typeof valeur!=='number' || !Number.isFinite(valeur) || valeur<r.min || valeur>r.max) throw new RangeError('Réglage invalide : '+cle);
     return {cle,avant:api.lireValeur(cle),valeur:Math.round(valeur*50)/50};
   }).filter(x=>x.avant!==x.valeur);
   const t=window.T;
   const ecrire=(champ)=>t.change(()=>{for(const x of changements){const v=x[champ];if(v===0) delete t.P().r[x.cle];else t.P().r[x.cle]=v;}});
   if(changements.length){
     try {ecrire('valeur');if(changements.some(x=>api.lireValeur(x.cle)!==x.valeur)) throw new Error('Application non confirmée');}
     catch(e){ecrire('avant');if(changements.some(x=>api.lireValeur(x.cle)!==x.avant)) throw new Error('Restauration non confirmée');throw e;}
   }
   return {verifie:true,changements};
 }
 window.PilotagePNJ=Object.freeze({...api,version:3,appliquerReglages});
})();
