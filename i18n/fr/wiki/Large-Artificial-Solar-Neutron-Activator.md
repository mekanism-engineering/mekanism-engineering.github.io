<!-- source: 84629414a65d683908b46b001c16e12f1a83a685 -->
# Large Artificial Solar Neutron Activator

> Une étoile multibloc de 3×3×3 qui active des produits chimiques sans plafond propre, et fabrique du Polonium Plasma six fois plus vite que le petit ASNA.

| | |
|---|---|
| Type | Machine multibloc |
| Ajouté en | 2.0 |
| Taille | Cube creux de 3×3×3 |
| Énergie | 39 J par opération, pris sur sa propre charge ; la charge contient 8 000 000 J |
| Améliorations | aucune |
| Configuration des faces | non |

Le nom dans le jeu est **Large ASNA**, et son écran s'intitule « Large Artificial Sun » ; les pièces utilisent la même forme courte, comme « Large ASNA Casing ». C'est la grande version de l'[Artificial Solar Neutron Activator](Artificial-Solar-Neutron-Activator.md), et elle fonctionne de la même façon : pas de soleil, une charge remplie par un laser, les recettes de l'Activateur à neutrons solaires de Mekanism, et le Polonium Plasma.

## Ce qu'elle fait

- Elle fait **autant d'opérations en un tick que son entrée, la place dans sa sortie et sa charge le permettent**. Contrairement à la petite machine, elle n'a pas de limite de débit propre.
- Elle prend d'abord les recettes de l'Activateur à neutrons solaires de Mekanism, puis la recette du Polonium Plasma.
- Sa **charge** est remplie par un **Amplificateur laser** de Mekanism qui tire dans le milieu de son toit. Elle démarre quand la charge est pleine, et s'arrête quand la charge ne peut plus payer une opération.
- Elle contient 80 000 mB dans chacun de ses deux réservoirs.

Chaque opération coûte 39 J sur la charge, et dégage 1 de chaleur pour chaque joule qu'elle prend (la petite machine en dégage 0,8). Un cube qui attend parce que sa sortie est pleine, ou se vide lentement, continue de chauffer comme un cube à plein régime tant qu'un Laser l'alimente.

## Construire la structure

Le Large ASNA est un cube creux, de 3 blocs de côté, avec un vide au milieu :

