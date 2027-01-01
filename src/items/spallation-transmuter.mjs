// Spallation Transmuter, short version. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'spallation_transmuter', yaw: -35 },
  lead: ['Turns 10 mB of Spent Nuclear Waste into 1 mB of Minor Actinides every tick.', "Transforme 10 mB de déchets nucléaires usés en 1 mB d'actinides mineurs à chaque tick."],
  facts: [
    [['Size', 'Taille'], ['1 block', '1 bloc']],
    [['Energy', 'Énergie'], ['4,000 RF/t while it works, stores 800,000 RF', "4 000 RF/t pendant qu'il travaille, réserve de 800 000 RF"]],
    [['Tanks', 'Réservoirs'], ['10,000 mB each', '10 000 mB chacun']],
    [['Upgrades', 'Mises à niveau'], ['Speed doubles the operations per tick. Also Energy and Muffling.', "La vitesse double les opérations par tick. Aussi l'énergie et la sourdine."]],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> and find its front face. The back and right faces count from there.', '<b>Posez-le</b> et repérez sa face avant. Les faces arrière et droite se comptent à partir d\'elle.'],
    ['<b>Bring energy</b> to any face.', "<b>Amenez l'énergie</b> par n'importe quelle face."],
    ['<b>Feed waste</b> into the back face with a Pressurized Tube.', "<b>Amenez les déchets</b> par la face arrière avec un Tube pressurisé."],
    ['<b>Take the Minor Actinides</b> from the right face, and send them to the <a href="@antiproton-catalysis-chamber">Antiproton Catalysis Chamber</a>.', "<b>Récupérez les actinides mineurs</b> sur la face droite, et envoyez-les à l'<a href=\"@antiproton-catalysis-chamber\">Antiproton Catalysis Chamber</a>."],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Waste in', 'Entrée des déchets'], ['Back face, with a Pressurized Tube.', 'Face arrière, avec un Tube pressurisé.']],
    [['Actinides out', 'Sortie des actinides'], ['Right face as you look at the front, with a Pressurized Tube.', 'Face droite quand on regarde l\'avant, avec un Tube pressurisé.']],
    [['Energy', 'Énergie'], ['Any face.', "N'importe quelle face."]],
  ] },
  screen: { img: 'spallation_transmuter', alt: ['The Spallation Transmuter screen, working', "L'écran du Spallation Transmuter, en marche"],
    // [x0, y0, x1, y1] on the 456 × 410 capture
    marks: [
      [[74, 48, 110, 160], ['<b>Waste</b> tank.', 'Réservoir de <b>déchets</b>.'], true],
      [[74, 176, 110, 212], ['<b>Minus slot.</b> A Chemical Tank item here empties into the waste tank.', '<b>Emplacement moins.</b> Un Réservoir chimique se vide ici dans le réservoir de déchets.']],
      [[346, 48, 382, 160], ['<b>Minor Actinides</b> tank.', "Réservoir <b>d'actinides mineurs</b>."], true],
      [[346, 176, 382, 212], ['<b>Plus slot.</b> Fills a Creative Chemical Tank only: the actinides are radioactive.', '<b>Emplacement plus.</b> Remplit un Réservoir chimique créatif seulement : les actinides sont radioactifs.']],
      [[168, 180, 292, 204], ['<b>Target.</b> How full the Minor Actinides tank is.', "<b>Cible.</b> Le remplissage du réservoir d'actinides mineurs."]],
      [[344, 8, 392, 30], ['<b>Lamp.</b> ON or OFF.', '<b>Lampe.</b> ON ou OFF.']],
      [[16, 190, 52, 322], ['<b>Energy</b> stored, and a slot to charge from an item.', "<b>Énergie</b> stockée, et un emplacement pour la charger avec un objet."], true],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Waste tank empty</b> or <b>no energy.</b> It waits and loses nothing.', "<b>Réservoir de déchets vide</b> ou <b>plus d'énergie.</b> Il attend sans rien perdre."],
    ['<b>Output tank full.</b> Check the Catalysis Chamber first: its Minor Actinides tank may be full.', "<b>Réservoir de sortie plein.</b> Vérifiez d'abord la Catalysis Chamber : son réservoir d'actinides mineurs est peut-être plein."],
  ] },
  more: { folds: [
    [['Waste for one Core', 'Les déchets pour un Cœur'], ['<p>One Catalyzed Actinide Core needs 1,000 mB of Minor Actinides. That takes 10,000 mB of waste.</p>', "<p>Un Cœur d'actinides catalysé demande 1 000 mB d'actinides mineurs. Il faut pour cela 10 000 mB de déchets.</p>"]],
    [['Storing Minor Actinides', 'Stocker les actinides mineurs'], ['<p>They are radioactive. Only the Creative Chemical Tank takes them, so use a Radioactive Waste Barrel.</p><p>Put the barrel under the machine, set the bottom face to output and turn on auto-eject. You can also run a Pressurized Tube to the top or bottom of the barrel.</p><p>They decay in the barrel, by 1 mB per second with Mekanism\'s default settings.</p>', "<p>Ils sont radioactifs. Seul le Réservoir chimique créatif les accepte : utilisez un Baril de déchets radioactifs.</p><p>Posez le baril sous la machine, mettez la face du dessous en sortie et activez l'éjection automatique. Vous pouvez aussi mener un Tube pressurisé au-dessus ou au-dessous du baril.</p><p>Ils se dégradent dans le baril, de 1 mB par seconde avec les réglages par défaut de Mekanism.</p>"]],
    [['Comparator', 'Comparateur'], ['<p>A comparator next to the machine reads how full the waste tank is.</p>', '<p>Un comparateur placé à côté de la machine lit le remplissage du réservoir de déchets.</p>']],
    [['Before you break it', 'Avant de le casser'], ['<p>Empty it first: radioactive chemicals do not stay in the item.</p>', '<p>Videz-le d\'abord : les produits radioactifs ne restent pas dans l\'objet.</p>']],
  ] },
  config: [
    ['spallationEnergyUsage', '10,000', ['Joules per tick while working', "Joules par tick pendant le travail"]],
    ['spallationEnergyStorage', '2,000,000', ['Joules stored', 'Joules stockés']],
    ['spallationTankCapacity', '10,000', ['Size of each tank, in mB', 'Taille de chaque réservoir, en mB']],
  ],
};
