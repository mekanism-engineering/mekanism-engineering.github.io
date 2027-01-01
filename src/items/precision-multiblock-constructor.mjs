// Precision Multiblock Constructor page, short version. Every text is [English, French]; every fact comes from the current wiki page.
export default {
  view: { kind: 'block', item: 'precision_multiblock_constructor' },
  lead: ['Builds a Mekanism multiblock of up to 18 blocks a side behind it, from the blocks you give it.', "Construit derrière lui un multibloc Mekanism jusqu'à 18 blocs de côté, avec les blocs que vous lui donnez."],
  facts: [
    [['Size', 'Taille'], ['1 block wide, 2 blocks tall', '1 bloc de large, 2 blocs de haut']],
    [['Speed', 'Vitesse'], ['4 blocks per tick, 40 with 8 Speed Upgrades (Mekanism alone)', '4 blocs par tick, 40 avec 8 Mises à niveau de la vitesse (Mekanism seul)']],
    [['Energy', 'Énergie'], ['2,000 RF per block placed, stores 1,600,000 RF (no upgrades)', '2 000 RF par bloc posé, réserve de 1 600 000 RF (sans mise à niveau)']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling', 'Vitesse, énergie, sourdine']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> with its back to the free space. The structure rises behind it.', "<b>Posez-le</b> le dos vers l'espace libre. La structure s'élève derrière lui."],
    ['<b>Bring energy</b> to the lower block.', "<b>Amenez l'énergie</b> au bloc du bas."],
    ['Open it and click <b>Config</b>. Choose the structure, its size and the <b>Distance</b>, then click <b>Back</b>.', 'Ouvrez-le et cliquez sur <b>Config</b>. Choisissez la structure, sa taille et la <b>Distance</b>, puis cliquez sur <b>Retour</b>.'],
    ['<b>Fill the Supply</b> with the blocks listed in red.', '<b>Remplissez la Réserve</b> avec les blocs écrits en rouge.'],
    ['When the state reads <b>Ready</b>, click <b>Start</b>. It ends on <b>Done</b>.', "Quand l'état affiche <b>Prêt</b>, cliquez sur <b>Démarrer</b>. Il finit sur <b>Terminé</b>."],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Blocks in', 'Entrée des blocs'], ['Left and right faces of the lower block, by pipe or hopper, or by hand on the screen.', "Faces gauche et droite du bloc du bas, par tuyau ou Entonnoir, ou à la main dans l'écran."]],
    [['Energy', 'Énergie'], ['Any face of the lower block, or an Energy Cube in the slot above the energy bar. The top block takes nothing.', "N'importe quelle face du bloc du bas, ou un Cube énergétique dans l'emplacement au-dessus de la jauge. Le bloc du haut ne prend rien."]],
  ] },
  screen: { img: 'precision_multiblock_constructor-home', alt: ['The Precision Multiblock Constructor screen, a Fission Reactor build paused', "L'écran du Precision Multiblock Constructor, construction d'un Réacteur à fission en pause"],
    // [x0, y0, x1, y1] on the 776 × 524 capture
    marks: [
      [[2, 125, 52, 176], ['<b>Hologram.</b> Shows the plan in the world. Green is on, red is off.', '<b>Hologramme.</b> Montre le plan dans le monde. Vert : allumé. Rouge : éteint.']],
      [[68, 40, 376, 292], ['<b>Plan.</b> The chosen structure, its size and its distance.', '<b>Plan.</b> La structure choisie, sa taille et sa distance.']],
      [[384, 40, 708, 97], ['<b>State</b> and progress: blocks placed out of blocks needed.', '<b>État</b> et progression : blocs posés sur blocs requis.']],
      [[384, 99, 708, 292], ['<b>Block list.</b> What is still to place, and what is missing.', '<b>Liste des blocs.</b> Ce qui reste à poser et ce qui manque.']],
      [[68, 300, 708, 333], ['<b>Start, Stop, Verify, Remove, Config.</b>', '<b>Démarrer, Arrêter, Vérifier, Retirer, Config.</b>']],
      [[68, 358, 104, 450], ['<b>Energy</b> stored.', '<b>Énergie</b> stockée.'], true],
      [[112, 338, 360, 468], ['<b>Supply.</b> One slot per kind of block, green when complete.', '<b>Réserve.</b> Un emplacement par sorte de bloc, vert quand il est complet.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>A block is in the way.</b> Break the block the hologram marks in red, then press Start.', "<b>Un bloc gêne.</b> Cassez le bloc que l'hologramme marque en rouge, puis cliquez sur Démarrer."],
    ['<b>Items missing</b> or <b>Not enough energy.</b> Add what it asks for.', '<b>Objets manquants</b> ou <b>Énergie insuffisante.</b> Ajoutez ce qui manque.'],
    ['<b>Zone not loaded.</b> It never loads a chunk. Go near the structure.', '<b>Zone non chargée.</b> Il ne charge jamais un chunk. Approchez-vous de la structure.'],
  ] },
  more: { folds: [
    [['Structures it builds', 'Structures construites'], [
      [['Structure', 'Width × height × depth'], ['Induction Matrix, Dynamic Tank', '3 to 18'], ['Thermoelectric Boiler', '3 to 18, at least 6 high'], ['Thermal Evaporation Plant', 'base 4 × 4, height 3 to 18'], ['Industrial Turbine', 'square odd base 5 to 17, height 5 to 18'], ['Fission Reactor', '3 to 18, at least 4 high'], ['Supercritical Phase Shifter', '7 × 7 × 7'], ['Fusion Reactor', '5 × 5 × 5'], ['<a href="@quantum-ore-refinery">Quantum Ore Refinery</a>', '10 × 4 × 3'], ['<a href="@large-artificial-solar-neutron-activator">Large ASNA</a>', '3 × 3 × 3'], ['<a href="@antiproton-catalysis-chamber">Antiproton Catalysis Chamber</a>', '3 × 3 × 3']],
      [['Structure', 'Largeur × hauteur × profondeur'], ["Matrice d'induction, Réservoir dynamique", '3 à 18'], ['Chaudière thermoélectrique', '3 à 18, 6 de haut au moins'], ["Usine d'évaporation thermique", 'base 4 × 4, hauteur 3 à 18'], ['Turbine industrielle', 'base carrée impaire de 5 à 17, hauteur 5 à 18'], ['Réacteur à fission', '3 à 18, 4 de haut au moins'], ['Déphaseur supercritique (SPS)', '7 × 7 × 7'], ['Réacteur à fusion', '5 × 5 × 5'], ['<a href="@quantum-ore-refinery">Quantum Ore Refinery</a>', '10 × 4 × 3'], ['<a href="@large-artificial-solar-neutron-activator">Large ASNA</a>', '3 × 3 × 3'], ['<a href="@antiproton-catalysis-chamber">Antiproton Catalysis Chamber</a>', '3 × 3 × 3']],
    ]],
    [['Choosing the options', 'Choisir les options'], ['<p>The Turbine and both reactors need Mekanism Generators.</p><p><b>Distance</b> is the number of empty blocks before the structure, from 0 to 16.</p><p>An Induction Matrix is built empty or filled, with blocks of the one tier you pick.</p><p>For a Fission Reactor, <b>Pattern</b> places the fuel assemblies: Checkerboard, Full or Rows. Hover it to read the maximum burn rate and the boil efficiency.</p><p>Up to 16 ports or valves.</p>', "<p>La Turbine et les deux réacteurs exigent Mekanism Generators.</p><p><b>Distance</b> est le nombre de blocs vides avant la structure, de 0 à 16.</p><p>Une Matrice d'induction se construit vide ou remplie, avec les blocs du seul niveau choisi.</p><p>Pour un réacteur à fission, <b>Motif</b> place les assemblages de combustible : Damier, Plein ou Lignes. Le survol donne le taux de combustion maximal et l'efficacité d'ébullition.</p><p>16 ports ou vannes au plus.</p>"]],
    [['Stop, repair, remove', 'Arrêter, réparer, retirer'], ['<p><b>Stop</b> pauses the build. <b>Start</b> is off once the structure is finished. If a block got broken, click <b>Verify</b>, then <b>Start</b>: correct blocks cost nothing.</p><p>Under a Time Overclocker, it places at most 64 blocks per tick.</p><p><b>Remove</b> lights on Done and returns every block to the Supply. It removes nothing if one block differs from the plan, a chunk is unloaded, or the structure still holds items, fluids, chemicals or energy.</p>', '<p><b>Arrêter</b> met en pause. <b>Démarrer</b> est éteint une fois la structure finie. Si un bloc a été cassé, cliquez sur <b>Vérifier</b>, puis sur <b>Démarrer</b> : les blocs corrects ne coûtent rien.</p><p>Sous un Time Overclocker, il pose au plus 64 blocs par tick.</p><p><b>Retirer</b> s\'allume sur Terminé et remet chaque bloc dans la Réserve. Rien n\'est retiré si un bloc diffère du plan, si un chunk n\'est pas chargé, ou si la structure contient encore des objets, des fluides, des produits chimiques ou de l\'énergie.</p>']],
    [['The hologram', "L'hologramme"], ['<p>It shows the plan in the world, printed from the bottom up. Nothing in it is a real block.</p><p>You alone see it, until a build starts. Then every player within 64 blocks sees what is still to place.</p>', "<p>Il montre le plan dans le monde et l'imprime de bas en haut. Aucun de ses blocs n'est réel.</p><p>Vous seul le voyez, jusqu'au début d'une construction. Ensuite, tous les joueurs à moins de 64 blocs voient ce qu'il reste à poser.</p>"]],
    [['Moving it', 'Le déplacer'], ['<p>Broken, it keeps its plan, Supply and progress, and comes back paused.</p><p>Turning it with a Configurator moves the structure with it and pauses the build.</p><p>It never breaks your blocks, but it replaces grass and fluids.</p>', "<p>Cassé, il garde son plan, sa Réserve et sa progression, et revient en pause.</p><p>Le tourner avec un Configurateur déplace la structure avec lui et met la construction en pause.</p><p>Il ne casse jamais vos blocs, mais il remplace l'herbe et les fluides.</p>"]],
  ] },
  config: [
    ['baseBudget', '4', ['Blocks placed per tick without Speed Upgrades', 'Blocs posés par tick sans Mises à niveau de la vitesse']],
    ['budgetCap', '64', ['Most blocks placed per tick', 'Maximum de blocs posés par tick']],
    ['energyUsage', '5,000', ['Energy per block placed, in J', 'Énergie par bloc posé, en J']],
    ['energyStorage', '4,000,000', ['Energy stored without upgrades, in J', 'Énergie stockée sans mise à niveau, en J']],
  ],
};
