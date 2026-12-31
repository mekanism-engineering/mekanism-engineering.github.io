<!-- source: 71ea1bf3af1be1ef9e2d6174f5aae58d2642ba8c -->
# Configuration

Mekanism: Engineering enregistre une configuration NeoForge **SERVER**, qui contient presque tous les réglages, et une petite configuration **CLIENT** (voir [Réglages client](#client-settings)) ; il n'y a pas de configuration COMMON. La configuration serveur est un seul fichier, partagé par tous les mondes du jeu ou du serveur, ici :

```
config/mekanismengineering-server.toml
```

Un monde qui a son propre `<world>/serverconfig/mekanismengineering-server.toml` utilise ce fichier à la place. Sur Minecraft 1.20.1 (Forge), le fichier est toujours propre à chaque monde, dans `<world>/serverconfig/`. Elle est générée au premier lancement d'un monde avec le mod installé. En multijoueur, c'est le fichier du **serveur** qui s'applique, pas celui d'un client. Chaque entrée ci-dessous est rangée selon sa section dans ce fichier ; le nom de la section figure entre crochets dans chaque titre.

NeoForge ramène un nombre hors de la plage indiquée à la valeur autorisée la plus proche, et une valeur qui n'est pas un nombre revient à la valeur par défaut. Par exemple, un `intervalTicks` du Distributor inférieur à 40 devient 40.

## Quantum Ore Refinery

La [Quantum Ore Refinery](Quantum-Ore-Refinery.md) n'a **aucune clé** dans ce fichier : ses niveaux, sa vitesse (de 200 ticks jusqu'à 4 avec
les accélérateurs), ses réservoirs et son prix en énergie sont fixés dans l'addon. Son énergie suit le réglage de la Chambre
d'enrichissement de Mekanism (chaque recette de minerai coûte 200 fois ce que la chambre consomme en un tick) : un modpack qui modifie l'énergie
des machines de Mekanism modifie donc aussi celle de la raffinerie. Il en va de même pour le [Quantum Entangloporter
radioactif](Radioactive-Quantum-Entangloporter.md), dont la réserve, la vitesse et les prix sont des valeurs fixes. La [Tablette
de réseau quantique](Quantum-Network-Tablet.md) utilise les clés `[quantum_network]` du Contrôleur.

## Quantum Digital Companion `[surveyor]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Active ou désactive le Quantum Digital Companion : liaison, lecture, contrôle à distance, estimations et relocalisations. |
| `cooldownTicks` | `10` | 1 – 200 | Délai minimal (en ticks) entre deux liaisons du même Companion, par joueur. |
| `estimateEnabled` | `true` | s. o. | Autorise l'« estimation à jour » à la demande du Companion, qui compte les blocs que le brouillon minerait actuellement. Lecture seule : elle ne lit que les chunks déjà chargés, ne démarre jamais le mineur et se répartit sur plusieurs ticks. |
| `estimateBudgetMicros` | `2000` | 100 – 20 000 | Temps serveur (microsecondes par tick) partagé entre toutes les estimations en cours. |
| `estimateMaxBlocks` | `4,000,000` | 1 – 50 000 000 | Plus grand volume configuré (en positions de blocs) qu'une estimation accepte avant de refuser de se lancer. |
| `estimateMaxConcurrent` | `4` | 1 – 32 | Nombre maximal d'estimations pouvant tourner en même temps sur le serveur (au plus une par joueur). |

## Precision Logistical Distributor `[distributor]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Active ou désactive le Precision Logistical Distributor. Désactivé, il refuse les entrées et cesse de distribuer. |
| `intervalTicks` | `40` | 40 – 1 200 | Nombre de ticks de base entre deux cycles de distribution, avant réduction par les Mises à niveau de la vitesse (huit mises à niveau le divisent par 10 par défaut). |

## Quantum Digital Miner `[quantum_miner]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Active ou désactive le Quantum Digital Miner : désactivé, il ne cherche ni ne mine. |
| `maxRadius` | `128` | 1 – 128 | Plus grand rayon de minage que les joueurs peuvent régler, en blocs. |
| `speedMultiplier` | `8.0` | 1,0 – 16,0 | Combien de fois plus vite il mine que le Mineur digital de Mekanism avec les mêmes Mises à niveau de la vitesse. Quatre avant la 1.3 : un fichier écrit en dernier par une version 1.x et encore à 4,0 passe à 8,0 au premier démarrage. Un fichier déjà écrit par la 2.0 reste tel quel, même à 4,0, quel que soit le monde ouvert. |
| `speedMultiplierMigrated` | `false` | s. o. | Obsolète, en lecture seule, gardé pour les mondes venant de la 1.3.0. Le monde enregistre désormais ce passage ; `true` ici indique seulement qu'un monde de la 1.3.0 a déjà été migré. |
| `energyMultiplier` | `4.0` | 0,0 – 64,0 | Consommation d'énergie et stockage de base, en multiple des réglages du Mineur digital de Mekanism. |
| `maxBlocksPerTick` | `8` | 1 – 64 | Nombre maximal de blocs qu'un Quantum Digital Miner peut miner en une seule exécution de son travail. |
| `maxBlocksPerGameTick` | `32` | 1 – 1 024 | Nombre maximal de blocs qu'un Quantum Digital Miner peut miner en un tick de jeu entier, toutes exécutions confondues : un Time Overclocker exécute le travail plusieurs fois par tick et ne peut pas dépasser cette limite. |
| `maxChecksPerTick` | `512` | 16 – 65 536 | Nombre maximal de positions cibles examinées en un tick de jeu entier, toutes les exécutions confondues, y compris celles qui ont changé depuis la recherche. |
| `searchBudgetMicros` | `2000` | 100 – 50 000 | Temps serveur (microsecondes par tick) partagé entre toutes les recherches en cours. |
| `searchThreads` | `1` | 1 – 4 | Fils d'exécution en arrière-plan qui analysent les données des chunks pour l'ensemble des Quantum Digital Miners. |
| `searchMaxPendingChunks` | `8` | 1 – 64 | Avec une Mise à niveau d'ancrage, nombre de chunks qu'une recherche peut charger en même temps. |
| `verboseLogs` | `false` | s. o. | Journalise les détails de recherche, de fréquence et de relocalisation au niveau INFO. Uniquement pour mesurer les latences. |

## Relocalisation du Quantum Digital Miner `[relocation]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Autorise le déplacement, avec le Quantum Digital Companion, d'un Quantum Digital Miner qui a terminé sa zone : automatiquement vers une zone voisine jamais exploitée, ou à la main. |
| `energyCost` | `80,000,000` J | 0 – max | Énergie prélevée sur le Companion pour une relocalisation. |
| `gap` | `2` | 0 – 64 | Blocs laissés intacts entre la zone terminée et la suivante. |
| `maxHeightDifference` | `3` | 0 – 16 | Plus grand écart de hauteur du sol encore accepté sous la plateforme d'arrivée ; les emplacements plus accidentés sont ignorés. |
| `maxHistory` | `256` | 1 – 4 096 | Zones terminées mémorisées par mineur ; la plus ancienne est oubliée en premier. |
| `candidateTimeoutTicks` | `200` | 20 – 2 400 | Ticks d'attente du chargement des chunks d'un site candidat avant de passer au suivant. |
| `ceilingSearchRange` | `16` | 1 – 64 | Dans les dimensions à plafond (le Nether), blocs explorés au-dessus et au-dessous de la hauteur du mineur pour trouver un sol. |
| `chargeTicks` | `30` | 0 – 200 | Ticks pendant lesquels le mineur se charge visiblement sur place avant de partir. `0` le déplace immédiatement. |

## Batterie du Quantum Digital Companion `[companion]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `energyCapacity` | `256,000,000` J | 1 – max | Énergie stockée par le Quantum Digital Companion. |
| `chargeRate` | `1,000,000` J | 1 – max | Énergie acceptée par le Companion à chaque tick pendant la charge. |

## Quantum Portable Teleporter `[quantum_teleporter]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Autorise les sauts avec le Quantum Portable Teleporter. Désactivé, l'objet se charge toujours mais refuse tous les sauts. |
| `energyCapacity` | `1,000,000,000` J | 1 – max | Énergie stockée par le téléporteur (1 GJ). |
| `chargeRate` | `5,000,000` J | 1 – max | Énergie qu'il accepte à chaque tick pendant la charge. |
| `costTeleporterPercent` | `1.0` | 0,0 – 100,0 | Un saut vers un Téléporteur de Mekanism, en pourcentage de la batterie pleine. |
| `costCoordinatesPercent` | `50.0` | 0,0 – 100,0 | Un saut vers des coordonnées vérifiées, en pourcentage de la batterie pleine. |
| `costRandomPercent` | `25.0` | 0,0 – 100,0 | Un saut vers un endroit sûr aléatoire, en pourcentage de la batterie pleine. |
| `randomMinDistance` | `1,000` | 16 – 1 000 000 | Distance minimale d'une destination aléatoire, en blocs depuis le joueur. |
| `randomMaxDistance` | `8,000` | 16 – 1 000 000 | Distance maximale d'une destination aléatoire, en blocs depuis le joueur. |
| `randomTries` | `8` | 1 – 32 | Emplacements essayés par une recherche aléatoire avant d'abandonner, sans frais. Une recherche relancée avant la fin de son temps de recharge reprend avec les essais déjà utilisés. |
| `searchCooldownTicks` | `160` | 0 – 12 000 | Ticks d'attente d'un joueur entre deux recherches aléatoires. |
| `jumpCooldownTicks` | `20` | 0 – 12 000 | Ticks après un saut avant que le même joueur puisse sauter de nouveau (vérifié par le serveur). |
| `maxConcurrentChecks` | `2` | 1 – 64 | Chunks de destination que l'ensemble du serveur peut charger en même temps pour les vérifications (au plus un par joueur). |
| `destinationHoldTicks` | `200` | 20 – 1 200 | Ticks pendant lesquels une destination vérifiée reste chargée en attendant le saut, avant que son ticket temporaire soit rendu. |
| `blockedDimensions` | aucune | liste d'identifiants | Dimensions vers lesquelles et depuis lesquelles le téléporteur ne saute jamais, sous forme d'identifiants (par exemple `minecraft:the_end`). |
| `allowCoordinates` | true | – | Désactivé, l'onglet Coordonnées est grisé et toute vérification ou tout saut vers des coordonnées est refusé, sans frais. Les onglets Teleporter et Aléatoire ne sont pas concernés. |
| `allowRandom` | true | – | Désactivé, l'onglet Aléatoire est grisé et toute recherche aléatoire est refusée, sans frais. Les onglets Teleporter et Coordonnées ne sont pas concernés. |
| `coordinateAndRandomBlockedDimensions` | aucune | liste d'identifiants | Dimensions depuis lesquelles un joueur ne peut pas utiliser les onglets Coordonnées et Aléatoire, sous forme d'identifiants. Seule compte la dimension où se trouve le joueur, pas celle où il irait ; les sauts vers un Téléporteur fonctionnent toujours. `blockedDimensions` ci-dessus est plus strict : il bloque tout saut vers ou depuis la dimension. |

## Quantum Chargepad `[quantum_chargepad]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `energyStorage` | `1,000,000,000` J | 1 – max | Énergie stockée par la plaque (Plaque de rechargement de Mekanism : 2 048 000). |
| `transferRate` | `256,000,000` J | 1 – max | Énergie qu'elle donne à chaque tick à chaque joueur qui se tient dessus, partagée entre tous ses objets à la fois ; chaque objet ne prend toutefois pas plus que sa propre vitesse de charge. |

## Contrôleur d'améliorations de précision `[upgrade_controller]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `vaultCapacityPerType` | `1,024` | 1 – 65 536 | Nombre de mises à niveau d'un même type que le coffre du contrôleur peut stocker. |
| `radius` | `8` | 1 – 64 | Rayon cubique (en blocs) que chaque contrôleur scanne et gère. Fixé par le serveur, non réglable en jeu ; affiché dans son écran avec l'onglet Visuels de Mekanism. |
| `energyUsage` | `400` J/t | 0 – max | Énergie consommée par le contrôleur à chaque tick pendant qu'il scanne ou déplace des mises à niveau. Augmentée par les Mises à niveau de la vitesse et réduite par les Mises à niveau énergétiques, selon la règle de Mekanism. |
| `energyStorage` | `200,000` J | 1 – max | Énergie stockée par le contrôleur. |

## Precision Multiblock Constructor `[precision_multiblock_constructor]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `baseBudget` | `4` | 1 – 64 | Emplacements que le [Precision Multiblock Constructor](Precision-Multiblock-Constructor.md) lit ou remplit en un tick sans Mise à niveau de la vitesse. Les Mises à niveau de la vitesse le multiplient par le facteur propre à Mekanism, jusqu'à `budgetCap`. |
| `budgetCap` | `64` | 1 – 1 024 | Nombre maximal d'emplacements que le Constructor lit ou remplit en un tick, quelles que soient ses Mises à niveau de la vitesse. |
| `energyUsage` | `5,000` J | 0 – max | Énergie consommée par le Constructor pour chaque bloc qu'il pose, sans mise à niveau. Les Mises à niveau énergétiques la réduisent selon la règle de Mekanism. |
| `energyStorage` | `4,000,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |

## Large Fluid Pump `[large_fluid_pump]`

Jusqu'à la 1.4.1, cette section s'appelait `[quantum_fluid_pump]`. Quand la 2.0 (Minecraft 1.21.1) charge une configuration serveur qui a encore l'ancienne section, ses valeurs sont copiées dans `[large_fluid_pump]` (jamais par-dessus une section `[large_fluid_pump]` qui existe déjà) et l'ancienne section est retirée du fichier. Un cas n'est pas couvert : un ancien fichier gardé ou placé à la main dans le dossier `serverconfig/` d'un monde tout neuf. Les anciennes valeurs par défaut qu'il contient (vitesse du Miner, vitesse, prix et réserve du Time Overclocker, rayon de la pompe) restent alors telles quelles, elles aussi.

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `baseRate` | `16,000` mB/t | 1 – 10 000 000 | Eau fournie sans Mise à niveau de la vitesse. Les Mises à niveau de la vitesse la multiplient par le multiplicateur maximal de mise à niveau de Mekanism (×10 par défaut avec huit mises à niveau). |
| `lavaShare` | `0.75` | 0,0 – 1,0 | Part du débit d'eau utilisée pour pomper de la lave ou un autre fluide dont les blocs source sont prélevés dans le monde. |
| `stabilizedLavaShare` | `0.75` | 0,0 – 1,0 | Part du débit d'eau utilisée pour la lave ou tout autre fluide que l'eau maintenu en place par le Stabilisateur de source. |
| `heavyWaterShare` | `0.75` | 0,0 – 1,0 | Avec une Mise à niveau du filtre, la production d'eau lourde vaut le débit d'eau multiplié par le taux d'eau lourde de Mekanism, multiplié par cette part. |
| `maxSourcesPerTick` | `32` | 1 – 64 | Nombre maximal de blocs source que la pompe peut retirer du monde en un seul tick (lave sans le Stabilisateur de source, et autres fluides prélevés). |
| `maxSourcesPerGameTick` | `32` | 1 – 1 024 | Nombre maximal de blocs source qu'une pompe, celle-ci ou la Quantum Digital Pump, prend pendant un tick de jeu entier, tous passages compris : un Time Overclocker fait travailler la pompe plusieurs fois par tick et ne peut pas dépasser ce nombre. Jamais en dessous de `maxSourcesPerTick`. |
| `sourceRadius` | `32` | 4 – 64 | Rayon autour de la prise, en blocs, dans lequel les blocs source à prélever sont recherchés. |
| `searchBudget` | `256` | 16 – 4 096 | Nombre maximal de blocs lus par la recherche de sources en un tick. |
| `energyUsage` | `32,000` J/t | 0 – max | Énergie consommée par tick de travail sans mise à niveau. Modifiée par les Mises à niveau de la vitesse et énergétiques selon la règle de Mekanism. |
| `energyStorage` | `16,000,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |
| `stabilizerEnergyMultiplier` | `4.0` | 1,0 – 64,0 | Multiplicateur du coût en énergie pendant que le Stabilisateur de source maintient une source de lave en place, jamais moins de 50 J par mB : voir [Large Fluid Pump](Large-Fluid-Pump.md). |
| `stabilizerOtherFluidsMultiplier` | `5.0` | 1,0 – 1 000,0 | Le même multiplicateur pour tout fluide autre que l'eau, l'eau lourde et la lave que le Stabilisateur de source maintient en place, jamais moins de 50 J par mB non plus. |
| `stabilizerFluids` | `["minecraft:water=1", "mekanism:heavy_water=2"]` | liste de `fluid_id=multiplicateur` | Multiplicateur propre (1 – 1 000) de fluides précis sous le Stabilisateur de source ; une entrée l'emporte sur les deux multiplicateurs ci-dessus. La liste noire des fluides passe toujours en premier. |
| `tankCapacity` | `2,000,000` mB | 1 000 – max | Capacité du réservoir tampon de la pompe. |
| `digitalPumpCapacity` | `1,000,000` mB | 1 000 – max | Ce que la [Quantum Digital Pump](Quantum-Digital-Pump.md) stocke au total, tous les fluides partageant la même capacité (1 000 seaux par défaut) ; la pompe s'arrête quand le total est atteint. Une nouvelle valeur s'applique quand le chunk de la pompe se recharge ; une valeur plus petite retire alors le surplus. |
| `intakeMaxPipes` | `2,048` | 1 – 65 536 | Plus grand réseau de tuyaux de prise que la pompe suit ; un réseau plus grand est signalé au lieu d'être parcouru. |
| `intakePipesPerTick` | `64` | 1 – 4 096 | Tuyaux du réseau de prise suivis en un tick. |
| `intakeRecheckTicks` | `20` | 1 – 1 200 | Ticks entre deux vérifications que la prise est toujours en place. |
| `fluidloggedPipeIntake` | `true` | s. o. | Permet à un Tuyau mécanique immergé (placé dans une source d'eau ou de lave, ou rempli avec un seau) d'amorcer la pompe. `false` désactive les nouvelles prises de ce type. |
| `otherFluids` | `true` | s. o. | Autorise le pompage d'autres fluides que l'eau et la lave (venant d'autres mods) : une source qui touche une face libre du dernier tuyau de la ligne d'aspiration amorce la pompe, et ses sources sont prélevées comme celles de la lave. `false` limite la pompe à l'eau et à la lave. S'applique aussi à la [Quantum Digital Pump](Quantum-Digital-Pump.md). |
| `stabilizedLavaEnergyPerMb` | `50.0` J/mB | 0,0 – 1 000 000,0 | Coût minimal en énergie par mB de fluide autre que l'eau maintenu par le Stabilisateur de source (la lave et, depuis la 1.4.0, tout autre fluide qu'il maintient), quelles que soient les Mises à niveau énergétiques. |

Un fichier écrit avant la 2.0.1 qui a encore l'ancien `maxSourcesPerTick` de 16 passe à 32 au premier démarrage en 2.0.1. Toute autre valeur reste, et un 16 remis après ce démarrage reste aussi.

## Quantum Digital Pump `[quantum_digital_pump]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `zoneRadius` | `10` | 1 – 128 | Rayon du cube qu'une [Quantum Digital Pump](Quantum-Digital-Pump.md) scanne autour d'elle quand son joueur n'en a jamais réglé, en blocs ; jamais au-dessus de `maxRadius`. |
| `maxRadius` | `128` | 1 – 128 | Plus grand rayon qu'un joueur peut régler sur une Quantum Digital Pump, en blocs. Le `maxRadius` du Quantum Digital Miner le plafonne aussi. Un fichier écrit en dernier par une version 1.x qui a encore l'ancienne valeur par défaut de `32` passe à `128` au premier démarrage ; un fichier déjà écrit par la 2.0 reste tel quel, quel que soit le monde ouvert. Le scan lit au plus `scanBudget` blocs par tick quel que soit le rayon : une zone plus grande ne coûte pas plus au serveur par tick, son tour dure seulement plus longtemps. |
| `scanBudget` | `512` | 16 – 4 096 | Nombre maximal de blocs que la pompe lit en un tick pendant qu'elle cherche des sources. |
| `emptyZoneRetryTicks` | `600` | 20 – 72 000 | Ticks que la pompe attend avant de scanner à nouveau sa zone après un scan complet qui n'a trouvé aucune source. |
| `lavaEnergyFactor` | `12.0` | 1,0 – 1 000,0 | Multiplicateur d'énergie pendant que la pompe prélève de la lave (une source qu'elle prélève est toujours retirée, donc la lave n'est jamais gratuite). `1` facture la lave comme l'eau. |
| `energyUsage` | `32,000` J/t | 0 – max | Énergie consommée par tick de travail sans mise à niveau. Modifiée par les Mises à niveau de la vitesse et énergétiques selon la règle de Mekanism. |
| `energyStorage` | `16,000,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |

La taille du stock de la pompe est `digitalPumpCapacity`, dans la section Large Fluid Pump ci-dessus.

## Fluides `[fluids]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `fluidBlacklist` | `[]` | liste d'identifiants de fluides | Fluides que le mod ne prélève jamais dans le monde, un identifiant par entrée (par exemple `"minecraft:lava"`). L'eau et la lave peuvent aussi y figurer. S'applique à la Large Fluid Pump et à la [Quantum Digital Pump](Quantum-Digital-Pump.md) : un fluide listé n'amorce jamais la Large Fluid Pump et n'est jamais prélevé par la Quantum Digital Pump, et une source déjà acceptée n'est plus prélevée dès que son fluide est listé. Les entrées invalides ou inconnues sont ignorées, avec un seul avertissement dans le journal. |

## Petrogenic Synthesizer et Large Petrogenic Synthesizer `[petrogenic_synthesis]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `synthesizerTicks` | `10.0` | 0,05 – 72 000,0 | Ticks nécessaires au Petrogenic Synthesizer pour un bloc de Pierres sans Mise à niveau de la vitesse (les autres produits utilisent un multiple de cette valeur selon leur propre recette). |
| `synthesizerEnergyUsage` | `100` J/t | 0 – max | Énergie consommée par tick sur les Pierres sans mise à niveau. Modifiée par les Mises à niveau de la vitesse et énergétiques ; pour les autres produits, par leur recette. |
| `synthesizerEnergyStorage` | `160,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |
| `synthesizerTankCapacity` | `16,000` mB | 1 000 – max | Capacité de chacun des deux réservoirs du Synthesizer (eau, lave). Volontairement réduite : à haute vitesse, l'approvisionnement doit suivre. |
| `plantLineTicks` | `5.0` | 0,05 – 72 000,0 | Ticks nécessaires à l'une des huit lignes de la Large Petrogenic Synthesizer pour un bloc de Pierres sans Mise à niveau de la vitesse. |
| `plantEnergyUsage` | `1,280` J/t | 0 – max | Énergie consommée par tick avec les huit lignes en marche sur les Pierres, sans mise à niveau. |
| `plantEnergyStorage` | `64,000,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |
| `plantTankCapacity` | `2,000,000` mB | 1 000 – max | Capacité de chacun des deux tampons de la Large Petrogenic Synthesizer (eau, lave). |

## Time Overclocker `[overclocker]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Interrupteur général du [Time Overclocker](Time-Overclocker.md) et du [Quantum Digital Time Overclocker](Quantum-Digital-Time-Overclocker.md). Désactivé, ils sont masqués dans JEI, EMI et l'onglet créatif, toutes les recettes de fabrication d'Overclocker (celle du Basic, les recettes d'amélioration des paliers supérieurs et celle du Quantum Digital Time Overclocker) sont retirées (au démarrage du serveur et à chaque `/reload`), et les Overclockers déjà posés ne font rien et leur écran indique que le serveur les a coupés. Ceux qu'un joueur possède déjà restent dans son inventaire. |
| `maxMultiplier` | `1024` | 1 – 1 024 | Vitesse maximale qu'un Time Overclocker peut donner, quoi que son palier permette. Une valeur entre deux paliers de vitesse (16, 32, 64, 256, 1024) est ramenée au palier inférieur : 100 maintient les Overclockers à x64. |
| `maxExtraTicksPerServerTick` | `20,000` | 0 – 100 000 | Nombre maximal de ticks supplémentaires (ticks de machine, et ticks aléatoires des plantes) que tous les Time Overclockers ensemble, Quantum Digital Time Overclocker compris, peuvent ajouter en un tick serveur. |
| `blacklist` | les 5 blocs du réacteur à fission, les 3 générateurs sans combustible, le feu et la lave | liste d'identifiants de blocs | Identifiants de blocs qu'un Time Overclocker n'accélère jamais, un identifiant par entrée (par exemple `"mekanismgenerators:fission_reactor_casing"`). Par défaut : `"mekanismgenerators:fission_reactor_casing"`, `"mekanismgenerators:fission_reactor_port"`, `"mekanismgenerators:fission_reactor_logic_adapter"`, `"mekanismgenerators:fission_fuel_assembly"`, `"mekanismgenerators:control_rod_assembly"`, `"mekanismgenerators:wind_generator"`, `"mekanismgenerators:solar_generator"`, `"mekanismgenerators:advanced_solar_generator"` (ils ne brûlent rien, donc des ticks répétés produiraient de l'énergie gratuite), `"minecraft:fire"` et `"minecraft:lava"` (des ticks aléatoires les feraient se propager) ; le réacteur à fusion reste accéléré. Un fichier de configuration généré avant ce défaut garde son ancienne liste (vide, ou sans le feu et la lave) et doit être modifié à la main. Un Overclocker n'est jamais accéléré, quoi que dise cette liste. Ce qui ne fait que transporter ou stocker de l'énergie (Câbles universels, Cubes énergétiques, Entangloporteurs quantiques et Matrice d'induction de Mekanism) ne l'est jamais non plus ; les blocs d'énergie d'un autre mod vont dans le tag de blocs `mekanismengineering:overclocker_blacklist`. |

Le coût en énergie de l'Overclocker par tick supplémentaire (100 J) et son stockage (au moins 2 000 000 J, davantage pour le palier Supraquantum) ne figurent pas dans ce fichier.

## Quantum Digital Time Overclocker `[quantum_digital_time_overclocker]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `maxRadius` | `18` | 1 – 18 | Plus grand rayon qu'un joueur peut régler sur un [Quantum Digital Time Overclocker](Quantum-Digital-Time-Overclocker.md), en blocs : il accélère chaque bloc du cube de ce rayon autour de lui qu'un Time Overclocker pourrait accélérer. Une nouvelle machine démarre à 16 (ou à cette valeur si elle est plus basse). 18 est le plafond : un balayage complet de la zone dure alors environ 10 secondes. |
| `scanBudget` | `256` | 16 – 4 096 | Nombre maximal de blocs qu'il lit en un tick pendant qu'il cherche des blocs à accélérer. |
| `targetCap` | `4,096` | 16 – 65 536 | Nombre maximal de blocs qu'une machine garde à accélérer ; quand sa zone en contient plus, les plus proches sont gardés. |
| `speed` | `1,024` | 2 – 1 024 | Vitesse qu'il donne, comme celle d'un Time Overclocker : un bloc fait ce nombre de ticks en un tick, ramené à 256 pendant le démarrage d'un serveur, et à moins quand le serveur n'a plus de temps libre (voir `throttle`). `maxMultiplier` et `maxExtraTicksPerServerTick` de la section `[overclocker]` s'appliquent toujours. |
| `energyPerExtraTick` | `71` J | 1 – 1 000 000 | Énergie prise pour un tick supplémentaire d'un bloc. |
| `energyStorage` | `24,000,000` J | 1 – max | Énergie stockée par la machine. |
| `throttle` | `true` | s. o. | Ralentit peu à peu les Overclockers (tous les Time Overclockers et Quantum Digital Time Overclockers) quand le temps qu'ils prennent empêche le serveur de tenir `throttleSlowDownMspt`, et partage ce temps équitablement entre les joueurs. Les machines qui ne prennent presque pas de temps ne sont jamais ralenties. À chaque démarrage du serveur, les Quantum Digital Time Overclockers restent aussi à x256 pendant `throttleSpeedUpSeconds`. `false` : ils tournent toujours à pleine vitesse. |
| `throttleSlowDownMspt` | `45` | 1 – 1 000 | Millisecondes par tick au-delà desquelles les Overclockers évitent de pousser le serveur : ils peuvent prendre ce que tout le reste en laisse. |
| `throttleGuaranteedMspt` | `10` | 1 – 1 000 | Millisecondes par tick que tous les Overclockers ensemble peuvent toujours prendre, même sur un serveur très chargé. |
| `throttleSpeedUpSeconds` | `30` | 1 – 600 | Secondes pendant lesquelles les Quantum Digital Time Overclockers restent à x256 au démarrage d'un serveur, et secondes d'affilée à pleine vitesse avant que les propriétaires d'Overclockers ralentis soient prévenus de leur retour. |

L'interrupteur `enabled` et la `blacklist` de la section `[overclocker]` s'appliquent aussi à lui.

Un fichier écrit en dernier par une version 1.x qui a encore les valeurs par défaut de la 1.4 (`speed` 16, `energyPerExtraTick` 100, `energyStorage` 20 000 000) passe aux nouvelles (1 024, 71 et 24 000 000) au premier démarrage en 2.0. Un fichier déjà écrit par la 2.0 reste tel quel, quel que soit le monde ouvert. Pour garder x16, la remettre après ce premier démarrage.

## Alloy Forge `[alloy_forge]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Interrupteur général de l'Alloy Forge et de ses quatre usines. Coupé, ils sont masqués dans JEI, EMI et l'onglet créatif, leurs recettes de fabrication sont retirées (au démarrage du serveur et à chaque `/reload`) et les blocs déjà posés ne font plus rien et indiquent que le serveur les a coupés. Ceux qu'un joueur possède déjà restent dans son inventaire. Les Radiant et Exoversal Forges des deux autres chaînes ne sont pas touchées. |
| `energyUsage` | `100` J/t | 0 – max | Énergie que l'[Alloy Forge](Alloy-Forge.md) consomme par tick pendant qu'elle travaille. Une usine consomme cette valeur pour chaque ligne qu'elle fait tourner. |
| `energyStorage` | `80,000` J | 1 – max | Énergie que stocke l'Alloy Forge. Une usine en stocke la moitié par ligne, et jamais moins qu'un tick de sa consommation. |

## Circuit Forge `[circuit_forge]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `enabled` | `true` | s. o. | Interrupteur général de la Circuit Forge et de ses quatre usines. Coupé, ils sont masqués dans JEI, EMI et l'onglet créatif, leurs recettes de fabrication sont retirées (au démarrage du serveur et à chaque `/reload`) et les blocs déjà posés ne font plus rien et indiquent que le serveur les a coupés. Ceux qu'un joueur possède déjà restent dans son inventaire. |
| `energyUsage` | `100` J/t | 0 – max | Énergie que la [Circuit Forge](Circuit-Forge.md) consomme par tick pendant qu'elle travaille. Une usine consomme cette valeur pour chaque ligne. |
| `energyStorage` | `80,000` J | 1 – max | Énergie que stocke la Circuit Forge. Une usine en stocke la moitié par ligne, et jamais moins qu'un tick de sa consommation. |

## Artificial Solar Neutron Activator `[artificial_solar_neutron_activator]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `artificialActivatorEnergyPerOperation` | `78` J | 1 – max | Énergie que l'[Artificial Solar Neutron Activator](Artificial-Solar-Neutron-Activator.md) prend sur sa charge pour chaque opération. Le débit maximal est le double de `maxSolarNeutronActivatorRate` de Mekanism en opérations par tick, au plus autant que la charge en paie. |
| `artificialActivatorChargeStorage` | `2,000,000` J | 1 – max | Charge qu'il contient quand il est plein. Un Laser tiré dans son toit le remplit ; il démarre quand il est plein et s'arrête quand il ne peut plus payer une opération. |
| `artificialActivatorTankCapacity` | `10,000` mB | 1 000 – max | Capacité de chacun de ses deux réservoirs de produit chimique (entrée, sortie). |
| `artificialActivatorHeatPerJoule` | `0.8` | 0,0 – 1,0 | Chaleur qu'il dégage pour chaque Joule qu'une opération prend sur sa charge. Le Chauffeur électrique de Mekanism en donne 0,6. |

## Large Artificial Solar Neutron Activator `[large_artificial_solar_neutron_activator]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `largeArtificialActivatorEnergyPerOperation` | `39` J | 1 – max | Énergie que le [Large Artificial Solar Neutron Activator](Large-Artificial-Solar-Neutron-Activator.md) prend sur sa charge pour chaque opération. À chaque tick, il fait autant d'opérations que son entrée, la place dans sa sortie et sa charge le permettent. |
| `largeArtificialActivatorChargeStorage` | `8,000,000` J | 1 – max | Charge qu'il contient quand il est plein. Un Amplificateur laser tiré au milieu de son toit le remplit ; il démarre quand il est plein et s'arrête quand il ne peut plus payer une opération. |
| `largeArtificialActivatorTankCapacity` | `80,000` mB | 1 000 – max | Capacité de chacun de ses deux réservoirs de produit chimique (entrée, sortie). |
| `largeArtificialActivatorHeatPerJoule` | `1.0` | 0,0 – 1,0 | Chaleur qu'il dégage pour chaque Joule qu'une opération prend sur sa charge. Le Chauffeur électrique de Mekanism en donne 0,6. |

## Spallation Transmuter `[spallation_transmuter]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `spallationEnergyUsage` | `10,000` J/t | 0 – max | Énergie que le [Spallation Transmuter](Spallation-Transmuter.md) consomme par tick pendant qu'il travaille, sans amélioration. Les Mises à niveau de la vitesse et énergétiques la changent selon la règle de Mekanism. |
| `spallationEnergyStorage` | `2,000,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |
| `spallationTankCapacity` | `10,000` mB | 1 000 – max | Capacité de chacun de ses deux réservoirs (Spent Nuclear Waste en entrée, Minor Actinides en sortie). |

## Supraquantum Compressor `[supraquantum_compressor]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `supraquantumCompressorEnergyUsage` | `100` J/t | 0 – max | Énergie que le [Supraquantum Compressor](Supraquantum-Compressor.md) consomme par tick pendant qu'il travaille, sans amélioration. Les Mises à niveau de la vitesse et énergétiques la changent selon la règle de Mekanism. |
| `supraquantumCompressorEnergyStorage` | `80,000` J | 1 – max | Énergie stockée sans Mise à niveau énergétique. |
| `supraquantumCompressorTankCapacity` | `1,050` mB | 1 000 – max | Capacité de son réservoir de produit chimique (Polonium Plasma). |

## Supraquantum Annihilator `[supraquantum_annihilator]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `singularityFuel` | `ANTIMATTER` | `ANTIMATTER`, `POLONIUM`, `DT_FUEL` | Le produit chimique que le [Supraquantum Annihilator](Supraquantum-Annihilator.md) brûle pour lancer sa Singularité d'antimatière. `ANTIMATTER` : 100 à 1 000 mB par lancer selon la charge, réservoir de 10 000 mB. `POLONIUM` : 2 000 à 20 000 mB par lancer, réservoir de 200 000 mB. `DT_FUEL` : 2 000 à 20 000 mB par lancer, réservoir de 200 000 mB, demande Mekanism: Generators (sans lui, la singularité est désactivée). Un réservoir qui contient déjà un autre produit chimique le garde et ne peut pas lancer avec lui : remettre ce réglage sur ce produit chimique pour l'épuiser. |
| `singularityFallDistance` | `50` | 10 – 100 | Distance, en blocs, que parcourt une Singularité lancée à l'horizontale par un joueur debout avant de toucher un sol plat. Un nombre plus petit la rend plus lourde. Un lancer sur un bloc à moins de 8 blocs ne change pas. |
| `annihilatorEnabled` | `true` | `true`, `false` | `false` interdit l'épée : ses trois recettes sont retirées (après `/reload` ou un redémarrage) ; une épée déjà possédée n'est pas supprimée, mais elle n'a plus de coup chargé et ne lance plus de Singularité. |
| `annihilatorHitCost` | `1,000,000` RF | 0 – 100 000 000 | Énergie d'un coup chargé (1 RF = 2,5 J). La batterie contient 100 000 000 RF. `0` rend les coups chargés gratuits. |
| `annihilatorHitDamage` | `0` | 0 – 1 000 000 | Dégâts d'un coup chargé. `0` : sans limite. |
| `singularityEnabled` | `true` | `true`, `false` | `false` interdit la Singularité d'antimatière ; l'épée garde son coup. |
| `singularityDamage` | `0` | 0 – 1 000 000 | Dégâts de l'implosion sur chaque créature retenue. `0` : sans limite. |
| `singularityRadius` | `8` blocs | 1 – 16 | Rayon d'une Singularité sans charge ; une charge pleine le double. |
| `singularityAntimatterCost` | `100` mB | 1 – 10 000 | Antimatière d'un lancer sans charge (carburant antimatière seulement). |
| `singularityAntimatterMaxCost` | `1,000` mB | 1 – 10 000 | Antimatière d'un lancer à pleine charge (carburant antimatière seulement). Une valeur plus basse que le coût sans charge compte comme égale à lui. |

## Antiproton Catalysis Chamber `[antiproton_catalysis_chamber]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `catalysisEnergyUsage` | `100,000` J/t | 0 – max | Énergie que l'[Antiproton Catalysis Chamber](Antiproton-Catalysis-Chamber.md) consomme par tick pendant qu'elle fabrique un Catalyzed Actinide Core. |
| `catalysisEnergyStorage` | `1,000,000,000` J | 1 – max | Énergie qu'elle stocke. |
| `catalysisTankCapacity` | `10,000` mB | 3 000 – max | Capacité de chacun de ses deux réservoirs (Minor Actinides, antimatière). |

## Contrôleur de réseau quantique `[quantum_network]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `timingLogs` | `false` | s. o. | Écrit une ligne dans `latest.log` pour chaque instantané envoyé par le contrôleur (côté serveur) et pour chaque attente affichée par l'écran du contrôleur (côté client) : où le temps est passé, combien d'appareils ont été examinés, quelle était la taille de la réponse. Mesure uniquement : rien de ce qui est affiché ou sauvegardé ne change. Pour le débogage seulement. |
| `cacheSeconds` | `30` | 0 – 300 | Durée, en secondes, pendant laquelle l'écran du contrôleur ou de la tablette peut afficher les derniers chiffres connus pour une fréquence et une ressource, pendant que tourne la première mesure d'un écran ou d'un onglet tout juste ouvert. Les chiffres en direct les remplacent dès qu'ils existent, environ une ou deux secondes plus tard. `0` n'affiche aucun chiffre antérieur. |

## Guide Book `[guide]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `giveBookOnFirstJoin` | `true` | s. o. | Donne le Guide Book à chaque joueur à sa première connexion. Désactivé, personne ne le reçoit et le joueur n'est pas marqué : le réactiver le donne donc à sa connexion suivante ; la recette de fabrication reste dans les deux cas. |

## Mondes `[worlds]`

| Clé | Défaut | Plage | Signification |
|---|---|---|---|
| `openWithMissingBlocks` | `false` | `true`, `false` | Le mod n'ouvre pas un monde quand le Mekanism installé ne le laisse pas créer certains de ses blocs, car ils perdraient tout leur contenu. `true` l'ouvre quand même : faire d'abord une copie du monde. |

## Commandes

Pour les opérateurs.

- `/mekeng build` et `/mekeng remove` posent ou retirent une Quantum Ore Refinery, un Large Artificial Solar Neutron Activator ou une Antiproton Catalysis Chamber. Un retrait ne rend rien, et demande `confirm` quand la structure contient encore quelque chose.
- `/mekeng refinery` inspecte et règle une raffinerie.
- `/mekeng miner` retrouve et liste les Quantum Digital Miners.
- `/mekeng frequency` liste ou retire les fréquences Inventory.
- `/mekeng about` affiche les versions pour un rapport de bug.

## Réglages client

Une petite configuration **CLIENT**, `mekanismengineering-client.toml`, dans le dossier `config` de l'instance du joueur (elle appartient au joueur, pas
à un serveur).

| Clé | Défaut | Signification |
|---|---|---|
| `notifications` | `true` | Affiche une notification, avec le son de notification de Minecraft, quand un [Quantum Digital Miner](Quantum-Digital-Miner.md#notifications) du joueur a fini de miner, est bloqué ou s'est déplacé. Désactivé : aucune notification ni aucun son pour toutes les notifications du mod. Le serveur continue de les envoyer. |
| `routing_hide_neighbours` | `false` | Masque les blocs autour d'un [Precision Logistical Distributor](Precision-Logistical-Distributor.md) dans sa fenêtre de routage et affiche à leur place un petit carré de la couleur de la face. On le règle normalement avec le bouton en forme d'œil de la fenêtre. |
| `windows.<nom>` avec `x`, `y` et `pinned` | non défini, non épinglé | L'endroit où vous avez laissé une fenêtre du mod, et si vous l'avez épinglée. Le jeu écrit ces valeurs quand vous déplacez ou épinglez une fenêtre ; il n'y a rien à modifier. Sept fenêtres sont mémorisées, les mêmes dans les deux versions de Minecraft : `distributor_routing`, `receiver_faces`, `qdp_output`, `zone_configurations`, `rqe_frequency`, `companion_sheet` et `companion_config`. |
