<!-- source: e6fb76acd1dd2b2d70685dd41378efd9e04bc6ab -->
# Precision Multiblock Constructor

> Construit un multibloc de Mekanism à votre place : choisissez la structure et sa taille, remplissez la Réserve, appuyez sur Démarrer. Il pose les blocs étage par étage derrière lui, montre le plan en hologramme et ne casse jamais un de vos blocs.

| | |
|---|---|
| Type | Machine |
| Ajouté en | 1.4.0 |
| Taille | 1 bloc de large, 2 blocs de haut (un bloc principal et le bloc au-dessus) ; la structure s'élève derrière lui |
| Énergie | 5 000 J par bloc posé sans amélioration (plus avec des améliorations de Vitesse, moins avec des améliorations d'Énergie) ; stocke 4 000 000 J (réglages serveur `energyUsage` et `energyStorage`) |
| Améliorations | Vitesse (4 blocs posés par tick sans, 40 avec 8 améliorations de Vitesse avec les réglages par défaut de Mekanism seul ; Mekanism Unleashed change la courbe de vitesse ; jamais plus de 64), Énergie (baisse le prix), Étouffement. Aucune autre amélioration. |
| Configuration des faces | Oui, pour les objets et l'énergie. Par défaut les objets entrent par les faces gauche et droite et l'énergie par toutes les faces du bloc du bas ; le bloc du haut ne prend rien |

## Ce qu'il fait

Le Constructor pose les blocs d'un multibloc de Mekanism à partir des objets que vous mettez dans sa Réserve. Il construit étage par étage depuis le sol, relit toute la structure, et pose le bloc maître en dernier : la structure se forme d'un seul coup.

Il construit ces structures :

| Structure | Taille (largeur × hauteur × profondeur) |
|---|---|
| Matrice d'induction | 3 à 18 de chaque côté |
| Réservoir dynamique | 3 à 18 de chaque côté |
| Chaudière thermoélectrique | 3 à 18, 6 de haut au moins |
| Usine d'évaporation thermique | base 4 × 4, hauteur 3 à 18 |
| Turbine industrielle | base carrée, impaire, 5 à 17 ; hauteur 5 à 18 |
| Réacteur à fission | 3 à 18, 4 de haut au moins |
| Déphaseur supercritique (SPS) | 7 × 7 × 7 |
| Réacteur à fusion | 5 × 5 × 5 |
| Quantum Ore Refinery | 10 × 4 × 3 |
| Large ASNA | 3 × 3 × 3 |
| Antiproton Catalysis Chamber | 3 × 3 × 3 |

La Turbine, le Réacteur à fission et le Réacteur à fusion exigent Mekanism Generators. Le Constructor ne casse jamais un de vos blocs : un bloc qui gêne arrête la construction, et c'est à vous de le retirer.

## Fabrication

```
ULU
TWT
SDS
```

- `U` : Circuit de contrôle avancé ×2
- `L` : Laser ×1
- `T` : Noyau de téléportation ×2
- `W` : Table de fabrication ×1
- `S` : Boîtier en acier ×2
- `D` : Distributeur ×1

## Premiers pas

1. Posez la machine le dos tourné vers l'espace libre. La structure s'élève derrière elle, centrée sur elle, avec son sol au niveau de la machine.
2. Ouvrez-la et cliquez sur **Config**.
3. Choisissez la structure avec les deux flèches de l'image, puis sa taille. Réglez la **Distance**, le nombre de cases vides entre la machine et la structure (1 par défaut, de 0 à 16).
4. Cliquez sur **Retour**. La liste de droite montre en rouge les blocs dont le plan a besoin.
5. Mettez ces blocs dans la **Réserve**. Quand la ligne d'état affiche **Prêt** en vert, cliquez sur **Démarrer**.
6. Le Constructor construit, vérifie, puis pose le bloc maître. La ligne d'état finit sur **Terminé**.

Tourner la machine avec un Configurateur déplace la structure avec elle ; une construction en cours est mise en pause.

## L'interface

<p class="me-gui not-content"><img src="/screens/gui/precision_multiblock_constructor-home-fr.png" alt="Interface du Precision Multiblock Constructor" width="600" height="596" loading="lazy" decoding="async"></p>

L'écran principal a les boutons **Démarrer**, **Arrêter**, **Vérifier**, **Retirer** et **Config**, la ligne d'état avec la progression, la liste des blocs (Posés / Requis), la **Réserve** et la jauge d'énergie. Un petit carré au bord gauche, sous les onglets de configuration des faces et Transporteurs, allume l'hologramme (vert) ou l'éteint (rouge).

La ligne d'état dit ce que fait la machine : **Construction**, **Contrôle final**, **Pose du bloc maître**, **Terminé**, **En pause**. Quand elle attend, elle dit pourquoi : **Objets manquants**, **Énergie insuffisante**, **Zone non chargée** (elle ne charge jamais un chunk) ou **Un bloc gêne**. **Vous ne pouvez pas construire ici.** signifie que Démarrer a été refusé.

### Config

<p class="me-gui not-content"><img src="/screens/gui/precision_multiblock_constructor-config-fr.png" alt="Écran de configuration du Constructor pour un Réacteur à fission" width="600" height="368" loading="lazy" decoding="async"></p>

L'écran de gauche, **Structure**, montre la structure (deux flèches changent le type, faire glisser la tourne). Cliquez sur son nom pour ouvrir **Choisir la structure** et choisir un type parmi les tuiles. La **Distance** se règle sous l'image. Le côté droit a trois écrans : **Taille** (Min, Max, puis Largeur, Profondeur et Hauteur), **Modules**, et **Ports** (ou **Vannes**). On peut modifier tant que l'état est Prêt, Terminé, En pause ou Un bloc gêne.

- **Matrice d'induction** : construisez-la **Vide** (enveloppe et ports) ou **Rempli** (avec des Cellules à induction et une couche de Fournisseurs d'induction). Le niveau est strict : vous choisissez Basique, Avancé, Élite ou Ultime, et seuls les blocs de ce niveau sont affichés, pris et posés.
- **Ports et vannes** : jusqu'à 16. Le premier est le bloc maître, au milieu de la paroi qui fait face à la machine, jamais sur une arête. Chacun a un bouton de mode : Entrée ou Sortie, et pour le Réacteur à fission et la Chaudière, quelle sortie.
- **Modules** : verre structurel (toutes les structures de Mekanism sauf les deux réacteurs, qui prennent du Verre de réacteur ; le Réacteur à fission le démarre activé), Adaptateur logique (Réacteurs à fission et à fusion), Matrice de focalisation laser (Réacteur à fusion), Bobines suralimentées (SPS).

