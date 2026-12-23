/* Import JSON anatomique et restauration du dernier lot. */
(() => {
 'use strict';
 if (!new URLSearchParams(location.search).has('test')) return;
 const api=window.PilotagePNJ;
 if (!api?.appliquerReglages) throw new Error('Pilotage 03 absent');
 let precedent=null;
 function appliquerReglages(configuration){
   const resultat=api.appliquerReglages(configuration);
   if(resultat.changements.length) precedent=resultat.changements.map(x=>({...x}));
   return resultat;
 }
 function importerJSON(source){
   if(typeof source!=='string'||source.length>100000) throw new TypeError('JSON invalide ou trop volumineux');
   const objet=JSON.parse(source);
   if(!objet||typeof objet!=='object'||Array.isArray(objet)) throw new TypeError('Objet JSON attendu');
   return appliquerReglages(objet);
 }
 function restaurerLot(){
   if(!precedent) throw new Error('Aucun lot à restaurer');
   if(precedent.some(x=>api.lireValeur(x.cle)!==x.valeur)) throw new Error('Conflit : réglage modifié depuis le lot');
   const resultat=api.appliquerReglages(Object.fromEntries(precedent.map(x=>[x.cle,x.avant])));
   precedent=null;
   return resultat;
 }
 window.PilotagePNJ=Object.freeze({...api,version:3.1,appliquerReglages,importerJSON,restaurerLot});
})();
