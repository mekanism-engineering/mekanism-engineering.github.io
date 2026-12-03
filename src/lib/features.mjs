// The big additions of a version that the site puts forward: a card on the home page, a banner under the page header and the
// section itself drawn as a feature (src/lib/rehype-features.mjs). Each one names its page and the heading of its section in
// the wiki, as the import writes them; every summary below only repeats that section's own text. When the heading is no longer
// on the page, nothing is shown.
export const FEATURES = [
  {
    page: 'quantum-digital-miner',
    version: '1.2',
    icon: 'quantum_digital_miner',
    // real screens of the game (the mod's client GUI bench, 1.21.1, GUI scale 4), one animation and its four pictures:
    // public/screens/quick-filters-<en|fr>.gif and -1.png to -4.png
    screens: 'screens/quick-filters',
    en: {
      heading: 'Quick filters and saved filter lists',
      anchor: 'quick-filters-and-saved-filter-lists',
      badge: 'New in 1.2',
      machine: 'Quantum Digital Miner',
      title: 'Quick filters and saved filter lists',
      lead: 'Two shortcuts in the New filter window: ready-made ore tag filters, and filter lists saved under a name to load on any miner. Only the filter list changes, every other setting stays as it is.',
      cards: [
        ['Quick filters', 'Ready-made ore tag filters: iron, gold, coal and redstone, plus copper, lapis, diamond, emerald, tin, lead, osmium and uranium when their tag exists. <b>Replace</b> the list with one, or <b>Add</b> it at the end; ores from other mods are included.'],
        ['Configurations', '<b>Save current filters</b> under a name, then load the list on any miner with Replace or Add. Your own library, in the world or on the server: up to 32 lists of 128 filters.'],
      ],
      shots: ['The New filter window starts with Quick filters and Configurations', 'Quick filters: Coal chosen, its tag c:ores/coal, Replace or Add', 'Add: “Coal added (1 filter)”, the filter is in the list', 'Configurations: the list saved as “Charbon”, ready to load on any miner'],
      alt: 'The Quick filters in game: the New filter window, Coal chosen and added, then the list saved under a name',
      more: 'How it works',
      open: 'Discover quick filters',
    },
    fr: {
      heading: 'Filtres rapides et listes de filtres enregistrées',
      anchor: 'filtres-rapides-et-listes-de-filtres-enregistrées',
      badge: 'Nouveau en 1.2',
      machine: 'Quantum Digital Miner',
      title: 'Filtres rapides et listes de filtres enregistrées',
      lead: 'Deux raccourcis dans la fenêtre Nouveau filtre : des filtres par tag de minerai tout prêts, et des listes de filtres enregistrées sous un nom, à charger sur n’importe quel mineur. Seule la liste des filtres change ; tous les autres réglages restent tels quels.',
      cards: [
        ['Filtres rapides', 'Des filtres par tag de minerai tout prêts : fer, or, charbon et redstone, puis cuivre, lapis, diamant, émeraude, étain, plomb, osmium et uranium quand leur tag existe. <b>Remplacer</b> la liste par l’un d’eux, ou l’<b>Ajouter</b> à la fin ; les minerais des autres mods sont inclus.'],
        ['Configurations', '<b>Enregistrer les filtres actuels</b> sous un nom, puis charger la liste sur n’importe quel mineur avec Remplacer ou Ajouter. Votre propre bibliothèque, dans le monde ou sur le serveur : jusqu’à 32 listes de 128 filtres.'],
      ],
      shots: ['La fenêtre Nouveau filtre commence par Filtres rapides et Configurations', 'Filtres rapides : Charbon choisi, son tag c:ores/coal, Remplacer ou Ajouter', 'Ajouter : « Charbon ajouté (1 filtre) », le filtre est dans la liste', 'Configurations : la liste enregistrée sous « Charbon », prête à charger sur n’importe quel mineur'],
      alt: 'Les filtres rapides en jeu : la fenêtre Nouveau filtre, Charbon choisi et ajouté, puis la liste enregistrée sous un nom',
      more: 'Voir le fonctionnement',
      open: 'Découvrir les filtres rapides',
    },
  },
];

