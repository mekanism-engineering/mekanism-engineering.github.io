<!-- source: 15c627afa026abc02ef0e4b3916e646a67e9864f -->
# Quantum Digital Time Overclocker

> Le Time Overclocker pour toute une zone : on règle un cube autour de lui, on liste ce qu'il faut accélérer, on appuie
> sur Démarrer, et toutes les machines, générateurs et plantes du cube vont plus vite. Rayon jusqu'à 18, filtres comme ceux
> du Quantum Digital Miner, et énergie d'une fréquence quantique si on le veut.

| | |
|---|---|
| Type | Machine |
| Taille | Emprise de 3 × 3, 2 blocs de haut (la taille d'un Digital Miner) |
| Énergie | 71 J par tick supplémentaire donné (`quantum_digital_time_overclocker.energyPerExtraTick`), 24 000 000 J de stockage (`energyStorage`). Elle prend l'énergie par les mêmes ports qu'un Quantum Digital Miner : gauche, droite et dessous |
| Améliorations | Aucune |
| Configuration des faces | Non. Les ports sont fixes : énergie par les deux côtés et par le dessous, à choisir entre Local et Quantum depuis la carte Énergie |

## Ce qu'il fait

Le Quantum Digital Time Overclocker accélère toutes les machines, tous les générateurs et toutes les plantes d'un cube
autour de lui, au lieu d'un seul bloc comme le [Time Overclocker](Time-Overclocker.md). Il fonctionne comme le Quantum
Digital Miner : une zone, une liste, Démarrer.

- **Zone** : un cube autour de la machine, jusqu'à 18 blocs de chaque côté (`quantum_digital_time_overclocker.maxRadius`,
  de 1 à 18 ; 16 au départ). Min Y et Max Y coupent la zone par le bas et par le haut.
- **Démarre à l'arrêt, en mode Liste blanche, liste vide** : rien n'est accéléré tant qu'on ne l'a pas listé et qu'on n'a pas
  appuyé sur **Démarrer**. En mode **Liste noire**, il accélère tout dans la zone sauf les blocs listés.
- **Filtres sur des blocs, des tags de blocs et des mods entiers**, jusqu'à 64 entrées, avec une fenêtre de recherche et
  des suggestions de blocs (Cultures, Fours, Machines Mekanism). Les listes de filtres s'enregistrent sous un nom et se
  rechargent.
- **Vitesse** : jusqu'à x1024, fixée par le serveur (`speed`, de 2 à 1 024) : à pleine vitesse, chaque bloc de la zone travaille 1 024 fois
  par tick de jeu, soit 1 023 ticks supplémentaires en plus du sien. Tant que le serveur est chargé (ticks de plus de 45 ms), toutes ces machines
  sont tenues à x256 ; après 30 secondes calmes, elles reviennent à x1024. Un serveur démarre toujours à x256. Les propriétaires reçoivent les messages
  de chat « Serveur chargé : Overclockers limités à x256. » et « Overclockers de retour à x1024. » La vitesse ne se choisit pas sur la machine. Les réglages
  `maxMultiplier` et `maxExtraTicksPerServerTick` (20 000) du Time Overclocker s'appliquent toujours.
- **La canne à sucre et le cactus** montent d'un coup à 3 de haut, quelle que soit la vitesse. Les cultures, les buissons de baies sucrées, la verrue du Nether et le cacao atteignent d'un coup leur dernier âge. Les pousses deviennent des arbres d'un coup. Les autres plantes
  poussent seulement plus vite.
- **Ce qu'il laisse tranquille** : il n'accélère jamais un autre Overclocker ni un bloc de la liste noire du Time
  Overclocker, et il laisse en paix les blocs qui ne changent jamais.
- **Trop de blocs** : il garde les blocs les plus proches quand la zone dépasse la limite (4 096 par défaut, voir
  `targetCap`), et il balaie la zone peu à peu, quelques positions à la fois.
- **L'énergie** peut venir de la batterie de la machine ou d'une fréquence Quantum (la carte Énergie est Local ou
  Quantum ; QIO est refusé).

Son écran liste chaque sorte de bloc trouvée avec une barre pour la part de vitesse reçue. **Mûr** signifie que tous
les blocs de cette sorte sont terminés ; **En attente** signifie qu'aucun ne peut changer pour l'instant.
Ni l'un ni l'autre ne coûte d'énergie.

## Fabrication

```
 T
QDQ
SKS
```

