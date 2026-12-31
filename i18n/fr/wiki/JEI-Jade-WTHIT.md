<!-- source: f50947d5bedb3b1ff56a4d2375f02b6862773557 -->
# JEI, EMI, Jade et WTHIT

> Prise en charge facultative de quatre mods d'information : des pages de recettes dans JEI et dans EMI, un affichage des machines dans Jade et dans WTHIT.

| | |
|---|---|
| Type | Intégrations facultatives |
| Ajouté en | 1.1.0 (lignes de la Quantum Ore Refinery en 1.2.0 ; forges et Overclocker en 1.3 ; EMI en 1.3 ; Quantum Digital Pump, Quantum Digital Time Overclocker, Precision Multiblock Constructor, Radiant et Exoversal Forges en 1.4.0 ; machines 2.0 en 2.0.0) |
| Requis | Non : aucun des quatre n'est nécessaire, et aucun n'est fourni avec l'addon |
| Versions | JEI 19.25.1.332 ou plus récent ; Jade 15.10 ou plus récent ; WTHIT 12.10.2 ou plus récent. EMI : aucune version minimale n'est exigée |
| Où il tourne | JEI et EMI sur le client ; Jade et WTHIT sur le client et le serveur |

## Anciennes versions de ces mods

JEI, Jade et WTHIT ont chacun une version minimale avec laquelle Mekanism: Engineering a été essayé (celles du tableau ci-dessus). EMI n'en a pas. Si une version plus
ancienne est installée, Minecraft s'arrête au démarrage et l'écran de chargement nomme le mod et la version qu'il veut ; mettre ce mod à jour, ou
le retirer, et l'addon fonctionne sans lui. Avant la 1.2.1, un WTHIT trop ancien n'était pas refusé au démarrage et pouvait échouer plus tard, quand
on regardait une machine.

## Ce que ça fait

Si JEI, EMI, Jade ou WTHIT est installé à côté de Mekanism: Engineering, l'addon ajoute ses propres pages de recettes et ses
propres lignes d'affichage. Sans eux, l'addon se comporte exactement comme avant : rien n'est chargé, rien n'est demandé, et rien
ne change dans les réglages de l'addon. Chacun des quatre fonctionne seul ; Jade et WTHIT peuvent être installés ensemble.

## JEI

