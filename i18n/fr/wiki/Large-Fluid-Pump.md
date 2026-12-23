<!-- source: 3ca87bec8991deb8555bf74add297af44b738d56 -->
# Large Fluid Pump

> Une seule pompe endgame de 3 × 3 × 3 au lieu d'une centaine de Pompes électriques.

![Large Fluid Pump](images/quantum_fluid_pump.png)

| | |
|---|---|
| Type | Multibloc (3 × 3 × 3, posé en une fois) |
| Taille | 3 × 3 × 3 blocs (un bloc principal, 26 blocs de structure invisibles posés automatiquement) |
| Énergie | 32 000 J/t (12 800 FE/t) sans amélioration, selon la formule d'amélioration de Mekanism ; 16 000 000 J (6 400 000 FE) stockés (`large_fluid_pump.energyUsage` / `energyStorage`) |
| Améliorations | Vitesse, Énergie, Filtre, Étouffement, Ancrage (les mises à niveau de Mekanism) ; le Stabilisateur de source, listé dans la fenêtre Améliorations après les mises à niveau de Mekanism |
| Configuration des faces | faces fixes : fluide en entrée à gauche, en sortie à droite ; énergie à l'arrière et en dessous. L'onglet de configuration ne peut qu'inverser l'entrée et la sortie du fluide. |

## Ce qu'elle fait

La Large Fluid Pump ne puise pas dans le monde par elle-même : elle pompe par le bout d'un réseau de Tuyaux
mécaniques de Mekanism branché sur sa prise d'aspiration. Tirer des tuyaux de la pompe jusqu'à une étendue d'eau ou de lave ;
le bout de cette ligne doit se trouver dans la source de fluide elle-même (le tuyau devient immergé), ou être rempli avec un seau.
Un tuyau simplement posé à côté ou au-dessus d'une source ne l'amorce pas. Le fluide suit ensuite le réseau de tuyaux
comme n'importe quel fluide de Mekanism, jusqu'au réservoir de la pompe.

- **L'eau** coule sans fin : la source reste en place, exactement comme avec la Pompe électrique de Mekanism.
- **L'eau lourde** s'obtient en pompant de l'eau avec une Mise à niveau du filtre installée (la mise à niveau de Mekanism, une au maximum) :
  la pompe donne la quantité d'eau lourde par seau de Mekanism (10 mB), réduite par une part configurée.
- **L'énergie** est payée à chaque tick où la pompe travaille quand elle prélève des sources (lave et autres fluides), en proportion du débit. Une source d'un fluide qui n'a pas de seau est laissée en place.
- Pour vider toute une zone sans tuyau, voir la [Quantum Digital Pump](Quantum-Digital-Pump.md).
- **La lave** est normalement consommée : chaque bloc source prélevé modifie réellement le monde, donc la pompe limite le nombre
  de sources prises en un tick et en cherche d'autres dans un rayon autour de l'aspiration.
- **La lave gardée par le Stabilisateur de source** reste en place au lieu d'être consommée, et ne s'épuise jamais. Depuis
  la 1.4.0, le Stabilisateur garde de la même façon n'importe quel autre fluide.
- **Les fluides d'autres mods** (tout fluide qu'un seau peut ramasser, y compris la Soul Lava) sont traités comme la lave : leurs blocs
  sources sont consommés, cherchés et limités de la même façon. Un Tuyau mécanique ne peut contenir que de l'eau ou de la lave, donc ces
  fluides amorcent la pompe autrement : une source du fluide doit toucher une face libre du **dernier tuyau** de la ligne d'aspiration.
  Un serveur peut couper cela (`otherFluids`) ou interdire certains fluides (`fluidBlacklist`).

Le réservoir ne contient jamais qu'un seul fluide à la fois ; rien n'est mélangé, rien n'est détruit. Si le fluide de l'aspiration
change alors que le réservoir contient encore l'ancien, la pompe vide ce qu'elle contient avant de changer.

## Fabrication

![Recette de la Large Fluid Pump](images/quantum_fluid_pump-recipe.png)

```
U Q U
A E A
U T U
```

- **U** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×4
- **Q** : Entangloporteur quantique, ×1
- **A** : Alliage atomique (`mekanism:alloys/atomic`), ×2
- **E** : Pompe électrique, ×1
- **T** : Réservoir de fluide ultime, ×1

Résultat : 1 Large Fluid Pump.

