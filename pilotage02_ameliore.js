/* Modification vérifiée et restauration individuelle, mode test uniquement. */
(() => {
 'use strict';
 if (!new URLSearchParams(location.search).has('test')) return;
 const api=window.PilotagePNJ;
 if (!api?.modifier) throw new Error('Pilotage 02 absent');
 const historique=new Map();
 function lireValeur(cle){
   if(!api.catalogue().some(x=>x.k===cle)) throw new RangeError('Réglage inconnu');
   return api.lire().r[cle] ?? 0;
 }
 function appliquer(cle,valeur){
   const avant=lireValeur(cle);
   const resultat=api.modifier(cle,valeur);
   const attendu=Math.round(valeur*50)/50;
   const apres=lireValeur(cle);
   if(apres!==attendu){
     api.modifier(cle,avant);
     throw new Error('Modification non confirmée');
   }
   return {...resultat,avant,valeur:apres,verifie:true};
 }
 function modifier(cle,valeur){
   const r=appliquer(cle,valeur);
   if(r.avant!==r.valeur) historique.set(cle,r.avant);
   return r;
 }
 function restaurer(cle){
   lireValeur(cle);
   if(!historique.has(cle)) throw new Error('Aucune modification à restaurer');
   const r=appliquer(cle,historique.get(cle));
   historique.delete(cle);
   return r;
 }
 window.PilotagePNJ=Object.freeze({...api,version:2.1,modifier,lireValeur,restaurer});
})();
