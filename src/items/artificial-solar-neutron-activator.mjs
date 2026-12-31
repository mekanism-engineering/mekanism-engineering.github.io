// Artificial Solar Neutron Activator, short version. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'artificial_solar_neutron_activator' },
  lead: ['Works day and night, at 2 times the top rate of a Solar Neutron Activator.', "Travaille jour et nuit, à 2 fois le débit maximal d'un Activateur à neutrons solaires."],
  facts: [
    [['Size', 'Taille'], ['1 block', '1 bloc']],
    [['Speed', 'Vitesse'], ["128 operations per tick with Mekanism's default settings", '128 opérations par tick avec les réglages par défaut de Mekanism']],
    [['Charge', 'Charge'], ['Holds 800,000 RF. One operation costs 31.2 RF.', 'Contient 800 000 RF. Une opération coûte 31,2 RF.']],
    [['Upgrades', 'Mises à niveau'], ['Speed doubles the top rate but each operation costs more. Energy lowers the cost. Both work for activation only. Neither changes Polonium Plasma. Muffling changes nothing.', "La vitesse double le débit maximal, mais chaque opération coûte plus. L'énergie baisse le coût. Les deux ne valent que pour l'activation. Aucune des deux ne change le plasma de polonium. La sourdine ne change rien."]],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> and leave room above the roof.', '<b>Posez-le</b> et laissez de la place au-dessus du toit.'],
    ['<b>Put a Laser</b> above it, facing down, and power the Laser.', '<b>Placez un Laser</b> au-dessus, tourné vers le bas, et alimentez le Laser.'],
    ['<b>Wait</b> until the charge is full. It does nothing before that.', "<b>Attendez</b> que la charge soit pleine. Il ne fait rien avant."],
    ['<b>Pipe in</b> the chemical to process. Take the product from the front.', '<b>Amenez par tuyau</b> le produit chimique à traiter. Récupérez le produit sur la face avant.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Laser', 'Laser'], ['Roof only. A beam on any other face gives nothing. No cable or pipe can fill the charge.', "Par le toit seulement. Un faisceau sur une autre face ne donne rien. Aucun câble ni tuyau ne remplit la charge."]],
    [['Chemical in', 'Entrée chimique'], ['Left, right, back and bottom faces.', 'Faces de gauche, de droite, arrière et dessous.']],
    [['Chemical out', 'Sortie chimique'], ['Front face. It pushes the product out on its own.', 'Face avant. Le produit est poussé automatiquement.']],
    [['Heat out', 'Sortie de chaleur'], ['Left, right, back and bottom faces.', 'Faces de gauche, de droite, arrière et dessous.']],
  ] },
  screen: { img: 'artificial_solar_neutron_activator', alt: ['The Artificial Solar Neutron Activator screen, lit by the Laser', "L'écran de l'Artificial Solar Neutron Activator, éclairé par le Laser"],
    // [x0, y0, x1, y1] on the 456 × 410 capture
    marks: [
      [[64, 46, 104, 210], ['<b>Input</b> tank and its slot. An ordinary Chemical Tank does not hold radioactive chemicals.', "Réservoir <b>d'entrée</b> et son emplacement. Un Réservoir chimique ordinaire ne prend pas les produits radioactifs."], true],
      [[180, 60, 294, 202], ['<b>Artificial star</b> that replaces the sun. Its <b>charge</b> grows while the Laser fires.', '<b>Étoile artificielle</b> qui remplace le soleil. Sa <b>charge</b> monte pendant que le Laser tire.']],
      [[340, 8, 394, 30], ['<b>Lamp.</b> ON while the beam reaches the machine.', '<b>Lampe.</b> ON tant que le faisceau atteint la machine.']],
      [[352, 46, 392, 210], ['<b>Output</b> tank and its slot.', 'Réservoir de <b>sortie</b> et son emplacement.'], true],
      [[26, 188, 44, 296], ['<b>Charge</b> bar.', 'Barre de <b>charge</b>.'], true],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Lamp OFF.</b> Aim the Laser at the roof and check that it has energy.', '<b>Lampe OFF.</b> Visez le toit avec le Laser et vérifiez son alimentation.'],
    ['<b>Charge used up.</b> It waits for the Laser to fill the charge again.', '<b>Charge épuisée.</b> Il attend que le Laser remplisse de nouveau la charge.'],
    ['<b>Chemical refused.</b> The input tank only takes what one of its recipes uses.', "<b>Produit refusé.</b> Le réservoir d'entrée n'accepte que ce qu'une de ses recettes utilise."],
  ] },
  more: { folds: [
    [['Making Polonium Plasma', 'Fabriquer du plasma de polonium'], ['<p>It turns 640 mB of Polonium into 48 mB of Polonium Plasma in 6 ticks. It takes about 3,994 RF from the charge each tick at default settings.</p><p>The <a href="@supraquantum-compressor">Supraquantum Compressor</a> uses this plasma. The <a href="@large-artificial-solar-neutron-activator">large version</a> makes it 6 times faster.</p><p>It is radioactive. Store it in a Radioactive Waste Barrel, where it does not decay. The barrel takes it through its top or bottom only.</p>', '<p>Il transforme 640 mB de polonium en 48 mB de plasma de polonium en 6 ticks. Il prend environ 3 994 RF sur la charge à chaque tick avec les réglages par défaut.</p><p>Le <a href="@supraquantum-compressor">Supraquantum Compressor</a> utilise ce plasma. La <a href="@large-artificial-solar-neutron-activator">grande version</a> le fabrique 6 fois plus vite.</p><p>Il est radioactif. Stockez-le dans un Baril de déchets radioactifs : il ne s\'y dégrade pas. Le baril le prend par le dessus ou le dessous seulement.</p>']],
    [['Using the heat', 'Utiliser la chaleur'], ['<p>Each RF taken from the charge gives 2 heat. Put a Thermodynamic Conductor on a heat face to carry it to a machine that uses heat.</p><p>When the output is full, it keeps heating as long as a Laser feeds it.</p>', '<p>Chaque RF prélevé sur la charge donne 2 de chaleur. Placez un Conducteur thermodynamique sur une face de chaleur pour la mener à une machine qui en utilise.</p><p>Quand la sortie est pleine, il continue de chauffer tant qu\'un Laser l\'alimente.</p>']],
    [['Before you break it', 'Avant de le casser'], ['<p>Empty it first: radioactive chemicals do not stay in the item.</p><p>The upgrades stay in the item.</p>', '<p>Videz-le d\'abord : les produits radioactifs ne restent pas dans l\'objet.</p><p>Les mises à niveau restent dans l\'objet.</p>']],
  ] },
  config: [
    ['artificialActivatorEnergyPerOperation', '78', ['Joules one operation takes (2.5 J = 1 RF)', 'Joules pris par une opération (2,5 J = 1 RF)']],
    ['artificialActivatorChargeStorage', '2,000,000', ['Charge held when full, in joules', 'Charge contenue, en joules']],
    ['artificialActivatorTankCapacity', '10,000', ['Size of each tank, in mB', 'Taille de chaque réservoir, en mB']],
    ['artificialActivatorHeatPerJoule', '0.8', ['Heat per joule taken', 'Chaleur par joule pris']],
  ],
};