C'est une recette de fabrication spéciale : la Pompe électrique au centre peut déjà contenir de l'énergie, un fluide et des mises à niveau,
et ils passent dans la nouvelle pompe. Inutile de vider d'abord l'inventaire de la Pompe électrique : tout objet
qui ne trouve pas sa place dans le résultat (un seau, une batterie de rechange…) revient comme un reste de fabrication normal, jamais
détruit ni copié dans la pompe.

### Stabilisateur de source

![Stabilisateur de source](images/source_stabilizer_upgrade.png)

S'installe par un clic droit accroupi sur la pompe, l'objet en main, ou en le déposant sur l'emplacement d'entrée de la fenêtre Améliorations : les sources de lave restent
en place pendant que la pompe les puise, contre davantage d'énergie. Depuis la 1.4.0, il garde n'importe quel fluide, pas seulement la lave, à un prix propre à chaque fluide (voir la configuration plus bas) : eau x1, eau lourde x2, lave x4, tout autre fluide x5 par défaut.

![Recette du Stabilisateur de source](images/source_stabilizer_upgrade-recipe.png)

```
U P U
A T A
U P U
```

- **U** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×4
- **P** : Pastille d'antimatière (`mekanism:pellet_antimatter`), ×2
- **A** : Alliage atomique (`mekanism:alloys/atomic`), ×2
- **T** : Noyau de téléportation, ×1

Résultat : 1 Stabilisateur de source.

## Premiers pas

1. Fabriquer la pompe (voir plus haut). Utiliser une Pompe électrique déjà améliorée conserve son énergie, son fluide et ses mises à niveau.
2. Dégager un espace de 3 × 3 × 3 et poser la pompe. Casser plus tard n'importe lequel de ses 27 blocs donne un seul objet qui garde
   tout son contenu (réservoir, énergie, mises à niveau, Stabilisateur de source).
3. Depuis la face d'aspiration (à gauche par défaut, vue de face), tirer des Tuyaux mécaniques de Mekanism jusqu'à une source
   d'eau ou de lave. Le dernier tuyau de cette ligne doit être immergé : posé dans la source, ou rempli avec un
   seau.
4. Alimenter en énergie la face arrière, ou le dessous du bloc principal.
5. Brancher un tuyau ou un réservoir sur la face de sortie (à droite par défaut) pour recevoir le fluide ; sans cela, la pompe remplit
   son propre réservoir puis affiche « Sortie bloquée ».
6. Ouvrir l'écran pour lire ses lignes. Faire un clic droit accroupi sur n'importe lequel des 27 blocs de la pompe avec une Mise à niveau de la vitesse,
   énergétique, du filtre, de l'étouffement ou d'ancrage en main pour l'installer ; faire de même avec un Stabilisateur de source pour garder
   les sources (de lave ou, depuis la 1.4.0, de tout autre fluide) au lieu de les consommer.

## L'interface

![Interface de la Large Fluid Pump](images/quantum_fluid_pump-gui.png)

