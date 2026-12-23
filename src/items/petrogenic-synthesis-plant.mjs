// The Large Petrogenic Synthesizer page. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'petrogenic_synthesis_plant' },
  lead: ['Runs eight rock lines at once, for 16 times the output of a <a href="@petrogenic-synthesizer">Petrogenic Synthesizer</a>.', 'Fait tourner huit lignes de roche à la fois et produit 16 fois plus qu\'un <a href="@petrogenic-synthesizer">Petrogenic Synthesizer</a>.'],
  facts: [
    [['Size', 'Taille'], ['3 × 3 × 3 blocks, placed in one go', '3 × 3 × 3 blocs, posés en une fois']],
    [['Speed', 'Vitesse'], ['32 Cobblestone a second, 320 with 8 Speed Upgrades', '32 Pierres par seconde, 320 avec 8 Mises à niveau de la vitesse']],
    [['Energy', 'Énergie'], ['512 RF/t on Cobblestone, stores 25,600,000 RF (no upgrades)', '512 RF/t pour les Pierres, réserve de 25 600 000 RF (sans mise à niveau)']],
    [['Buffers', 'Tampons'], ['2,000,000 mB of water and 2,000,000 mB of lava', "2 000 000 mB d'eau et 2 000 000 mB de lave"]],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling, Anchor', 'Vitesse, énergie, étouffement, ancrage']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Clear a 3 × 3 × 3 space</b> and place the block at the centre of its bottom layer. Any occupied position refuses it.', '<b>Dégagez un espace de 3 × 3 × 3</b> et posez le bloc au centre de la couche du bas. Une seule position occupée empêche la pose.'],
    ['<b>Bring water and lava.</b> It makes neither.', "<b>Amenez l'eau et la lave.</b> Elle n'en fabrique pas."],
    ['<b>Bring energy</b> to the bottom of the back.', "<b>Amenez l'énergie</b> en bas du dos."],
    ['Right-click it, <b>click a line</b> and choose its product. Shift-click a product to set all eight lines.', 'Faites un clic droit, <b>cliquez sur une ligne</b> et choisissez son produit. Maj + clic sur un produit le donne aux huit lignes.'],
    ['<b>Collect the blocks</b> with an item pipe or a chest at the bottom of the front.', "<b>Récupérez les blocs</b> avec un tuyau d'objets ou un coffre en bas de l'avant."],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Water and lava', 'Eau et lave'], ['Top of the left side and top of the right side. Each port takes both fluids.', 'En haut du côté gauche et en haut du côté droit. Chaque port prend les deux fluides.']],
    [['Energy', 'Énergie'], ['Bottom of the back.', 'En bas du dos.']],
    [['Blocks out', 'Sortie des blocs'], ['Bottom of the front. These four ports cannot be moved.', 'En bas de l\'avant. Ces quatre ports ne peuvent pas être déplacés.']],
  ] },
  screen: { img: 'petrogenic_synthesis_plant', alt: ['The Large Petrogenic Synthesizer screen, producing', "L'écran de la Large Petrogenic Synthesizer, en production"],
    // [x0, y0, x1, y1] on the 548 × 480 capture
    marks: [
      [[54, 38, 159, 242], ['<b>Water and lava</b> buffers.', "Tampons d'<b>eau et de lave</b>."]],
      [[54, 246, 159, 285], ['<b>Fluid slots.</b> A bucket or a Mekanism Fluid Tank fills the buffer.', '<b>Emplacements de fluide.</b> Un seau ou un Réservoir de fluide Mekanism remplit le tampon.']],
      [[168, 56, 475, 176], ['<b>Selected line:</b> block, speed and state.', '<b>Ligne choisie :</b> bloc, vitesse et état.']],
      [[168, 184, 472, 243], ['<b>Lines.</b> Click one to set its product. Stripes mean it waits or runs slowed.', '<b>Lignes.</b> Cliquez pour choisir le produit. Des rayures signalent une ligne en attente ou au ralenti.']],
      [[168, 249, 472, 285], ['<b>Internal buffer.</b> Blocks waiting to leave.', '<b>Tampon interne.</b> Les blocs qui attendent une sortie.']],
      [[8, 184, 52, 430], ['<b>Energy</b> stored and charge slot.', "<b>Énergie</b> en réserve et emplacement de recharge."], true],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>Waiting for water</b> or <b>lava.</b> Check the pipe, or use a bucket in the slot.', "<b>En attente d'eau</b> ou <b>de lave.</b> Vérifiez le tuyau, ou mettez un seau dans l'emplacement."],
    ['<b>Waiting for energy.</b> Feed the port at the bottom of the back.', "<b>En attente d'énergie.</b> Alimentez le port en bas du dos."],
    ['<b>Output full.</b> The buffer holds 2,304 items. Connect an inventory to the output port.', '<b>Sortie pleine.</b> Le tampon contient 2 304 objets. Reliez un inventaire au port de sortie.'],
    ['<b>Screen too tall.</b> Lower the GUI scale.', "<b>Écran trop haut.</b> Baissez la Taille de l'interface."],
  ] },
  more: { folds: [
    [['Speed Upgrades', 'Mises à niveau de la vitesse'], [
      '<p>Water and lava use per block does not grow. Figures for eight lines of Cobblestone:</p><div class="tbl"><table><thead><tr><th>Upgrades</th><th>Speed</th><th>Energy</th><th>Water and lava, each</th></tr></thead><tbody><tr><td>0</td><td>32 blocks/s</td><td>512 RF/t</td><td>400 mB/t</td></tr><tr><td>4</td><td>101 blocks/s</td><td>5,120 RF/t</td><td>1,265 mB/t</td></tr><tr><td>8</td><td>320 blocks/s</td><td>51,200 RF/t</td><td>4,000 mB/t</td></tr></tbody></table></div>',
      '<p>La consommation d\'eau et de lave par bloc n\'augmente pas. Chiffres pour huit lignes de Pierres :</p><div class="tbl"><table><thead><tr><th>Mises à niveau</th><th>Vitesse</th><th>Énergie</th><th>Eau et lave, chacune</th></tr></thead><tbody><tr><td>0</td><td>32 blocs/s</td><td>512 RF/t</td><td>400 mB/t</td></tr><tr><td>4</td><td>101 blocs/s</td><td>5 120 RF/t</td><td>1 265 mB/t</td></tr><tr><td>8</td><td>320 blocs/s</td><td>51 200 RF/t</td><td>4 000 mB/t</td></tr></tbody></table></div>',
    ]],
    [['Lines and products', 'Lignes et produits'], [
      '<p>Each line makes its own rock, from the same 13 as the small machine. A line can stay empty. <b>Empty this line</b> clears it.</p><p>Changing a line abandons the block it was making.</p>',
      '<p>Chaque ligne fabrique sa roche, parmi les 13 de la petite machine. Une ligne peut rester vide. <b>Vider la ligne</b> la vide.</p><p>Changer une ligne abandonne le bloc en cours.</p>',
    ]],
    [['Breaking and moving it', 'La casser et la déplacer'], [
      '<p>Break any of its 27 blocks to get one item. It keeps both buffers, energy, line choices and upgrades.</p>',
      "<p>Cassez n'importe lequel de ses 27 blocs pour obtenir un seul objet. Il garde les deux tampons, l'énergie, les produits des lignes et les mises à niveau.</p>",
    ]],
    [['Coming from 1.4', 'En venant de la 1.4'], [
      '<p><b>The ports have moved.</b> Connect your pipes and cables again. The screen shows where each port is.</p><p>The Hydro Condenser and Magma Synthesizer Upgrades are retired in 2.0. One in your inventory is removed.</p>',
      '<p><b>Les ports ont changé de place.</b> Rebranchez vos tuyaux et vos câbles. L\'écran montre où se trouve chaque port.</p><p>Les Hydro Condenser Upgrades et Magma Synthesizer Upgrades sont retirées dans la 2.0. Un exemplaire dans votre inventaire est supprimé.</p>',
    ]],
  ] },
  config: [
    ['plantLineTicks', '5.0', ['Ticks for one line to make one Cobblestone without Speed Upgrades', "Ticks pour qu'une ligne fabrique un bloc de Pierres sans Mise à niveau de la vitesse"]],
    ['plantEnergyUsage', '1,280 J/t', ['Energy per tick with eight lines on Cobblestone', 'Énergie par tick avec huit lignes sur des Pierres']],
    ['plantEnergyStorage', '64,000,000 J', ['Energy stored without Energy Upgrades', 'Énergie stockée sans Mise à niveau énergétique']],
    ['plantTankCapacity', '2,000,000 mB', ['Size of each buffer', 'Taille de chaque tampon']],
  ],
};
