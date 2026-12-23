// The Quantum Digital Miner page, short version. Every text is [English, French]; every fact comes from the current wiki page.
export default {
  view: { kind: 'block', item: 'quantum_digital_miner' },
  lead: ['A Digital Miner that reaches 128 blocks and mines eight times as fast.', 'Un Mineur digital qui porte à 128 blocs et mine huit fois plus vite.'],
  carry: ['The Digital Miner you put in keeps its upgrades, items, energy and owner. Its filters and settings are lost.', 'Le Mineur digital utilisé garde ses mises à niveau, ses objets, son énergie et son propriétaire. Ses filtres et ses réglages sont perdus.'],
  facts: [
    [['Size', 'Taille'], ['3 × 3 blocks on the ground, 2 blocks tall', '3 × 3 blocs au sol, 2 blocs de haut']],
    [['Radius', 'Rayon'], ['Up to 128 blocks. A Digital Miner stops at 32.', "Jusqu'à 128 blocs. Un Mineur digital s'arrête à 32."]],
    [['Energy', 'Énergie'], ['1,600 RF/t, stores 80,000 RF (no upgrades)', '1 600 RF/t, réserve de 80 000 RF (sans mise à niveau)']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Anchor, Stone Generator', 'Vitesse, énergie, ancrage, générateur de roche']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> on a free 3 × 3 area, two blocks tall.', '<b>Posez-le</b> sur une surface libre de 3 × 3, haute de deux blocs.'],
    ['<b>Bring energy</b> to the bottom, left or right face.', "<b>Amenez l'énergie</b> par la face du dessous, de gauche ou de droite."],
    ['Right-click it and open <b>Config</b>. Choose the radius, the heights and the blocks to mine.', 'Faites un clic droit et ouvrez <b>Configuration</b>. Choisissez le rayon, les hauteurs et les blocs à miner.'],
    ['Go back and press <b>Start</b>.', 'Revenez en arrière et cliquez sur <b>Démarrer</b>.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Items out', 'Sortie des objets'], ['Centre of the upper block row, at the back. Put a chest against it and set <b>Eject to</b> to <b>Local</b>.', 'À l\'arrière, au centre de la rangée du haut. Collez-y un coffre et réglez <b>Éjecter vers</b> sur <b>Locale</b>.']],
    [['Items in', 'Entrée des objets'], ['Centre of the top face.', 'Au centre de la face du dessus.']],
    [['Energy', 'Énergie'], ['Centre of the bottom, left and right faces.', 'Au centre des faces du dessous, de gauche et de droite.']],
  ] },
  screen: { img: 'quantum_digital_miner', alt: ['The Quantum Digital Miner screen, stopped', "L'écran du Quantum Digital Miner, en marche"],
    // [x0, y0, x1, y1] on the 704 × 484 capture
    marks: [
      [[66, 37, 350, 134], ['<b>State.</b> Running, Low power, Idle or Blocked, with the reason.', "<b>État.</b> En marche, Faible, Inactif ou Bloqué, avec la raison."]],
      [[66, 138, 350, 170], ['<b>Start, Config, Reset.</b> Start turns into Pause while it mines.', '<b>Démarrer, Configuration, Réinitialiser.</b> Démarrer devient Pause pendant le minage.']],
      [[366, 78, 378, 176], ['<b>Energy</b> left in the miner.', "<b>Énergie</b> qui reste dans le mineur."], true],
      [[66, 182, 390, 290], ['<b>Storage.</b> The mined blocks wait here until they are ejected.', "<b>Stockage.</b> Les blocs minés attendent ici d'être éjectés."]],
      [[412, 32, 636, 200], ['<b>Quantum link.</b> Energy and items go through a cable, a frequency or, for items only, the QIO.', "<b>Liaison quantique.</b> L'énergie et les objets passent par un câble ou une fréquence. Les objets peuvent aussi passer par le QIO."]],
      [[412, 320, 636, 472], ['<b>Mining zone.</b> Its number, its radius and the blocks left to mine.', '<b>Zone minière.</b> Son numéro, son rayon et le nombre de blocs à miner.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Low power.</b> Add Energy Upgrades, or set Energy to Quantum to draw from a frequency.', "<b>Faible.</b> L'énergie manque. Ajoutez des Mises à niveau énergétiques, ou réglez Énergie sur Quantique pour puiser dans une fréquence."],
    ['<b>Amber warning.</b> Nothing was mined for three checks in a row. The reason is written next to it: energy, full output, redstone or missing replacement block.', "<b>Avertissement orange.</b> Rien n'a été miné pendant trois contrôles de suite. La raison est écrite à côté : énergie, sortie pleine, redstone ou bloc de remplacement manquant."],
    ['<b>Zone finished.</b> Move the miner with the <a href="@digital-miner-companion">Quantum Digital Companion</a>.', '<b>Zone terminée.</b> Déplacez le mineur avec le <a href="@digital-miner-companion">Quantum Digital Companion</a>.'],
  ] },
  more: { folds: [
    [['Filters and saved lists', 'Filtres et listes enregistrées'], ['<p>Quick filters add a whole ore family at once. Whitelist mines only what the filters name. Blacklist mines everything else.</p><p>You can save 32 lists of up to 128 filters and load them in any of your miners.</p>', '<p>Les filtres rapides ajoutent une famille de minerais en une fois. La liste blanche ne mine que ce que les filtres nomment. La liste noire mine tout le reste.</p><p>Vous pouvez enregistrer 32 listes de 128 filtres au plus et les charger dans tous vos mineurs.</p>']],
    [['Notifications', 'Notifications'], ['<p>The owner gets a message when the zone is finished, when the miner pauses and when it has moved. The client setting <code>notifications</code> turns them off.</p>', "<p>Le propriétaire reçoit un message quand la zone est terminée, quand le mineur se met en pause et quand il s'est déplacé. Le réglage client <code>notifications</code> les désactive.</p>"]],
    [['Unloaded chunks', 'Chunks non chargés'], ['<p>With an Anchor Upgrade the miner keeps its own chunk loaded, and the one it is mining. Without one, it skips unloaded chunks and tells you the search covered only the loaded ones.</p>', "<p>Avec une Mise à niveau d'ancrage, le mineur garde chargés son chunk et celui qu'il mine. Sans elle, il saute les chunks non chargés et vous prévient que la recherche n\'a couvert que les chunks chargés.</p>"]],
    [['Breaking and moving it', 'Le casser et le déplacer'], ['<p>Break it and place it elsewhere: filters, settings, upgrades, energy and items stay inside. Its frequencies stay only if the owner broke it.</p>', "<p>Cassez-le et reposez-le ailleurs : les filtres, les réglages, les mises à niveau, l'énergie et les objets restent dedans. Ses fréquences ne restent que si c'est le propriétaire qui l'a cassé.</p>"]],
  ] },
  config: [
    ['maxRadius', '128', ['Largest radius', 'Rayon le plus grand']],
    ['speedMultiplier', '8.0', ['Speed compared with a Digital Miner', 'Vitesse par rapport à un Mineur digital']],
    ['energyMultiplier', '4.0', ['Energy use compared with a Digital Miner', 'Énergie utilisée par rapport à un Mineur digital']],
    ['maxBlocksPerGameTick', '32', ['Most blocks mined in one tick', 'Nombre maximal de blocs minés en un tick']],
  ],
};