- **Écran**, trois lignes :
  1. « En marche », ou l'état qui arrête la pompe, dans sa couleur, avec un badge du Stabilisateur à droite (« Stabilisé » ou « Non stabilisé ») ;
  2. le fluide et son débit en mB par seconde (l'eau à 16 000 mB/t affiche 320 000 mB/s) ;
  3. ce que contient le réservoir, « stocké / capacité mB ».
- **Barre du réservoir** sous l'écran.
- **Cases à seau** à côté du réservoir : un seau ou un réservoir vide mis dans la case du haut se remplit depuis la pompe et sort par celle du bas.
  Un seau demande 1 000 mB dans le réservoir. Les tuyaux n'atteignent pas ces deux cases.
- **Emplacement d'énergie et barre d'énergie** à droite, avec l'onglet d'énergie : l'énergie stockée, avec l'avertissement habituel de Mekanism quand il n'y en a pas
  assez pour un tick.
- Le Stabilisateur de source est dans la fenêtre Améliorations.

La pompe dit toujours pourquoi elle ne déplace pas de fluide, elle n'attend jamais en silence.

La première ligne de l'écran donne l'état. Elle dit « En marche » tant que la pompe travaille. Sinon, elle nomme la cause :

| État | Signification |
|---|---|
| Aucune aspiration | Aucun tuyau n'est branché sur la prise d'aspiration. |
| Recherche | Cherche un réseau de tuyaux d'aspiration et une source valide. |
| Source perdue | La source que la pompe utilisait a disparu. |
| Sources épuisées | Il ne reste plus de source du fluide dans le rayon de recherche. |
| Aspiration déchargée | Un tuyau de la ligne d'aspiration est dans un chunk non chargé. |
| Aspiration sur un réseau de sortie | L'aspiration et l'une des sorties de la pompe partagent le même réseau de tuyaux. |
| Réseau d'aspiration trop grand | Le réseau de tuyaux de l'aspiration dépasse la limite configurée. |
| Fluide refusé par le serveur | Le débit de ce fluide est réglé à zéro sur le serveur. |
| Sortie bloquée | Le réservoir (ou le réseau au-delà) n'a plus de place. |
| Énergie insuffisante | Pas assez d'énergie pour un tick : rien ne bouge. |
| Changement de fluide : vidage | Le réservoir ou les tuyaux contiennent encore le fluide précédent ; il part d'abord. |
| Arrêtée par la redstone | Le contrôle par redstone retient la pompe à l'arrêt. |

Avec Jade ou WTHIT, l'affichage montre aussi une ligne « Entrée : ... » (OK, recherche, aucune aspiration, zone déchargée, source absente,
fluide incompatible, réseau partagé, réseau trop grand) et, pendant le pompage, l'état « Freinée par les tuyaux » quand les tuyaux du
réseau d'aspiration transportent moins que la pompe ne pourrait envoyer.

## Automatisation

Par défaut, l'aspiration est à gauche et la sortie à droite. L'énergie entre à l'arrière et sous le bloc principal. L'avant et le dessus n'ont aucune prise. Les faces sont fixes. On peut seulement inverser l'entrée et la sortie du fluide, avec le bouton de l'onglet de configuration ou un clic de Configurateur sur un flanc. Un comparateur
placé contre la prise de sortie lit le remplissage du réservoir, comme pour tout réservoir de fluide de Mekanism.

Casser la pompe, depuis n'importe lequel de ses blocs, donne un seul objet qui garde son réservoir, son énergie, ses Mises à niveau de la vitesse,
énergétiques, du filtre, de l'étouffement et d'ancrage, et son Stabilisateur de source s'il y en a un.

## Configuration

