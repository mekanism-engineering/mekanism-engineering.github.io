<!-- source: 2091f739225d50dcf3419a2c61c355d2034eedc1 -->
# Antiproton Catalysis Chamber

> Un multibloc de 3×3×3 qui combine des Minor Actinides et de l'Antimatter en un Catalyzed Actinide Core, le cœur du Supraquantum Annihilator.

| | |
|---|---|
| Type | Machine multibloc |
| Ajouté en | 2.0 |
| Taille | Cube creux de 3×3×3 |
| Énergie | 100 000 J par tick pendant qu'elle travaille (40 000 FE/t) ; 1 000 000 000 J stockés |
| Améliorations | aucune |
| Configuration des faces | non |

## Ce qu'elle fait

L'Antiproton Catalysis Chamber ne fabrique qu'une chose : le **Catalyzed Actinide Core**. Chaque cycle prend 1 000 mB de **Minor Actinides** et 3 000 mB d'**Antimatter**, dure 1 000 ticks (50 secondes) et donne 1 Catalyzed Actinide Core. Il coûte 100 000 J à chaque tick du cycle, soit 100 000 000 J pour un Core.

La chambre ne démarre un cycle que si la case de sortie a de la place et si le tampon d'énergie contient au moins un tick d'énergie. Si l'énergie manque pendant le cycle, la progression s'arrête et reprend quand le courant revient. Les produits chimiques sont pris et le Core est livré au même instant, et si la case de sortie est encore pleine à la fin du cycle, la chambre attend qu'on la vide plutôt que de rien perdre. Les Minor Actinides viennent du [Spallation Transmuter](Spallation-Transmuter.md), et le Core va dans le [Supraquantum Annihilator](Supraquantum-Annihilator.md).

## Construire la structure

La chambre est un cube creux, de 3 blocs de côté, avec un vide au milieu :

- Les **20 cases des arêtes** (8 coins et 12 milieux d'arête) sont de l'**Antiproton Catalysis Chamber Casing**.
- Les **6 cases au milieu des faces** sont du casing, un port ou du **Verre structurel** de Mekanism. Le verre est facultatif.
- La **case centrale** reste vide.

La chambre a besoin d'**au moins deux Catalysis Gas Ports**, d'**un Catalysis Energy Port** et d'**un Catalysis Core Output Port**. On peut mettre un port sur n'importe laquelle des six faces, et en mettre plus que le minimum.

Si le cube ne se forme pas faute de port, le message d'échec dit « Formation impossible : il faut au moins deux … à la chambre » (Gas Ports) ou « au moins un … » (les autres ports), avec le nom du premier port manquant. Elle vérifie dans l'ordre Gas, Energy, Core Output.

## Fabrication

### Antiproton Catalysis Chamber Casing

```
H P H
P a P
H P H
```

- **H** : Feuille de PE-HD, ×4
- **P** : n'importe quelle Pastille de Polonium (`c:pellets/polonium`), ×4
- **a** : n'importe quel Alliage atomique (`mekanism:alloys/atomic`), ×1

Résultat : 1 Antiproton Catalysis Chamber Casing.

### Ports

Chaque port est fait de casing et d'un Circuit de contrôle ultime (`c:circuits/ultimate`, écrit **C** ci-dessous). **K** est l'Antiproton Catalysis Chamber Casing.

| Port | Motif | Ingrédient en plus |
|---|---|---|
| Catalysis Gas Port | `T K _` / `K C K` / `_ K _` | **T** : Tube pressurisé ultime |
| Catalysis Energy Port | `U K _` / `K C K` / `_ K _` | **U** : Câble universel ultime |
| Catalysis Core Output Port | `_ K _` / `K C K` / `_ K L` | **L** : Transporteur logistique ultime |

(`_` est une case vide.) Chaque recette donne 1 port.

## Premiers pas

1. Construire le cube avec du casing, en laissant le centre vide, et mettre au moins quatre ports sur les faces : deux Gas Ports, un Energy Port et un Core Output Port.
2. Faire un clic droit sur n'importe quel casing ou port : l'écran s'ouvre une fois la chambre formée.
3. Raccorder un tuyau de Minor Actinides à un Gas Port, un tuyau d'Antimatter à l'autre, et le courant à l'Energy Port.
4. Sortir les Cores par le Core Output Port, par exemple avec l'un des transporteurs logistiques de Mekanism, ou depuis la case de sortie de l'écran.

Chaque port ne sert **qu'à sa propre tâche** : un Gas Port prend les Minor Actinides et l'Antimatter, chacun dans son réservoir, et ne laisse rien sortir ; le port d'énergie atteint le tampon d'énergie, le port de sortie des Cores atteint la case de sortie. Aucun ne fait quoi que ce soit tant que le cube n'est pas formé. On ne peut pas ressortir l'énergie de la chambre depuis l'extérieur.

Les deux réservoirs n'acceptent que les produits chimiques que la recette de la chambre utilise, donc un tuyau ne peut pas les remplir avec autre chose.

## L'interface

- **Gauche** : le réservoir de Minor Actinides.
- **Droite** : le réservoir d'Antimatter.
- **Centre** : le cœur, avec la progression (« Core: N% »).
- **Case de sortie** : le Core apparaît ici, sous le réservoir de droite.
- **Extension de gauche** : la barre d'énergie et un carré.

Il n'y a pas d'onglet pour la configuration des faces, les améliorations, la sécurité ou la redstone : ce sont les ports qui décident de ce qui se connecte à quoi.

## Fabriquer les objets intermédiaires

Le Supraquantum Annihilator a besoin de deux pièces en plus du Core.

### Catalyzed Actinide Core

Fabriqué uniquement dans la chambre, comme décrit plus haut : 1 000 mB de Minor Actinides + 3 000 mB d'Antimatter, 1 000 ticks, 1 Core.

### Penning Trap Cell

```
a C a
P H P
a C a
```

- **a** : n'importe quel Alliage atomique (`mekanism:alloys/atomic`), ×4
- **C** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×2
- **P** : n'importe quelle Pastille d'antimatière (`c:pellets/antimatter`), ×2
- **H** : Feuille de PE-HD, ×1

Résultat : 1 Penning Trap Cell.

### Radiation Stabilizer

```
l H l
H a H
l H l
```

- **l** : n'importe quel lingot de plomb (`c:ingots/lead`), ×4
- **H** : Feuille de PE-HD, ×4
- **a** : Catalyzed Actinide Core, ×1

Résultat : 1 Radiation Stabilizer. L'Unstable Supraquantum Annihilator en demande deux et un cœur à lui, donc trois cœurs en tout.

## Configuration

Section `antiproton_catalysis_chamber` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `catalysisEnergyUsage` | 100 000 | 0 à max | Joules par tick pendant qu'un Core est fabriqué. |
| `catalysisEnergyStorage` | 1 000 000 000 | 1 à max | Joules que la chambre stocke. |
| `catalysisTankCapacity` | 10 000 | 3 000 à max | Capacité de chacun des deux réservoirs, en mB. Elle ne peut pas descendre sous 3 000, le maximum qu'un cycle prend. |

## Conseils et dépannage

- Si la chambre ne démarre jamais, vérifier que l'Energy Port est alimenté, que la case de sortie a de la place et que la jauge d'Antimatter ne montre aucun avertissement. L'avertissement apparaît quand le réservoir contient moins que ce que prend un cycle (3 000 mB).
- Si un cube refuse de se former et que le message ne parle pas d'un port, vérifier que les 20 cases des arêtes sont du casing et que la case centrale est vide.
