<!-- source: 5a370f78610851289dbf6a8e5bfaf1f59dbfdf5e -->
# Artificial Solar Neutron Activator

> Un Activateur à neutrons solaires avec sa propre étoile artificielle : il travaille jour et nuit, deux fois plus vite, une fois qu'un Laser l'a chargé.

| | |
|---|---|
| Type | Machine (un bloc) |
| Ajouté en | 2.0 |
| Taille | 1 bloc |
| Énergie | 78 J par opération, pris sur sa propre charge ; la charge contient 2 000 000 J |
| Améliorations | Mise à niveau de la vitesse, Mise à niveau énergétique, Mise à niveau de l'étouffement (sans effet) |
| Configuration des faces | Oui (objets, produits chimiques et chaleur) |

Le nom court dans le jeu est **ASNA**. Son grand frère est le [Large Artificial Solar Neutron Activator](Large-Artificial-Solar-Neutron-Activator.md).

## Ce qu'il fait

L'ASNA fait ce que fait l'Activateur à neutrons solaires de Mekanism : il transforme des produits chimiques radioactifs en leurs produits, selon les recettes de l'Activateur à neutrons solaires. Les différences sont :

- Il n'a **pas besoin de soleil**. Il porte une étoile artificielle, et travaille jour et nuit, sous terre ou sous la pluie.
- Il est **deux fois plus rapide** : son débit maximal vaut 2 fois le réglage `maxSolarNeutronActivatorRate` de Mekanism, en opérations par tick. Avec la valeur par défaut de Mekanism (64), cela fait 128 opérations par tick. La machine suit le réglage de Mekanism : si un pack le change, l'ASNA suit. Chaque Mise à niveau de la vitesse double encore le débit.
- Son énergie ne vient pas d'un câble. Elle vient d'une **charge** qu'un **Laser** de Mekanism remplit quand il tire dans le toit de la machine.
- Il fabrique aussi du **Polonium Plasma** à partir de Polonium, ce qu'un Activateur à neutrons solaires ne sait pas faire.

## Fabrication

```
a H a
C N C
a H a
```

- **a** : n'importe quel Alliage atomique (`mekanism:alloys/atomic`), ×4
- **H** : Feuille de PE-HD, ×2
- **C** : Circuit de contrôle ultime (`c:circuits/ultimate`), ×2
- **N** : Activateur à neutrons solaires, ×1

Résultat : 1 Artificial Solar Neutron Activator.

## Premiers pas

1. Placer l'ASNA. Mettre un **Laser** de Mekanism au-dessus, tourné vers le bas, pour que son faisceau entre dans la machine par le **toit**, et alimenter le Laser.
2. Surveiller la charge sur l'écran. La lampe affiche « Laser : ON » tant que le faisceau l'atteint, et la ligne « Charge : N % » augmente.
3. L'ASNA **démarre quand sa charge est pleine**, et travaille jusqu'à ce que la charge ne puisse plus payer une opération. Il attend alors le Laser à nouveau.
4. Amener par tuyau le produit chimique à traiter sur une face latérale, l'arrière ou le dessous, et prendre le produit sur la face **avant**.

Seul le toit reçoit un faisceau. Un Laser tiré dans n'importe quelle autre face est absorbé et ne donne aucune charge, et aucune face ne peut être creusée par un Laser. La charge n'est accessible ni par un câble, ni par un tuyau, ni par un objet : le Laser est le seul moyen.

La machine ne peut être orientée que dans les quatre directions horizontales, jamais vers le haut ou vers le bas.

## L'interface

Un écran sombre intitulé « Artificial Sun » :

- **Gauche** : le réservoir d'entrée. **Droite** : le réservoir de sortie.
- **Milieu** : une étoile animée, la charge (« Charge : N % ») et la lampe « Laser : ON » ou « Laser : OFF ».
- **Onglets de gauche** : configuration des faces, configuration du transporteur, et chaleur.
- **Onglets de droite** : améliorations, sécurité, alerte, redstone.

Le réservoir d'entrée n'accepte qu'un produit chimique qu'une recette de la machine utilise (Polonium compris). Les deux réservoirs ont aussi une case pour un objet Réservoir chimique, pour les remplir ou les vider à partir d'objets.

