// Quantum Network Controller page, short version. Every text is [English, French].
export default {
  lead: ['Shows what enters, stays in and leaves every quantum frequency you can access, across dimensions.', 'Montre ce qui entre, reste et sort de chaque fréquence quantique accessible, dans toutes les dimensions.'],
  facts: [
    [['Reads', 'Lit'], ['Energy, items, fluids, chemicals, heat and radiation', 'Énergie, objets, fluides, produits chimiques, chaleur et radiation']],
    [['Changes', 'Modifie'], ['Nothing. The screen only reads.', "Rien. L'écran ne fait que lire."]],
    [['Energy', 'Énergie'], ['None needed, no upgrades', 'Aucune, sans mise à niveau']],
    [['Devices', 'Appareils'], ['Lists up to 250 per frequency', "Jusqu'à 250 par fréquence"]],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> anywhere. It does not need to touch the network.', "<b>Posez-le</b> n'importe où. Il n'a pas besoin de toucher le réseau."],
    ['<b>Right-click</b> it to open the screen.', "<b>Faites un clic droit</b> dessus pour ouvrir l'écran."],
    ['<b>Pick a frequency</b> in the box at the top right.', '<b>Choisissez une fréquence</b> dans le cadre en haut à droite.'],
    ['<b>Click a tab</b> such as Energy or Items. Wait a few seconds for the figures.', '<b>Cliquez sur un onglet</b> comme Énergie ou Objets. Attendez quelques secondes les chiffres.'],
  ] },
  screen: { img: 'quantum_network_controller', alt: ['The Quantum Network Controller screen on the Energy tab', "L'écran du Contrôleur de réseau quantique sur l'onglet Énergie"],
    // [x0, y0, x1, y1] on the 852 × 444 capture
    marks: [
      [[518, 6, 786, 37], ['<b>Frequency</b> being read. Click to choose another.', '<b>Fréquence</b> lue. Cliquez pour en choisir une autre.']],
      [[14, 46, 790, 90], ['<b>Resource tabs.</b> Radioactive chemicals are under Radiation, the others under Chemicals.', '<b>Onglets de ressource.</b> Les produits chimiques radioactifs sont sous Radiation, les autres sous Chimiques.']],
      [[20, 102, 198, 154], ['<b>Input.</b> What devices send into the frequency.', '<b>Entrées.</b> Ce que les appareils envoient dans la fréquence.']],
      [[294, 138, 538, 383], ['<b>Buffer.</b> What the frequency holds, and how full it is.', '<b>Tampon.</b> Ce que la fréquence contient, et son remplissage.']],
      [[350, 388, 480, 430], ['<b>Balance.</b> Whether the reserve rises, falls or stays steady.', '<b>Bilan.</b> La réserve monte, baisse ou reste stable.']],
      [[551, 99, 786, 430], ['<b>Output.</b> Each family of devices, with its rate and share.', "<b>Sorties.</b> Chaque famille d'appareils, avec son débit et sa part."]],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>No accessible network.</b> Create or link a frequency on a quantum block first.', "<b>Aucun réseau accessible.</b> Créez ou liez d'abord une fréquence sur un bloc quantique."],
    ['<b>A device is missing.</b> Its chunk is not loaded, or you cannot access it. The Controller never loads chunks.', "<b>Un appareil manque.</b> Son chunk n'est pas chargé, ou vous n'y avez pas accès. Le Contrôleur ne charge jamais de chunk."],
    ['<b>Shares show “?”.</b> A device could not be measured. Read the amber line at the bottom left.', "<b>Les parts affichent « ? ».</b> Un appareil n'a pas pu être mesuré. Lisez la ligne ambre en bas à gauche."],
    ['<b>Radiation is empty.</b> This frequency carries no radioactive chemical. Look under Chemicals.', '<b>Radiation est vide.</b> La fréquence ne transporte aucun produit chimique radioactif. Regardez sous Chimiques.'],
  ] },
  more: { folds: [
    [['What the marks mean', 'Le sens des marques'], [
      '<p>No mark: the figure is counted. ≈ is an estimate, used when Mekanism ejects by itself. ≥ means at least that much. ? means unknown.</p>',
      '<p>Sans marque : le chiffre est compté. ≈ est une estimation, quand Mekanism éjecte de lui-même. ≥ veut dire au moins autant. ? veut dire inconnu.</p>',
    ]],
    [['Heat and Teleporter frequencies', 'Chaleur et fréquences Téléporteur'], ['<p>No flow is measured for heat. Teleporter frequencies have no diagram.</p>', "<p>Aucun débit n'est mesuré pour la chaleur. Les fréquences Téléporteur n'ont pas de schéma.</p>"]],
    [['The same screen in your hand', 'Le même écran en main'], ['<p>Use the <a href="@quantum-network-tablet">Quantum Network Tablet</a>. Breaking the Controller loses nothing.</p>', '<p>Utilisez la <a href="@quantum-network-tablet">Tablette de réseau quantique</a>. Casser le Contrôleur ne fait rien perdre.</p>']],
  ] },
  config: [
    ['cacheSeconds', '30', ['Seconds the screen may show older figures while it measures. 0 never does.', "Secondes pendant lesquelles l'écran peut montrer d'anciens chiffres pendant une mesure. 0 : jamais."]],
  ],
};
