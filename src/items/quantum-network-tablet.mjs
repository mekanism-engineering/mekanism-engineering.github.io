// Quantum Network Tablet page, short version. Every text is [English, French].
export default {
  lead: ['Opens the <a href="@quantum-network-controller">Quantum Network Controller</a> screen from your hand, wherever you are.', "Ouvre l'écran du <a href=\"@quantum-network-controller\">Contrôleur de réseau quantique</a> depuis la main, où que vous soyez."],
  carry: ['Craft the Controller or the Tablet alone to swap them. Owner, security mode and name are kept, nothing else.', "Placez le Contrôleur ou la Tablette seul dans la grille pour passer de l'un à l'autre. Seuls le propriétaire, la sécurité et le nom sont conservés."],
  facts: [
    [['Energy', 'Énergie'], ['None needed', 'Aucune']],
    [['Chunks', 'Chunks'], ['Loads none', "N'en charge aucun"]],
    [['Stack', 'Pile'], ['Does not stack', "Ne s'empile pas"]],
  ],
  steps: { h: ['Use it', "L'utiliser"], li: [
    ['<b>Right-click</b> with it, in either hand. No Controller has to be placed.', "<b>Faites un clic droit</b>, dans l'une ou l'autre main. Aucun Contrôleur n'a besoin d'être posé."],
    ['<b>Pick a frequency</b> in the top right box.', '<b>Choisissez une fréquence</b> dans la case en haut à droite.'],
    ['<b>Open a tab</b> to see what goes in and out of it.', '<b>Ouvrez un onglet</b> pour voir ce qui y entre et en sort.'],
  ] },
  screen: { img: 'quantum_network_tablet', alt: ['The Quantum Network Tablet screen on the Energy tab', "L'écran de la Tablette de réseau quantique sur l'onglet Énergie"],
    // [x0, y0, x1, y1] on the 852 × 444 capture
    marks: [
      [[520, 8, 784, 36], ['<b>Frequency</b> being read. Click to change it.', '<b>Fréquence</b> lue. Cliquez pour en changer.']],
      [[18, 46, 786, 88], ['<b>Resource tabs.</b>', '<b>Onglets de ressource.</b>']],
      [[18, 102, 186, 156], ['<b>Input.</b> Rate sent into the frequency.', '<b>Entrées.</b> Débit envoyé dans la fréquence.']],
      [[294, 138, 538, 381], ['<b>Buffer.</b> What the frequency holds and how full it is.', '<b>Tampon.</b> Ce que contient la fréquence et son remplissage.']],
      [[356, 388, 476, 428], ['<b>Balance.</b> How fast the reserve rises or falls.', '<b>Bilan.</b> Vitesse à laquelle la réserve monte ou baisse.']],
      [[552, 100, 780, 428], ['<b>Output.</b> Rate taken out, and the share of each device family.', "<b>Sorties.</b> Débit prélevé et part de chaque famille d'appareils."]],
      [[801, 69, 849, 119], ['<b>Security</b> of the Tablet.', '<b>Sécurité</b> de la Tablette.']],
    ] },
  probs: { h: ['If something is missing', 'Si une information manque'], li: [
    ['<b>A device is not counted.</b> Its chunk is not loaded, or you have no access to it.', "<b>Un appareil n'est pas compté.</b> Son chunk n'est pas chargé, ou vous n'y avez pas accès."],
    ['<b>≥ or ?</b> mean that some figures could not be read.', "<b>≥ ou ?</b> signalent des chiffres qui n'ont pas pu être lus."],
    ['<b>It does not open.</b> It is Private and belongs to another player.', "<b>Elle ne s'ouvre pas.</b> Elle est en mode Privé et appartient à un autre joueur."],
  ] },
  more: { folds: [
    [['Owner and security', 'Propriétaire et sécurité'], ['<p>The first player to use an unowned Tablet becomes its owner. It can be Public, Trusted or Private.</p>', '<p>Le premier joueur qui utilise une Tablette sans propriétaire la possède. Elle peut être en mode Public, Confiance ou Privé.</p>']],
  ] },
};
