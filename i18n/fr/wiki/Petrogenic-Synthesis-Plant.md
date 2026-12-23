<!-- source: 0a699431de1b673869c3780b3bb3e7c799758090 -->
# Large Petrogenic Synthesizer

> Usine endgame de 3 × 3 × 3 blocs, posée en une fois : huit lignes de production côte à côte, chacune avec son
> propre produit.

![Large Petrogenic Synthesizer](images/petrogenic_synthesis_plant.png)

Les anciennes versions appelaient cette machine Petrogenic Synthesis Plant. Cette page l'appelle « la Plant » pour faire court.

| | |
|---|---|
| Type | Multibloc (3 × 3 × 3, posé en une fois) |
| Taille | 3 × 3 × 3 blocs (un bloc principal, 26 blocs de structure invisibles posés automatiquement) |
| Énergie | 1 280 J/t (512 FE/t) pour les huit lignes réunies, sur des Pierres sans amélioration ; 64 000 000 J (25 600 000 FE) stockés (`petrogenic_synthesis.plantEnergyUsage` / `plantEnergyStorage`) |
| Améliorations | Vitesse, Énergie, Étouffement, Ancrage (Mekanism) |
| Configuration des faces | non, ports fixes (comme le Quantum Digital Miner) |

## Ce qu'elle fait

