// The Petrogenic Synthesizer page. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'petrogenic_synthesizer' },
  lead: ['Turns water and lava into 13 kinds of rock, 2 Cobblestone a second.', 'Transforme l\'eau et la lave en 13 sortes de roche, 2 Pierres par seconde.'],
  carry: ['The energy and upgrades of the Electric Pump you put in pass to the new machine.', "L'énergie et les mises à niveau de la Pompe électrique utilisée passent dans la nouvelle machine."],
  facts: [
    [['Products', 'Produits'], ['13 rocks, one at a time', '13 roches, une à la fois']],
    [['Energy', 'Énergie'], ['100 J/t on Cobblestone, stores 160,000 J (no upgrades)', '100 J/t pour les Pierres, réserve de 160 000 J (sans mise à niveau)']],
    [['Tanks', 'Réservoirs'], ['16,000 mB of water and 16,000 mB of lava', "16 000 mB d'eau et 16 000 mB de lave"]],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling', 'Vitesse, énergie, étouffement']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it.</b>', '<b>Posez-le.</b>'],
    ['<b>Pipe in water and lava</b> through the left and right faces.', "<b>Amenez l'eau et la lave</b> par les faces de gauche et de droite."],
    ['<b>Bring energy</b> to any face.', "<b>Amenez l'énergie</b> par n'importe quelle face."],
    ['Right-click it and <b>click a product</b> in the row. The arrows show the other rocks.', 'Faites un clic droit et <b>cliquez sur un produit</b> de la rangée. Les flèches montrent les autres roches.'],
    ['<b>Put a chest at the front.</b> Finished blocks push out there.', '<b>Mettez un coffre devant.</b> Les blocs finis sortent par là.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Water and lava', 'Eau et lave'], ['Left and right faces. Each takes both fluids.', 'Faces de gauche et de droite. Chacune prend les deux fluides.']],
    [['Energy', 'Énergie'], ['Any face.', "N'importe quelle face."]],
    [['Blocks out', 'Sortie des blocs'], ['Front face. The side configuration tab changes any face.', "Face avant. L'onglet de configuration des faces permet de tout changer."]],
  ] },
  screen: { img: 'petrogenic_synthesizer', alt: ['The Petrogenic Synthesizer screen, producing Cobblestone', "L'écran du Petrogenic Synthesizer, qui produit des Pierres"],
    // [x0, y0, x1, y1] on the 504 × 478 capture
    marks: [
      [[57, 34, 147, 176], ['<b>Water and lava</b> tanks.', "Réservoirs d'<b>eau et de lave</b>."]],
      [[154, 55, 438, 217], ['<b>State.</b> Product, speed, and what is missing.', '<b>État.</b> Produit, vitesse et ce qui manque.']],
      [[64, 227, 375, 285], ['<b>Choose product.</b> The chosen rock is framed.', '<b>Choix du produit.</b> La roche choisie est encadrée.']],
      [[401, 247, 439, 285], ['<b>Output.</b> The finished block.', '<b>Sortie.</b> Le bloc fini.']],
      [[10, 182, 56, 430], ['<b>Energy</b> stored and charge slot.', "<b>Énergie</b> en réserve et emplacement de recharge."], true],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Waiting for water</b> or <b>lava.</b> Check the pipe on the left or right face.', "<b>En attente d'eau</b> ou <b>de lave.</b> Vérifiez le tuyau sur la face de gauche ou de droite."],
    ['<b>Slowed: short of water.</b> Buckets cannot keep up with Speed Upgrades. Use a <a href="@large-fluid-pump">Large Fluid Pump</a>.', "<b>Freinée : manque d'eau.</b> Les seaux ne suivent pas les Mises à niveau de la vitesse. Utilisez une <a href=\"@large-fluid-pump\">Large Fluid Pump</a>."],
    ['<b>Output full.</b> Empty what is in front, or give the blocks somewhere to go.', '<b>Sortie pleine.</b> Videz ce qui est devant, ou donnez aux blocs un endroit où aller.'],
    ['<b>Stopped by redstone.</b> Change the signal or the redstone setting.', '<b>Arrêtée par la redstone.</b> Changez le signal ou le réglage redstone.'],
  ] },
  more: { folds: [
    [['Rocks and what each needs', 'Les roches et ce que chacune demande'], [
      [['Product', 'Water per block', 'Lava per block', 'Time', 'Energy'], ['Cobblestone', '250 mB', '250 mB', '×1', '×1'], ['Stone', '250 mB', '250 mB', '×1', '×1.25'], ['Smooth Stone', '250 mB', '500 mB', '×2', '×2'], ['Obsidian', '1,000 mB', '1,000 mB', '×4', '×2'], ['Basalt', '500 mB', '500 mB', '×2', '×1.5'], ['Granite', '250 mB', '500 mB', '×2', '×2'], ['Diorite', '250 mB', '500 mB', '×2', '×2'], ['Andesite', '250 mB', '500 mB', '×2', '×2'], ['Cobbled Deepslate', '250 mB', '375 mB', '×1.5', '×1.5'], ['Deepslate', '250 mB', '500 mB', '×2', '×2'], ['Tuff', '500 mB', '500 mB', '×2', '×1.5'], ['Blackstone', '250 mB', '500 mB', '×2', '×2'], ['Smooth Basalt', '500 mB', '750 mB', '×3', '×3']],
      [['Produit', 'Eau par bloc', 'Lave par bloc', 'Temps', 'Énergie'], ['Pierres', '250 mB', '250 mB', '×1', '×1'], ['Roche', '250 mB', '250 mB', '×1', '×1,25'], ['Roche lisse', '250 mB', '500 mB', '×2', '×2'], ['Obsidienne', '1 000 mB', '1 000 mB', '×4', '×2'], ['Basalte', '500 mB', '500 mB', '×2', '×1,5'], ['Granite', '250 mB', '500 mB', '×2', '×2'], ['Diorite', '250 mB', '500 mB', '×2', '×2'], ['Andésite', '250 mB', '500 mB', '×2', '×2'], ['Pierres des abîmes', '250 mB', '375 mB', '×1,5', '×1,5'], ['Ardoise des abîmes', '250 mB', '500 mB', '×2', '×2'], ['Tuf', '500 mB', '500 mB', '×2', '×1,5'], ['Roche noire', '250 mB', '500 mB', '×2', '×2'], ['Basalte lisse', '500 mB', '750 mB', '×3', '×3']],
    ]],
    [['Speed Upgrades', 'Mises à niveau de la vitesse'], [
      '<p>They raise water and lava use far more than speed. Figures for Cobblestone:</p><div class="tbl"><table><thead><tr><th>Upgrades</th><th>Speed</th><th>Energy</th><th>Water and lava, each</th></tr></thead><tbody><tr><td>0</td><td>2 blocks/s</td><td>100 J/t</td><td>25 mB/t</td></tr><tr><td>4</td><td>6.3 blocks/s</td><td>1,000 J/t</td><td>250 mB/t</td></tr><tr><td>8</td><td>20 blocks/s</td><td>10,000 J/t</td><td>2,500 mB/t</td></tr></tbody></table></div>',
      '<p>Elles augmentent la consommation d\'eau et de lave bien plus que la vitesse. Chiffres pour les Pierres :</p><div class="tbl"><table><thead><tr><th>Mises à niveau</th><th>Vitesse</th><th>Énergie</th><th>Eau et lave, chacune</th></tr></thead><tbody><tr><td>0</td><td>2 blocs/s</td><td>100 J/t</td><td>25 mB/t</td></tr><tr><td>4</td><td>6,3 blocs/s</td><td>1 000 J/t</td><td>250 mB/t</td></tr><tr><td>8</td><td>20 blocs/s</td><td>10 000 J/t</td><td>2 500 mB/t</td></tr></tbody></table></div>',
    ]],
    [['Changing product and breaking it', 'Changer de produit et le casser'], [
      '<p>Changing product abandons the block in progress. Broken, the machine keeps both tanks, its energy, its upgrades and the chosen product.</p><p>For more output, see the <a href="@petrogenic-synthesis-plant">Large Petrogenic Synthesizer</a>.</p>',
      '<p>Changer de produit abandonne le bloc en cours. Cassée, la machine garde les deux réservoirs, son énergie, ses mises à niveau et le produit choisi.</p><p>Pour produire plus, voyez la <a href="@petrogenic-synthesis-plant">Large Petrogenic Synthesizer</a>.</p>',
    ]],
  ] },
  config: [
    ['synthesizerTicks', '10.0', ['Ticks for one Cobblestone without Speed Upgrades', 'Ticks pour un bloc de Pierres sans Mise à niveau de la vitesse']],
    ['synthesizerEnergyUsage', '100 J/t', ['Energy per tick on Cobblestone', 'Énergie par tick pour les Pierres']],
    ['synthesizerEnergyStorage', '160,000 J', ['Energy stored without Energy Upgrades', 'Énergie stockée sans Mise à niveau énergétique']],
    ['synthesizerTankCapacity', '16,000 mB', ['Size of each tank', 'Taille de chaque réservoir']],
  ],
};
