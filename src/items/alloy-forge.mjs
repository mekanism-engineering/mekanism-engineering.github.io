// The Alloy Forge page and its factories. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'alloy_forge' },
  lead: ['Turns a copper ingot into an infused, reinforced or atomic alloy, in up to 3 steps.', "Transforme un lingot de cuivre en alliage infusé, renforcé ou atomique, en 3 étapes au plus."],
  facts: [
    [['Size', 'Taille'], ['1 block, with 1 line', '1 bloc, avec 1 ligne']],
    [['Speed', 'Vitesse'], ['100 ticks per step, 300 ticks up to the atomic alloy (no upgrades)', "100 ticks par étape, 300 ticks jusqu'à l'alliage atomique (sans mise à niveau)"]],
    [['Energy', 'Énergie'], ['40 RF/t per working line, stores 32,000 RF', '40 RF/t par ligne au travail, réserve de 32 000 RF']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling', 'Vitesse, énergie, sourdine']],
    [['Laser', 'Laser'], ['A beam on the back face makes it <a href="@forge-laser-boost">up to twice as fast</a>.', 'Un faisceau sur la face arrière la rend <a href="@forge-laser-boost">jusqu\'à deux fois plus rapide</a>.']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Place it</b> and bring energy to any face.', "<b>Posez-la</b> et amenez de l'énergie sur n'importe quelle face."],
    ['<b>Fill the three orange slots</b> with redstone, diamond dust and refined obsidian dust.', "<b>Remplissez les trois emplacements orange</b> avec de la redstone, de la poussière de diamant et de la poussière d'obsidienne raffinée."],
    ['<b>Put copper ingots</b> in the input slot.', "<b>Mettez des lingots de cuivre</b> dans l'emplacement d'entrée."],
    ['<b>Pick the Desired level.</b> A new machine aims for the atomic alloy.', "<b>Réglez le niveau Choix.</b> Une machine neuve vise l'alliage atomique."],
    ['<b>Take the alloys</b> from the output slot.', "<b>Récupérez les alliages</b> dans l'emplacement de sortie."],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Items in', 'Entrée des objets'], ['Left face.', 'Face de gauche.']],
    [['Items out', 'Sortie des objets'], ['Right face.', 'Face de droite.']],
    [['Infusion items', "Objets d'infusion"], ['Top face, the yellow one (Extra). Each item goes to its own slot.', 'Face du dessus, la jaune (Extra). Chaque objet rejoint son emplacement.']],
    [['Energy', 'Énergie'], ['A cable on any face.', "Un câble sur n'importe quelle face."]],
    [['One pipe for both', 'Un seul tuyau pour les deux'], ['Set a face to <b>Input/Output</b> (purple) in the side configuration.', 'Réglez une face sur <b>Entrée / Sortie</b> (violette) dans la configuration des faces.']],
  ] },
  screen: { img: 'alloy_forge', alt: ['The Alloy Forge screen, empty', "L'écran de l'Alloy Forge, vide"],
    marks: [
      [[134, 36, 322, 76], ['<b>Line.</b> Input slot, progress arrow and output slot.', "<b>Ligne.</b> Emplacement d'entrée, flèche de progression et emplacement de sortie."]],
      [[64, 89, 175, 127], ['<b>Orange slots.</b> Each takes only the items of its reservoir.', "<b>Emplacements orange.</b> Chacun ne prend que les objets de son réservoir."]],
      [[180, 90, 390, 125], ['<b>Reservoirs.</b> Redstone, diamond and refined obsidian.', '<b>Réservoirs.</b> Redstone, diamant et obsidienne raffinée.']],
      [[64, 135, 291, 173], ['<b>Desired.</b> The last step the machine takes.', '<b>Choix.</b> La dernière étape que la machine accomplit.']],
      [[17, 152, 55, 254], ['<b>Energy</b> stored, and the slot for an energy item.', "<b>Énergie</b> en réserve, et l'emplacement d'un objet à énergie."], true],
      [[404, 123, 456, 251], ['<b>Laser tab.</b> The speed the beam adds.', '<b>Onglet laser.</b> La vitesse ajoutée par le faisceau.'], true],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>Empty: name.</b> Fill that reservoir through its striped orange slot. The machine waits until it can pay every step up to Desired.', "<b>Vide : nom.</b> Remplissez ce réservoir par son emplacement orange rayé. La machine attend de pouvoir payer toutes les étapes jusqu'au niveau Choix."],
    ['<b>Alert tab, bottom left.</b> It also reports missing energy, a full output or a server switch.', "<b>Onglet d'alerte, en bas à gauche.</b> Il signale aussi le manque d'énergie, une sortie pleine ou un blocage par le serveur."],
    ['<b>An item stays in the input.</b> It is already at the Desired level, or it has no recipe.', "<b>Un objet reste dans l'entrée.</b> Il est déjà au niveau Choix, ou il n'a pas de recette."],
  ] },
  more: { folds: [
    [['What each step takes', 'Ce que prend chaque étape'], [
      [['Takes', 'Gives'], ['Copper ingot and 10 redstone', 'Infused alloy'], ['Infused alloy and 20 diamond', 'Reinforced alloy'], ['Reinforced alloy and 40 refined obsidian', 'Atomic alloy']],
      [['Prend', 'Donne'], ['Lingot de cuivre et 10 de redstone', 'Alliage infusé'], ['Alliage infusé et 20 de diamant', 'Alliage renforcé'], ["Alliage renforcé et 40 d'obsidienne raffinée", 'Alliage atomique']],
    ]],
    [['Blocks of copper', 'Blocs de cuivre'], ['<p>A block of copper gives 9 alloys at once. Each step takes 9 times the infusion and 200 ticks.</p>', "<p>Un bloc de cuivre donne 9 alliages d'un coup. Chaque étape demande 9 fois l'infusion et 200 ticks.</p>"]],
    [['The four factories', 'Les quatre usines'], [
      [['Factory', 'Lines'], ['Basic', '3'], ['Advanced', '5'], ['Elite', '7'], ['Ultimate', '9']],
      [['Usine', 'Lignes'], ['Basic', '3'], ['Advanced', '5'], ['Elite', '7'], ['Ultimate', '9']],
    ]],
    [['Radiant and Exoversal Forges', 'Radiant Forges et Exoversal Forges'], ['<p>With Mekanism Extras, an Ultimate Alloy Forge Factory and an Ultimate Circuit Forge Factory craft into an Absolute Radiant Forge. With Evolved Mekanism, an Ultimate Alloy Forge Factory crafts into an Overclocked Exoversal Forge.</p>', '<p>Avec Mekanism Extras, une Ultimate Alloy Forge Factory et une Ultimate Circuit Forge Factory se fabriquent en Absolute Radiant Forge. Avec Evolved Mekanism, une Ultimate Alloy Forge Factory se fabrique en Overclocked Exoversal Forge.</p>']],
    [['Using a factory', 'Utiliser une usine'], ['<p>Upgrade the tier below in a crafting grid. Items, reservoirs, energy and upgrades are kept. Desired goes back to its default.</p><p>Or sneak and right-click the placed forge with the Mekanism Tier Installer of the next size. It grows where it stands and keeps everything, Desired included.</p><p>All lines share three reservoirs, with 1,000 mB per line. One Desired level applies to every line.</p><p>Some lines wait while others work? Switch on the <b>Distribute items</b> tab, on the left.</p>', "<p>Améliorez le palier du dessous dans une grille de fabrication. Les objets, les réservoirs, l'énergie et les mises à niveau sont gardés. Choix revient à sa valeur par défaut.</p><p>Ou faites un clic droit accroupi sur la forge posée avec l'installateur de niveau de Mekanism de la taille suivante. Elle grandit sur place et garde tout, Choix compris.</p><p>Toutes les lignes partagent trois réservoirs, avec 1 000 mB par ligne. Un seul niveau Choix vaut pour toutes les lignes.</p><p>Des lignes attendent pendant que d'autres travaillent ? Activez l'onglet <b>Répartir</b>, à gauche.</p>"]],
    [['Breaking it', 'La casser'], ['<p>The dropped item keeps its items, reservoirs, energy, upgrades and Desired level. A factory does the same, with its Distribute items setting.</p>', "<p>L'objet obtenu garde ses objets, ses réservoirs, son énergie, ses mises à niveau et son niveau Choix. Une usine fait de même, avec son réglage Répartir.</p>"]],
  ] },
  config: [
    ['enabled', 'true', ['Turns the forge and its factories on or off', 'Active ou coupe la forge et ses usines']],
    ['energyUsage', '100 J/t', ['Energy used by each working line', 'Énergie consommée par chaque ligne au travail']],
    ['energyStorage', '80,000 J', ['Energy stored. A factory stores half this per line.', 'Énergie stockée. Une usine en stocke la moitié par ligne.']],
  ],
};