- **Une catégorie pour le [Petrogenic Synthesizer](Petrogenic-Synthesizer.md) et une pour la [Large Petrogenic
  Synthesizer](Petrogenic-Synthesis-Plant.md)**, chacune listant toutes les recettes pétrogéniques chargées (les 13 produits par
  défaut, plus ceux qu'ajoute un datapack ou un modpack). Une page de recette montre la durée, la production en blocs par seconde,
  l'énergie (par tick et par cycle), et l'eau et la lave consommées. La catégorie de la Large Petrogenic Synthesizer montre les chiffres d'une ligne
  et le total de ses huit lignes identiques (« Synthèse minérale · une ligne »). La machine est le catalyseur de la catégorie :
  demander à JEI les utilisations de la machine liste donc les recettes.
- **Essayer les améliorations.** Le panneau a deux petits sélecteurs, Mises à niveau de la vitesse et Mises à niveau énergétiques (0 à 8 ; Maj + clic
  saute à zéro ou au maximum). Ils ne changent que les chiffres affichés ; leur infobulle indique « Consultation seulement : rien n'est
  appliqué à une machine. ». Dans le Synthesizer, les Mises à niveau de la vitesse augmentent aussi l'eau et la lave consommées par cycle, et
  l'infobulle le précise.
- **D'où viennent les chiffres.** Ils sont lus dans les règles propres à la machine et dans les réglages du serveur, pas saisis
  à la main. Sur un serveur, ils suivent ses réglages (« Nominal · valeurs du serveur ») ; sur l'écran titre, ou si le serveur n'en a envoyé aucun,
  ce sont les valeurs par défaut de l'addon (« Nominal · valeurs par défaut »). Ils sont nominaux : ce qu'une machine paie réellement peut différer
  un peu (millibuckets et joules entiers, travail réparti entre les ticks).
- **Pages d'information** pour la plupart des blocs et objets de l'addon (la Tablette de réseau quantique en a une en 1.2), chacune avec ce que fait l'élément, ce dont il a besoin, ce qu'il
  donne, et une liste « À savoir » avec les chiffres qui s'appliquent (par exemple la zone et la taille du coffre du
  [Contrôleur d'améliorations de précision](Precision-Upgrade-Controller.md)). Les pages des éléments fabriqués à partir d'une machine remplie
  portent aussi une note « Avant un craft » sur ce que deviennent les fluides.
- **Page de la Quantum Ore Refinery.** Une page pour la structure de la
  [Quantum Ore Refinery](Quantum-Ore-Refinery.md) : une vue 3D orientable, les quatre couches une par une, et la
  liste des pièces, plus une fiche d'aide pour chacun des 22 blocs de la structure. La ligne Jade « Voir JEI : couche N sur M » y renvoie.
  Chaque minerai que la raffinerie traite a aussi sa page, avec les onglets x1 à x5.
- **Forges et Overclocker (1.3).** Chaque nouveau bloc a une page d'information : l'[Alloy Forge](Alloy-Forge.md), la [Circuit Forge](Circuit-Forge.md), leurs quatre usines chacune, et les cinq [Time Overclockers](Time-Overclocker.md), une page par palier : sa vitesse et ses règles.
- **Machines de la 1.4.0.** La [Quantum Digital Pump](Quantum-Digital-Pump.md), le [Quantum Digital Time Overclocker](Quantum-Digital-Time-Overclocker.md), le [Precision Multiblock Constructor](Precision-Multiblock-Constructor.md), les quatre Radiant Forges et les quatre Exoversal Forges ont chacun une page d'information. Les Radiant et Exoversal Forges sont des catalyseurs de la catégorie Alloy Forging, chacune seulement quand son add-on (Mekanism Extras, Evolved Mekanism) est installé.
- **Catégories Alloy Forging et Circuit Forging** pour les recettes des deux forges.
- **Catégories 2.0** : Polonium Plasma Activating, Supraquantum Compressing, Spallation et Antiproton Catalysis.
- **Un seul style pour toutes les pages de recettes (2.0.1).** La machine se tient en 3D sur une carte sombre, les objets et les chemicals qu'elle prend et
  fabrique sont des cases avec leurs quantités, et le bas de la carte donne la durée et l'énergie d'une opération. Les chemicals répondent aux touches de
  recette et d'utilisation comme n'importe quel objet.
- Les recettes de fabrication, le transfert des ingrédients vers une grille de fabrication et les ingrédients fantômes des filtres sont ceux de JEI et
  de Mekanism, laissés tels quels.

## EMI

*Ajouté en 1.3.* EMI montre les mêmes pages que JEI, avec les mêmes chiffres lus au même endroit (les règles propres à la machine et les
réglages du serveur), présentées pour l'écran de recettes d'EMI :

- **Catégories Alloy Forging et Circuit Forging**, avec les forges et leurs usines comme postes de travail, ainsi que les Radiant et Exoversal Forges quand leur add-on est installé (les « utilisations » d'EMI sur une forge listent les recettes).
- **Une catégorie pour le [Petrogenic Synthesizer](Petrogenic-Synthesizer.md) et une pour la [Large Petrogenic Synthesizer](Petrogenic-Synthesis-Plant.md)**
  avec toutes les recettes chargées, les deux sélecteurs de Mises à niveau de la vitesse et énergétiques (consultation seulement) et la machine comme poste de travail.
- **Pages de la Quantum Ore Refinery** : la structure (vue 3D, grille des pièces et fiche de la pièce choisie ; chaque bloc de la structure l'ouvre)
  et une page pour chaque minerai que la raffinerie traite, avec les onglets x1 à x5. EMI ne donne pas de molette de souris à une page, donc la vue 3D se zoome avec les
  deux petits boutons **-** et **+** à côté de Réinitialiser, ou avec les touches - et + tant que le pointeur est dessus. Glisser pour la faire tourner ; R la réinitialise et les
  flèches la font tourner, comme dans JEI.
- **Catégories 2.0** : Polonium Plasma Activating, Supraquantum Compressing, Spallation et Antiproton Catalysis.
- **Pages d'information** pour la plupart des blocs et objets de l'addon, comme dans JEI (les chiffres suivent de la même façon les réglages du serveur).
- **Le Time Overclocker est masqué** quand le serveur l'a coupé. Un changement de cet interrupteur apparaît à la prochaine connexion ou au prochain rechargement.

Sans JEI, EMI suffit pour ces pages. Les recettes de fabrication et le transfert des ingrédients vers une grille de fabrication sont ceux d'EMI et de Mekanism, laissés tels quels.

## Jade et WTHIT

Les deux affichent les mêmes lignes avec les mêmes mots : une **vue compacte** par défaut, et **plus de détails tant que la
touche de détails est maintenue** (dans Jade, sa propre touche « show details »). WTHIT affiche les détails en permanence par défaut, ou en
s'accroupissant si son option « Shift for details » est activée. La vue compacte contient l'état et les jauges de la machine ; la vue détaillée ajoute les quantités exactes et des lignes supplémentaires.
Une ligne le signale quand il y a plus à voir.

| Machine | Vue compacte | Avec la touche de détails |
|---|---|---|
| [Quantum Chargepad](Quantum-Chargepad.md) | « Prêt », « En charge » ou « Réserve vide » (pas de barre d'énergie de l'addon) | Rien de plus |
| [Récepteur d'énergie quantique](Quantum-Energy-Receiver.md) | La fréquence que le joueur a le droit d'utiliser, ou « Aucune fréquence » ; jamais de barre d'énergie stockée | |
| [Quantum Entangloporter radioactif](Radioactive-Quantum-Entangloporter.md) | La fréquence, une barre d'énergie, une barre pour le chemical radioactif qu'il contient, et « Démontage verrouillé : gaz ou matière radioactive » quand il est verrouillé | Le mode d'accès de la fréquence |
| [Contrôleur de réseau quantique](Quantum-Network-Controller.md) | Son nom seulement | |
| [Quantum Ore Refinery](Quantum-Ore-Refinery.md) (contrôleur) | « Multibloc formé · En marche à x*N* » ou « Multibloc formé · *état* », « Plafond x*N* · *énergie*/t », « Accélérateurs N/8 », des jauges pour les quatre stocks et une barre d'énergie ; une structure non formée indique « Bloc attendu : *bloc* en (X, Y, Z) » et « Voir JEI : couche N sur M » | |
| Ports de raffinerie | Un Port d'entrée : « Mode : Objets / Fluides / Gaz ». Le Port de sortie : « Éjecte vers : N voisins » et « Produits en attente : N ». Le Port d'énergie n'a pas de ligne propre. Un port hors d'une raffinerie formée indique « Ne fait pas partie d'une raffinerie formée » | « Configurateur, clic droit accroupi : changer le mode » sur les Ports d'entrée |
| [Large Fluid Pump](Large-Fluid-Pump.md) | Son état, la ligne d'entrée (« Entrée : OK » ou la cause), une barre pour le fluide de son réservoir | « Débit » en mB/t, « Stabilisateur de source installé » ou « Aucun stabilisateur de source » |
| [Quantum Digital Pump](Quantum-Digital-Pump.md) | Son état et une barre pour le fluide qu'elle contient | « Débit » en mB/t pendant qu'elle pompe |
| [Petrogenic Synthesizer](Petrogenic-Synthesizer.md) | Le produit choisi, son état, des barres pour l'énergie, l'eau et la lave | « Vitesse : N blocs/s », « Améliorations : Vitesse N, Énergie N » |
| [Large Petrogenic Synthesizer](Petrogenic-Synthesis-Plant.md) | Son état, « Lignes : N configurées, M en production », jusqu'à trois produits, des barres pour l'énergie, l'eau et la lave | Les lignes qui attendent et ce qu'elles attendent, « + N autres produits : voir l'écran » |
| [Precision Logistical Distributor](Precision-Logistical-Distributor.md) | Son état et une barre « Stock » sur la capacité réelle de ses neuf emplacements, rouge à partir de 90 % avec « Stock presque plein » ou « Stock plein » | Le mode et « Attendre chaque sortie : activé » ou « désactivé », le nombre de sorties |
| [Contrôleur d'améliorations de précision](Precision-Upgrade-Controller.md) | Les améliorations gardées dans son coffre, ou « Aucune amélioration en réserve » | |
| [Precision Multiblock Constructor](Precision-Multiblock-Constructor.md) | Son état, « N / M blocs », et « Attend : *bloc* » quand un bloc manque | La structure et sa taille (« *structure*, L x H x P ») |
| [Quantum Digital Miner](Quantum-Digital-Miner.md) | Son état (« Prêt à rechercher », « Recherche en cours », « Minage », « En pause », ...), la cause quand le minage est bloqué, les trois premiers filtres actifs (ou « Filtres d'exclusion » en mode inversé, ou « Aucun filtre actif » ; un mineur inversé sans filtre n'affiche aucune ligne de filtre), et, une fois une recherche terminée, une barre de progression et « N blocs restants » ; une barre d'énergie | Les filtres par nom (« Minerai de fer »), un tag ou un mod par son identifiant (`#c:ores`, `@create`), « Recherche : N blocs trouvés », « Rayon N · Y a à b » (avec « Toucher de soie » quand il est activé) |

L'Alloy Forge, la Circuit Forge et leurs usines affichent leur état, une barre de progression (ou « Lignes en marche : N sur M » sur une usine), le niveau Choix, une barre d'énergie et une barre par réservoir ; la Circuit Forge ajoute la réserve de chaque alliage. Le Time Overclocker affiche ce qu'il fait (accélère N machines, ou pourquoi il ne le fait pas), sa vitesse (« Vitesse : x*N* (choisie x*M*, limite du serveur) » quand le maximum du serveur est plus bas que la vitesse choisie) et une barre d'énergie ; l'énergie utilisée par tick apparaît dans la vue détaillée. Les Radiant et Exoversal Forges affichent les mêmes lignes que l'Alloy Forge, et le Quantum Digital Time Overclocker les mêmes que le Time Overclocker.

Machines 2.0 : l'ASNA affiche « Laser : ON » ou « Laser : OFF », une barre d'énergie et ses deux réservoirs. N'importe quel bloc d'une Large ASNA ou d'une Antiproton Catalysis Chamber affiche « Multibloc formé » avec les barres de la structure, ou « Multibloc incomplet ». Le Supraquantum Compressor affiche l'objet qu'il travaille, sa progression, son Polonium Plasma et son énergie. La température de l'ASNA et de la Large ASNA est dans la vue détaillée. Le Spallation Transmuter n'a pas de ligne de notre part.

Câbles, tuyaux et tubes Supraquantum (2.0.1) : une barre nomme ce que contient le réseau et combien, et des flèches la parcourent tant que quelque chose passe ; elle s'éteint quand rien ne passe. En dessous viennent
la quantité qui passe en un tick et « Réseau rempli : N % ». Un réseau vide affiche « Vide ».

Sauf sur ces câbles, dont la barre est toujours pleine, une jauge montre toujours le stock réel sur la capacité réelle, jamais un zéro à la place d'un chiffre manquant : une jauge dont
la capacité ne peut pas être lue est omise, et le stock du Distributor indique « Indisponible ». Chaque couleur est doublée par des mots.

### Ce que vérifie le serveur

- Les règles d'accès de Mekanism s'appliquent, vérifiées sur le serveur pour le joueur qui regarde : une machine qu'il n'a pas le droit d'utiliser affiche
  son nom et « Accès restreint », et aucune ligne de l'addon (avec WTHIT, les lignes d'énergie et de fluide de Mekanism peuvent quand même
  s'afficher : voir plus bas ; le Contrôleur de réseau quantique n'affiche que son nom à tout le monde). Un Récepteur ou un Entangloporter n'affiche sa fréquence que si le joueur
  a le droit d'utiliser cette fréquence ; une fréquence privée d'un autre joueur reste privée.
- Un bloc est lu au plus une fois toutes les 5 ticks pour chaque joueur, quel que soit le nombre de demandes de l'affichage, et sa lecture
  ne lance jamais de scan, ne charge jamais de chunk et ne crée jamais rien.
- Si le code d'un autre mod échoue pendant une lecture, l'erreur est journalisée une fois et l'affichage ne montre aucune ligne de l'addon ; cela ne peut pas casser
  un tick.

### Les lignes propres à Mekanism

Mekanism fournit sa propre prise en charge de Jade et de WTHIT, qui ajoute des lignes d'énergie, de fluide et de chemical à ses blocs et,
sans vérification du joueur, à tout bloc qui répond aux capacités habituelles.

- **Avec Jade**, ces lignes sont masquées sur les machines de l'addon, tout comme la liste d'objets propre à Jade, pour que chaque stock n'apparaisse
  qu'une fois.
- **Avec WTHIT**, les lignes de Mekanism ne peuvent pas être masquées par un autre mod (elles ne portent aucun identifiant) : sur certaines machines, on
  voit donc à la fois la jauge de l'addon et celle de Mekanism, par exemple sur la Large Fluid Pump, le Petrogenic Synthesizer et la
  Large Petrogenic Synthesizer, le Quantum Digital Miner, le Quantum Chargepad et le Contrôleur d'améliorations de précision. Mekanism montre ces lignes à
  tous les joueurs, comme sur ses propres machines. L'addon masque quand même les lignes d'énergie,
  de fluide, d'objets et de progression propres à WTHIT sur ses machines.
- Sur les Récepteurs d'énergie quantique et le Quantum Entangloporter radioactif, rien n'est lu à l'intérieur du bloc :
  ni les lignes d'affichage de Mekanism ni celles de The One Probe ne peuvent donc y montrer une fréquence privée ou une barre « 0 FE / Infinite ».

### Désactiver

Dans la configuration de Jade, les lignes de l'addon sont les options « HUD des machines » et « HUD du module de la raffinerie » sous « Mekanism: Engineering ». On peut aussi simplement ne pas
installer le mod : rien dans l'addon n'en dépend.

### Quantum Ore Refinery


Sur les 22 blocs de la raffinerie, le Contrôleur et les trois sortes de ports (Entrée, Sortie et Énergie) répondent à Jade et à WTHIT avec les lignes propres à la raffinerie ; le tableau ci-dessus les liste. Dans Jade, le Module de sortie Quantum/QIO répond aussi (sa ligne vient du Contrôleur qui le contient) ; dans WTHIT, il n'a pas de carte. Les autres blocs (carcasse, pilier, poutre, convoyeur, verre, accélérateur, réservoirs et autres modules) n'ont pas de ligne de notre part. Les règles
d'accès de Mekanism s'appliquent comme pour les autres machines.

## Conseils et dépannage

- Rien n'apparaît dans Jade ou WTHIT : vérifier que le mod est installé sur le serveur comme sur le client (les deux préparent
  leurs données sur le serveur), et que la machine regardée est l'une de celles listées ci-dessus.
- Un affichage qui montre deux barres d'énergie sur une machine, c'est WTHIT avec les lignes de Mekanism (voir plus haut) ; Jade les masque.
- JEI n'affiche pas les catégories pétrogéniques : elles demandent JEI 19.25.1.332 ou plus récent, et elles listent les recettes pétrogéniques
  que le monde en cours a chargées.
