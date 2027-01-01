// The Time Overclocker page, all five tiers. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'basic_time_overclocker' },
  lead: ['Makes the blocks touching it work 16 to 1,024 times as fast, depending on its tier.', "Fait travailler les blocs qui le touchent 16 à 1 024 fois plus vite, selon son palier."],
  carry: ['The Supraquantum craft destroys the Time-Dilating QIO Drive and everything on it. <b>Use an empty drive.</b> A configured Quantum Entangloporter is consumed too.', 'La fabrication du Supraquantum détruit le Disque OQO dilateur de temps et tout son contenu. <b>Utilisez un disque vide.</b> Un Entangloporteur quantique déjà configuré est consommé aussi.'],
  facts: [
    [['Reach', 'Portée'], ['The 6 blocks touching it: machines and plants', 'Les 6 blocs qui le touchent : machines et plantes']],
    [['Energy', 'Énergie'], ['40 RF per extra tick. One machine at x16 costs 600 RF/t.', '40 RF par tick ajouté. Une machine à x16 coûte 600 RF/t.']],
    [['Buffer', 'Tampon'], ['800,000 RF, or 2,455,200 RF for the Supraquantum', '800 000 RF, ou 2 455 200 RF pour le Supraquantum']],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> against a machine or a crop.', '<b>Posez-le</b> contre une machine ou une culture.'],
    ['<b>Bring energy</b> to any face, or put a battery in the slot under the energy bar.', "<b>Amenez l'énergie</b> par n'importe quelle face, ou mettez une batterie dans l'emplacement sous la barre d'énergie."],
    ['Right-click it and <b>check the faces</b>. Click a face to switch it off or on.', 'Faites un clic droit et <b>vérifiez les faces</b>. Cliquez sur une face pour la couper ou la réactiver.'],
    ['<b>Set the speed</b> with <b>Faster</b> and <b>Slower</b>. A new Supraquantum starts at x16.', '<b>Réglez la vitesse</b> avec <b>Plus vite</b> et <b>Moins vite</b>. Un Supraquantum neuf démarre à x16.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Energy', 'Énergie'], ['A cable on any face.', "Un câble sur n'importe quelle face."]],
  ] },
  screen: { img: 'basic_time_overclocker', alt: ['The Basic Time Overclocker screen, at x16', "L'écran du Basic Time Overclocker, à x16"],
    marks: [
      [[14, 188, 54, 324], ['<b>Energy</b> stored, and the battery slot.', "<b>Énergie</b> en réserve, et l'emplacement de batterie."], true],
      [[78, 42, 292, 214], ['<b>Six faces.</b> The tooltip says why a face cannot be sped up.', "<b>Six faces.</b> L'infobulle dit pourquoi une face ne peut pas être accélérée."]],
      [[284, 48, 428, 212], ['<b>Speed.</b> Up to the limit of the tier.', "<b>Vitesse.</b> Jusqu'à la limite du palier."]],
      [[444, 274, 496, 326], ['<b>Redstone tab.</b> A signal can stop it.', "<b>Onglet redstone.</b> Un signal peut l'arrêter."]],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Nothing to accelerate.</b> Put it against a machine that is working, and check the faces switched off.', '<b>Rien à accélérer.</b> Placez-le contre une machine qui travaille et vérifiez les faces coupées.'],
    ['<b>Not enough energy.</b> Feed it more.', "<b>Pas assez d'énergie.</b> Alimentez-le davantage."],
    ['<b>Stopped by redstone.</b> Change the signal or the redstone tab.', "<b>Arrêté par la redstone.</b> Changez le signal ou l'onglet redstone."],
    ['<b>Server limit reached.</b> All Overclockers share 20,000 extra ticks per server tick.', '<b>Limite du serveur atteinte.</b> Tous les Overclockers se partagent 20 000 ticks ajoutés par tick serveur.'],
  ] },
  more: { folds: [
    [['The five tiers', 'Les cinq paliers'], [
      [['Tier', 'Top speed', 'Plant boost', 'Wheat (70 minutes alone)'], ['Basic', 'x16', 'x2', 'about 2 minutes'], ['Advanced', 'x32', 'x3', 'about 45 seconds'], ['Elite', 'x64', 'x4', 'about 17 seconds'], ['Ultimate', 'x256', 'x6', 'about 3 seconds'], ['Supraquantum', 'x1024', 'x8', 'instant']],
      [['Palier', 'Vitesse max', 'Bonus des plantes', 'Blé (70 minutes seul)'], ['Basic', 'x16', 'x2', 'environ 2 minutes'], ['Advanced', 'x32', 'x3', 'environ 45 secondes'], ['Elite', 'x64', 'x4', 'environ 17 secondes'], ['Ultimate', 'x256', 'x6', 'environ 3 secondes'], ['Supraquantum', 'x1024', 'x8', 'instantané']],
    ]],
    [['Crops and plants', 'Cultures et plantes'], ['<p>Plants get extra random ticks, plus the boost of the tier table. Wheat times are estimates at <code>randomTickSpeed</code> 3. At 0, nothing grows.</p><p>A Supraquantum ripens wheat, carrots, potatoes, beetroots, nether wart, cocoa and sweet berries at once, at any speed. Sugar cane and cactus reach 3 blocks. Crops that need light must have 9 or more.</p><p>A crop ripened this way costs as much as the extra ticks of the chosen speed.</p>', "<p>Les plantes reçoivent des ticks aléatoires en plus, avec le bonus du tableau des paliers. Les durées du blé sont estimées à <code>randomTickSpeed</code> 3. À 0, rien ne pousse.</p><p>Un Supraquantum fait mûrir d'un coup blé, carottes, pommes de terre, betteraves, verrues du Nether, cacao et baies sucrées, à toute vitesse. La canne à sucre et le cactus atteignent 3 blocs. Les cultures qui ont besoin de lumière en demandent 9 ou plus.</p><p>Une culture mûrie ainsi coûte autant que les ticks ajoutés de la vitesse choisie.</p>"]],
    [['What it does not speed up', "Ce qu'il n'accélère pas"], ['<p>Another Time Overclocker, or itself. Idle Mekanism machines. Cables, Energy Cubes, Quantum Entangloporters and the Induction Matrix. Beacons, conduits and Radioactive Waste Barrels.</p><p>The server blacklist: by default the fission reactor, wind and solar generators, fire and lava.</p><p>A block already served by another Overclocker this tick. A multiblock is sped up only once per tick.</p><p>A <a href="@quantum-digital-miner">Quantum Digital Miner</a> still mines at most 32 blocks per game tick. A <a href="@large-fluid-pump">Large Fluid Pump</a> or a <a href="@quantum-digital-pump">Quantum Digital Pump</a> takes at most 32 sources.</p>', "<p>Un autre Time Overclocker, ou lui-même. Les machines Mekanism inactives. Les câbles, les Cubes d'énergie, les Entangloporteurs quantiques et la Matrice d'induction. Les balises, les conduits et les barils de déchets radioactifs.</p><p>La liste noire du serveur : par défaut, le réacteur à fission, les générateurs éoliens et solaires, le feu et la lave.</p><p>Un bloc déjà servi par un autre Overclocker pendant ce tick. Un multibloc n'est accéléré qu'une fois par tick.</p><p>Un <a href=\"@quantum-digital-miner\">Quantum Digital Miner</a> mine toujours 32 blocs au plus par tick de jeu. Une <a href=\"@large-fluid-pump\">Large Fluid Pump</a> ou une <a href=\"@quantum-digital-pump\">Quantum Digital Pump</a> prend 32 sources au plus.</p>"]],
    [['A whole zone', 'Toute une zone'], ['<p>For more than six neighbours, see the <a href="@quantum-digital-time-overclocker">Quantum Digital Time Overclocker</a>.</p>', '<p>Pour plus de six voisins, voyez le <a href="@quantum-digital-time-overclocker">Quantum Digital Time Overclocker</a>.</p>']],
  ] },
  config: [
    ['enabled', 'true', ['Turns the Overclockers on or off', 'Active ou coupe les Overclockers']],
    ['maxMultiplier', '1024', ['Highest speed allowed, for every tier', 'Vitesse maximale autorisée, tous paliers']],
    ['maxExtraTicksPerServerTick', '20,000', ['Extra ticks shared by all Overclockers', 'Ticks ajoutés partagés par tous les Overclockers']],
  ],
};