La Plant est une structure compacte de 3 × 3 × 3 : une chambre centrale avec, en haut, un réservoir de verre de chaque côté, relié
à elle par de petits tuyaux (les tuyaux sont décoratifs), l'eau à gauche vue de face et la lave à droite. Chaque
réservoir montre si son tampon contient du fluide : il est **vide à 0 mB et plein dès le premier millibucket**, quel que soit le niveau exact (les
quantités exactes sont à l'écran), et l'eau et la lave sont indépendantes. Les produits que fabriquent les lignes s'affichent à l'écran,
pas sur le bloc.

C'est le [Petrogenic Synthesizer](Petrogenic-Synthesizer.md) à l'échelle industrielle : seize fois sa production pour
les mêmes améliorations, et dix fois moins d'eau et de lave par bloc à pleine vitesse. Elle fait tourner **huit lignes
de production indépendantes** côte à côte, chacune transformant l'eau et la lave en son propre produit, choisi dans la
même liste de 13 produits que la petite machine : une ligne peut rester vide, fabriquer le même produit qu'une autre
ligne ou autre chose ; changer le produit d'une ligne abandonne le bloc en cours, comme changer de recette sur
n'importe quelle machine Mekanism.

Deux grands tampons (eau, lave) alimentent toutes les lignes. Chacun se remplit de deux façons :

- **Par tuyau**, à l'un ou l'autre des deux ports de fluide fixes : chacun prend les deux fluides et envoie chacun dans son tampon.
- **À la main** : un seau ou un Réservoir de fluide Mekanism du bon fluide, placé dans l'emplacement de fluide de
  l'écran sous la jauge de ce tampon, le complète.

La Plant ne fabrique ni eau ni lave elle-même. Les Hydro Condenser Upgrades et Magma Synthesizer Upgrades de la 1.4 sont retirées
dans la 2.0 : aucune recette ne les fabrique, et un exemplaire dans votre inventaire est supprimé.

## Fabrication

![Recette de la Large Petrogenic Synthesizer](images/petrogenic_synthesis_plant-recipe.png)

```
S U S
T A T
S U S
```

- **S** : Petrogenic Synthesizer, ×4
- **U** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×2
- **T** : Réservoir de fluide ultime, ×2
- **A** : Alliage atomique (`mekanism:alloys/atomic`), ×1

Résultat : 1 Large Petrogenic Synthesizer.

## Premiers pas

1. Fabriquer la Plant (voir plus haut) : elle demande quatre Petrogenic Synthesizers, à fabriquer d'abord.
2. Dégager un espace de 3 × 3 × 3 et poser le bloc principal au centre de la couche du bas de cet espace ; les 26
   blocs de structure invisibles remplissent le reste automatiquement. La pose est refusée si l'une de ces 27 positions
   est occupée.
3. Relier un tuyau d'eau et un tuyau de lave aux deux ports de fluide, en haut du côté gauche et en haut du côté droit
   (vus de face). Chaque port prend les deux fluides : chaque tuyau peut aller d'un côté ou de l'autre. Un seau ou un Réservoir de fluide Mekanism du bon
   fluide fonctionne aussi, dans l'emplacement de fluide correspondant de l'écran.
4. Amener l'énergie au port en bas du dos.
5. Relier un tuyau d'objets ou un inventaire au port de sortie en bas de l'avant ; sinon, laisser les blocs finis
   s'accumuler dans le tampon propre à la Plant.
6. Ouvrir l'écran et cliquer sur l'une des huit cases de produit ; une fenêtre s'ouvre pour choisir le produit de cette
   ligne (Maj + clic sur un produit dans cette fenêtre pour le donner d'un coup à toutes les lignes).

## L'interface

![Interface de la Large Petrogenic Synthesizer](images/petrogenic_synthesis_plant-gui.png)

L'écran est haut (224 × 240 pixels) : s'il ne tient pas dans la fenêtre (par exemple avec une Taille de l'interface de 3 dans une fenêtre de 1280×720), baisser la Taille de l'interface.

- **Jauges d'eau et de lave** (à gauche, intitulées « Eau » et « Lave »), chacune avec un emplacement de seau dessous, qui prend un
  seau ou un Réservoir de fluide Mekanism de ce fluide. Survoler une jauge affiche la quantité à la manière de Mekanism, puis « Niveau : N % »,
  « Apporté par les tuyaux : +N mB/t » et « Utilisé par les lignes : −N mB/t ».
- **Écran d'aperçu** (au milieu) : le bloc de la ligne choisie, son nom, sa vitesse et son état (« En production », ou ce que la ligne attend : « En attente d'eau », « En attente de lave », « En attente d'énergie » ou « Sortie pleine » quand le tampon est plein). Le survoler affiche le débit total de la Plant, ou la première ligne qui attend et ce
  qui lui manque (« 12 blocs/s · ligne 3 : En attente d'eau »).
- **Lignes** : huit cases sur une rangée sous le titre « Lignes », avec le total à droite. Chacune montre le produit de sa ligne ;
  une ligne vide est un emplacement vide, et une ligne qui attend (ou tourne au ralenti) est rayée de la texture d'avertissement de
  Mekanism. Survoler une case affiche « Ligne N : produit », son débit en blocs/s, ce qu'elle attend (eau, lave, énergie ou place),
  « Clic : choisir son produit » et « Maj + clic : toutes les lignes ». Cliquer sur une case ouvre la **fenêtre de produit**, intitulée
  « Ligne N : produit » : tous les produits, 14 par page avec des flèches de page (survoler une flèche pour voir la page) ; un clic règle cette ligne, un Maj + clic règle
  les huit lignes, et le bouton **Vider la ligne** vide seulement celle-ci.
- **Tampon interne** (sous les cases) : l'étiquette « Tampon interne », le nombre rapporté à la capacité du tampon
  (par exemple « 120/2 304 ») et une barre. Le nombre est celui des blocs finis qui attendent une sortie.
- **Énergie** (extension sur le bord gauche de la fenêtre) : la barre d'énergie et l'onglet d'énergie de Mekanism (survoler l'onglet
  pour l'affichage d'énergie habituel de Mekanism, y compris l'énergie utilisée à ce tick) et un emplacement de recharge qui remplit la
  Plant directement depuis une batterie ou un Cube d'énergie.

## Automatisation

L'entrée d'eau et l'entrée de lave de la Plant, son port d'énergie et sa sortie d'objets sont **fixes** et ne
peuvent pas être réattribués : c'est l'approche que Mekanism suit pour le Mineur digital. Casser la Plant, depuis
n'importe lequel de ses 27 blocs, donne un seul objet qui garde les deux tampons, son énergie, les produits choisis pour ses lignes et ses
améliorations.

## Configuration

Section `petrogenic_synthesis` de `mekanismengineering-server.toml` (partagée avec le [Petrogenic
Synthesizer](Petrogenic-Synthesizer.md) ; seules les clés propres à la Plant sont listées ici) :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `plantLineTicks` | 5,0 | 0,05–72 000,0 | Ticks que met une ligne pour un bloc de Pierres sans Mise à niveau de la vitesse. |
| `plantEnergyUsage` | 1 280 J/t | 0–max | Énergie consommée par tick avec les huit lignes sur des Pierres, sans amélioration. |
| `plantEnergyStorage` | 64 000 000 J | 1–max | Énergie stockée sans Mise à niveau énergétique. |
| `plantTankCapacity` | 2 000 000 mB | 1 000–max | Capacité de chacun des deux tampons (eau, lave). |

Contrairement au Synthesizer, la consommation d'eau et de lave par bloc de la Plant n'augmente **pas** avec les Mises à
niveau de la vitesse : seule sa vitesse augmente. Les chiffres ci-dessous sont cumulés sur les huit lignes, pour des Pierres :

| Mises à niveau de la vitesse | Vitesse (cumulée) | Énergie | Eau (cumulée) | Lave (cumulée) |
|---|---|---|---|---|
| 0 | 32 blocs/s | 1 280 J/t | 400 mB/t | 400 mB/t |
| 4 | 101 blocs/s | 12 800 J/t | 1 265 mB/t | 1 265 mB/t |
| 8 | 320 blocs/s | 128 000 J/t | 4 000 mB/t | 4 000 mB/t |

## Conseils et dépannage

- Le tampon d'objets contient 2 304 objets répartis sur 36 emplacements ; une fois plein, une ligne qui n'a plus où mettre son
  produit cesse de consommer de l'eau, de la lave et de l'énergie pour cette ligne au lieu de les gaspiller.
- Pour une installation compacte et déplaçable, voir plutôt le [Petrogenic Synthesizer](Petrogenic-Synthesizer.md).
