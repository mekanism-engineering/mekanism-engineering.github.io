// Precision Upgrade Controller page, short version. Every text is [English, French]; every fact comes from the current wiki page.
export default {
  view: { kind: 'block', item: 'precision_upgrade_controller' },
  lead: ['Installs and removes Mekanism upgrades in every machine of a 17 × 17 × 17 cube around it.', "Pose et retire les mises à niveau Mekanism dans toutes les machines d'un cube de 17 × 17 × 17 autour de lui."],
  facts: [
    [['Range', 'Portée'], ['8 blocks each way', '8 blocs de chaque côté']],
    [['Chest', 'Coffre'], ['Up to 1,024 upgrades of each type', "Jusqu'à 1 024 mises à niveau de chaque type"]],
    [['Energy', 'Énergie'], ['160 RF/t while it works, stores 80,000 RF', '160 RF/t pendant le travail, réserve de 80 000 RF']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, for its own work only', 'Vitesse, énergie, pour son propre travail seulement']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> near the centre of your machines and <b>connect energy</b>.', '<b>Posez-le</b> vers le centre de vos machines et <b>branchez l\'énergie</b>.'],
    ['<b>Fill the chest.</b> Shift-click upgrades in your inventory.', '<b>Remplissez le coffre.</b> Faites Maj + clic sur les mises à niveau de votre inventaire.'],
    ['Press <b>Scan</b> and wait for it to finish.', 'Cliquez sur <b>Scanner</b> et attendez la fin.'],
    ['<b>Pick an upgrade</b> in the chest. Include the machine types and set the target of each with − and + or <b>Max</b>.', '<b>Choisissez une mise à niveau</b> dans le coffre. Incluez les types de machine et réglez la cible de chacun avec − et + ou <b>Max</b>.'],
    ['Press <b>Apply</b>. A red button also removes upgrades: read its tooltip first.', "Cliquez sur <b>Appliquer</b>. Un bouton rouge retire aussi des mises à niveau : lisez d'abord son infobulle."],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Energy', 'Énergie'], ['Any face. A battery in its energy slot also works.', "N'importe quelle face. Une batterie dans son emplacement d'énergie convient aussi."]],
    [['Upgrades in', 'Entrée des mises à niveau'], ['Any face, by transporter. They never come out through a face.', 'N\'importe quelle face, par transporteur. Elles ne ressortent jamais par une face.']],
  ] },
  screen: { img: 'precision_upgrade_controller', alt: ['The Precision Upgrade Controller screen, ready to add two upgrades', "L'écran du Contrôleur d'améliorations de précision, prêt à ajouter deux améliorations"],
    // [x0, y0, x1, y1] on the 776 × 504 capture
    marks: [
      [[14, 206, 56, 456], ['<b>Energy</b> bar, battery slot and consumption.', "<b>Énergie</b> : jauge, emplacement de batterie et consommation."], true],
      [[66, 40, 274, 274], ['<b>Upgrade chest.</b> Click a line to work on that upgrade. Shift-click takes a stack back.', "<b>Coffre d'améliorations.</b> Cliquez sur une ligne pour travailler sur cette amélioration. Maj + clic reprend une pile."]],
      [[282, 40, 710, 72], ['<b>Scan</b> finds the machines. <b>Stop</b> ends a scan or an Apply.', '<b>Scanner</b> trouve les machines. <b>Arrêt</b> met fin à un scan ou à une application.']],
      [[282, 114, 710, 234], ['<b>One row per machine type.</b> The square includes it. Set its target on the right.', '<b>Une rangée par type de machine.</b> Le carré l\'inclut. Réglez sa cible à droite.']],
      [[66, 280, 274, 312], ['<b>Log.</b> What it is doing, or what Apply would do. Hover it for details.', '<b>Journal.</b> Ce qu\'il fait, ou ce que ferait Appliquer. Survolez-le pour le détail.']],
      [[282, 280, 542, 312], ['<b>Set all machines to max</b> for the selected upgrade. Nothing moves yet.', "<b>Tout au max</b> pour l'amélioration sélectionnée. Rien ne bouge encore."]],
      [[550, 280, 710, 312], ['<b>Apply</b> the plan for the selected upgrade only.', "<b>Appliquer</b> le plan pour l'amélioration sélectionnée seulement."]],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>No power.</b> Check the energy bar. A scan that never finishes usually means no power.', '<b>Sans énergie.</b> Vérifiez la jauge d\'énergie. Un scan qui ne finit jamais vient presque toujours de là.'],
    ['<b>Out of stock.</b> Add upgrades of the selected type to the chest.', '<b>En rupture.</b> Ajoutez au coffre des mises à niveau du type sélectionné.'],
    ['<b>Partial scan.</b> Some chunks of the zone are not loaded. Load them and scan again.', '<b>Scan partiel.</b> Des chunks de la zone ne sont pas chargés. Chargez-les et relancez le scan.'],
    ['<b>A machine is missing.</b> It is outside the cube, or its Mekanism security denies you access.', '<b>Une machine manque.</b> Elle est hors du cube, ou sa sécurité Mekanism vous refuse l\'accès.'],
  ] },
  more: { folds: [
    [['Removing upgrades', 'Retirer des mises à niveau'], ['<p>A target below what a machine holds sends the extra back to the chest.</p><p>Removing Energy Upgrades lowers the machine\'s maximum energy. The stored energy above it is lost. The screen shows it before you press Apply.</p>', "<p>Une cible plus basse que le contenu d'une machine renvoie le surplus au coffre.</p><p>Retirer des Mises à niveau énergétiques baisse l'énergie maximale de la machine. L'énergie stockée au-delà est perdue. L'écran l'indique avant d'appliquer.</p>"]],
    [['Upgrade limits and other mods', 'Plafonds et autres mods'], ['<p>Max means 8 for Speed, Energy and Chemical, and 1 for the other Mekanism upgrades.</p><p>The Source Stabilizer and the upgrades of Mekanism Extras or another addon are in the same list. A pump takes one Source Stabilizer.</p>', "<p>Max vaut 8 pour Vitesse, Énergie et Chemical, et 1 pour les autres améliorations de Mekanism.</p><p>Le Stabilisateur de source et les améliorations de Mekanism Extras ou d'un autre addon sont dans la même liste. Une pompe prend un seul Stabilisateur de source.</p>"]],
    [['Zone and breaking it', 'La zone et le casser'], ['<p>Mekanism\'s <b>Visuals</b> tab draws the zone in the world.</p><p>The dropped item keeps the chest, the targets, the energy and the redstone mode.</p>', "<p>L'onglet <b>Visuels</b> de Mekanism dessine la zone dans le monde.</p><p>L'objet obtenu garde le coffre, les cibles, l'énergie et le mode redstone.</p>"]],
  ] },
  config: [
    ['radius', '8', ['Blocks covered in each direction', 'Blocs couverts dans chaque direction']],
    ['vaultCapacityPerType', '1024', ['Upgrades of one type in the chest', "Mises à niveau d'un même type dans le coffre"]],
    ['energyUsage', '400', ['Energy per tick while it works, in J', 'Énergie par tick pendant le travail, en J']],
    ['energyStorage', '200,000', ['Energy stored, in J', 'Énergie stockée, en J']],
  ],
};