// The home page's point-release strip (the 1.3.1 one was removed when 1.4.0 came out: a release with new machines has its own cards).
// Home.astro shows the block only when this is set; see git history for the shape.
export const UPDATE = null;

// The home page's "What's new" block: big cards for the new machines, a strip of smaller items, then a link to the version's
// changelog. Every text only repeats the machines' own pages and the 1.4.0 changelog. A card is shown while its page exists
// (the French one when translated, otherwise the English one); `more` is an optional second page of the same card; `wide` makes
// the card span the whole row (picture on the left, text on the right on a wide screen).
export const NEWS = {
  version: '1.4',
  changelog: 'changelog/1-4-0',
  en: { eyebrow: 'What’s new in 1.4.0', title: 'Last Stop Before the Reborn', also: 'Also in 1.4.0', all: 'See everything new in 1.4.0 →' },
  fr: { eyebrow: 'Nouveautés de la 1.4.0', title: 'Last Stop Before the Reborn', also: 'Aussi en 1.4.0', all: 'Voir toutes les nouveautés de la 1.4.0 →' },
  // animations made from the site's own 3D views: public/screens/<name>-<en|fr>.gif and -1.png (the still picture for reduced motion)
  cards: [
    {
      page: 'quantum-digital-time-overclocker',
      screens: 'screens/qdto',
      width: 560, height: 420,
      en: {
        badge: 'New machine', family: 'Acceleration', title: 'Quantum Digital Time Overclocker',
        lead: 'The Time Overclocker for a whole zone: it speeds up every machine, generator and plant in a cube around it, up to 18 blocks away on each side, not only the six blocks it touches.',
        alt: 'The Quantum Digital Time Overclocker speeding up sugar cane in its zone',
        points: [
          ['A zone, not six blocks', 'A cube of 16 blocks at first, up to 18 on each side. Whitelist or Blacklist, with filters on blocks, block tags and whole mods.'],
          ['Sugar cane 3 high at once', 'Sugar cane and cactus stand 3 high at once at any speed. Other crops only grow faster.'],
          ['Light on the server', 'It keeps the nearest blocks when the zone holds more than its limit, and sweeps the zone a little at a time.'],
        ],
        open: 'Discover the Quantum Digital Time Overclocker',
      },
      fr: {
        badge: 'Nouvelle machine', family: 'Accélération', title: 'Quantum Digital Time Overclocker',
        lead: 'Le Time Overclocker pour toute une zone : il accélère chaque machine, générateur et plante d’un cube autour de lui, jusqu’à 18 blocs de chaque côté, et pas seulement les six blocs qu’il touche.',
        alt: 'Le Quantum Digital Time Overclocker accélère de la canne à sucre dans sa zone',
        points: [
          ['Une zone, pas six blocs', 'Un cube de 16 blocs au départ, jusqu’à 18 de chaque côté. Liste blanche ou liste noire, avec des filtres sur des blocs, des tags de blocs et des mods entiers.'],
          ['Canne à sucre à 3 de haut d’un coup', 'La canne à sucre et le cactus atteignent 3 de haut d’un coup, à n’importe quelle vitesse. Les autres cultures ne font que pousser plus vite.'],
          ['Léger pour le serveur', 'Il garde les blocs les plus proches quand la zone en contient plus que sa limite, et balaie la zone petit à petit.'],
        ],
        open: 'Découvrir le Quantum Digital Time Overclocker',
      },
    },
    {
      page: 'quantum-digital-pump',
      screens: 'screens/qdp',
      width: 560, height: 440,
      en: {
        badge: 'New machine', family: 'Fluids', title: 'Quantum Digital Pump',
        lead: 'A pump with no pipe in the fluid. Place it near a lake, an ocean or a lava sea and it takes every source of a cube around it into its own tank.',
        alt: 'The Quantum Digital Pump drawing the water and lava of its zone into its tank',
        points: [
          ['A whole zone at once', 'Radius 10 at first, up to 32. Min Y and Max Y cut the zone to the levels you want. A source it takes does not come back, even in an ocean.'],
          ['Up to 8 fluids, 1,000 buckets', 'One shared stock that gives one fluid at a time. Export pushes it out of the back port or into a Quantum Entangloporter frequency.'],
          ['Filters and energy', 'Fluid, tag and mod filters with a Search window. Energy is paid for what it takes: lava costs 12 times the energy of water.'],
        ],
        open: 'Discover the Quantum Digital Pump',
      },
      fr: {
        badge: 'Nouvelle machine', family: 'Fluides', title: 'Quantum Digital Pump',
        lead: 'Une pompe sans tuyau dans le fluide. Posez-la près d’un lac, d’un océan ou d’une mer de lave : elle prend toutes les sources d’un cube autour d’elle dans son propre réservoir.',
        alt: 'La Quantum Digital Pump aspire l’eau et la lave de sa zone dans son réservoir',
        points: [
          ['Toute une zone d’un coup', 'Rayon de 10 au départ, jusqu’à 32. Min Y et Max Y limitent la zone aux niveaux voulus. Une source prise ne revient pas, même dans un océan.'],
          ['Jusqu’à 8 fluides, 1 000 seaux', 'Un stock commun qui donne un fluide à la fois. L’Export le pousse par le port arrière ou dans une fréquence d’Entangloporteur quantique.'],
          ['Filtres et énergie', 'Filtres de fluide, de tag et de mod avec une fenêtre de recherche. L’énergie se paie sur ce qui est pris : la lave coûte 12 fois l’énergie de l’eau.'],
        ],
        open: 'Découvrir la Quantum Digital Pump',
      },
    },
    {
      page: 'precision-multiblock-constructor',
      screens: 'screens/constructor',
      wide: true,
      width: 560, height: 500,
      en: {
        badge: 'New machine', family: 'Logistics', title: 'Precision Multiblock Constructor',
        lead: 'It builds a Mekanism multiblock for you, layer by layer from the floor up, and shows the structure first as a live 3D hologram behind the machine.',
        alt: 'The Precision Multiblock Constructor projecting a hologram and building a Fission Reactor, a Quantum Ore Refinery and a Thermal Evaporation Plant',
        points: [
          ['Nine structures', 'Induction Matrix, Dynamic Tank, Thermoelectric Boiler, Thermal Evaporation Plant, Industrial Turbine, Fission Reactor, SPS, Fusion Reactor and this mod’s Quantum Ore Refinery. The Turbine, the Fission Reactor and the Fusion Reactor need Mekanism Generators.'],
          ['A hologram, then the real blocks', 'See-through cubes with the outline and a beam to each corner, then the blocks laid from the floor up, with the master block placed last so the structure forms in one step.'],
          ['It never breaks your blocks', 'A block in the way stops the build and the state line says so. Blocks come from its Supply tab, by hand, hopper or pipe, and nothing can pull them out.'],
        ],
        open: 'Discover the Precision Multiblock Constructor',
      },
      fr: {
        badge: 'Nouvelle machine', family: 'Logistique', title: 'Precision Multiblock Constructor',
        lead: 'Il construit un multibloc Mekanism à votre place, couche par couche à partir du sol, et montre d’abord la structure en hologramme 3D en direct derrière la machine.',
        alt: 'Le Precision Multiblock Constructor projette un hologramme et construit un Fission Reactor, une Quantum Ore Refinery et une Thermal Evaporation Plant',
        points: [
          ['Neuf structures', 'Induction Matrix, Dynamic Tank, Thermoelectric Boiler, Thermal Evaporation Plant, Industrial Turbine, Fission Reactor, SPS, Fusion Reactor et la Quantum Ore Refinery de ce mod. La Turbine, le Fission Reactor et le Fusion Reactor demandent Mekanism Generators.'],
          ['Un hologramme, puis les vrais blocs', 'Des cubes translucides avec le contour et un faisceau vers chaque coin, puis les blocs posés à partir du sol, le bloc maître en dernier : la structure se forme d’un seul coup.'],
          ['Il ne casse jamais vos blocs', 'Un bloc en travers arrête la construction et la ligne d’état le dit. Les blocs viennent de son onglet Réserve, à la main, par trémie ou par tuyau, et rien ne peut les en retirer.'],
        ],
        open: 'Découvrir le Precision Multiblock Constructor',
      },
    },
  ],
  // the small strip under the cards
  alsoItems: [
    {
      en: { badge: 'New', family: 'Forges', title: 'Radiant and Exoversal Forges', say: 'Two forges for the alloys above atomic, nine lines each: the Radiant Forge for Mekanism Extras, the Exoversal Forge for Evolved Mekanism. Each exists only when its add-on is installed.' },
      fr: { badge: 'Nouveau', family: 'Forges', title: 'Radiant et Exoversal Forges', say: 'Deux forges pour les alliages au-dessus de l’atomique, neuf lignes chacune : la Radiant Forge pour Mekanism Extras, l’Exoversal Forge pour Evolved Mekanism. Chacune n’existe que si son add-on est installé.' },
    },
    {
      en: { badge: 'New', family: 'In game', title: 'Guide Book', say: '15 chapters in the order you build, with animated scenes of each job. Every player is given the book once, the first time they connect. English only for now.' },
      fr: { badge: 'Nouveau', family: 'Dans le jeu', title: 'Guide Book', say: '15 chapitres dans l’ordre où l’on construit, avec des scènes animées de chaque tâche. Chaque joueur reçoit le livre une fois, à sa première connexion. En anglais seulement pour l’instant.' },
    },
    {
      en: { badge: 'New', family: 'Precision Upgrade Controller', title: 'A new screen', say: 'Shift-click puts a stack of upgrades into the vault or takes one out. Set all machines to max sits in the middle of the bottom row.' },
      fr: { badge: 'Nouveau', family: 'Precision Upgrade Controller', title: 'Un nouvel écran', say: 'Un Maj-clic met une pile d’améliorations dans le coffre ou en retire une. « Tout au max » est au milieu de la rangée du bas.' },
    },
    {
      en: { badge: 'New', family: 'Alloy and Circuit Forges', title: 'A purple Input/Output face', say: 'In the side configuration of every forge and factory, one pipe or one transporter now feeds the forge and empties it.' },
      fr: { badge: 'Nouveau', family: 'Alloy et Circuit Forges', title: 'Une face violette Entrée/Sortie', say: 'Dans la configuration des faces de chaque forge et usine, un seul tuyau ou un seul transporteur alimente désormais la forge et la vide.' },
    },
    {
      en: { badge: 'New', family: 'Quantum Digital Miner', title: 'Search', say: 'A third row, Search, in the new-filter window looks through blocks, block tags and mods and adds the result as an ordinary Mekanism filter.' },
      fr: { badge: 'Nouveau', family: 'Quantum Digital Miner', title: 'Chercher', say: 'Une troisième ligne, Chercher, dans la fenêtre Nouveau filtre cherche parmi les blocs, les tags de blocs et les mods et ajoute le résultat comme un filtre Mekanism ordinaire.' },
    },
    {
      en: { badge: 'Improved', family: 'Industrial Fluid Pump', title: 'Source Stabilizer, any fluid', say: 'The Source Stabilizer Upgrade now keeps any fluid in place, not only lava, and the pump pays its energy at every tick it works.' },
      fr: { badge: 'Amélioré', family: 'Industrial Fluid Pump', title: 'Stabilisateur de source, tout fluide', say: 'Le Stabilisateur de source garde désormais n’importe quel fluide en place, pas seulement la lave, et la pompe paie son énergie à chaque tick de travail.' },
    },
  ],
};

/** The features of a page (its id without the fr/ prefix) in language `lng`, each with its texts merged in. */
export const featuresOf = (page, lng) => FEATURES.filter(f => f.page === page).map(f => ({ ...f, ...f[lng === 'fr' ? 'fr' : 'en'] }));

/** True when the page's Markdown still has the feature's heading (the import may rename or drop a section). */
export const hasSection = (body, f) => new RegExp(`^#{2,4} +${f.heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} *$`, 'm').test(body || '');

/** A small funnel, the sign of a filter, drawn in the current text colour. */
export const FILTER_ICON = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5h17l-6.6 7.6v5.6l-3.8 1.9v-7.5z"/></svg>';