- **T** : Noyau de téléportation
- **Q** (×2) : Entangloporteur quantique
- **D** : Quantum Digital Miner
- **S** (×2) : Supraquantum Time Overclocker
- **K** : Catalyzed Actinide Core

Les deux coins du haut restent vides.

La recette suit le réglage des Overclockers du serveur : elle est désactivée quand les recettes des Overclockers sont
coupées dans la configuration.

## Pour commencer

1. Posez la machine et donnez-lui de l'énergie par un côté ou par le dessous, ou reliez sa carte Énergie à une
   fréquence Quantum.
2. Ouvrez-la. Appuyez sur **Configuration** et choisissez le **rayon**, **Min Y** et **Max Y**. Chaque valeur se confirme avec
   son bouton de validation et ne se change que machine à l'arrêt.
3. Choisissez le **mode** : Liste blanche pour lister ce qu'il faut accélérer, Liste noire pour tout accélérer sauf la liste.
4. Appuyez sur **Nouveau filtre** et ajoutez des blocs, des tags ou des mods (par exemple un bloc de canne à sucre, ou un mod
   entier).
5. Appuyez sur **Démarrer**. **Réinitialiser** analyse de nouveau la zone.

Pour changer un réglage ensuite, appuyez d'abord sur **Arrêt**. Gardez un multibloc entier dans la zone : il est accéléré
par son bloc maître, qui doit être dans la zone.

## L'interface

![Interface du Quantum Digital Time Overclocker](images/quantum_digital_time_overclocker-gui.png)

- **État** : l'état de la machine, ce qu'elle fait et le mode.
- **Liste des blocs trouvés** : chaque sorte avec son nombre et une barre pour la part de vitesse reçue, ou **Mûr** ou
  **En attente**. Le panneau d'état affiche « Cibles : N » avec « max 4 096 » à côté, et le nombre de sortes.
- **Boutons** : **Démarrer**, **Arrêt**, **Configuration** (rayon, Min Y, Max Y, mode, filtres) et **Réinitialiser**.
- **Carte Énergie** : batterie locale, ou fréquence Quantum.
- **Onglet Redstone** : le contrôle redstone habituel.

### Filtres et listes de filtres enregistrées

Filtres sur des blocs, des tags de blocs et des mods, jusqu'à 64 entrées. La fenêtre de recherche trouve les tags et les
mods par leur nom. Les listes enregistrées portent un nom et se chargent sur une autre machine.

## Automatisation

- **L'énergie** entre par les deux côtés et par le dessous, comme sur un Quantum Digital Miner.
- Rien d'autre n'entre ni ne sort : la machine ne déplace ni objets ni fluides.
- La carte Énergie peut puiser dans une fréquence Quantum.

## Configuration

Configuration serveur, section `quantum_digital_time_overclocker` :

| Clé | Défaut | Plage | Rôle |
|---|---|---|---|
| `maxRadius` | 18 | 1–18 | Plus grand rayon réglable par un joueur |
| `scanBudget` | 256 | | Positions examinées par tick pendant l'analyse de la zone |
| `targetCap` | 4 096 | | Nombre maximal de blocs accélérés par une machine à la fois |
| `speed` | 1 024 | 2–1 024 | Nombre de fois où chaque cible travaille par tick de jeu (1 024 = 1 023 ticks supplémentaires) |
| `energyPerExtraTick` | 71 J | | Énergie payée pour chaque tick supplémentaire |
| `energyStorage` | 24 000 000 J | | Taille de la batterie |

## Conseils et dépannage

- **Rien n'est accéléré** : une machine neuve est à l'arrêt, en mode Liste blanche avec une liste vide. Ajoutez un filtre,
  puis Démarrer.
- **« Rien à accélérer »** : la zone ne contient aucun bloc qui corresponde à la liste.
- **Mûr et En attente ne coûtent rien** : un champ entièrement poussé ne consomme pas d'énergie.
- **Au plafond** (Cibles égale à max) : la zone contient plus de blocs que la limite. Réduisez le rayon ou resserrez la
  liste.
- **Alertes sur l'écran de la face avant** : `ALERTE · SANS ÉNERGIE`, `ALERTE · PLAFOND ATTEINT` (la limite de ticks
  supplémentaires du serveur) et `ALERTE · DÉSACTIVÉ` (le serveur a désactivé les Time Overclockers). Arrêté par la
  redstone, il affiche `PAUSE` et « retenu par la redstone ».
