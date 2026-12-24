<!-- source: 598d51b6725c5f44b4c2fb7117e97839b9a1461a -->
# Supraquantum Annihilator

> Une épée qui tue tout ce qu'elle frappe, tant que sa batterie tient la charge, et qui lance une Singularité d'antimatière qui attire et tue tout ce qui vit autour du point où elle s'ouvre.

| | |
|---|---|
| Type | Objet (épée) |
| Ajouté en | 2.0 |
| Taille | 1 objet, ne s'empile pas |
| Énergie | 2 500 000 J (1 million de FE) par coup chargé ; batterie de 250 000 000 J |
| Améliorations | aucune |
| Configuration des faces | non |

## Ce qu'il fait

Le Supraquantum Annihilator a deux pouvoirs.

**La lame.** Un coup porté par un joueur, l'épée dans la main principale, **prend 2 500 000 J à sa batterie** (1 million de FE) et inflige la plus grande quantité de dégâts que le jeu puisse contenir. L'épée a besoin d'au moins 2 500 000 J dans la batterie pour cela. La batterie contient 250 000 000 J (100 millions de FE), soit 100 coups chargés. Quand la batterie est trop basse, l'épée n'est qu'une arme à 8 de dégâts (7 pour l'épée et 1 pour la main), avec la vitesse d'attaque affichée 1,6. Tout ce qui n'est pas un coup du joueur lui-même avec l'épée dans la main principale est un coup ordinaire, et l'épée ne prend rien à sa batterie pour lui.

Les règles du jeu s'appliquent toujours à un coup chargé : un Totem d'immortalité, un bouclier, l'armure, l'immunité des joueurs en mode Créatif, et les règles du serveur pour frapper d'autres joueurs.

**La Singularité d'antimatière.** Maintenir le clic droit charge une Singularité, et le relâcher la lance. La Singularité attire les êtres vivants vers son centre puis implose (voir plus bas). Plus on maintient longtemps, plus elle coûte de carburant, plus elle porte loin, et plus l'épée met de temps à se recharger.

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

L'Unstable Supraquantum Annihilator demande deux Radiation Stabilizer et un Catalyzed Actinide Core, et chaque Stabilizer prend un Catalyzed Actinide Core dans sa propre recette : trois cœurs en tout.

Mettre l'Unstable Supraquantum Annihilator dans le **Nucléosynthétiseur antiprotonique** de Mekanism avec **3 000 mB d'Antimatière**. L'opération dure 1 000 ticks (50 secondes), et donne le Supraquantum Annihilator.

## La batterie

La batterie se charge comme n'importe quel objet à énergie de Mekanism, par exemple depuis l'emplacement d'énergie d'un Cube d'énergie. Elle accepte jusqu'à 100 000 J par tick. Son infobulle montre l'énergie stockée.

## La Singularité

La Singularité a besoin de carburant, gardé dans un petit réservoir de l'épée. Le carburant est choisi par le serveur (voir Configuration), et par défaut c'est l'**Antimatière** :

| Carburant | Coût d'un lancer (du clic court à la pleine charge) | Réservoir |
|---|---|---|
| Antimatière (défaut) | 100 à 1 000 mB | 10 000 mB |
| Polonium | 2 000 à 20 000 mB | 200 000 mB |
| Carburant D-T | 2 000 à 20 000 mB | 200 000 mB (demande Mekanism: Generators) |

Sans Mekanism: Generators, le réglage Carburant D-T (`DT_FUEL`) désactive la Singularité, et un seul avertissement est écrit dans le journal. Le réservoir n'accepte que le carburant que le serveur a choisi. Un réservoir qui contient déjà un autre produit chimique le garde. L'épée ne peut pas lancer avec lui, et rien ne peut le vider. Remettre le serveur sur ce carburant pour l'utiliser.

Le carburant se remplit de l'extérieur, par exemple depuis l'emplacement d'objet d'un Réservoir chimique de Mekanism qui en contient. La seule façon de vider le réservoir est d'utiliser la Singularité.

### Le lancer

Maintenir le clic droit pour charger, relâcher pour lancer. On marche plus lentement pendant la charge, et on ne peut pas frapper, comme avec un arc. Pendant la charge, un anneau au sol, là où l'on vise, montre la portée qu'aurait le lancer à cet instant ; il s'élargit avec la charge. Un clic sur un bloc garde l'utilisation de ce bloc (un coffre s'ouvre encore).

Le serveur lit la charge d'après le temps de maintien : sous 5 ticks elle est nulle (le lancer coûte le minimum), puis elle monte jusqu'à son maximum à 60 ticks (3 secondes). Si le réservoir ne peut pas payer la charge atteinte, le lancer se fait à la plus forte charge qu'il peut payer. Sous le coût minimum, rien n'est lancé.

| Charge | Carburant (antimatière) | Portée de l'attraction | Recharge |
|---|---|---|---|
| Nulle (clic court) | 100 mB | 8 blocs | 10 secondes (200 ticks) |
| Pleine (3 secondes de maintien) | 1 000 mB | 16 blocs | 30 secondes (600 ticks) |

Entre les deux, le coût, la portée et la recharge montent en ligne droite avec la charge.

Un lancer ne marche que si :

- le carburant existe dans ce jeu ;
- le joueur a le droit de construire (donc pas en mode Aventure) ;
- l'épée n'est pas en recharge : **10 à 30 secondes** (200 à 600 ticks) après un lancer, selon la charge ;
- le réservoir contient assez de carburant du genre configuré.

La Singularité vole jusqu'au point visé, à **8 blocs** au plus, en environ une demi-seconde. Si on ne vise rien, elle continue de voler jusqu'à toucher un bloc ou un être vivant, et elle tombe : presque droit au début, puis de plus en plus. Lancée à l'horizontale par un joueur debout, elle touche un sol plat à environ **50 blocs**, et s'ouvre là. Elle s'ouvre aussi au bord de la zone chargée et active, et après 600 ticks (30 secondes) au plus. Si elle tombe hors du monde, elle est perdue.

Ensuite, pendant **2 secondes** (40 ticks), elle **attire tout être vivant à sa portée** (8 à 16 blocs, selon la charge) vers son centre. À la fin elle **implose** et tue ce qu'elle tient. Les butins et l'expérience de ce qui meurt tombent au centre.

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
| `singularityFallDistance` | `50` | 10 à 100 | Distance, en blocs, que parcourt une Singularité lancée à l'horizontale par un joueur debout avant de toucher un sol plat. Un nombre plus petit la rend plus lourde. Un lancer sur un bloc à moins de 8 blocs ne change pas. |
| `annihilatorEnabled` | `true` | `true`, `false` | `false` interdit l'épée : elle ne peut plus être fabriquée, et une épée déjà possédée reste dans l'inventaire mais n'inflige que ses 8 de dégâts et ne lance rien. Son infobulle le dit. |
| `annihilatorHitCost` | `1,000,000` RF | 0 à 100 000 000 | Énergie d'un coup chargé (1 RF = 2,5 J). |
| `annihilatorHitDamage` | `0` | 0 à 1 000 000 | Dégâts d'un coup chargé ; `0` : sans limite. L'infobulle montre une valeur réglée. |
| `singularityEnabled` | `true` | `true`, `false` | `false` interdit la Singularité ; le coup reste. |
| `singularityDamage` | `0` | 0 à 1 000 000 | Dégâts de l'implosion ; `0` : sans limite. |
| `singularityRadius` | `8` | 1 à 16 | Rayon en blocs d'une Singularité sans charge ; une charge pleine le double. |
| `singularityAntimatterCost` | `100` | 1 à 10 000 | mB d'antimatière pour un lancer sans charge. |
| `singularityAntimatterMaxCost` | `1,000` | 1 à 10 000 | mB d'antimatière pour un lancer à pleine charge ; une valeur sous celle sans charge compte comme égale à elle. |

Les chiffres de cette page sont les valeurs par défaut. Un changement fait pendant que le jeu tourne s'applique tout de suite sur le serveur, sauf pour les recettes, qui suivent au prochain `/reload` ou redémarrage. Sur un serveur dédié, les joueurs déjà connectés voient les nouveaux chiffres dans l'infobulle, et la nouvelle taille du cercle de charge, après s'être reconnectés.

## Conseils et dépannage

- Un coup qui ne tue pas : vérifier la batterie. Sous 2 500 000 J, l'épée n'inflige que 8 de dégâts.
- Le clic droit ne fait rien : vérifier le réservoir, la recharge (10 à 30 secondes), et que vous n'êtes pas en mode Aventure.
- On ne peut pas blesser un autre joueur avec elle là où le serveur interdit le PvP, et cela comprend la Singularité.