<p class="me-gui not-content"><img src="/screens/gui/precision_multiblock_constructor-matrix-fr.png" alt="Écran de configuration du Constructor pour une Matrice d'induction, avec la liste des niveaux" width="600" height="368" loading="lazy" decoding="async"></p>

### Réserve

<p class="me-gui not-content"><img src="/screens/gui/precision_multiblock_constructor-supply-fr.png" alt="La Réserve pour un plan de Réacteur à fission, tous les blocs présents" width="600" height="596" loading="lazy" decoding="async"></p>

La Réserve a une case par sorte de bloc, rouge tant que cette sorte n'est pas complète, puis verte. Une case ne prend jamais plus que ce que le plan demande, et refuse les objets renommés ou enchantés. Quand la structure demande plus de sortes de blocs que la grille n'en montre, une barre de défilement à sa gauche (ou la molette au-dessus) les fait défiler.

- Avec une pile en main, le clic gauche en met toute la pile et le clic droit un seul exemplaire.
- Avec la main vide, le clic gauche prend une pile et le clic droit la moitié.
- Maj-clic déplace des piles vers ou depuis votre inventaire.
- Des entonnoirs et des tuyaux sur les faces gauche et droite la remplissent. Rien ne retire des blocs.

## Construire, vérifier, retirer

