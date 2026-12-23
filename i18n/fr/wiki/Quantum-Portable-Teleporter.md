<!-- source: 2532bc2a84f751ea79ee2be7a47c8b403f547f05 -->
# Quantum Portable Teleporter

> Le Téléporteur portable, en version adulte : sauter vers un Téléporteur de Mekanism, vers des coordonnées ou vers un endroit sûr au hasard.

![Quantum Portable Teleporter](images/quantum_portable_teleporter.png)

| | |
|---|---|
| Type | Outil |
| Ajouté en | 0.7 |
| Taille | Objet tenu en main, non empilable |
| Énergie | Sa propre batterie : `quantum_teleporter.energyCapacity` (1 000 000 000 J / 400 000 000 FE par défaut, 1 GJ), rechargée jusqu'à `quantum_teleporter.chargeRate` (5 000 000 J/t / 2 000 000 FE/t) depuis son propre écran ou n'importe quel chargeur de Mekanism |
| Améliorations | Aucune, c'est un outil, pas une machine |
| Configuration des faces | Non, c'est un objet, pas un bloc |

## Ce qu'il fait

Faire un clic droit avec le Quantum Portable Teleporter, dans l'une ou l'autre main, pour ouvrir son écran. Il porte sa propre batterie et
fait sauter le joueur de trois façons, choisies avec les boutons en haut de l'écran :

- **Teleporter** : sauter vers un Téléporteur de Mekanism réglé sur l'une des fréquences de Téléporteur du joueur (Publique, Confiance ou
  Privé, avec la sécurité de Mekanism). Choisir une fréquence dans la liste ; dès qu'un Téléporteur y est actif,
  « Téléporter » fait sauter directement là-bas, sans vérification séparée. Coûte 1 % de la batterie pleine.
- **Coordonnées** : taper X, Y, Z (ou cliquer sur « Ici » pour la position actuelle) dans une dimension choisie, éventuellement « Surface » pour
  atterrir sur le sol le plus haut au lieu d'un Y choisi, puis « Vérifier ». Le serveur charge ce seul endroit, confirme qu'il est
  sûr (ou déplace l'arrivée vers l'endroit sûr le plus proche) et montre l'arrivée réelle avant tout paiement. Coûte 50 % de
  la batterie pleine.
- **Aléatoire** : « Chercher » un endroit sûr dans la dimension actuelle, à au moins 1 000 blocs et au plus à la distance réglée sur la
  barre de portée (8 000 blocs par défaut).
  Les endroits manifestement mauvais (océan, vide) sont écartés sans rien charger ; seul le chunk prometteur trouvé est
  chargé, brièvement, pour confirmer qu'il est sûr. La recherche est gratuite : seul le saut lui-même coûte de l'énergie, 25 % de la batterie
  pleine.

L'énergie n'est prise qu'au moment du saut lui-même : vérifier une destination ou chercher ne coûte jamais
rien, même sans se téléporter ensuite. En mode Créatif, le saut est gratuit. Un court temps de recharge suit chaque saut avant
de pouvoir sauter à nouveau, et la recherche aléatoire a son propre temps de recharge entre deux recherches.

Le téléporteur garde **une dernière destination** : ce qui a été *choisi* ou, après un saut aléatoire, l'endroit où l'on est arrivé :

- après un saut vers des **coordonnées**, la dimension et les coordonnées tapées (et si « Surface » était activé) ;
- après un saut vers un **Téléporteur**, la fréquence visée (une fréquence reste une fréquence) ;
- après un saut **aléatoire**, le téléporteur garde la dimension et les coordonnées de l'endroit d'arrivée (« Surface » désactivé), si bien que le panneau latéral n'affiche jamais une ancienne fréquence ; **Reprendre** remplit alors l'onglet « Coordonnées » avec elles.

