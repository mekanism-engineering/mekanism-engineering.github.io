<!-- source: 119467fdf67716ddb0bd8e808503e1ff459ee0c6 -->
# Supraquantum Compressor

> Presse du Polonium Plasma dans des transmetteurs ultimes pour les rendre Supraquantum.

| | |
|---|---|
| Type | Machine (un bloc) |
| Ajouté en | 2.0 |
| Taille | 1 bloc |
| Énergie | 100 J par tick pendant qu'il travaille (40 FE/t) ; stocke 80 000 J |
| Améliorations | Vitesse, Énergie, Étouffement |
| Configuration des faces | Oui (objets, produits chimiques et énergie) |

## Ce qu'il fait

Le Supraquantum Compressor est le seul moyen de fabriquer les [transmetteurs Supraquantum](Supraquantum-Transmitters.md). Il prend un transmetteur ultime et **1 000 mB de Polonium Plasma**, travaille pendant **200 ticks** (10 secondes), et donne la version Supraquantum.

| Entrée | Sortie |
|---|---|
| Câble universel ultime | Supraquantum Universal Cable |
| Tuyau mécanique ultime | Supraquantum Mechanical Pipe |
| Tube pressurisé ultime | Supraquantum Pressurized Tube |
| Transporteur logistique ultime | Supraquantum Logistical Transporter |
| Conducteur thermodynamique ultime | Supraquantum Thermodynamic Conductor |

Le plasma est consommé petit à petit, 5 mB par tick, pendant les 200 ticks. **Les Mises à niveau de la vitesse raccourcissent l'opération, mais une opération coûte toujours 1 000 mB de plasma.** Le réservoir de la machine contient 1 050 mB, assez pour une opération.

Le Polonium Plasma vient de l'[Artificial Solar Neutron Activator](Artificial-Solar-Neutron-Activator.md) ou du [Large Artificial Solar Neutron Activator](Large-Artificial-Solar-Neutron-Activator.md).

## Fabrication

```
a K a
T O T
a C a
```

- **a** : n'importe quel Alliage atomique (`mekanism:alloys/atomic`), ×4
- **K** : Catalyzed Actinide Core (`mekanismengineering:catalyzed_actinide_core`), ×1
- **C** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×1
- **T** : Réservoir chimique basique, ×2
- **O** : Compresseur d'Osmium, ×1

Résultat : 1 Supraquantum Compressor.

## Premiers pas

1. Poser le Supraquantum Compressor et lui donner de l'énergie. L'énergie est acceptée par toutes les faces.
2. Amener du Polonium Plasma par des tuyaux sur sa face **arrière**, ou mettre un objet Réservoir chimique qui contient du plasma dans l'emplacement du plasma de l'écran.
3. Mettre un transmetteur ultime dans l'emplacement d'entrée. L'emplacement d'entrée n'accepte que les cinq objets du tableau.
4. Prendre le transmetteur Supraquantum terminé dans l'emplacement de sortie, ou sur la face **droite**, où il est éjecté par défaut.

## L'interface

- **En haut** : le réservoir de plasma, sur presque toute la largeur de l'écran. **En haut à gauche**, à gauche du réservoir de plasma : l'emplacement pour un objet Réservoir chimique qui contient du plasma.
- **Au milieu** : une chaîne horizontale avec la presse et la progression en grand pourcentage.
- **En bas à gauche** : l'emplacement d'entrée. **En bas à droite** : l'emplacement de sortie.
- **Extension de gauche** : la barre d'énergie, un emplacement de batterie (pour charger le tampon depuis une batterie ou n'importe quel objet qui stocke de l'énergie) et un carré.

Onglets : configuration des faces, configuration des transporteurs et alerte à gauche ; améliorations, sécurité et redstone à droite.

## Automatisation

| Face | Par défaut |
|---|---|
| Gauche | Entrée des objets |
| Droite | Sortie des objets (éjectés automatiquement) |
| Arrière | Entrée du Polonium Plasma, et emplacement de l'objet réservoir de plasma |
| Dessous | Emplacement d'énergie |
| Toutes les faces | Entrée d'énergie |

Le réservoir de plasma peut être rempli de l'extérieur, mais pas vidé de l'extérieur.

Améliorations :

- **Mise à niveau de la vitesse** : raccourcit l'opération. Elle ne change pas les 1 000 mB de plasma par opération.
- **Mise à niveau énergétique** : baisse le coût en énergie et augmente le tampon, selon la règle propre de Mekanism.
- **Mise à niveau de l'étouffement** : machine plus silencieuse.

Il n'y a pas de Mise à niveau chimique.

## Configuration

Section `supraquantum_compressor` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `supraquantumCompressorEnergyUsage` | 100 | 0 au plus grand nombre | Joules par tick pendant qu'il travaille, sans amélioration. |
| `supraquantumCompressorEnergyStorage` | 80 000 | 1 au plus grand nombre | Joules stockés sans Mise à niveau énergétique. |
| `supraquantumCompressorTankCapacity` | 1 050 | 1 000 au plus grand nombre | Capacité du réservoir de plasma, en mB. |

## Conseils et dépannage

- L'emplacement d'entrée refuse tout sauf les cinq transmetteurs ultimes.
- Si la progression n'avance pas, vérifier d'abord le réservoir de plasma : l'opération a besoin de plasma jusqu'au bout.