- **Démarrer** construit le plan. Sur **Terminé**, Démarrer rejoue le plan comme une réparation : un bloc correct ne coûte rien.
- **Arrêter** met la construction en pause là où elle en est. Démarrer la reprend.
- **Vérifier** relit la zone et la compare au plan. Il ne pose rien et ne coûte pas d'énergie.
- **Retirer** ne s'allume que sur **Terminé**. Il relit chaque bloc ; si tout est exactement comme prévu, il enlève la structure (bloc maître d'abord) et remet chaque bloc dans la Réserve. Un seul bloc faux ou manquant, un rotor de turbine auquel il manque une pale, un chunk non chargé, ou une structure qui contient encore des objets, des fluides, des produits chimiques ou de l'énergie : rien n'est retiré. Une ligne au-dessus de la barre d'objets dit pourquoi.

<p class="me-gui not-content"><img src="/screens/gui/precision_multiblock_constructor-done-fr.png" alt="Une structure terminée : état Terminé, Retirer allumé" width="600" height="596" loading="lazy" decoding="async"></p>

## L'hologramme

L'hologramme montre le plan dans le monde : des cubes translucides, le contour de la structure et un faisceau de la machine vers chaque coin du bas. Allumez-le avec le petit carré au bord gauche de l'écran, sous l'onglet Transporteurs (côté client : vous seul le voyez). Pendant que la machine construit, tous les joueurs à moins de 64 blocs voient les cubes qui restent à poser et un plan qui monte avec l'étage en cours. Rien dans l'hologramme n'est un vrai bloc.

Quand on l'allume, le projecteur imprime la structure de bas en haut.

Si un de vos blocs gêne, l'hologramme le marque d'une boîte rouge (huit au plus). La machine ne le casse pas et ne construit pas autour. L'herbe et les fluides sont remplacés.

## Énergie et améliorations

- Le Constructor stocke 4 000 000 J. Sans amélioration, il paie 5 000 J par bloc posé. Lire ou sauter un bloc déjà correct est gratuit.
- L'énergie entre par toutes les faces du bloc du bas (le bloc du haut ne prend pas de câble), ou depuis un Cube énergétique dans la case au-dessus de la jauge d'énergie.
- Il pose 4 blocs par tick par défaut (environ 80 par seconde). Huit améliorations de Vitesse montent à 40 par tick (environ 800 par seconde). Le plafond serveur `budgetCap` (64 par défaut) n'est jamais dépassé. Les améliorations de Vitesse augmentent le prix de chaque bloc (avec 8 améliorations de Vitesse, il est 100 fois plus élevé) ; les améliorations d'Énergie le baissent. Il accepte l'Étouffement, aucune autre amélioration.
- Un comparateur lit la progression ; 15 veut dire Terminé.
- Cassée, la machine garde dans l'objet son plan, sa Réserve et sa progression, et attend sur **En pause** quand on la repose.

## Automatisation

- Les objets entrent par les faces gauche et droite (est et ouest quand la machine regarde au nord), ou à la main sur l'écran.
- L'énergie entre par toutes les faces du bloc du bas. Le bloc du haut ne prend rien, et la machine ne sort rien.
- Ces faces se changent dans l'onglet de configuration des côtés de Mekanism.

## Configuration

Section `precision_multiblock_constructor` de `mekanismengineering-server.toml` (voir [Configuration](Configuration.md)) :

| Clé | Défaut | Rôle |
|---|---|---|
| `baseBudget` | 4 | Blocs posés par tick sans amélioration de Vitesse. |
| `budgetCap` | 64 | Maximum de blocs posés par tick, avec des améliorations de Vitesse. |
| `energyUsage` | 5 000 J | Énergie payée pour chaque bloc posé. |
| `energyStorage` | 4 000 000 J | Énergie stockée sans amélioration d'Énergie. |

## Conseils et dépannage

- **Un bloc gêne** : cassez le bloc que l'hologramme marque en rouge, puis appuyez de nouveau sur Démarrer.
- **Zone non chargée** : la structure est en partie dans un chunk non chargé. Le Constructor n'en charge jamais ; approchez-vous.
- **Retirer ne fait rien** : un bloc n'est pas exactement comme prévu. Appuyez sur Vérifier et lisez la ligne au-dessus de la barre d'objets.
- La structure n'est pas là où vous l'attendiez : elle s'élève derrière la machine. Tournez la machine avec un Configurateur, ou changez la **Distance** dans l'écran Config.