Les deux n'existent jamais ensemble : un saut vers des coordonnées oublie la fréquence, et inversement. La dernière destination est
affichée à part, sur le côté de l'écran, et nommée dans l'infobulle de l'objet. **Reprendre** remet en place ce qui avait été choisi : il repasse
en mode « Teleporter » et sélectionne la fréquence, ou en mode « Coordonnées » et remplit à nouveau la dimension, les champs et « Surface ». Le bouton ne
téléporte jamais de lui-même : appuyer sur « Téléporter » une fois prêt (une destination par coordonnées demande toujours sa vérification). Un saut refusé
laisse la dernière destination telle quelle.

Comme tout objet de Mekanism, il a sa propre sécurité (Publique, Confiance ou Privé, réglée dans son onglet de sécurité) ; un exemplaire
privé ne s'ouvre et ne saute que pour son propriétaire.

## Fabrication

![Recette du Quantum Portable Teleporter](images/quantum_portable_teleporter-recipe.png)

```
HUH
TPT
AQA
```

- **H** (×2) : Pastille d'antimatière (`c:pellets/antimatter`)
- **U** : Circuit de contrôle ultime (`c:circuits/ultimate`)
- **T** (×2) : Noyau de téléportation
- **P** : Téléporteur portable
- **A** (×2) : Alliage atomique (`mekanism:alloys/atomic`)
- **Q** : Entangloporteur quantique

Résultat : 1 Quantum Portable Teleporter.

C'est une recette de fabrication spéciale : le Téléporteur portable au centre garde son énergie stockée et sa fréquence
réglée, toutes deux transmises au nouveau Quantum Portable Teleporter ; fabriquer donc l'objet avec un Téléporteur portable déjà chargé
et déjà réglé pour gagner une étape.

## Prise en main

1. Fabriquer l'objet avec la recette ci-dessus (voir Fabrication) : un Téléporteur portable déjà réglé et déjà chargé garde sa
   fréquence et son énergie dans le résultat, mais un neuf fonctionne aussi.
2. Faire un clic droit avec le Quantum Portable Teleporter, dans l'une ou l'autre main, pour ouvrir son écran.
3. Le recharger : mettre un cube d'énergie, une batterie ou n'importe quel objet énergétique dans l'emplacement à côté de la barre de batterie, ou
   le recharger au préalable dans n'importe quel chargeur ou cube d'énergie de Mekanism, comme tout autre objet énergétique de Mekanism.
4. Choisir un mode en haut : « Teleporter » pour sauter vers l'une des fréquences de Téléporteur existantes, « Coordonnées » pour taper
   une destination et la vérifier, ou « Aléatoire » pour chercher un endroit sûr à au moins 1 000 blocs.
5. Dès que la destination est sûre et abordable, maintenir « Téléporter » enfoncé pendant 2,5 secondes.

## L'interface

![Interface du Quantum Portable Teleporter](images/quantum_portable_teleporter-gui.png)

L'écran montre à gauche un radar logarithmique, teinté par la dimension de la destination, avec à droite le panneau de l'onglet ouvert
et la dernière destination à côté de la fenêtre.

- **Onglets** (en haut) : « Teleporter », « Coordonnées », « Aléatoire » ; changer d'onglet annule ce que l'autre onglet était en train
  de vérifier ou de chercher, sans aucun coût.
- **Radar** (à gauche) : vous êtes au centre et le nord est en haut. Les anneaux sont à 10, 100 et 1 000 blocs : les destinations proches
  et lointaines tiennent sur la même image. Le grand nombre est la distance en blocs, avec les X, Y et Z de la destination en dessous.
  Une destination dans une autre dimension n'a pas de distance : le radar dit « autre dimension ». La couleur de tout l'écran suit la
  dimension de la destination ; une dimension ajoutée par un autre mod garde le bleu Quantum.