- Les **20 cases des arêtes** (8 coins et 12 milieux d'arête) sont du **Large ASNA Casing**.
- Le **milieu du toit** est la **Large ASNA Laser Focus Matrix**, le bloc qui reçoit le laser.
- Les **5 autres cases au milieu des faces** sont du casing ou des ports.
- La **case centrale** reste vide.

Le cube a besoin d'**au moins deux Large ASNA Gas Ports** et d'**un Large ASNA Heat Port**. Un cube auquel il en manque un ne se forme pas, et ne dit pas lequel.

Un Gas Port est une entrée ou une sortie. Faire Maj + clic droit dessus avec un **Configurateur** de Mekanism pour changer. Un Gas Port qu'on vient de poser est une entrée : en régler au moins un en sortie.

Deux règles sur les faces :

- Le **milieu du toit doit être la Large ASNA Laser Focus Matrix**, jamais du casing ni un port : c'est le bloc dans lequel tire l'Amplificateur laser. Elle ne va nulle part ailleurs dans le cube.
- Le **Verre structurel n'est pas accepté** dans cette structure, contrairement à l'[Antiproton Catalysis Chamber](Antiproton-Catalysis-Chamber.md).

## Fabrication

### Large ASNA Casing

```
H P H
P X P
H P H
```

- **H** : Feuille de PE-HD, ×4
- **P** : n'importe quelle Pastille de Polonium (`c:pellets/polonium`), ×4
- **X** : Boîtier en acier, ×1

Résultat : 1 Large ASNA Casing.

### Ports

Chaque port est fait de casing et d'un Circuit de contrôle ultime (`c:circuits/ultimate`, écrit **C** ci-dessous). **K** est le Large ASNA Casing.

| Port | Motif | Ingrédient en plus |
|---|---|---|
| Large ASNA Gas Port | `T K _` / `K C K` / `_ K _` | **T** : Tube pressurisé ultime |
| Large ASNA Heat Port | `H K _` / `K C K` / `_ K _` | **H** : Conducteur thermodynamique ultime |

(`_` est une case vide.) Chaque recette donne 1 port.

### Large ASNA Laser Focus Matrix

```
_ G _
K R K
_ G _
```

- **G** : Verre structurel, ×2
- **K** : Large ASNA Casing, ×2
- **R** : Bloc de redstone (`c:storage_blocks/redstone`), ×1

Résultat : 1 Large ASNA Laser Focus Matrix.

## Premiers pas

1. Construire le cube avec ses Gas Ports et son Heat Port, et la Large ASNA Laser Focus Matrix au milieu du toit. Régler les Gas Ports avec un Configurateur : au moins une entrée et une sortie.
2. Placer un **Amplificateur laser** de Mekanism au-dessus du milieu du toit, tourné vers le bas, et l'alimenter. La matrice s'allume tant que le laser l'atteint. Surveiller la charge sur l'écran. La structure démarre quand la charge est pleine.
3. Amener par tuyau le produit chimique à traiter dans un Gas Port réglé en **entrée**. Les produits sortent par les Gas Ports réglés en **sortie** : le réservoir de sortie les pousse dans ce que touchent ces ports, comme un tube ou un réservoir.
4. Raccorder un Conducteur thermodynamique à un **Heat Port** pour évacuer la chaleur. La chaleur ne quitte la machine que par les Heat Ports, du côté qui regarde vers l'extérieur.

Ouvrir l'écran par un clic droit sur n'importe quelle pièce : casing, matrice ou port.

## L'interface

- **Gauche** : le produit chimique d'entrée. **Droite** : le produit chimique de sortie.
- **Bord droit** : la barre de charge.
- **Milieu** : l'étoile et les textes de la machine.
- **Onglets** : chaleur et énergie à gauche, alerte à droite.

Il n'y a pas de cases de machine, et pas d'onglet de configuration, d'améliorations, de redstone ou de sécurité. Ce sont les ports qui décident de ce qui se connecte.

## Fabriquer du Polonium Plasma

Après toutes les recettes de l'Activateur à neutrons solaires, la machine en connaît une de plus :

| Entrée | Sortie |
|---|---|
| 640 mB de Polonium | 48 mB de Polonium Plasma |

Une opération de plasma prend **1 tick**, une à la fois. Pendant ce temps, elle prend **16 fois le débit de Mekanism × 39 J** sur la charge à chaque tick, soit 16 × 64 × 39 = 39 936 J par tick avec la valeur par défaut de Mekanism (64) pour `maxSolarNeutronActivatorRate`. Elle suit ce réglage. L'[Artificial Solar Neutron Activator](Artificial-Solar-Neutron-Activator.md) a besoin de 6 ticks pour la même opération.

Si un produit chimique est aussi l'entrée d'une des recettes d'activation propres à Mekanism, la recette de Mekanism l'emporte.

## Configuration

Section `large_artificial_solar_neutron_activator` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `largeArtificialActivatorEnergyPerOperation` | 39 | 1 à max | Joules qu'une opération prend sur la charge. |
| `largeArtificialActivatorChargeStorage` | 8 000 000 | 1 à max | Charge que la structure contient quand elle est pleine, en Joules. |
| `largeArtificialActivatorTankCapacity` | 80 000 | 1 000 à max | Capacité de chacun des deux réservoirs, en mB. |
| `largeArtificialActivatorHeatPerJoule` | 1,0 | 0,0 à 1,0 | Chaleur dégagée pour chaque Joule pris sur la charge. |

## Conseils et dépannage

- Le cube ne se forme pas : vérifier qu'il y a deux Gas Ports et un Heat Port, que la Large ASNA Laser Focus Matrix est au milieu du toit (avec du casing ou un port à cette place, un message nomme le bloc qu'il faut), qu'aucun Verre structurel n'est utilisé, et que la case centrale est vide.
- La structure ne fait rien au début : la charge doit avoir été pleine une fois. Vérifier que l'Amplificateur laser a de l'énergie et qu'il est tourné vers le milieu du toit.
- Comme elle n'a pas de limite de débit, la machine peut prendre beaucoup d'entrée et de chaleur d'un coup. S'assurer que le Heat Port est raccordé à quelque chose qui prend la chaleur.
