# Assassin Arcade : compte rendu V0.48 (25/12), étape 1 : l'IA + la prise

**Fichier :** `Assassin_Arcade_V48_Prise.html` = `raiken-studio/assassin-arcade/index.html` (code lisible). ChatGPT doit repartir de CE fichier.
**Jouer :** https://sacha-2013.github.io/raiken-studio/assassin-arcade/

## V0.48 : la prise (bloc « LA PRISE » dans jeu.js)
Son retour : on ne pouvait pas prendre les ennemis pour les jeter ou s'en servir de bouclier.
- **Cause** : attraper ne marchait que pendant la demi-seconde où l'ennemi est sonné, alors que le coup l'éloignait ; et jeter était bloqué dès qu'un autre ennemi attaquait.
- **Attraper** : E / bouton orange, tout ennemi à moins de 2,1 m devant soi. S'il est en train de frapper, l'appui est gardé 0,6 s. Costaud : sonné, au sol ou sous 50 % de vie. Chef : à genoux, au sol ou sous 35 %.
- **Tenir** : bras posés sur lui, il prend les balles à ta place (sauf débordement de côté ou de dos). **Jeter** : clic gauche / bouton Attaque (devient « Jeter »), il renverse ceux qu'il touche.
- Fonctions : `PRISE`, `prenable`, `ennemiAPrendre`, `majEnviePrise`, `brasTenir`, `majVols`.
- Tests : attraper, bouclier contre 3 balles, jeter sur un ami qui attaque, costaud et chef, bouton de téléphone (écran simulé, 4 essais sur 4). PAS testé : vrai téléphone, bouclier contre les coups de poing, jeter contre un mur.

## Ajouté (bloc « ÉTAPE 1 : L'IA D'ARCADE » dans jeu.js)
- **Défis** : chaque bande est un événement (`nouveauDefi`, `etatDefi`, `majDefi`) avec identifiant, catégorie, difficulté 1 à 5, participants, état, récompense et retour. États : attente → combat → renfort → gagne. Si tu pars, elle se calme au bout de 12 s. Elle revient 6 minutes après sa défaite.
- **Groupes par configuration** : `GROUPES_ARCADE` (nom provisoire, chef, renforts, patrouille) et `MODELES_GROUPE` (membres). Ajouter un groupe = une ligne dans chaque.
- **Chefs** : cercle doré, plus de vie. À 55 % de leur vie ils sifflent des renforts. Quand un chef tombe, la bande flotte, les plus loyaux s'enragent, le moral chute.
- **Moral** : il baisse avec les pertes. Chacun réagit une fois : les tenaces s'enragent, les autres flottent un instant.
- **V0.47, SA DÉCISION (25/12, 14h21) : les criminels ne se rendent plus et ne s'enfuient plus**, ils se battent jusqu'au bout. `rendre()` ne fait plus rien et un blessé ne se replie plus à l'abri. Gardé : si TU pars loin, ils arrêtent de te poursuivre.
- **Personnalité** : 8 curseurs (`CURSEURS`) qui décident du courage, de la précision, des réflexes de groupe et de la durée de poursuite. Le corps va avec le gabarit.
- **Patrouilles** le long des trottoirs, chef devant.
- **Bataillons** (7 membres et un chef) dans 12 % des coins chauds.
- **Points** (★, provisoires) : 10 × difficulté, doublés s'il y a un chef, donnés une seule fois.
- **Flèche vers la bande la plus proche** après le tutoriel, réglable dans Touches.

## Corrigé
- Trottoirs de la grande ville non solides : tout le monde avait les pieds enfoncés de 15 cm.
- Le voleur du tutoriel tombait en un coup ; maintenant il se retourne et se bat.
- Le joueur meurt : les bandes déjà battues le restent, les défis en cours repartent de zéro.

## Fluidité
Une bande tranquille est calculée 1 image sur 3 après 45 m, 1 sur 6 après 110 m. 12 bandes au plus sur ordinateur, 7 sur téléphone (avant 9 et 5).

## Tests faits (Chrome sans carte graphique)
- 36 bandes suivies 70 s : aucune dans un mur ni dans l'eau, aucune bloquée.
- 7 combats simulés avec des coups de poing, un par type sauf le gang (deux) : tous se terminent, points donnés une fois, aucune reddition ni fuite.
- Abandon, mort du joueur, tutoriel complet, écran de téléphone simulé (844 × 390) : aucune erreur.
- PAS testé : vrai téléphone, équilibrage (trop dur / trop facile), multijoueur à deux.

## Pas fait
- PNJ en voiture : étape 2.
- Les voitures : SA DÉCISION = on les prend aux criminels battus, ou on les achète. À coder seulement quand il le dira.
- Défis partagés entre joueurs : étape 4.
