<!-- source: b311d310de2f0296fe4a974fdabc3cfac685c916 -->
# Spallation Transmuter

> Tire un faisceau de protons dans du Spent Nuclear Waste et le transforme en Minor Actinides, la matière première de l'Antiproton Catalysis Chamber.

| | |
|---|---|
| Type | Machine (un bloc) |
| Ajouté en | 2.0 |
| Taille | 1 bloc |
| Énergie | 10 000 J par tick pendant qu'il travaille (4 000 FE/t) ; 2 000 000 J stockés |
| Améliorations | Mise à niveau de la vitesse, Mise à niveau énergétique, Mise à niveau de l'étouffement |
| Configuration des faces | Oui (produits chimiques et énergie) |

## Ce qu'il fait

Le Spallation Transmuter prend du **Spent Nuclear Waste** et en fait des **Minor Actinides**. Chaque opération utilise 10 mB de déchets et produit 1 mB de Minor Actinides, et la machine fait une opération par tick tant qu'elle a des déchets, de la place pour le résultat et de l'énergie. Les Minor Actinides sont le premier ingrédient d'un Catalyzed Actinide Core, fabriqué dans l'[Antiproton Catalysis Chamber](Antiproton-Catalysis-Chamber.md).

Si quelque chose manque (déchets, place dans le réservoir de sortie ou énergie), la machine attend, tout simplement. Rien n'est perdu, et elle reprend quand l'élément manquant revient.

## Fabrication

```
l C l
L X T
l C l
```

- **l** : n'importe quel lingot de plomb (`c:ingots/lead`), ×4
- **C** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×2
- **L** : Laser, ×1
- **X** : Boîtier en acier, ×1
- **T** : Baril de déchets radioactifs, ×1

Résultat : 1 Spallation Transmuter.

## Premiers pas

1. Placer le Spallation Transmuter et lui donner de l'énergie. L'énergie est acceptée par toutes les faces.
2. Amener le Spent Nuclear Waste à sa face **arrière** (la face opposée à l'avant) : un tuyau depuis l'endroit où on le garde, ou un objet Réservoir chimique qui en contient, placé dans la case d'entrée de l'écran.
3. Récupérer les Minor Actinides sur sa face **droite** (quand on regarde l'avant), avec un tuyau, ou en plaçant un objet Réservoir chimique vide dans la case de sortie.
4. Envoyer les Minor Actinides vers l'Antiproton Catalysis Chamber.

La machine ne peut être orientée que dans les quatre directions horizontales, jamais vers le haut ou vers le bas.

## L'interface

L'écran montre le réservoir de déchets à gauche et le réservoir de Minor Actinides à droite, avec le faisceau de protons et sa cible entre les deux. Une lampe et un texte ON/OFF se trouvent dans la barre de titre. La barre de charge de l'énergie est sur l'extension de gauche.

- **Case d'entrée** (marquée d'un moins) : un objet Réservoir chimique qui contient des déchets. La machine vide l'objet dans le réservoir de déchets.
- **Case de sortie** (marquée d'un plus) : un objet Réservoir chimique vide. La machine remplit l'objet à partir du réservoir de Minor Actinides.

Les onglets habituels de Mekanism sont aussi là : configuration des faces, configuration du transporteur, améliorations, sécurité, alerte et redstone.

Le réservoir de déchets n'accepte qu'un produit chimique qu'une recette de la machine utilise. Pour l'instant, cette recette est le Spent Nuclear Waste.

## Automatisation

| Face | Par défaut |
|---|---|
| Arrière | Entrée des déchets |
| Droite | Sortie des Minor Actinides |
| Toutes les faces | Entrée d'énergie |

Il n'y a pas de faces pour les objets : les deux cases de produits chimiques ne font que remplir et vider les réservoirs à partir d'objets Réservoir chimique. Une troisième case, dans l'extension d'énergie à gauche, charge la machine à partir d'un objet qui stocke de l'énergie. Un comparateur placé à côté de la machine lit le niveau de remplissage du réservoir de déchets. Les Actinides mineurs sont radioactifs : aucun Réservoir chimique ne les prend, sauf le créatif ; ils se stockent dans un Baril de déchets radioactifs. Un baril ne prend les produits chimiques que par le dessus et le dessous : le placer sous la machine (régler la face du dessous en sortie et activer l'éjection automatique) ou amener un tube pressurisé au-dessus ou au-dessous du baril.

Améliorations :

- **Mise à niveau de la vitesse** : double le nombre d'opérations par tick pour chaque amélioration installée. La machine utilise alors les déchets plus vite, et l'énergie selon la règle d'amélioration propre à Mekanism.
- **Mise à niveau énergétique** : baisse le coût en énergie et augmente le tampon, selon la règle propre à Mekanism.
- **Mise à niveau de l'étouffement** : machine plus silencieuse.

## Configuration

Section `spallation_transmuter` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `spallationEnergyUsage` | 10 000 | 0 à max | Joules par tick pendant qu'il travaille, sans améliorations. |
| `spallationEnergyStorage` | 2 000 000 | 1 à max | Joules stockés sans Mises à niveau énergétiques. |
| `spallationTankCapacity` | 10 000 | 1 000 à max | Capacité de chacun des deux réservoirs, en mB. |

## Conseils et dépannage

- Le rapport est fixe : 10 mB de déchets pour 1 mB de Minor Actinides. Un Catalyzed Actinide Core demande 1 000 mB de Minor Actinides, donc il faut 10 000 mB de déchets, ce qui est aussi la capacité par défaut du réservoir de déchets.
- La machine ne bouge pas tant que le réservoir de déchets est vide ou que le réservoir de sortie est plein. Vérifier d'abord la sortie : le réservoir de Minor Actinides de la Catalysis Chamber est peut-être plein.
- Utiliser les tubes pressurisés propres à Mekanism pour les produits chimiques.