Section `large_fluid_pump` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `baseRate` | 16 000 | 1–10 000 000 | Eau fournie par tick sans Mise à niveau de la vitesse, en mB/t. |
| `lavaShare` | 0,75 | 0,0–1,0 | Part du débit d'eau appliquée à la lave consommée et aux autres fluides consommés. |
| `stabilizedLavaShare` | 0,75 | 0,0–1,0 | Part du débit d'eau appliquée à tout fluide autre que l'eau gardé par le Stabilisateur de source (la lave, et depuis la 1.4.0 les autres fluides). |
| `heavyWaterShare` | 0,75 | 0,0–1,0 | Multiplie la règle d'eau lourde par seau de Mekanism pour la Mise à niveau du filtre. |
| `maxSourcesPerTick` | 16 | 1–64 | Nombre maximal de blocs sources de lave (ou d'un autre fluide) que la pompe peut prendre au monde en un tick. |
| `sourceRadius` | 32 | 4–64 | Rayon autour de l'aspiration, en blocs, dans lequel les sources consommées sont cherchées. |
| `searchBudget` | 256 | 16–4 096 | Nombre maximal de blocs lus par la recherche de sources en un tick. |
| `energyUsage` | 32 000 J/t | 0–max | Énergie consommée par tick de travail sans amélioration. |
| `energyStorage` | 16 000 000 J | 1–max | Énergie stockée sans Mise à niveau énergétique. |
| `stabilizerEnergyMultiplier` | 4,0 | 1,0–64,0 | Multiplie la consommation d'énergie tant que le Stabilisateur de source garde une source de lave. |
| `stabilizerOtherFluidsMultiplier` | 5,0 | 1,0–1 000,0 | Le même multiplicateur pour tout fluide autre que l'eau, l'eau lourde et la lave. |
| `stabilizerFluids` | `minecraft:water=1`, `mekanism:heavy_water=2` | liste | Un `fluid_id=multiplicateur` par entrée (par exemple `allthemodium:soul_lava=8`) ; une entrée l'emporte sur les deux multiplicateurs ci-dessus. La liste noire des fluides passe toujours en premier. |
| `tankCapacity` | 2 000 000 mB | 1 000–max | Capacité du réservoir de la pompe. |
| `digitalPumpCapacity` | 1 000 000 mB | 1 000–max | Ce que la [Quantum Digital Pump](Quantum-Digital-Pump.md) stocke au total, tous les fluides dans la même capacité (1 000 seaux) ; elle s'arrête quand le total est atteint. Une nouvelle valeur s'applique quand le chunk de la pompe se recharge ; une valeur plus petite retire alors le surplus. |
| `intakeMaxPipes` | 2 048 | 1–65 536 | Plus grand réseau de tuyaux d'aspiration que la pompe parcourt. |
| `intakePipesPerTick` | 64 | 1–4 096 | Tuyaux du réseau d'aspiration parcourus en un tick. |
| `intakeRecheckTicks` | 20 | 1–1 200 | Ticks entre deux vérifications que l'aspiration est toujours en place. |
| `fluidloggedPipeIntake` | true | n/a | Autorise un Tuyau mécanique immergé (ou rempli au seau) à amorcer la pompe avec de l'eau ou de la lave. |
| `otherFluids` | true | n/a | Pompe les fluides autres que l'eau et la lave : une source qui touche une face libre du dernier tuyau amorce la pompe, et ses sources sont prélevées comme celles de la lave. À `false`, la pompe ne gère que l'eau et la lave. |
| `stabilizedLavaEnergyPerMb` | 50,0 J | 0,0–1 000 000,0 | Énergie minimale coûtée par chaque mB de fluide gardé par le Stabilisateur, quelles que soient les Mises à niveau énergétiques. |

La configuration serveur a aussi une section `[fluids]` : `fluidBlacklist` (une liste d'identifiants de fluides, vide par défaut) nomme les fluides que le mod ne prélève jamais dans le monde, eau et lave comprises. Elle s'applique à cette pompe et à la [Quantum Digital Pump](Quantum-Digital-Pump.md).

## Conseils et dépannage

- « Recherche » ou « Aucune aspiration » (dans Jade ou WTHIT, « Entrée : recherche » ou « Entrée : aucune aspiration ») : vérifier qu'un réseau de Tuyaux mécaniques va de la face d'aspiration jusqu'à une
  source. Pour l'eau et la lave, le dernier tuyau doit être posé dans la source (ou rempli avec un seau) : un tuyau sec
  qui touche ou surplombe simplement la source ne compte pas. Pour un fluide d'un autre mod, une source doit toucher une face libre
  du dernier tuyau de la ligne (pas d'un tuyau du milieu). Un fluide que le serveur liste dans `fluidBlacklist` n'amorce jamais la pompe.
- « Freinée par les tuyaux » (affiché par Jade ou WTHIT ; l'écran indique « En marche ») : la capacité totale des tuyaux du réseau d'aspiration est inférieure à ce que la pompe pourrait envoyer. Les
  niveaux de tuyaux de Mekanism s'additionnent par réseau (de base 2 000 mB, avancé 8 000 mB, d'élite 32 000 mB, ultime 128 000 mB) ; utiliser
  des tuyaux plus grands ou plus nombreux sur cette ligne.
- « Aspiration sur un réseau de sortie » (« Entrée : réseau partagé » dans Jade ou WTHIT) : la ligne de tuyaux d'aspiration et l'une des sorties de la pompe se retrouvent reliées au
  même réseau. Les séparer, sinon la pompe renverrait sa propre sortie dans son aspiration.
- Les sources de lave sans Stabilisateur de source finissent par s'épuiser (la recherche ne va pas plus loin qu'un certain rayon) ; installer un
  Stabilisateur de source pour un approvisionnement sans fin, pour quatre fois le coût en énergie : et jamais moins de 50 J par mB,
  quelles que soient les Mises à niveau énergétiques installées, si bien que la lave stabilisée ne peut jamais alimenter un générateur gratuitement.
- L'eau lourde demande la Mise à niveau du filtre pendant que la pompe est sur de l'eau ; elle ne ralentit pas la pompe, elle change
  ce qui en sort.
- Installer le Stabilisateur de source par un clic droit accroupi sur la pompe avec lui, ou en le déposant sur l'emplacement d'entrée de la fenêtre Améliorations. La liste des mises à niveau de Mekanism est fermée, donc un addon ne peut pas y ajouter.
