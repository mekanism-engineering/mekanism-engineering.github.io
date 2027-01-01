// Large Artificial Solar Neutron Activator, short version. Every text is [English, French].
export default {
  view: { kind: 'asna', bom: true },
  lead: ['Activates chemicals day and night with no rate limit, and makes Polonium Plasma 6 times as fast as the small one.', 'Active les produits chimiques jour et nuit sans limite de débit, et fabrique le plasma de polonium 6 fois plus vite que le petit.'],
  facts: [
    [['Size', 'Taille'], ['Hollow cube of 3 × 3 × 3', 'Cube creux de 3 × 3 × 3']],
    [['Speed', 'Vitesse'], ['As many operations per tick as input, output room and charge allow', "Autant d'opérations par tick que l'entrée, la place en sortie et la charge le permettent"]],
    [['Charge', 'Charge'], ['Holds 3,200,000 RF. One operation costs 15.6 RF.', 'Contient 3 200 000 RF. Une opération coûte 15,6 RF.']],
    [['Tanks', 'Réservoirs'], ['80,000 mB each', '80 000 mB chacun']],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Build a hollow cube</b> with Large ASNA Casing on the 20 edge cells and an empty centre.', '<b>Montez un cube creux</b> avec la Carcasse de grand ASNA sur les 20 cases des arêtes et le centre vide.'],
    ['<b>Put the Laser Focus Matrix</b> in the middle of the roof. It is the only block accepted there.', '<b>Placez la Matrice de focalisation laser</b> au milieu du toit. Aucun autre bloc n\'y est accepté.'],
    ['<b>Fill the 5 other face centres</b> with at least two Gas Ports and one Heat Port. Casing goes anywhere else.', '<b>Remplissez les 5 autres centres de face</b> avec au moins deux ports de gaz et un port de chaleur. Mettez de la carcasse ailleurs.'],
    ['<b>Set one Gas Port to output</b>: sneak and right-click it with a Configurator. A new port is an input.', '<b>Passez un port de gaz en sortie</b> : clic droit accroupi avec un Configurateur. Un port neuf est une entrée.'],
    ['<b>Put a Laser Amplifier</b> above the matrix, facing down, and power it. The matrix lights up when the laser reaches it.', '<b>Placez un Amplificateur laser</b> au-dessus de la matrice, tourné vers le bas, et alimentez-le. La matrice s\'allume quand le laser l\'atteint.'],
    ['<b>Wait</b> until the charge is full. It stops when the charge cannot pay for one operation.', "<b>Attendez</b> que la charge soit pleine. Il s'arrête quand elle ne peut plus payer une opération."],
    ['<b>Pipe in</b> the chemical and connect the outputs and the heat.', '<b>Amenez le produit chimique</b> et raccordez les sorties et la chaleur.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Large ASNA Laser Focus Matrix', 'Matrice de focalisation laser de grand ASNA'], ['The laser, from above. Middle of the roof only.', "Le laser, par le dessus. Au milieu du toit seulement."]],
    [['Large ASNA Gas Port, input', 'Port de gaz de grand ASNA, en entrée'], ['Pressurized Tube with the chemical to process.', 'Tube pressurisé avec le produit à traiter.']],
    [['Large ASNA Gas Port, output', 'Port de gaz de grand ASNA, en sortie'], ['Tube or tank against it. The product is pushed out.', 'Tube ou réservoir contre le port. Le produit y est poussé.']],
    [['Large ASNA Heat Port', 'Port de chaleur de grand ASNA'], ['Thermodynamic Conductor on its outer side, leading to something that takes the heat.', "Conducteur thermodynamique sur sa face extérieure, vers ce qui prend la chaleur."]],
  ] },
  screen: { img: 'large_artificial_solar_neutron_activator', alt: ['The Large ASNA screen, at 60% charge', "L'écran de la Large ASNA, chargé à 60 %"],
    // [x0, y0, x1, y1] on the 564 × 482 capture
    marks: [
      [[70, 56, 106, 280], ['<b>Input</b> chemical.', "Produit <b>d'entrée</b>."], true],
      [[490, 56, 526, 280], ['<b>Output</b> chemical.', 'Produit de <b>sortie</b>.'], true],
      [[533, 56, 547, 280], ['<b>Charge</b> bar.', 'Barre de <b>charge</b>.'], true],
      [[232, 90, 380, 260], ['<b>Charge</b> in percent.', '<b>Charge</b> en pourcentage.']],
      [[500, 8, 550, 30], ['<b>Lamp.</b> ON while the beam reaches the matrix.', '<b>Lampe.</b> ON tant que le faisceau atteint la matrice.']],
      [[2, 218, 52, 268], ['<b>Heat</b> tab.', 'Onglet <b>chaleur</b>.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>The cube does not form.</b> No message tells you when a port is missing. Check for two Gas Ports, one Heat Port and an empty centre.', '<b>Le cube ne se forme pas.</b> Aucun message ne signale un port manquant. Vérifiez deux ports de gaz, un port de chaleur et le centre vide.'],
    ['<b>Still not formed.</b> The matrix must be in the middle of the roof and nowhere else. Structural Glass is not accepted here.', "<b>Toujours pas formé.</b> La matrice doit être au milieu du toit et nulle part ailleurs. Le Verre structurel n'est pas accepté ici."],
    ['<b>Nothing happens.</b> Check that the Laser Amplifier has energy and aims at the matrix.', "<b>Rien ne se passe.</b> Vérifiez que l'Amplificateur laser a de l'énergie et vise la matrice."],
    ['<b>The product stays inside.</b> Set a Gas Port to output with a Configurator.', '<b>Le produit reste dedans.</b> Passez un port de gaz en sortie avec un Configurateur.'],
  ] },
  more: { folds: [
    [['Making Polonium Plasma', 'Fabriquer du plasma de polonium'], ['<p>It turns 640 mB of Polonium into 48 mB of Polonium Plasma in 1 tick. It takes about 15,974 RF from the charge each tick at default settings.</p><p>The <a href="@supraquantum-compressor">Supraquantum Compressor</a> uses this plasma.</p><p>It is radioactive. Store it in a Radioactive Waste Barrel, where it does not decay. The barrel takes it through its top or bottom only.</p>', '<p>Il transforme 640 mB de polonium en 48 mB de plasma de polonium en 1 tick. Il prend environ 15 974 RF sur la charge à chaque tick avec les réglages par défaut.</p><p>Le <a href="@supraquantum-compressor">Supraquantum Compressor</a> utilise ce plasma.</p><p>Il est radioactif. Stockez-le dans un Baril de déchets radioactifs : il ne s\'y dégrade pas. Le baril le prend par le dessus ou le dessous seulement.</p>']],
    [['Opening the screen and the heat', "Ouvrir l'écran et la chaleur"], ['<p>Right-click any block of the cube to open the screen.</p><p>Each RF taken from the charge gives 2.5 heat. It leaves only through the Heat Ports.</p><p>When the output is full, it keeps heating as long as a Laser feeds it.</p><p>A comparator against a Gas Port or a Heat Port reads how full the input tank is.</p>', "<p>Faites un clic droit sur n'importe quel bloc du cube pour ouvrir l'écran.</p><p>Chaque RF prélevé sur la charge donne 2,5 de chaleur. Elle ne sort que par les ports de chaleur.</p><p>Quand la sortie est pleine, il continue de chauffer tant qu'un Laser l'alimente.</p><p>Un comparateur contre un port de gaz ou un port de chaleur lit le remplissage du réservoir d'entrée.</p>"]],
    [['Before you break it', 'Avant de le casser'], ['<p>Empty its tanks first: radioactive chemicals do not stay in the blocks.</p>', '<p>Videz d\'abord ses réservoirs : les produits radioactifs ne restent pas dans les blocs.</p>']],
  ] },
  config: [
    ['largeArtificialActivatorEnergyPerOperation', '39', ['Joules one operation takes (2.5 J = 1 RF)', 'Joules pris par une opération (2,5 J = 1 RF)']],
    ['largeArtificialActivatorChargeStorage', '8,000,000', ['Charge held when full, in joules', 'Charge contenue, en joules']],
    ['largeArtificialActivatorTankCapacity', '80,000', ['Size of each tank, in mB', 'Taille de chaque réservoir, en mB']],
    ['largeArtificialActivatorHeatPerJoule', '1.0', ['Heat per joule taken', 'Chaleur par joule pris']],
  ],
};
