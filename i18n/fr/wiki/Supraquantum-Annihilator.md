<!-- source: 709cc064ad3108f21ab4821bd408158df61ede0e -->
# Supraquantum Annihilator

> Une épée qui tue tout ce qu'elle frappe, tant que sa batterie tient la charge, et qui lance une Singularité d'antimatière qui attire et tue tout ce qui vit autour du point où elle s'ouvre.

| | |
|---|---|
| Type | Objet (épée) |
| Ajouté en | 2.0 |
| Taille | 1 objet, ne s'empile pas |
| Énergie | 50 000 J par coup chargé ; batterie de 250 000 000 J |
| Améliorations | aucune |
| Configuration des faces | non |

## Ce qu'il fait

Le Supraquantum Annihilator a deux pouvoirs.

**La lame.** Un coup porté par un joueur, l'épée dans la main principale, **prend 50 000 J à sa batterie** (20 000 FE) et inflige la plus grande quantité de dégâts que le jeu puisse contenir. L'épée a besoin d'au moins 50 000 J dans la batterie pour cela. La batterie contient 250 000 000 J (100 millions de FE), soit 5 000 coups chargés. Quand la batterie est trop basse, l'épée n'est qu'une arme à 8 de dégâts (7 pour l'épée et 1 pour la main), avec la vitesse d'attaque affichée 1,6. Tout ce qui n'est pas un coup du joueur lui-même avec l'épée dans la main principale est un coup ordinaire, et l'épée ne prend rien à sa batterie pour lui.

Les règles du jeu s'appliquent toujours à un coup chargé : un Totem d'immortalité, un bouclier, l'armure, l'immunité des joueurs en mode Créatif, et les règles du serveur pour frapper d'autres joueurs.

**La Singularité d'antimatière.** Un clic droit lance une Singularité, qui attire les êtres vivants vers son centre puis implose (voir plus bas).

L'épée s'empile par 1, a la rareté Épique, ne peut pas se casser et ne peut pas être enchantée. L'objet lui-même ne prend aucune énergie à la batterie du simple fait d'être utilisé : l'énergie part seulement quand un coup chargé touche.

## Fabrication

L'épée demande trois étapes de fabrication.

### 1. Unstable Supraquantum Annihilator

```
_ P _
S K S
_ D _
```

- **P** : Penning Trap Cell, ×1
- **S** : Radiation Stabilizer, ×2
- **K** : Catalyzed Actinide Core, ×1
- **D** : un Hohlraum plein (son réservoir plein d'un carburant de fusion ; demande Mekanism: Generators), ×1

(`_` est une case vide.) Résultat : 1 Unstable Supraquantum Annihilator.

**Sans Mekanism: Generators**, le même motif est utilisé avec **D** = une Pastille de Polonium (`mekanism:pellet_polonium`).

Les recettes de la Penning Trap Cell, du Radiation Stabilizer et du Catalyzed Actinide Core sont sur la page de l'[Antiproton Catalysis Chamber](Antiproton-Catalysis-Chamber.md).

### 2. Supraquantum Annihilator

Mettre l'Unstable Supraquantum Annihilator dans le **Nucléosynthétiseur antiprotonique** de Mekanism avec **3 000 mB d'Antimatière**. L'opération dure 1 000 ticks (50 secondes), et donne le Supraquantum Annihilator.

## La batterie

La batterie se charge comme n'importe quel objet à énergie de Mekanism, par exemple depuis l'emplacement d'énergie d'un Cube d'énergie. Elle accepte jusqu'à 100 000 J par tick. Son infobulle montre l'énergie stockée.

## La Singularité

La Singularité a besoin de carburant, gardé dans un petit réservoir de l'épée. Le carburant est choisi par le serveur (voir Configuration), et par défaut c'est l'**Antimatière** :

| Carburant | Coût d'un lancer | Réservoir |
|---|---|---|
| Antimatière (défaut) | 50 mB | 1 000 mB (20 lancers) |
| Polonium | 1 000 mB | 20 000 mB |
| Carburant D-T | 1 000 mB | 20 000 mB (demande Mekanism: Generators) |

Sans Mekanism: Generators, le réglage Carburant D-T (`DT_FUEL`) désactive la Singularité, et un seul avertissement est écrit dans le journal. Le réservoir n'accepte que le carburant que le serveur a choisi. Un réservoir qui contient déjà un autre produit chimique le garde. L'épée ne peut pas lancer avec lui, et rien ne peut le vider. Remettre le serveur sur ce carburant pour l'utiliser.

Le carburant se remplit de l'extérieur, par exemple depuis l'emplacement d'objet d'un Réservoir chimique de Mekanism qui en contient. La seule façon de vider le réservoir est d'utiliser la Singularité.

### Le lancer

Faire un clic droit pour lancer. Un clic sur un bloc garde l'utilisation de ce bloc (un coffre s'ouvre encore).

Un lancer ne marche que si :

- le carburant existe dans ce jeu ;
- le joueur a le droit de construire (donc pas en mode Aventure) ;
- l'épée n'est pas en recharge : **10 secondes** (200 ticks) après un lancer ;
- le réservoir contient assez de carburant du genre configuré.

La Singularité vole jusqu'au point visé, à **8 blocs** au plus, en environ une demi-seconde. Si on ne vise rien, elle continue de voler jusqu'à toucher un bloc ou un être vivant, pendant 100 ticks (5 secondes) au plus avant de s'ouvrir là où elle est.

Ensuite, pendant **2 secondes** (40 ticks), elle **attire tout être vivant à moins de 8 blocs** vers son centre. À la fin elle **implose** et tue ce qu'elle tient. Les butins et l'expérience de ce qui meurt tombent au centre.

Ce qu'elle touche et ne touche pas :

- Elle ne touche que les **êtres vivants**. Elle ne change pas les blocs, et elle ne déplace ni les objets ni les orbes d'expérience.
- Elle **épargne** : le lanceur, la monture et les animaux du lanceur, les spectateurs, les supports d'armure, ce qui est déjà mort, les joueurs en mode Créatif, les joueurs que le lanceur n'a pas le droit de blesser (les règles de PvP et d'équipe du serveur), et tout ce qui se trouve dans une zone protégée (protection du point d'apparition, revendications).
- Elle se termine **sans effet** si le lanceur se déconnecte, meurt ou change de dimension, ou si le chunk de son centre n'est pas chargé à l'implosion.
- Elle n'est jamais sauvegardée : une Singularité en vol est perdue quand le monde s'arrête.

## L'infobulle

L'infobulle de l'épée montre, dans l'ordre : l'énergie stockée ; le carburant et la quantité dans le réservoir (par exemple « x / y mB »), qui nomme le produit chimique réellement dans le réservoir, ou le carburant configuré quand le réservoir est vide ; « Clic droit : Singularité d'antimatière » (ces deux lignes seulement quand la Singularité est disponible) ; « Incassable » ; et les dégâts et la vitesse sous « Dans la main principale : ». La ligne des dégâts change quand la batterie contient assez d'énergie pour un coup chargé.

## Configuration

Section `supraquantum_annihilator` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `singularityFuel` | `ANTIMATTER` | `ANTIMATTER`, `POLONIUM`, `DT_FUEL` | Le produit chimique que l'épée brûle pour lancer sa Singularité. |

## Conseils et dépannage

- Un coup qui ne tue pas : vérifier la batterie. Sous 50 000 J, l'épée n'inflige que 8 de dégâts.
- Le clic droit ne fait rien : vérifier le réservoir, la recharge de 10 secondes, et que vous n'êtes pas en mode Aventure.
- On ne peut pas blesser un autre joueur avec elle là où le serveur interdit le PvP, et cela comprend la Singularité.
