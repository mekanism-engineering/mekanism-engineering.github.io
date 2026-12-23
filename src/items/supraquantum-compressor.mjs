// Supraquantum Compressor page, short version. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'supraquantum_compressor' },
  lead: ['Turns an Ultimate transmitter into a <a href="@supraquantum-transmitters">Supraquantum one</a> in 10 seconds with 1,000 mB of Polonium Plasma.', 'Transforme un transmetteur ultime en <a href="@supraquantum-transmitters">version Supraquantum</a> en 10 secondes, avec 1 000 mB de plasma de polonium.'],
  facts: [
    [['Size', 'Taille'], ['1 block', '1 bloc']],
    [['Energy', 'Énergie'], ['40 RF/t while it works, stores 32,000 RF (no upgrades)', '40 RF/t pendant le travail, réserve de 32 000 RF (sans mise à niveau)']],
    [['Plasma tank', 'Réservoir de plasma'], ['1,050 mB, enough for one operation', '1 050 mB, assez pour une opération']],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling', 'Vitesse, énergie, étouffement']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> and give it energy on any face.', "<b>Posez-le</b> et amenez de l'énergie par n'importe quelle face."],
    ['<b>Pipe Polonium Plasma</b> into the back. It comes from the <a href="@artificial-solar-neutron-activator">Artificial Solar Neutron Activator</a>.', "<b>Amenez le plasma de polonium</b> par l'arrière. Il vient de l'<a href=\"@artificial-solar-neutron-activator\">Artificial Solar Neutron Activator</a>."],
    ['<b>Insert</b> an Ultimate transmitter in the input slot.', "<b>Mettez</b> un transmetteur ultime dans l'emplacement d'entrée."],
    ['<b>Take</b> the Supraquantum version from the output slot.', '<b>Récupérez</b> la version Supraquantum dans l\'emplacement de sortie.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Items in', 'Entrée des objets'], ['Left face by default. The side configuration can change the faces.', 'Face de gauche par défaut. La configuration des faces permet d\'en changer.']],
    [['Items out', 'Sortie des objets'], ['Right face. It ejects the result by itself.', 'Face de droite. Il y éjecte le résultat tout seul.']],
    [['Plasma', 'Plasma'], ['Back face. The tank cannot be emptied from outside.', "Face arrière. On ne peut pas vider le réservoir de l'extérieur."]],
    [['Energy', 'Énergie'], ['Every face. The bottom also reaches the battery slot.', "Toutes les faces. Le dessous donne aussi accès à l'emplacement de batterie."]],
  ] },
  screen: { img: 'supraquantum_compressor', alt: ['The Supraquantum Compressor screen at work', "L'écran du Supraquantum Compressor en plein travail"],
    // [x0, y0, x1, y1] on the 456 × 470 capture
    marks: [
      [[166, 46, 310, 206], ['<b>Two rings.</b> The plasma tank outside, the progress inside.', "<b>Deux anneaux.</b> Le réservoir de plasma à l'extérieur, la progression à l'intérieur."]],
      [[73, 47, 111, 85], ['<b>Plasma slot.</b> Creative Chemical Tank only: plasma is radioactive, so pipe it in at the back.', '<b>Emplacement du plasma.</b> Réservoir chimique créatif seulement : le plasma est radioactif, amenez-le par un tube à l\'arrière.']],
      [[174, 216, 284, 266], ['<b>Progress</b> of the operation.', "<b>Progression</b> de l'opération."]],
      [[73, 227, 111, 265], ['<b>Input slot.</b>', "<b>Emplacement d'entrée.</b>"]],
      [[345, 227, 383, 265], ['<b>Output slot.</b>', '<b>Emplacement de sortie.</b>']],
      [[26, 188, 44, 280], ['<b>Energy</b> stored.', '<b>Énergie</b> stockée.']],
      [[15, 285, 53, 323], ['<b>Battery slot.</b> Charges the machine from an energy item.', '<b>Emplacement de batterie.</b> Charge la machine avec un objet à énergie.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Progress does not move.</b> Check the plasma tank first. The operation needs plasma until the end.', "<b>La progression n'avance pas.</b> Vérifiez d'abord le réservoir. L'opération a besoin de plasma jusqu'au bout."],
    ['<b>The item does not go in.</b> The input slot only takes the five Ultimate transmitters.', "<b>L'objet n'entre pas.</b> L'emplacement d'entrée n'accepte que les cinq transmetteurs ultimes."],
  ] },
  more: { folds: [
    [['The five transmitters', 'Les cinq transmetteurs'], [
      [['Input', 'Output'], ['Ultimate Universal Cable', 'Supraquantum Universal Cable'], ['Ultimate Mechanical Pipe', 'Supraquantum Mechanical Pipe'], ['Ultimate Pressurized Tube', 'Supraquantum Pressurized Tube'], ['Ultimate Logistical Transporter', 'Supraquantum Logistical Transporter'], ['Ultimate Thermodynamic Conductor', 'Supraquantum Thermodynamic Conductor']],
      [['Entrée', 'Sortie'], ['Câble universel ultime', 'Supraquantum Universal Cable'], ['Tuyau mécanique ultime', 'Supraquantum Mechanical Pipe'], ['Tube pressurisé ultime', 'Supraquantum Pressurized Tube'], ['Transporteur logistique ultime', 'Supraquantum Logistical Transporter'], ['Conducteur thermodynamique ultime', 'Supraquantum Thermodynamic Conductor']],
    ]],
    [['Speed Upgrades and plasma', 'Vitesse et plasma'], ['<p>The plasma flows at 5 mB per tick over 200 ticks. Speed Upgrades shorten the operation, but it still costs 1,000 mB.</p>', "<p>Le plasma est consommé à 5 mB par tick pendant 200 ticks. Les Mises à niveau de la vitesse raccourcissent l'opération, qui coûte toujours 1 000 mB.</p>"]],
    [['Before you break it', 'Avant de le casser'], ['<p>Use up its plasma first: radioactive chemicals do not stay in the item.</p>', '<p>Finissez d\'abord son plasma : les produits radioactifs ne restent pas dans l\'objet.</p>']],
  ] },
  config: [
    ['supraquantumCompressorEnergyUsage', '100', ['Joules per tick without upgrades (2.5 J = 1 RF)', 'Joules par tick sans mise à niveau (2,5 J = 1 RF)']],
    ['supraquantumCompressorEnergyStorage', '80,000', ['Joules stored without upgrades', 'Joules stockés sans mise à niveau']],
    ['supraquantumCompressorTankCapacity', '1,050', ['Plasma tank, in mB', 'Réservoir de plasma, en mB']],
  ],
};
