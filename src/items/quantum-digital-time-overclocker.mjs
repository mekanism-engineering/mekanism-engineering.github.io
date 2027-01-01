export default {
  view: { kind: 'block', item: 'quantum_digital_time_overclocker' },
  lead: ['Speeds up every machine, generator and plant up to 18 blocks around it, up to x1024.', "Accélère toutes les machines, tous les générateurs et toutes les plantes jusqu'à 18 blocs autour de lui, jusqu'à x1024."],
  facts: [
    [['Size', 'Taille'], ['3 × 3 blocks on the ground, 2 blocks tall', '3 × 3 blocs au sol, 2 blocs de haut']],
    [['Energy', 'Énergie'], ['28.4 RF for each extra tick it gives, stores 9,600,000 RF', '28,4 RF par tick supplémentaire donné, réserve de 9 600 000 RF']],
    [['Limit', 'Limite'], ['4,096 blocks at once, the nearest first', "4 096 blocs à la fois, les plus proches d'abord"]],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> and bring energy to a side or underneath.', "<b>Posez-le</b> et amenez l'énergie par un côté ou par le dessous."],
    ['Open <b>Config</b>. Set the radius, Min Y and Max Y. Confirm each value with its check button.', 'Ouvrez <b>Configuration</b>. Réglez le rayon, Min Y et Max Y. Validez chaque valeur avec son bouton.'],
    ['Choose the mode. <b>Whitelist</b> speeds up what you list. <b>Blacklist</b> speeds up everything else.', 'Choisissez le mode. <b>Liste blanche</b> accélère ce que vous listez. <b>Liste noire</b> accélère tout le reste.'],
    ['Press <b>New filter</b> and add blocks, tags or mods.', 'Cliquez sur <b>Nouveau filtre</b> et ajoutez des blocs, des tags ou des mods.'],
    ['Press <b>Start</b>.', 'Cliquez sur <b>Démarrer</b>.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Energy', 'Énergie'], ['The two sides and underneath. These faces are fixed. It moves no items or fluids.', 'Les deux côtés et le dessous. Ces faces sont fixes. Il ne déplace ni objets ni fluides.']],
  ] },
  screen: { img: 'quantum_digital_time_overclocker', alt: ['The Quantum Digital Time Overclocker screen, stopped', "L'écran du Quantum Digital Time Overclocker, à l'arrêt"],
    marks: [
      [[66, 38, 350, 136], ['<b>State</b> and <b>Targets</b>, the number of blocks it speeds up.', '<b>État</b> et <b>Cibles</b>, le nombre de blocs accélérés.']],
      [[66, 139, 350, 173], ['<b>Start, Config, Reset.</b> Reset scans the zone again.', '<b>Démarrer, Configuration, Réinitialiser.</b> Réinitialiser analyse de nouveau la zone.']],
      [[354, 38, 390, 176], ['<b>Energy</b> left in the machine.', '<b>Énergie</b> qui reste dans la machine.'], true],
      [[412, 32, 636, 84], ['<b>Energy</b> source: its own battery or a Quantum frequency.', "<b>Source d'énergie</b> : sa batterie ou une fréquence Quantum."]],
      [[412, 90, 636, 356], ['<b>Blocks found</b>, with the share of speed each kind gets.', '<b>Blocs trouvés</b>, avec la part de vitesse de chaque sorte.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Nothing is sped up.</b> Add a filter, then press Start. A new machine is stopped, in Whitelist mode, with an empty list.', "<b>Rien n'est accéléré.</b> Ajoutez un filtre, puis Démarrer. Une machine neuve est à l'arrêt, en Liste blanche, avec une liste vide."],
    ['<b>Nothing to accelerate.</b> No block in the zone matches the list.', '<b>Rien à accélérer.</b> Aucun bloc de la zone ne correspond à la liste.'],
    ['<b>Server limit reached.</b> The server limit of extra ticks is full. Reduce the radius or shorten the list.', '<b>Limite du serveur atteinte.</b> La limite de ticks supplémentaires du serveur est pleine. Réduisez le rayon ou la liste.'],
    ['<b>Switched off by server.</b> The server has turned the Time Overclockers off.', '<b>Coupé par le serveur.</b> Le serveur a désactivé les Time Overclockers.'],
    ['<b>Not enough energy.</b> Feed it more, or link a frequency that holds energy.', "<b>Pas assez d'énergie.</b> Alimentez-le davantage, ou reliez une fréquence qui contient de l'énergie."],
    ['<b>Served by another Overclocker.</b> Another one already speeds up these blocks.', '<b>Servi par un autre Overclocker.</b> Un autre accélère déjà ces blocs.'],
  ] },
  more: { folds: [
    [['Speed on a busy server', 'Vitesse sur un serveur chargé'], ['<p>On a busy server, only the Overclockers that take real time slow down, little by little. They always keep 10 ms of each tick between them, shared between the players. You get a chat message when yours slow down, and another when they are back to full speed.</p><p>A server runs at x256 for its first 30 seconds. You cannot choose the speed on the machine.</p><p>All Overclockers share 20,000 extra ticks per server tick. That is about 19 blocks at x1024. With more blocks, each gets a smaller share, and machines come before farmland and plants.</p>', '<p>Sur un serveur chargé, seuls les Overclockers qui prennent vraiment du temps ralentissent, peu à peu. Ils gardent toujours 10 ms de chaque tick entre eux, partagées entre les joueurs. Un message dans le chat vous prévient quand les vôtres ralentissent, et un autre quand ils retrouvent leur pleine vitesse.</p><p>Un serveur tourne à x256 pendant ses 30 premières secondes. La vitesse ne se choisit pas sur la machine.</p><p>Tous les Overclockers se partagent 20 000 ticks ajoutés par tick serveur, soit environ 19 blocs à x1024. Avec plus de blocs, chacun reçoit une part plus petite, et les machines passent avant la terre labourée et les plantes.</p>']],
    [['Plants', 'Les plantes'], ['<p>Sugar cane and cactus reach 3 blocks tall at once. Crops, sweet berries, nether wart and cocoa ripen at once. Saplings become trees at once. Other plants only grow faster.</p>', "<p>La canne à sucre et le cactus montent d'un coup à 3 de haut. Les cultures, les baies sucrées, la verrue du Nether et le cacao mûrissent d'un coup. Les pousses deviennent des arbres d'un coup. Les autres plantes poussent seulement plus vite.</p>"]],
    [['Zone and filters', 'Zone et filtres'], ['<p>Press Stop before you change a setting. Keep the master block of a multiblock inside the zone.</p><p>You can set 64 filters and save lists. It never speeds up another <a href="@time-overclocker">Time Overclocker</a>, a Nether portal or a block on the Overclocker blacklist. By default the blacklist holds Wind Generators, Solar Generators and Fission Reactors.</p><p><b>Grown</b> and <b>Waiting</b> blocks cost no energy. Redstone control can pause the machine.</p>', '<p>Cliquez sur Arrêt avant de changer un réglage. Gardez le bloc maître d\'un multibloc dans la zone.</p><p>Vous pouvez mettre 64 filtres et enregistrer des listes. Il n\'accélère jamais un autre <a href="@time-overclocker">Time Overclocker</a>, ni un portail du Nether, ni un bloc de la liste noire des Overclockers. Par défaut, la liste noire contient les générateurs éoliens et solaires et les réacteurs à fission.</p><p>Les blocs <b>Mûr</b> et <b>En attente</b> ne coûtent pas d\'énergie. Le contrôle redstone peut mettre la machine en pause.</p>']],
  ] },
  config: [
    ['maxRadius', '18', ['Largest radius', 'Rayon le plus grand']],
    ['speed', '1,024', ['Highest speed', 'Vitesse maximale']],
    ['targetCap', '4,096', ['Most blocks sped up by one machine', 'Nombre maximal de blocs accélérés par machine']],
    ['energyPerExtraTick', '71', ['Energy in J for each extra tick', 'Énergie en J par tick supplémentaire']],
    ['maxExtraTicksPerServerTick', '20,000', ['Extra ticks shared by all Overclockers', 'Ticks ajoutés partagés par tous les Overclockers']],
  ],
};
