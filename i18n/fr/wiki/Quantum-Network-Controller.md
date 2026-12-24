<!-- source: 4f7844f7c735566d846c3e92a905839b9ec89e4e -->
# Contrôleur de réseau quantique

> Vue en lecture seule des fréquences, tampons et appareils quantiques accessibles dans toutes les dimensions.

![Contrôleur de réseau quantique](images/quantum_network_controller.png)

| | |
|---|---|
| Type | Machine (lecture seule) |
| Ajouté en | 0.6 (écran repensé en 1.2.0) |
| Taille | 1 bloc |
| Énergie | Aucune |
| Améliorations | Aucune |
| Configuration des faces | Non, écran en lecture seule (exception voulue, comme le Quantum Digital Miner) |

## Ce qu'il fait

Un écran en lecture seule sur chaque fréquence quantique accessible : toutes les fréquences Publique, les fréquences Privé du joueur, et toute fréquence
Confiance dont le propriétaire lui fait actuellement confiance. Choisir une fréquence et une ressource (Énergie, Objets, Fluides, Chimiques, Chaleur ou
Radiation), et l'écran dessine toute la situation d'un coup d'œil : ce qui **entre**, ce que la fréquence **contient**
(son tampon), ce qui **sort**, et quels types d'appareil la font sortir.

Il ne configure jamais rien : pas de configuration des faces, pas de contrôle redstone, pas d'améliorations et pas d'énergie propre. Il se contente de lire.
Le même écran est aussi disponible en main avec la [Tablette de réseau quantique](Quantum-Network-Tablet.md).

## Fabrication

```
GCG
ABA
SRS
```

- `G`: Vitre (tag `c:glass_panes`) ×2
- `C`: Circuit de contrôle avancé (tag `c:circuits/advanced`) ×1
- `A`: Alliage infusé (tag `mekanism:alloys/infused`) ×2
- `B`: Boîtier en acier ×1
- `S`: Lingot d'acier (tag `c:ingots/steel`) ×2
- `R`: Poudre de redstone (tag `c:dusts/redstone`) ×1

Pour transformer un Contrôleur en [Tablette de réseau quantique](Quantum-Network-Tablet.md) (et inversement), voir cette page.

## Premiers pas

1. Fabriquer le Contrôleur.
2. Le poser n'importe où : il n'a pas besoin de toucher le réseau qu'il lit, et la lecture ne charge jamais de chunk.
3. Clic droit pour ouvrir son écran.
4. Cliquer sur la case de fréquence en haut à droite pour ouvrir la liste de toutes les fréquences accessibles, et
   en choisir une.
5. Cliquer sur un onglet de ressource (Énergie, Objets, Fluides, Chimiques, Chaleur, Radiation) pour voir les flux de cette ressource.
6. Lire la situation de gauche à droite : **Entrées**, **TAMPON**, **Sorties** ; les familles d'appareils qui font sortir la ressource
   sont listées dans la légende à droite.

## L'interface

![Interface du Contrôleur de réseau quantique](images/quantum_network_controller-gui.png)

L'écran mesure 400 × 222 pixels. S'il ne tient pas dans la fenêtre, le haut reste à l'écran et le bas est coupé ; baisser la
Taille de l'interface pour tout voir.

- **Case de fréquence** (en haut à droite) : le nom de la fréquence lue et, en dessous, son mode de sécurité et son propriétaire.
  La survoler affiche son type (Inventaire ou Téléporteur), sa place dans la liste (par exemple « 2/5 ») et le nombre de
  fréquences. Quand rien n'est accessible, elle indique « Aucun réseau accessible ».
- **Liste des fréquences** (un clic sur la case) : une liste se déroule sous la case, huit rangées à la fois ; la faire défiler avec la molette de la
  souris (une fine barre apparaît à partir de la neuvième fréquence). Chaque rangée montre le cadenas de son mode, son nom et son type ; un nom trop
  long pour sa rangée défile. Survoler une rangée affiche son nom en entier, son type, son mode et son propriétaire. Le pied indique « Fréquences · N ». Cliquer sur
  une rangée pour la choisir ; un clic en dehors de la liste ou Échap la ferme.
- **Six onglets de ressource**, dans cet ordre : **Énergie**, **Objets**, **Fluides**, **Chimiques**, **Chaleur**, **Radiation**. Chacun porte
  l'icône de Mekanism pour la ressource ; l'onglet sélectionné est éclairé en bleu-vert. L'onglet Chimiques regroupe tous les produits chimiques sauf les
  radioactifs, qui ont leur propre onglet **Radiation** (Spent Nuclear Waste et les autres produits chimiques radioactifs) ; ils
  ne sont jamais additionnés. Survoler l'un ou l'autre onglet pour voir quels produits chimiques il regroupe.
