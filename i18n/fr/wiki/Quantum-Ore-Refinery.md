<!-- source: 872b05ea664f616b6c3d0b896252c5d88b011225 -->
# Quantum Ore Refinery

> Toute la chaîne de traitement du minerai de Mekanism dans un seul multibloc : du minerai en entrée, jusqu'à cinq lingots par minerai en sortie.

![Quantum Ore Refinery](images/quantum_ore_refinery.png)

| | |
|---|---|
| Type | Machine multibloc |
| Ajoutée en | 1.2.0 |
| Taille | 10 × 4 × 3 blocs, 92 blocs obligatoires (voir [Structure et pièces](Quantum-Ore-Refinery-Structure.md)) |
| Énergie | La consommation par tick de la Chambre d'enrichissement, lue dans la configuration de Mekanism (`usage.enrichmentChamber`, 50 J/t par défaut) ; une réserve au moins assez grande pour une pile de 64 recettes de minerai (640 000 J par défaut) |
| Améliorations | Aucune |
| Configuration des faces | Pas de configuration des faces Mekanism : les blocs de port de la structure (sept sur le plan) s'en chargent. Les ports d'entrée passent entre objets, fluides et gaz avec un Configurateur |

## Ce qu'elle fait

La Quantum Ore Refinery prend du minerai et le transforme en lingots. Elle n'invente pas ses propres recettes : ses cinq **niveaux**
sont les cinq chaînes de traitement du minerai de Mekanism, exécutées l'une après l'autre dans la machine, avec les recettes de Mekanism
pour chaque étape. Plus le niveau est élevé, plus un minerai donne de lingots, et plus le travail prend de produits chimiques dans les
réservoirs de la raffinerie.

