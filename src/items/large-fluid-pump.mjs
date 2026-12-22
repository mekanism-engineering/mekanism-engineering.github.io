export default {
  view: { kind: 'block', item: 'large_fluid_pump' },
  lead: ['Pumps 16,000 mB of water per tick through Mechanical Pipes, before Speed Upgrades.', "Pompe 16 000 mB d'eau par tick par des Tuyaux mécaniques, sans Mise à niveau de la vitesse."],
  carry: ['The Electric Pump you put in hands over its energy, fluid and upgrades.', 'La Pompe électrique utilisée transmet son énergie, son fluide et ses mises à niveau.'],
  facts: [
    [['Size', 'Taille'], ['3 × 3 × 3 blocks, placed in one go', '3 × 3 × 3 blocs, posés en une fois']],
    [['Energy', 'Énergie'], ['32,000 J/t, stores 16,000,000 J (no upgrades)', '32 000 J/t, réserve de 16 000 000 J (sans mise à niveau)']],
    [['Tank', 'Réservoir'], ['2,000,000 mB, one fluid at a time', '2 000 000 mB, un seul fluide à la fois']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Filter, Muffling, Anchor, Source Stabilizer', 'Vitesse, énergie, filtre, étouffement, ancrage, Stabilisateur de source']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Place it</b> in a free 3 × 3 × 3 space.', '<b>Posez-la</b> dans un espace libre de 3 × 3 × 3.'],
    ['<b>Run Mechanical Pipes</b> from the left face to water or lava.', "<b>Tirez des Tuyaux mécaniques</b> de la face gauche jusqu'à de l'eau ou de la lave."],
    ['Put the last pipe <b>inside the source</b>, or fill it with a bucket. A pipe that only touches the source does not work.', 'Posez le dernier tuyau <b>dans la source</b>, ou remplissez-le avec un seau. Un tuyau qui touche seulement la source ne marche pas.'],
    ['<b>Bring energy</b> to the back, or under the main block.', "<b>Amenez l'énergie</b> à l'arrière, ou sous le bloc principal."],
    ['<b>Connect a pipe or a tank</b> to the right face.', '<b>Branchez un tuyau ou un réservoir</b> sur la face droite.'],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Intake', 'Aspiration'], ['Left face, seen from the front.', 'Face gauche, vue de face.']],
    [['Fluid out', 'Sortie du fluide'], ['Right face. You can swap it with the intake in the side configuration tab.', "Face droite. L'onglet de configuration des faces permet de l'inverser avec l'aspiration."]],
    [['Energy', 'Énergie'], ['Back face and under the main block.', 'Face arrière et dessous du bloc principal.']],
  ] },
  screen: { img: 'quantum_fluid_pump', alt: ['The Large Fluid Pump screen, running', "L'écran de la Large Fluid Pump, en marche"],
    marks: [
      [[72, 43, 164, 67], ['<b>State.</b> Running, or what stops the pump.', '<b>État.</b> En marche, ou ce qui arrête la pompe.']],
      [[72, 69, 340, 105], ['<b>Fluid</b> and its flow per second.', '<b>Fluide</b> et son débit par seconde.']],
      [[66, 108, 348, 163], ['<b>Tank.</b> What it holds and its capacity.', '<b>Réservoir.</b> Son contenu et sa capacité.']],
      [[354, 38, 390, 164], ['<b>Energy</b> stored.', '<b>Énergie</b> stockée.'], true],
      [[405, 15, 451, 63], ['<b>Upgrades</b> window, with the Source Stabilizer.', 'Fenêtre <b>Améliorations</b>, avec le Stabilisateur de source.']],
      [[5, 15, 51, 63], ['<b>Side configuration.</b> Swaps intake and output.', '<b>Configuration des faces.</b> Inverse aspiration et sortie.']],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>No intake</b> or <b>Searching.</b> Check the pipe line. Its last pipe must be in the source.', '<b>Aucune aspiration</b> ou <b>Recherche.</b> Vérifiez la ligne de tuyaux. Son dernier tuyau doit être dans la source.'],
    ['<b>Sources exhausted.</b> No source is left within reach. Install a Source Stabilizer Upgrade to keep them.', '<b>Sources épuisées.</b> Il ne reste plus de source à portée. Installez un Stabilisateur de source pour les garder.'],
    ['<b>Output blocked.</b> The tank is full. Take the fluid out of the right face.', '<b>Sortie bloquée.</b> Le réservoir est plein. Sortez le fluide par la face droite.'],
    ['<b>Intake on an output network.</b> Separate the intake pipes from the output pipes.', "<b>Aspiration sur un réseau de sortie.</b> Séparez les tuyaux d'aspiration des tuyaux de sortie."],
  ] },
  more: { folds: [
    [['Source Stabilizer Upgrade', 'Stabilisateur de source'], ['<p>Shift-right-click the pump with it, or put it in the Upgrades window. The source then stays and never runs out. Without it, lava sources are consumed.</p><p>Energy cost: water x1, heavy water x2, lava x4, other fluids x5. A fluid other than water costs at least 50 J per mB.</p>', "<p>Faites un clic droit accroupi sur la pompe avec lui, ou mettez-le dans la fenêtre Améliorations. La source reste alors en place et ne s'épuise jamais. Sans lui, les sources de lave sont consommées.</p><p>Coût en énergie : eau x1, eau lourde x2, lave x4, autres fluides x5. Un fluide autre que l'eau coûte au moins 50 J par mB.</p>"]],
    [['Heavy water and other fluids', 'Eau lourde et autres fluides'], ['<p>Pump water with a Filter Upgrade to get heavy water.</p><p>A fluid from another mod needs a source that touches a free side of the last pipe. Its sources are consumed like lava.</p>', "<p>Pompez de l'eau avec une Mise à niveau du filtre pour obtenir de l'eau lourde.</p><p>Pour un fluide d'un autre mod, une source doit toucher une face libre du dernier tuyau. Ses sources sont consommées comme la lave.</p>"]],
    [['Upgrades, pipes and breaking it', 'Mises à niveau, tuyaux et casse'], ['<p>Shift-right-click any of its blocks with an upgrade to install it.</p><p>Jade or WTHIT can show <b>Slowed by the pipes</b>. Use bigger or more pipes on the intake line.</p><p>Breaking any block drops one item with the tank, energy and upgrades. To empty a zone without pipes, use the <a href="@quantum-digital-pump">Quantum Digital Pump</a>.</p>', '<p>Faites un clic droit accroupi sur un de ses blocs avec une mise à niveau pour l\'installer.</p><p>Jade ou WTHIT peut afficher <b>Freinée par les tuyaux</b>. Mettez des tuyaux plus grands ou plus nombreux à l\'aspiration.</p><p>Casser n\'importe quel bloc donne un seul objet avec le réservoir, l\'énergie et les mises à niveau. Pour vider une zone sans tuyau, prenez la <a href="@quantum-digital-pump">Quantum Digital Pump</a>.</p>']],
  ] },
  config: [
    ['baseRate', '16,000', ['Water per tick in mB, without upgrades', 'Eau par tick en mB, sans mise à niveau']],
    ['sourceRadius', '32', ['Search radius for consumed sources', 'Rayon de recherche des sources consommées']],
    ['tankCapacity', '2,000,000', ['Tank size in mB', 'Taille du réservoir en mB']],
    ['otherFluids', 'true', ['Allows fluids other than water and lava', "Autorise d'autres fluides que l'eau et la lave"]],
  ],
};