- **Bilan** (sous l'anneau du tampon) : le débit auquel la réserve varie, par exemple « +120 J/t », et dessous « Réserve en hausse »,
  « Réserve en baisse » ou « Réserve stable ». Il affiche « … » et « Mesure… » pendant les premiers instants après l'ouverture de
  l'écran ou un changement de fréquence ou d'onglet, et « ? » avec « Bilan inconnu » quand il n'y a pas de chiffre (toujours pour la Chaleur). Le bilan
  est mesuré sur le tampon même de la fréquence : il reste donc exact quelles que soient les approximations du reste de l'écran.
- **Entrées** (à gauche) : le débit total auquel les appareils envoient dans la fréquence. Le survoler affiche les familles qui envoient et
  leurs débits. Un ruban le porte jusqu'à l'anneau.
- **TAMPON** (l'anneau au milieu) : ce que la fréquence contient de cette ressource, sa capacité et son taux de remplissage ; l'anneau
  est coloré selon la part de chaque famille de sortie.
- **Sorties** (en tête de la légende à droite) : le débit total auquel les appareils font sortir la ressource. Le survoler affiche les
  familles et leurs débits.
- **Familles de sortie** (la légende à droite) : une rangée pour chaque **famille d'appareils** qui fait sortir la ressource, la plus
  active d'abord. Une rangée montre un carré à la couleur de la famille, son nom (Entangloporteurs, Receivers Basic, Advanced, Elite et
  Ultimate, Quantum Digital Miners, Quantum Chargepads), son débit et sa **part du total** en pourcentage. Six rangées
  s'affichent à la fois ; avec plus de familles, faire défiler la légende avec la molette de la souris. Survoler une rangée affiche le nombre d'appareils de la
  famille. Une ligne discrète en bas à gauche indique le nombre de familles (« 3 familles / parts du total »).
- Pour la Chaleur, où aucun flux n'est mesuré, la légende indique « Aucun débit n'est mesuré pour la chaleur ». Les fréquences
  Téléporteur n'ont pas de schéma : l'écran indique « Non applicable » (seules les fréquences Inventaire sont dessinées).
- L'onglet de **sécurité** de Mekanism se trouve sur le côté de l'écran : il appartient au bloc, ou à la Tablette quand l'écran est
  ouvert depuis la main.

### Les marques « ≈ », « ≥ » et « ? »

Certains nombres sont exacts et d'autres non ; l'écran indique toujours lesquels.

- **Aucune marque** : compté directement. Le prélèvement de chaque Récepteur
  d'énergie quantique est compté, tout comme ce qu'un Entangloporteur quantique déplace par ses propres ports configurés.
- **≈** : estimé. Ce que les Entangloporteurs quantiques de Mekanism éjectent **d'eux-mêmes** vers leurs voisins connectés n'est pas
  mesuré directement : le Contrôleur le déduit du bilan global du tampon et répartit cette estimation entre les
  Entangloporteurs qui éjectent, de la même façon que Mekanism la répartit. Le survol affiche « ≈ estimé : Mekanism éjecte de lui-même ».
- **≥** : au moins. Certains appareils n'ont pas pu être mesurés : le vrai total est donc plus élevé.
- **?** : inconnu, le chiffre ne peut pas être mesuré. Le survol affiche « ? inconnu : ce chiffre ne peut pas être mesuré ».
- **« N appareils non mesurés »** (en ambre, en bas à gauche) : N appareils n'ont pas pu être lus ; les
  parts ne sont donc pas données en pourcentage mais sous la forme « ? » (« Pas de part : des appareils ne sont pas mesurés » dans l'infobulle).
- **« Chunk non chargé »** : un appareil du joueur se trouve dans un chunk qui n'est pas chargé en ce moment.

Les premiers chiffres mettent quelques secondes à apparaître après l'ouverture de l'écran ou un changement de fréquence ou d'onglet.
En attendant, l'écran affiche les chiffres qu'il avait un instant plus tôt pour cette fréquence et cette ressource (vieux de 30 secondes au plus par défaut),
ou « … » quand il n'en a pas. L'écran demande des chiffres à jour environ toutes les deux secondes tant qu'il est ouvert, un peu plus vite
pendant un moment après un changement, et n'enregistre jamais rien en arrière-plan.

### Ce que le Contrôleur ne peut pas voir

Le Contrôleur **ne charge jamais de chunk** pour trouver ou lire des appareils. Il tient un catalogue des appareils quantiques qu'il a vus dans
un chunk chargé. Un appareil qui n'est pas **actuellement chargé et accessible au joueur** ne compte jamais dans les débits, les parts
ou le bilan affichés : seuls les appareils actifs et joignables sont mesurés. Un appareil du joueur dans un chunk non chargé est compté comme
non chargé ; celui d'un autre joueur n'est pas affiché du tout, pour que personne ne puisse apprendre où se trouve la base de quelqu'un d'autre.

Limites connues :

- Le Contrôleur liste au plus **250 appareils** de la fréquence choisie. Au-delà, la ligne du bas l'indique (« N familles · liste coupée à 250 sur N ») et les totaux et débits affichés ne couvrent que les appareils listés.
- Le Contrôleur ne fixe aucun plafond au nombre de fréquences qu'il liste ; il les reçoit quelques dizaines à la fois pendant qu'on fait défiler la liste.

## Automatisation

Aucune : ce bloc n'a pas de configuration des faces à régler, pas de contrôle redstone, pas d'améliorations et pas d'énergie. Le casser ne fait rien perdre.

## Configuration

Section `[quantum_network]` de `mekanismengineering-server.toml` : `cacheSeconds` (30 par défaut, de 0 à 300) est la durée pendant laquelle l'écran peut afficher les derniers chiffres qu'il avait pendant qu'une mesure fraîche s'exécute (0 n'affiche jamais de chiffres plus anciens) ; `timingLogs` (false par défaut) journalise une ligne par instantané, pour les mesures de latence seulement. Voir [Configuration](Configuration.md).

## Conseils et dépannage

- **Aucun réseau accessible** : le joueur n'a actuellement accès à aucune fréquence ; en créer ou en lier une d'abord depuis un Entangloporteur
  quantique, un Récepteur ou un autre bloc quantique.
- Un appareil attendu manque : son chunk n'est probablement pas chargé en ce moment, ou il n'est pas accessible au joueur ; le
  Contrôleur ne force jamais le chargement de chunks pour vérifier.
- Toutes les familles affichent « ? » au lieu d'un pourcentage : au moins un appareil n'a pas pu être mesuré ; lire la ligne ambre en bas à gauche.
- L'onglet **Radiation** est vide sur une fréquence qui ne transporte aucun produit chimique radioactif ; utiliser l'onglet Chimiques pour tout le reste.