| Niveau | Chaîne (machines Mekanism qu'elle remplace) | Lingots pour un minerai de fer | Prélevé dans les réservoirs, pour un minerai de fer |
|---|---|---|---|
| **x1** | Fonte seule | 1 | rien |
| **x2** | Enrichissement, puis fonte | 2 | rien |
| **x3** | Purification (minerai et oxygène), Broyeur, Enrichissement, fonte | 3 | 200 mB d'oxygène |
| **x4** | Injection (minerai et chlorure d'hydrogène), Purification (éclats et oxygène), Broyeur, Enrichissement, fonte | 4 | 200 mB de chlorure d'hydrogène, 800 mB d'oxygène |
| **x5** | Dissolution (minerai et acide sulfurique), Lavage (eau), Cristallisation, Injection, Purification, Broyeur, Enrichissement, fonte | 5 | 200 mB d'acide sulfurique, 5 000 mB d'eau, 1 000 mB de chlorure d'hydrogène, 1 000 mB d'oxygène |

Les chiffres des deux dernières colonnes sont ceux que donnent les recettes de Mekanism pour le **minerai de fer**, avec les réglages
par défaut de Mekanism. Chaque quantité est lue dans les recettes de l'objet à chaque étape, donc un autre minerai a ses propres rapports : trois
fers bruts, par exemple, donnent 4, 6 et 10 lingots à x2, x3 et x5. Une recette modifiée par Mekanism ou par un modpack modifie
la raffinerie avec elle. Un minerai que les recettes de Mekanism ne font passer par aucun des niveaux x3 à x5 (un minerai de diamant ou d'émeraude, ou le minerai d'un mod sans recette de purification, d'injection ou de dissolution) obtient quand même ces niveaux : le résultat de x2 est mis à l'échelle du niveau (un minerai qui donne 2 à x2 en donne 3, 4 et 5), et le travail prend ce que prend un minerai de fer à ce niveau, le double pour un minerai de diamant ou d'émeraude. Une chaîne qui donnerait moins que le niveau du dessous est remplacée par ce résultat mis à l'échelle. Quand les recettes d'un modpack font passer un minerai par certains des niveaux x3 à x5 mais pas par tous, les niveaux
laissés de côté restent fermés pour ce minerai, même un niveau du milieu (x2 et x4 définis, x3 absent) : la case de ce niveau indique
« x3 : pas de recette pour ce minerai » et, avec Tourner quand même désactivé et le plafond sur ce niveau, le
contrôleur indique « Pas de recette ici ».

Ce que la raffinerie accepte comme minerai est tout objet du tag `mekanismengineering:refinery_ores` (les minerais, les métaux bruts et les
blocs de métal brut de fer, d'or, de cuivre, d'osmium, d'étain, de plomb, d'uranium, d'argent et de naquadah) ou des tags communs des minerais, des matières brutes
et des blocs bruts (`c:ores/*`, `c:raw_materials/*`, `c:storage_blocks/raw_*`), à condition que la Chambre
d'enrichissement de Mekanism ait une recette pour l'objet. Un datapack étend `refinery_ores` ; retirer un minerai de `refinery_ores` ne
l'écarte plus de la raffinerie quand il figure aussi dans l'un des tags communs. Un minerai n'est écarté que si aucune recette de la
Chambre d'enrichissement ne le prend.

- **Une pile à la fois.** À l'arrêt, la machine regarde ses neuf emplacements de minerai environ une fois par seconde et prend le
  premier qui contient quelque chose qu'elle peut raffiner. Un travail traite la pile de cet emplacement, **jusqu'à 64 objets**, d'un seul coup.
- **La même énergie à chaque niveau.** Une recette de minerai coûte la même énergie quels que soient le niveau et la vitesse : 200 ticks de
  la consommation de la Chambre d'enrichissement, soit 10 000 J avec les 50 J/t par défaut de Mekanism. Le coût est payé tick par tick pendant
  le travail (un travail en pause garde ce qu'il a déjà payé). Une pile de 64 recettes de minerai coûte 640 000 J par défaut.
- **Tout le reste est refusé.** Un objet qui n'est pas un minerai que la raffinerie peut traiter est refusé en bloc par un port
  d'entrée, à chaque emplacement : il reste d'où il vient. Un tapis d'objets mélangés doit être trié avant la raffinerie (un filtre ou un trieur).
- **Les ressources ne sont prélevées qu'à la fin du travail**, dans le même tick que l'apparition des lingots. Si les réservoirs ne couvrent alors qu'une partie de la
  pile, le travail termine ce nombre de minerais et le reste demeure dans l'emplacement pour le travail suivant. S'ils ne couvrent plus même un
  minerai, rien n'est prélevé (voir *Choisir le niveau* ci-dessous).

## Choisir le niveau

La machine a trois commandes, toutes sur l'écran Accueil :

- **Plafond de niveau.** Cliquer sur l'un des segments de niveau (x1 à x5) pour fixer le niveau maximal auquel la machine peut travailler. Tant qu'on n'a pas cliqué, le
  plafond est x5. La machine ne travaille jamais au-dessus du plafond.
- **Tourner quand même**, une case, décochée par défaut.
- **Niveau le plus bas**, un sélecteur à côté de Tourner quand même (sans libellé dans le jeu en français) : le niveau le plus bas où Tourner quand même peut se replier, x2, x3 ou x4 (x2 par défaut).
  - **Tourner quand même désactivé** : la machine attend que les réservoirs contiennent tout ce que demande le **niveau plafond** pour le minerai en cours, puis
    travaille exactement à ce niveau. En attendant, le statut indique « Attend le x*N* » (*N* est le plafond). Le segment d'un niveau
    auquel une ressource manque affiche un nombre orange, et son infobulle nomme ce qui manque (« x5 : demande ... »). L'affichage Jade ou WTHIT
    indique aussi « Manque pour x5 : ... ».
  - **Tourner quand même activé** : la machine travaille au **meilleur niveau, jusqu'au plafond, dont les réservoirs couvrent les ressources**. Elle ne descend jamais
    sous le niveau réglé sur le sélecteur du niveau le plus bas (x2 par défaut, qui ne demande rien aux réservoirs), ni sous le plafond quand
    celui-ci est plus bas, si bien qu'elle continue de raffiner pendant que les produits chimiques se remplissent. Un travail qui, à sa fin, ne trouve plus
    les ressources de son niveau se replie sur le meilleur niveau inférieur couvert par les réservoirs, jamais sous ce plancher ; avec Tourner quand même désactivé, il les
    attend à la place.

## Vitesse et accélérateurs

- **x1** traite une pile entière, jusqu'à 64 minerais, **en un tick**.
- **x5** prend **200 ticks (10 secondes)** par travail sans accélérateur. Chacune des **huit places d'accélérateur** de la structure
  qui contient un Accélérateur de raffinerie de minerai raccourcit le travail ; avec les huit, il prend **4 ticks**. Plus un niveau donne de lingots,
  plus il est long : **x4 prend les trois quarts du temps de x5, x3 la moitié, x2 un quart** (50 ticks, 2,5 secondes, sans accélérateur ; 1 tick avec huit) :

| Accélérateurs | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| Ticks par travail (x5) | 200 | 123 | 75 | 46 | 28 | 17 | 11 | 7 | 4 |

Le temps est de `200 × 50^(−n/8)` ticks pour `n` accélérateurs, arrondi au tick. Une place d'accélérateur peut aussi recevoir une
simple carcasse ; la structure se forme dans les deux cas. Le nombre d'accélérateurs est lu au début d'un travail.


## Réservoirs

Le contrôleur garde lui-même les quatre stocks de la machine ; les blocs de réservoir de la structure ne font que compléter la forme. Chaque
stock a la taille d'environ **une minute d'un Quantum Digital Miner à son maximum** :

| Stock | Capacité | Demandé à partir du niveau |
|---|---|---|
| Eau | 3 000 000 mB | x5 |
| Chlorure d'hydrogène | 600 000 mB | x4 |
| Oxygène | 600 000 mB | x3 |
| Acide sulfurique | 120 000 mB | x5 |


## La construire

La structure suit un plan fixe : [Structure et pièces](Quantum-Ore-Refinery-Structure.md) la montre couche par couche, avec
chaque recette. En bref :

1. Le **Contrôleur de la Quantum Ore Refinery** se trouve sur la rangée avant du bas, deuxième bloc en partant de la gauche quand on lui fait face. Il
   se tourne vers le joueur quand on le pose, et la structure se dresse **derrière** lui et à sa droite.
2. Le plan tourne avec le contrôleur par quarts de tour et n'est jamais mis en miroir.
3. Construire le reste : carcasse, piliers, poutres, tapis, ports (le plan en a sept : cinq d'entrée, un de sortie, un d'énergie ; il faut au moins cinq ports d'entrée et un d'énergie, et la sortie est facultative), sept modules de traitement, quatre cases de réservoir de deux
   blocs chacune, et autant d'accélérateurs que voulu (jusqu'à huit).
4. La machine vérifie la structure environ une fois par seconde et ne charge jamais de chunk pour cela. Tant qu'elle est incorrecte, l'écran du
   contrôleur indique quel bloc est faux ou manquant, et où (« Bloc attendu : ... en (x, y, z) »).
5. Quand le dernier bloc est posé, de la poudre de redstone court le long des arêtes de la structure, comme sur un multibloc de Mekanism (l'effet
   suit le réglage de Mekanism ; s'il est désactivé, un message « Multibloc formé » s'affiche à la place).

Depuis la 1.4.0, le [Precision Multiblock Constructor](Precision-Multiblock-Constructor.md) peut aussi construire toute la structure à la place du joueur.

Un port appartient à **une seule** raffinerie : un port déjà pris par un autre contrôleur empêche la seconde structure de se former
(« le port en (x, y, z) sert déjà une autre Quantum Ore Refinery »).

Une pièce appartient aussi à **une seule** raffinerie. Une carcasse, un pilier ou tout autre bloc de la structure dont une Quantum Ore
Refinery formée a besoin reste à cette raffinerie. Un second contrôleur dont la structure utiliserait le même bloc ne se forme pas : son
écran, son message dans le chat et l'infobulle Jade/WTHIT indiquent « la pièce en (x, y, z) appartient déjà à une autre Quantum Ore
Refinery formée ». Éloigner le second contrôleur, ou démonter la première raffinerie : la seconde se forme à sa vérification suivante.
Les boîtes peuvent se chevaucher là où l'une des deux laisse une case libre.

## Premiers pas

1. Construire la structure d'après [Structure et pièces](Quantum-Ore-Refinery-Structure.md). L'en-tête de l'écran Accueil indique « Formé » quand elle est correcte.
2. Amener de l'**énergie** à un Port d'énergie (joules ou Forge Energy, depuis un câble ou un bloc d'énergie).
3. Fournir du **minerai** à un Port d'entrée dans son mode par défaut **Objets**, ou mettre le minerai à la main dans les neuf emplacements de minerai. x1 et x2 ne demandent
   aucun produit chimique. Avec **Tourner quand même** activé, la machine raffine aussitôt à x2 ; désactivé (par défaut), elle attend le
   x5 (voir *Choisir le niveau*).
4. Pour x3 et au-delà, régler d'autres Ports d'entrée avec un **Configurateur** (accroupi + clic droit) : un sur **Fluides** pour l'eau, et un sur **Gaz**
   pour l'oxygène, le chlorure d'hydrogène et l'acide sulfurique (un seul port Gaz prend les trois produits chimiques ; chacun va
   dans son propre réservoir, et tout autre produit chimique est refusé).
5. Récupérer les lingots au Port de sortie avec un tuyau, un entonnoir ou un coffre placé contre lui, ou ajouter le
   [Module quantique](#the-quantum-module) facultatif pour les envoyer plutôt vers une fréquence Quantum ou QIO. **La machine a besoin de l'un
   des deux** : sans Port de sortie ni module lié, elle se forme mais affiche « Pas de sortie » et ne travaille pas.

## L'interface

![Interface de la Quantum Ore Refinery](images/quantum_ore_refinery-gui.png)

Le contrôleur ouvre son écran avec des onglets latéraux pour les autres pages : Accueil, Informations, Vérification et Sortie (seulement quand la
structure contient le Module quantique). Un clic droit sur n'importe quel bloc de la structure l'ouvre aussi.

### Accueil

- **En-tête** (« Formé » ou « Incomplet »), un anneau avec le grand niveau, et la ligne de **statut** avec l'énergie consommée par tick.
  Les statuts possibles sont listés dans *Conseils et dépannage*.
- **Cinq segments de niveau** (x1 à x5) : le plafond est entouré, un niveau auquel une ressource manque affiche un nombre orange, un niveau
  au-dessus du plafond est sombre. Un segment indique « pas de recette pour ce minerai » quand le minerai en cours n'a pas de recette à ce niveau (les
  recettes d'un modpack l'omettent). Survoler un segment pour voir ce qu'il demande ; cliquer dessus pour fixer le plafond.
- **Tourner quand même** et le sélecteur du niveau le plus bas.
- **Neuf emplacements de minerai**, chacun avec une fine barre de progression en dessous, et l'inventaire du joueur.
- La **barre d'énergie** à droite (elle clignote quand l'énergie manque ; il n'y a pas d'onglet Énergie).
- Des cartes de résumé **Réservoirs** et **Sortie** : cliquer sur l'une ouvre l'écran Informations ou Sortie.

### Informations

Lecture seule. Les objets produits pendant la dernière minute et le niveau qui tourne en ce moment, la chaîne des niveaux avec le visage de chaque
module de traitement et la jauge de chaque ressource sous le module qui l'utilise, et un verdict sur le trajet utilisé (« Trajet x5 prêt »
ou « Trajet x5 bloqué »). Survoler le visage d'un module ou une jauge pour les détails.

### Vérification

Lecture seule. La structure vue de face avec l'emplacement de la faute, la liste des pièces avec leurs nombres (« Bloc manquant » et où), et
« Structure complète » une fois qu'elle est formée.

### Sortie

Uniquement quand la structure contient le Module quantique. Voir [Le module quantique](#the-quantum-module).

## Le module quantique


Le **Module quantique de raffinerie de minerai** est un bloc facultatif de la structure, au bout côté sortie, sur la rangée du milieu du deuxième étage,
directement au-dessus de la place du Port de sortie, ou à la place de ce port lui-même (la structure se forme avec ou sans lui). Dans toute autre case, la structure ne se forme pas et l'écran du contrôleur le signale. Avec le module en place et une fréquence choisie sur son écran, les
lingots vont dans le **tampon de 64 piles** du module au lieu des emplacements de sortie, et toutes les demi-secondes le tampon est envoyé
vers la destination :

- **Quantum** : une fréquence Quantum (Inventaire), comme celles qu'utilisent les Entangloporteurs quantiques et le Quantum Digital Miner.
  Comme pour le Quantum Digital Miner, une fréquence Quantum ne contient qu'un seul type d'objet à la fois.
- **QIO** : une fréquence QIO, vers le stockage du réseau.

L'écran Sortie (depuis l'onglet Sortie ou la carte Sortie de l'Accueil) propose le choix **Envoyer les produits vers** : **Local** (le port de
sortie), **Quantum** ou **QIO**, puis la liste des fréquences utilisables (« Aucune fréquence disponible » s'il n'y en a pas). Le
panneau de droite indique l'état (« Fréquence à choisir », « Connecté ») et le tampon (x / 64). Quand la destination est
pleine, absente ou supprimée, les lingots attendent dans le tampon (« Destination pleine : les produits attendent. ») ; rien n'est
perdu, et ils repartent dès qu'il y a de la place. Un tampon plein empêche la machine de terminer ses travaux, exactement comme une sortie pleine.
Sans le module, ou sans fréquence, les lingots repartent par le port de sortie, et ce que le tampon contient encore
les suit. Si la structure a aussi un Port de sortie, il sert de **tampon de secours** : ce que le tampon du module ne peut pas contenir sort par le port. Si elle n'a pas de Port de sortie, un tampon plein fait attendre la machine (« Sortie pleine »). Si elle n'a ni Port de sortie ni module lié, la machine ne travaille pas du tout (« Pas de sortie »).

Choisir **Local** éteint le module sans le retirer : les lingots (et ce que le tampon contient) sortent par le
Port de sortie, rien n'est envoyé et les fréquences choisies sont gardées ; sans Port de sortie, la raffinerie attend (« Sans port de sortie, elle attend »).
Choisir Quantum ou QIO le rallume. Le module allumé est la position par défaut.

## Automatisation

- Les **Ports d'entrée** (au moins cinq) sont tous le même bloc. Un Configurateur en fait passer un par **Objets**, **Fluides** et **Gaz** avec un clic droit accroupi, et un message indique le nouveau mode (un simple clic droit ne fait que l'afficher).
  En mode Clé à molette, un clic droit accroupi démonte n'importe quelle pièce de la structure. En mode objets, un port donne accès aux neuf emplacements de minerai, en insertion seulement. En mode fluides, il ne prend
  que de l'eau. En mode gaz, il ne prend que de l'acide sulfurique, du chlorure d'hydrogène et de l'oxygène. Rien ne peut être extrait par
  un port d'entrée.
- **Port de sortie** (aucun ou un) : toutes les demi-secondes, il propose les produits aux inventaires voisins, jamais aux propres blocs
  de la structure. Un produit que personne ne prend reste dans la machine (jusqu'à 32 piles).
- **Ports d'énergie** (au moins un ; le plan en a un) : joules ou Forge Energy.
- Un port ne sert qu'une seule raffinerie.
- **Casser le contrôleur** avec un outil garde son contenu (minerai, produits, stocks, énergie et travail en cours) dans
  l'objet. La fréquence choisie d'un Module quantique n'est jamais gardée : un contrôleur reposé démarre sans fréquence.
- Une raffinerie ne charge aucun chunk. Si un chunk de la structure n'est pas chargé, le statut indique « Attend les chunks » et rien
  n'est perdu.

## Jade, WTHIT et JEI

Avec Jade ou WTHIT, regarder n'importe quel bloc de la structure affiche l'état et le niveau de la raffinerie, les quatre stocks sous forme de jauges,
et pour un port son mode, ce qu'il sert et à combien de voisins le port de sortie propose les produits. Une structure non formée
indique quel bloc elle attend et où. Voir [JEI, Jade et WTHIT](JEI-Jade-WTHIT.md).


## Configuration

Aucune section dédiée dans `mekanismengineering-server.toml`. La consommation et le stockage d'énergie suivent la configuration de la Chambre
d'enrichissement de Mekanism ; les recettes suivent celles de Mekanism.

| Suit la clé de Mekanism | Par défaut | Signification |
|---|---|---|
| `usage.enrichmentChamber` | 50 J/t | Énergie par tick du coût de 200 ticks d'une recette de minerai. |
| `storage.enrichmentChamber` | (celle de Mekanism) | Le contrôleur stocke au moins cette valeur, ou l'équivalent d'une pile de 64 recettes de minerai (640 000 J à la consommation par défaut) si c'est plus. |

## Conseils et dépannage

| Statut | Signification |
|---|---|
| Non formé | La structure est incomplète ou incorrecte. L'écran nomme le premier bloc faux ou manquant. |
| Attend les chunks | Un chunk de la structure n'est pas chargé. |
| Coupé (redstone) | Le contrôle par redstone de Mekanism arrête la machine. |
| Pas de sortie | La structure n'a ni Port de sortie ni Module quantique lié. Rien n'est traité ; ajouter un port ou lier le module, et elle reprend. |
| Pas assez de minerai | Aucun emplacement de minerai ne contient assez d'un minerai que la raffinerie peut traiter (une recette prend plusieurs minerais à la fois). |
| Attend le x*N* | Les réservoirs ne couvrent pas encore le niveau que la machine attend : le plafond avec Tourner quand même désactivé, le niveau réglé sur le sélecteur du niveau le plus bas (x2 par défaut) avec Tourner quand même activé. |
| Pas de recette ici | Tourner quand même est désactivé et le niveau plafond en est un pour lequel le minerai en cours n'a pas de recette ; rien ne tourne et rien n'est prélevé. Cliquer sur un niveau que le minerai a, ou activer Tourner quand même. |
| Manque d'énergie | Le travail ne peut pas payer l'énergie de ce tick ; il garde ce qu'il a payé et reprend quand l'énergie arrive. |
| Attend des ressources | Un travail terminé manque des produits chimiques de son niveau ; rien n'a été prélevé. |
| Sortie pleine | Les produits ne rentrent pas ; le travail attend et réessaie toutes les demi-secondes. |
| En marche à x*N* | Travaille au niveau *N*. |

- **Elle ne se forme pas.** Comparer avec [Structure et pièces](Quantum-Ore-Refinery-Structure.md), couche par couche. Les cases libres (les
  cases grises « .. » du plan) à l'intérieur de la boîte peuvent être vides, en vitre ou en carcasse, et rien d'autre ; une case libre sur une face
  extérieure de la boîte prend n'importe quel bloc. Les huit places d'accélérateur prennent un
  accélérateur ou une carcasse.
- **Seul x2 fonctionne.** Les produits chimiques manquent : vérifier qu'un Port d'entrée est réglé sur Fluides pour l'eau et un sur Gaz, et
  regarder l'écran Informations.
- **« Pas de sortie » et rien ne se passe.** La structure n'a ni Port de sortie ni Module quantique avec une fréquence. Construire un Port de sortie, ou choisir une fréquence sur l'écran du module.
- **Bloquée sur « Pas de recette ici ».** Le plafond est sur un niveau pour lequel le minerai de l'emplacement n'a pas de recette. Cliquer sur un niveau qu'il a (les segments des autres niveaux indiquent « pas de recette pour ce minerai »), ou activer Tourner quand même pour travailler au meilleur niveau qu'il a.
- **Bloquée sur « Attend le x*N* ».** Tourner quand même est désactivé et le plafond est au-dessus de ce que couvrent les réservoirs. Baisser le plafond en cliquant sur un
  niveau inférieur, ou activer Tourner quand même.
- **Un objet n'est pas pris par un port d'entrée.** Ce n'est pas un minerai que la raffinerie peut traiter, ou la Chambre
  d'enrichissement de Mekanism n'a pas de recette pour lui : il est refusé, c'est voulu ; le trier avant la raffinerie.
- **Deux raffineries ne peuvent partager ni un port ni une pièce** : la seconde ne se forme pas et dit quel bloc est pris. Elles ne peuvent se chevaucher que là où l'une des deux laisse une case libre.