- **Panneau** (à droite), selon l'onglet :
  - **Teleporter** : un champ de recherche au-dessus de la liste des fréquences de Téléporteur du joueur (tous les modes de sécurité ensemble), chacune marquée
    « prêt » ou « inactif » ; cliquer sur l'une pour la choisir.
  - **Coordonnées** : un bouton de dimension qui ouvre une liste déroulante (une ligne de recherche et quatre lignes ; taper pour filtrer, Échap ou un clic
    ailleurs la ferme), les champs X/Y/Z, « Ici » pour remplir la position du joueur, « Surface » pour chercher le sol le plus haut au lieu d'un
    Y fixe, et « Vérifier ».
  - **Aléatoire** : une barre de portée pour la distance maximale (la faire glisser, ou tourner la molette dessus), « Chercher », puis la dimension, le biome
    et X / Z / Y de l'endroit trouvé.
- **Batterie et coût** (sous le radar) : l'énergie stockée en pourcentage et en unités d'énergie, puis la part de batterie que prend ce saut,
  son coût en énergie et combien d'autres sauts identiques la batterie peut encore payer. La barre en dessous montre la charge, avec
  le coût de ce saut en orange ; l'emplacement de recharge est à côté.
- **Téléporter** : maintenir le bouton 2,5 secondes (il se remplit depuis la gauche, et quitter le bouton annule). Quand le saut n'est pas
  possible, la raison est écrite en rouge à la place du coût.
- **Dernière destination** (à côté de la fenêtre, intitulée « DERNIÈRE DESTINATION ») : pour des coordonnées, la dimension, les coordonnées et la distance
  qui les sépare du joueur ; pour un Téléporteur, « Fréquence » avec son nom et son mode de sécurité ; « Aucune pour l'instant » avant le premier
  saut ; et le bouton **Reprendre**.

## Automatisation

Non automatisable, c'est un outil à main, mais :

- Il se recharge comme tout objet énergétique de Mekanism, dans les chargeurs et les cubes d'énergie, ainsi que depuis son propre écran.
- Sa fréquence, son énergie stockée, ses réglages de sécurité et sa dernière destination (coordonnées ou fréquence de Téléporteur)
  sont tous enregistrés dans l'objet lui-même : ils survivent au rangement, au passage d'un inventaire à l'autre ou à la fabrication (voir Fabrication plus haut).

## Configuration

Section `quantum_teleporter` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | true | – | Autorise les sauts ; désactivé, l'objet se recharge toujours mais refuse tous les sauts. |
| `energyCapacity` | 1 000 000 000 J (1 GJ) | 1 J – sans limite | Énergie stockée par le téléporteur. |
| `chargeRate` | 5 000 000 J/t | 1 J/t – sans limite | Énergie acceptée par tick pendant la recharge. |
| `costTeleporterPercent` | 1,0 | 0–100 | Un saut vers un Téléporteur de Mekanism, en pourcentage de la batterie pleine. |
| `costCoordinatesPercent` | 50,0 | 0–100 | Un saut vers des coordonnées vérifiées, en pourcentage de la batterie pleine. |
| `costRandomPercent` | 25,0 | 0–100 | Un saut vers un endroit sûr au hasard, en pourcentage de la batterie pleine. |
| `randomMinDistance` | 1 000 | 16–1 000 000 | Distance minimale d'une destination aléatoire, en blocs depuis le joueur. |
| `randomMaxDistance` | 8 000 | 16–1 000 000 | Distance maximale d'une destination aléatoire, en blocs depuis le joueur. |
| `randomTries` | 8 | 1–32 | Endroits essayés par une recherche aléatoire avant d'abandonner, sans coût ; une recherche relancée avant la fin de son temps de recharge reprend avec les essais déjà utilisés. |
| `searchCooldownTicks` | 160 | 0–12 000 | Ticks entre deux recherches aléatoires. |
| `jumpCooldownTicks` | 20 | 0–12 000 | Ticks après un saut avant que le même joueur puisse sauter à nouveau. |
| `maxConcurrentChecks` | 2 | 1–64 | Chunks de destination que tout le serveur peut charger en même temps pour les vérifications. |
| `destinationHoldTicks` | 200 | 20–1 200 | Ticks pendant lesquels une destination vérifiée reste chargée, en attendant le saut. |
| `blockedDimensions` | aucune | – | Dimensions vers ou depuis lesquelles le téléporteur ne saute jamais, sous forme d'ids (par ex. `minecraft:the_end`). |
| `allowCoordinates` | true | – | Désactivé, l'onglet « Coordonnées » est grisé et refuse toute vérification et tout saut, sans coût. |
| `allowRandom` | true | – | Désactivé, l'onglet « Aléatoire » est grisé et refuse toute recherche, sans coût. |
| `coordinateAndRandomBlockedDimensions` | aucune | – | Dimensions depuis lesquelles les onglets « Coordonnées » et « Aléatoire » ne peuvent pas être utilisés (celle où se trouve le joueur ; la destination ne compte pas). Les Téléporteurs fonctionnent toujours. |

