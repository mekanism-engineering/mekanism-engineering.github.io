// The Circuit Forge page and its factories. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'circuit_forge' },
  lead: ["Makes Mekanism's four control circuits from osmium, redstone and alloys, in 200 ticks each.", "Fabrique les quatre circuits de contrôle de Mekanism avec de l'osmium, de la redstone et des alliages, en 200 ticks chacun."],
  facts: [
    [['Size', 'Taille'], ['1 block, with 1 line', '1 bloc, avec 1 ligne']],
    [['Reserve', 'Réserve'], ['Up to 64 of each alloy, kept inside the block', "Jusqu'à 64 de chaque alliage, gardés dans le bloc"]],
    [['Energy', 'Énergie'], ['40 RF/t per working line, stores 32,000 RF', '40 RF/t par ligne au travail, réserve de 32 000 RF']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling', 'Vitesse, énergie, sourdine']],
    [['Laser', 'Laser'], ['A beam on the back face makes it <a href="@forge-laser-boost">up to twice as fast</a>.', 'Un faisceau sur la face arrière la rend <a href="@forge-laser-boost">jusqu\'à deux fois plus rapide</a>.']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Place it</b> and bring energy to any face.', "<b>Posez-la</b> et amenez de l'énergie sur n'importe quelle face."],
    ['<b>Fill the orange cells</b> with redstone and the alloys from the <a href="@alloy-forge">Alloy Forge</a>.', '<b>Remplissez les cellules orange</b> avec la redstone et les alliages de l\'<a href="@alloy-forge">Alloy Forge</a>.'],
    ['<b>Put osmium ingots</b> in the red input slot.', "<b>Mettez des lingots d'osmium</b> dans l'emplacement d'entrée rouge."],
    ['<b>Pick the Desired circuit.</b> A new machine aims for the Ultimate one.', '<b>Réglez Choix</b> sur le circuit voulu. Une machine neuve vise le circuit ultime.'],
    ['<b>Take the circuits</b> from the output slot.', "<b>Récupérez les circuits</b> dans l'emplacement de sortie."],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Osmium in', "Entrée de l'osmium"], ['Top face.', 'Face du dessus.']],
    [['Redstone and alloys', 'Redstone et alliages'], ['Left face, the yellow one (Extra). Redstone by pipe also enters on every face.', 'Face de gauche, la jaune (Extra). La redstone par tuyau entre aussi par toutes les faces.']],
    [['Circuits out', 'Sortie des circuits'], ['Right and bottom faces.', 'Faces droite et du dessous.']],
    [['Energy', 'Énergie'], ['A cable on any face.', "Un câble sur n'importe quelle face."]],
    [['One pipe for both', 'Un seul tuyau pour les deux'], ['Set a face to <b>Input/Output</b> (purple) in the side configuration.', 'Réglez une face sur <b>Entrée / Sortie</b> (violette) dans la configuration des faces.']],
  ] },
  screen: { img: 'circuit_forge', alt: ['The Circuit Forge screen, empty', "L'écran de la Circuit Forge, vide"],
    marks: [
      [[134, 36, 322, 76], ['<b>Line.</b> Osmium slot, progress arrow and circuit slot.', "<b>Ligne.</b> Emplacement de l'osmium, flèche de progression et emplacement du circuit."]],
      [[64, 89, 211, 127], ['<b>Orange cells.</b> One for redstone and one for each alloy.', '<b>Cellules orange.</b> Une pour la redstone et une pour chaque alliage.']],
      [[216, 84, 390, 131], ['<b>Reserve bars.</b> What is left to pay the circuits.', '<b>Barres de réserve.</b> Ce qui reste pour payer les circuits.']],
      [[64, 135, 363, 173], ['<b>Desired.</b> The circuit to make.', '<b>Choix.</b> Le circuit à fabriquer.']],
      [[17, 152, 55, 254], ['<b>Energy</b> stored, and the slot for an energy item.', "<b>Énergie</b> en réserve, et l'emplacement d'un objet à énergie."], true],
      [[404, 123, 456, 251], ['<b>Laser tab.</b> The speed the beam adds.', '<b>Onglet laser.</b> La vitesse ajoutée par le faisceau.'], true],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>Empty: name.</b> Add that ingredient to its striped cell. The machine never falls back to a cheaper circuit.', '<b>Vide : nom.</b> Ajoutez cet ingrédient dans sa cellule rayée. La machine ne se rabat jamais sur un circuit moins cher.'],
    ['<b>Alert tab, bottom left.</b> It also reports missing energy, a full output or a server switch.', "<b>Onglet d'alerte, en bas à gauche.</b> Il signale aussi le manque d'énergie, une sortie pleine ou un blocage par le serveur."],
  ] },
  more: { folds: [
    [['What each circuit takes', 'Ce que prend chaque circuit'], [
      [['Circuit', 'Takes'], ['Basic', '1 osmium ingot, 20 redstone'], ['Advanced', 'Basic, plus 2 infused alloys'], ['Elite', 'Advanced, plus 2 reinforced alloys'], ['Ultimate', 'Elite, plus 2 atomic alloys']],
      [['Circuit', 'Prend'], ['De base', "1 lingot d'osmium, 20 de redstone"], ['Avancé', 'De base, plus 2 alliages infusés'], ["D'élite", 'Avancé, plus 2 alliages renforcés'], ['Ultime', "D'élite, plus 2 alliages atomiques"]],
    ]],
    [['Blocks of osmium', "Blocs d'osmium"], ['<p>A block of osmium makes 9 circuits at once. It takes 9 times the redstone and alloys, and twice the time of one ingot.</p>', "<p>Un bloc d'osmium donne 9 circuits d'un coup. Il demande 9 fois la redstone et les alliages, et deux fois le temps d'un lingot.</p>"]],
    [['The four factories', 'Les quatre usines'], [
      [['Factory', 'Lines'], ['Basic', '3'], ['Advanced', '5'], ['Elite', '7'], ['Ultimate', '9']],
      [['Usine', 'Lignes'], ['Basic', '3'], ['Advanced', '5'], ['Elite', '7'], ['Ultimate', '9']],
    ]],
    [['Radiant Forges', 'Radiant Forges'], ['<p>With Mekanism Extras, an Ultimate Alloy Forge Factory and an Ultimate Circuit Forge Factory craft into an Absolute Radiant Forge.</p>', '<p>Avec Mekanism Extras, une Ultimate Alloy Forge Factory et une Ultimate Circuit Forge Factory se fabriquent en Absolute Radiant Forge.</p>']],
    [['Using a factory', 'Utiliser une usine'], ['<p>Upgrade the tier below in a crafting grid. Items, reserves, energy and upgrades are kept. Desired goes back to its default.</p><p>Or sneak and right-click the placed forge with the Mekanism Tier Installer of the next size. It grows where it stands and keeps everything, Desired included.</p><p>Each line takes its own osmium. All lines share the redstone, the alloys and the Desired circuit.</p><p>Some lines wait while others work? Switch on the <b>Distribute items</b> tab, on the left.</p>', "<p>Améliorez le palier du dessous dans une grille de fabrication. Les objets, les réserves, l'énergie et les mises à niveau sont gardés. Choix revient à sa valeur par défaut.</p><p>Ou faites un clic droit accroupi sur la forge posée avec l'installateur de niveau de Mekanism de la taille suivante. Elle grandit sur place et garde tout, Choix compris.</p><p>Chaque ligne prend son propre osmium. Toutes les lignes partagent la redstone, les alliages et le niveau Choix.</p><p>Des lignes attendent pendant que d'autres travaillent ? Activez l'onglet <b>Répartir</b>, à gauche.</p>"]],
    [['Breaking it', 'La casser'], ['<p>The dropped item keeps its items, alloy reserves, energy, upgrades and Desired level. A factory does the same, with its Distribute items setting.</p><p>A circuit in progress is lost, but its osmium, redstone and alloys go back into the machine first.</p>', "<p>L'objet obtenu garde ses objets, ses réserves d'alliages, son énergie, ses mises à niveau et son niveau Choix. Une usine fait de même, avec son réglage Répartir.</p><p>Un circuit en cours est perdu, mais son osmium, sa redstone et ses alliages sont d'abord rendus à la machine.</p>"]],
  ] },
  config: [
    ['enabled', 'true', ['Turns the forge and its factories on or off', 'Active ou coupe la forge et ses usines']],
    ['energyUsage', '100 J/t', ['Energy used by each working line', 'Énergie consommée par chaque ligne au travail']],
    ['energyStorage', '80,000 J', ['Energy stored. A factory stores half this per line.', 'Énergie stockée. Une usine en stocke la moitié par ligne.']],
  ],
};