## Fabriquer du Polonium Plasma

Après toutes les recettes de l'Activateur à neutrons solaires, la machine en connaît une de plus :

| Entrée | Sortie |
|---|---|
| 640 mB de Polonium | 48 mB de Polonium Plasma |

Une opération de plasma prend **6 ticks**, une à la fois. Pendant ce temps, elle prend de l'**énergie sur la charge à chaque tick** : le coût des opérations qu'elle pourrait faire en un tick, donc avec la valeur par défaut de Mekanism 128 × 78 = 9 984 J par tick. Une charge pleine de 2 000 000 J couvre donc environ 200 ticks de ce travail. Le Polonium Plasma est ce que le [Supraquantum Compressor](Supraquantum-Compressor.md) utilise pour transformer les transmetteurs Ultimes en [transmetteurs Supraquantum](Supraquantum-Transmitters.md). La grande machine le fait six fois plus vite. Comme le Polonium, il est radioactif et se stocke dans un Baril de déchets radioactifs, où il ne se désintègre pas ; un baril ne le prend que par le dessus ou le dessous.

Si un produit chimique est aussi l'entrée d'une des recettes d'activation propres à Mekanism, la recette de Mekanism l'emporte.

## Chaleur

Chaque opération dégage de la chaleur, de la même façon qu'un Chauffeur électrique : 0,8 de chaleur pour chaque joule qu'elle prend sur la charge (le chauffeur de Mekanism en donne 0,6). L'ASNA se comporte comme le chauffeur pour la chaleur, avec la même capacité et la même isolation. La chaleur sort par ses **faces de chaleur** : par défaut la gauche, la droite, l'arrière et le dessous, pour qu'un Conducteur thermodynamique placé sur l'une d'elles puisse l'amener à une machine qui utilise de la chaleur. Le toit n'est jamais une face de chaleur. Une machine qui attend parce que sa sortie est pleine, ou qui ne peut travailler que lentement parce que sa sortie se vide lentement, continue de chauffer comme une machine à plein régime tant qu'un Laser l'alimente : la chaleur en plus est payée avec l'énergie du laser que sa charge pleine refuserait sinon.

## Automatisation

| Élément | Par défaut |
|---|---|
| Entrée de produit chimique | Gauche, droite, arrière, dessous |
| Sortie de produit chimique | Avant (poussé automatiquement) |
| Chaleur | Gauche, droite, arrière, dessous |
| Toit | Désactivé dans la configuration des faces |

On les change avec l'onglet de configuration des faces. Un comparateur placé à côté de la machine lit le niveau de remplissage du réservoir d'entrée.

Améliorations :

- **Mise à niveau de la vitesse** : double le débit, pour chaque amélioration installée.
- **Mise à niveau énergétique** : baisse l'énergie que coûte une opération, selon la règle de Mekanism pour la Mise à niveau énergétique.
- **Mise à niveau de l'étouffement** : elle peut être installée, mais ne change rien ici.

## Configuration

Section `artificial_solar_neutron_activator` de `mekanismengineering-server.toml` :

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `artificialActivatorEnergyPerOperation` | 78 | 1 à max | Joules qu'une opération prend sur la charge. |
| `artificialActivatorChargeStorage` | 2 000 000 | 1 à max | Charge que la machine contient quand elle est pleine, en Joules. |
| `artificialActivatorTankCapacity` | 10 000 | 1 000 à max | Capacité de chacun des deux réservoirs, en mB. |
| `artificialActivatorHeatPerJoule` | 0,8 | 0,0 à 1,0 | Chaleur dégagée pour chaque Joule pris sur la charge. |

Le débit maximal vient lui-même du réglage `maxSolarNeutronActivatorRate` de Mekanism (défaut 64, plage 1 à 1 024).

## Conseils et dépannage

- « Laser : OFF » alors qu'un Laser est en place : le faisceau doit toucher le **toit**, et le Laser doit avoir de l'énergie.
- La machine ne fait rien tant que la charge n'a pas été pleine une première fois. C'est normal.
- Pour traiter beaucoup de gaz, ou fabriquer du plasma rapidement, construire le [Large Artificial Solar Neutron Activator](Large-Artificial-Solar-Neutron-Activator.md).