Si `randomMaxDistance` est réglé en dessous de `randomMinDistance`, les deux bords de l'anneau de recherche utilisent la distance minimale. La
barre de portée de l'onglet Aléatoire affiche cette plage effective.

Un onglet fermé par le serveur est grisé à l'écran ; le survoler en donne la raison. Le serveur vérifie à nouveau les réglages à la
vérification et au saut, donc un changement fait entre les deux arrête le saut sans prendre d'énergie.

## Astuces et dépannage

- Un saut en mode « Teleporter » ne demande aucune vérification : dès qu'une fréquence affiche « prêt », maintenir « Téléporter » enfoncé pendant 2,5 secondes. Elle affiche
  « inactif » à la place quand Mekanism n'a, pour l'instant, aucun Téléporteur chargé sur cette fréquence.
- La liste « Teleporter » ne montre que les fréquences qui existent déjà ; pour en atteindre une nouvelle, la régler d'abord depuis un
  Téléporteur de Mekanism posé ou un Téléporteur portable ordinaire, ou partir d'un Téléporteur portable déjà réglé
  pour fabriquer cet objet.
- « Reprendre » ne fait que remettre le dernier choix et ne téléporte jamais : après une destination par coordonnées, cliquer sur « Vérifier » avant que
  « Téléporter » redevienne actif, car le terrain a pu changer depuis la dernière visite.
- Une destination vérifiée ou trouvée reste réservée au joueur pendant un temps limité (`destinationHoldTicks`, 10 secondes par
  défaut) ; au-delà, elle expire : vérifier ou chercher à nouveau.
- Une dimension bloquée arrête les sauts aussi bien vers elle que depuis elle : un serveur qui bloque l'End refuse aussi un saut qui
  y commence, pas seulement un saut qui la vise.
- « Trop près de la bordure du monde » : une vérification de coordonnées doit arriver à une certaine marge à l'intérieur de la bordure du monde.
- « Le serveur vérifie d'autres endroits » : seules quelques vérifications de destination tournent en même temps sur tout le
  serveur (`maxConcurrentChecks`) ; attendre un instant et réessayer.
- La recherche aléatoire ne coûte jamais d'énergie, quel que soit le nombre d'essais. Seul le saut final en coûte, donc on peut chercher à nouveau
  librement si l'endroit trouvé ne convient pas. Annuler une recherche et la relancer aussitôt ne remet pas le
  compte à zéro : les essais déjà utilisés comptent jusqu'à la fin du temps de recharge de la recherche, y compris en cas de déconnexion et
  de reconnexion pendant ce temps.
- « Vérifier » cliqué deux fois en moins d'une demi-seconde : c'est la vérification la plus récente qui reçoit la réponse, au plus une demi-seconde plus tard.
- Limite connue : la liste « Teleporter » contient au plus 256 fréquences : les privées du joueur d'abord, puis celles de confiance, puis les publiques. Sur un serveur qui a
  un très grand nombre de fréquences, certaines publiques peuvent ne pas figurer dans la liste.
