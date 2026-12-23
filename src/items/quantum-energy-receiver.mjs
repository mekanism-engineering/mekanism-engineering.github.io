export default {
  view: { kind: 'block', item: 'ultimate_quantum_energy_receiver' },
  lead: ['Feeds the block it sticks to with energy from a Quantum frequency, up to 102,400 RF/t.', "Alimente le bloc sur lequel il est fixé depuis une fréquence Quantum, jusqu'à 102 400 RF/t."],
  carry: ['A higher tier is crafted from the one below. It keeps its face, redstone mode and energy in transit, but not its frequency.', "Un palier se fabrique à partir du précédent. Il garde sa face, son mode redstone et l'énergie en transit, mais pas sa fréquence."],
  facts: [
    [['Size', 'Taille'], ['A plate 4 px thick, on any face of a block', "Une plaque de 4 px d'épaisseur, sur n'importe quelle face d'un bloc"]],
    [['Moves', 'Transporte'], ['Energy only, from the frequency to the block, never back', "De l'énergie seulement, de la fréquence vers le bloc, jamais l'inverse"]],
    [['Storage', 'Réserve'], ['Only a small amount in transit', "Seulement un peu d'énergie en transit"]],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Right-click a face</b> of the machine with the Receiver in hand.', '<b>Faites un clic droit sur une face</b> de la machine, le Récepteur en main.'],
    ['<b>Right-click the Receiver</b> to open its screen.', '<b>Faites un clic droit sur le Récepteur</b> pour ouvrir son écran.'],
    ['Click the <b>frequency banner</b> and choose a frequency. It is the same kind your Quantum Entangloporters use.', 'Cliquez sur la <b>bannière de fréquence</b> et choisissez une fréquence. Ce sont celles de vos Entangloporteurs quantiques.'],
    ['Energy flows as soon as the frequency holds some and the machine accepts it.', "L'énergie passe dès que la fréquence en contient et que la machine l'accepte."],
  ] },
  screen: { img: 'quantum_energy_receiver', alt: ['The Quantum Energy Receiver screen, feeding an Energy Cube', "L'écran du Récepteur d'énergie quantique, qui alimente un Cube d'énergie"],
    marks: [
      [[66, 33, 438, 60], ['<b>Frequency.</b> Click to choose, create or delete one.', '<b>Fréquence.</b> Cliquez pour en choisir, créer ou supprimer une.']],
      [[66, 70, 438, 160], ['<b>Delivered rate</b>, compared with the maximum of the tier.', '<b>Débit fourni</b>, comparé au maximum du palier.']],
      [[66, 168, 438, 213], ['<b>Status.</b> The block fed, or why nothing flows.', '<b>État.</b> Le bloc alimenté, ou pourquoi rien ne passe.']],
      [[3, 19, 51, 69], ['<b>Side Config.</b> Pick another face to move the plate there.', '<b>Configuration des faces.</b> Choisissez une autre face pour y déplacer la plaque.']],
      [[3, 171, 51, 219], ['<b>Energy</b> tab, with the rate and the ceiling.', 'Onglet <b>Énergie</b>, avec le débit et le plafond.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>No frequency.</b> Choose one on the banner. A placed Receiver always starts unlinked.', '<b>Aucune fréquence.</b> Choisissez-en une sur la bannière. Un Récepteur posé démarre toujours délié.'],
    ['<b>Frequency empty.</b> Put energy into the frequency.', "<b>Fréquence sans énergie.</b> Envoyez de l'énergie dans la fréquence."],
    ['<b>No energy target.</b> The block behind the plate takes no energy, or its chunk is not loaded.', "<b>Aucune destination énergétique.</b> Le bloc derrière la plaque n'accepte pas d'énergie, ou son chunk n'est pas chargé."],
    ['<b>Stopped by redstone control.</b> Check the redstone mode of the Receiver.', '<b>Arrêté par le contrôle redstone.</b> Vérifiez le mode redstone du Récepteur.'],
  ] },
  more: { folds: [
    [['Rate of each tier', 'Débit de chaque palier'], [[['Tier', 'Rate'], ['Basic', '1,600 RF/t'], ['Advanced', '6,400 RF/t'], ['Elite', '25,600 RF/t'], ['Ultimate', '102,400 RF/t']], [['Palier', 'Débit'], ['Basic', '1 600 RF/t'], ['Advanced', '6 400 RF/t'], ['Elite', '25 600 RF/t'], ['Ultimate', '102 400 RF/t']]]],
    [['Server rates', 'Débits du serveur'], ['<p>Each rate follows the output of the Mekanism Energy Cube of the same tier. A modpack that changes the Cubes changes the Receivers too.</p>', "<p>Chaque débit suit la sortie du Cube d'énergie Mekanism du même palier. Un modpack qui modifie les Cubes modifie aussi les Récepteurs.</p>"]],
    [['Breaking and moving it', 'Le casser et le déplacer'], ['<p>A broken Receiver never keeps its frequency, whoever breaks it. Choose it again after placing. A Configuration Card links only to a frequency that still exists.</p>', "<p>Un Récepteur cassé ne garde jamais sa fréquence, quel que soit celui qui le casse. Choisissez-la de nouveau après la pose. Une Carte de configuration ne lie qu'à une fréquence qui existe encore.</p>"]],
  ] },
};
