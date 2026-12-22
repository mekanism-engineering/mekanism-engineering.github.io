// Antiproton Catalysis Chamber, short version. Every text is [English, French].
export default {
  view: { kind: 'acc', bom: true },
  lead: ['Makes 1 Catalyzed Actinide Core every 50 seconds from Minor Actinides and Antimatter.', "Fabrique 1 Cœur d'actinides catalysé toutes les 50 secondes avec des actinides mineurs et de l'antimatière."],
  facts: [
    [['Size', 'Taille'], ['Hollow cube of 3 × 3 × 3', 'Cube creux de 3 × 3 × 3']],
    [['One Core', 'Un Cœur'], ['1,000 mB of Minor Actinides and 3,000 mB of Antimatter', "1 000 mB d'actinides mineurs et 3 000 mB d'antimatière"]],
    [['Energy', 'Énergie'], ['100,000 J/t, so 100,000,000 J per Core. Stores 1,000,000,000 J.', '100 000 J/t, soit 100 000 000 J par Cœur. Réserve de 1 000 000 000 J.']],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Build the 20 edge cells</b> of the cube with casing. Leave the centre empty.', '<b>Montez les 20 cases des arêtes</b> du cube en carcasse. Laissez le centre vide.'],
    ['<b>Fill the 6 face centres</b> with the four ports. Use casing or Structural Glass for the rest.', '<b>Remplissez les 6 centres de face</b> avec les quatre ports. Mettez de la carcasse ou du Verre structurel ailleurs.'],
    ['<b>Right-click</b> any casing or port. The screen opens once the chamber is formed.', "<b>Faites un clic droit</b> sur une carcasse ou un port. L'écran s'ouvre quand la chambre est formée."],
    ['<b>Connect</b> Minor Actinides, Antimatter and energy, each to its own port.', "<b>Raccordez</b> les actinides mineurs, l'antimatière et l'énergie, chacun à son port."],
    ['<b>Take the Cores</b> from the Core Output Port or from the output slot.', '<b>Récupérez les Cœurs</b> par le port de sortie ou dans l\'emplacement de sortie.'],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Catalysis Minor Actinides Port', "Port d'actinides mineurs de catalyse"], ['Pressurized Tube from the <a href="@spallation-transmuter">Spallation Transmuter</a>.', 'Tube pressurisé venant du <a href="@spallation-transmuter">Spallation Transmuter</a>.']],
    [['Catalysis Antimatter Port', "Port d'antimatière de catalyse"], ['Pressurized Tube carrying Antimatter.', "Tube pressurisé qui amène l'antimatière."]],
    [['Catalysis Energy Port', "Port d'énergie de catalyse"], ['Energy cable. Energy only goes in.', "Câble d'énergie. L'énergie ne fait qu'entrer."]],
    [['Catalysis Core Output Port', 'Port de sortie des cœurs de catalyse'], ['Logistical Transporter for the Cores.', 'Transporteur logistique pour les Cœurs.']],
  ] },
  screen: { img: 'antiproton_catalysis_chamber', alt: ['The Antiproton Catalysis Chamber screen, working', "L'écran de l'Antiproton Catalysis Chamber, en marche"],
    // [x0, y0, x1, y1] on the 400 × 410 capture
    marks: [
      [[70, 48, 106, 160], ['<b>Minor Actinides</b> tank.', "Réservoir <b>d'actinides mineurs</b>."], true],
      [[164, 46, 286, 164], ['<b>Core</b> being made.', '<b>Cœur</b> en cours de fabrication.']],
      [[342, 48, 378, 160], ['<b>Antimatter</b> tank.', "Réservoir <b>d'antimatière</b>."], true],
      [[154, 180, 296, 206], ['<b>Antimatter: OK</b> or <b>LOW</b>.', '<b>Antimatter: OK</b> ou <b>LOW</b>.']],
      [[342, 176, 378, 212], ['<b>Output slot.</b> The Core appears here.', '<b>Emplacement de sortie.</b> Le Cœur apparaît ici.']],
      [[22, 190, 38, 296], ['<b>Energy</b> stored.', '<b>Énergie</b> stockée.'], true],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>It does not form.</b> A message names a missing port. Without it, check the 20 edge cells and the empty centre.', "<b>Elle ne se forme pas.</b> Un message nomme le port manquant. Sans ce message, vérifiez les 20 cases des arêtes et le centre vide."],
    ['<b>It does not start.</b> Power the Energy Port, free the output slot and check for <b>Antimatter: OK</b>.', "<b>Elle ne démarre pas.</b> Alimentez le port d'énergie, libérez l'emplacement de sortie et vérifiez <b>Antimatter: OK</b>."],
    ['<b>Power cut.</b> The progress pauses and resumes when power comes back.', '<b>Coupure de courant.</b> La progression se met en pause et reprend au retour du courant.'],
    ['<b>Output slot full.</b> The chamber waits until you empty it. Nothing is lost.', '<b>Emplacement de sortie pleine.</b> La chambre attend que vous le vidiez. Rien n\'est perdu.'],
  ] },
  more: { folds: [
    [['What the three parts are for', 'À quoi servent les trois pièces'], ['<p>The Catalyzed Actinide Core, the Penning Trap Cell and the Radiation Stabilizer are ingredients of the Unstable <a href="@supraquantum-annihilator">Supraquantum Annihilator</a>.</p><p>That sword takes two Radiation Stabilizers and one Core. Each Stabilizer takes one Core too, so make three Cores in all.</p>', '<p>Le Cœur d\'actinides catalysé, la Cellule à piège de Penning et le Stabilisateur de radiations entrent dans la fabrication de l\'Unstable <a href="@supraquantum-annihilator">Supraquantum Annihilator</a>.</p><p>Cette épée demande deux Stabilisateurs de radiations et un Cœur. Chaque Stabilisateur demande aussi un Cœur : prévoyez trois Cœurs en tout.</p>']],
  ] },
  config: [
    ['catalysisEnergyUsage', '100,000', ['Joules per tick while working', 'Joules par tick pendant le travail']],
    ['catalysisEnergyStorage', '1,000,000,000', ['Joules stored', 'Joules stockés']],
    ['catalysisTankCapacity', '10,000', ['Size of each tank, in mB', 'Taille de chaque réservoir, en mB']],
  ],
};
