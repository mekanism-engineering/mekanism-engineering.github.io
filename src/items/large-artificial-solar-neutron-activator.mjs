// Large Artificial Solar Neutron Activator, short version. Every text is [English, French].
export default {
  view: { kind: 'asna', bom: true },
  lead: ['Activates chemicals day and night with no rate limit, and makes Polonium Plasma 6 times as fast as the small one.', 'Active les produits chimiques jour et nuit sans limite de débit, et fabrique le plasma de polonium 6 fois plus vite que le petit.'],
  facts: [
    [['Size', 'Taille'], ['Hollow cube of 3 × 3 × 3', 'Cube creux de 3 × 3 × 3']],
    [['Speed', 'Vitesse'], ['As many operations per tick as input, output room and charge allow', "Autant d'opérations par tick que l'entrée, la place en sortie et la charge le permettent"]],
    [['Charge', 'Charge'], ['Holds 8,000,000 J. One operation costs 39 J.', 'Contient 8 000 000 J. Une opération coûte 39 J.']],
    [['Tanks', 'Réservoirs'], ['80,000 mB each', '80 000 mB chacun']],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Build a hollow cube</b> with Large ASNA Casing on the 20 edge cells and an empty centre.', '<b>Montez un cube creux</b> avec la Carcasse de grand ASNA sur les 20 cases des arêtes et le centre vide.'],
    ['<b>Fill the 6 face centres</b> with the three kinds of ports and casing. Keep casing in the middle of the roof.', '<b>Remplissez les 6 centres de face</b> avec les trois types de ports et de la carcasse. Gardez de la carcasse au milieu du toit.'],
    ['<b>Put a Laser Amplifier</b> above the middle of the roof, facing down, and power it.', '<b>Placez un Amplificateur laser</b> au-dessus du milieu du toit, tourné vers le bas, et alimentez-le.'],
    ['<b>Wait</b> until the charge is full. It stops when the charge cannot pay for one operation.', "<b>Attendez</b> que la charge soit pleine. Il s'arrête quand elle ne peut plus payer une opération."],
    ['<b>Pipe in</b> the chemical and connect the outputs and the heat.', '<b>Amenez le produit chimique</b> et raccordez les sorties et la chaleur.'],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Large ASNA Gas Input Port', "Port d'entrée de gaz de grand ASNA"], ['Pressurized Tube with the chemical to process.', 'Tube pressurisé avec le produit à traiter.']],
    [['Large ASNA Gas Output Port', 'Port de sortie de gaz de grand ASNA'], ['Tube or tank against it. The product is pushed out.', 'Tube ou réservoir contre le port. Le produit y est poussé.']],
    [['Large ASNA Heat Port', 'Port de chaleur de grand ASNA'], ['Thermodynamic Conductor on its outer side, leading to something that takes the heat.', "Conducteur thermodynamique sur sa face extérieure, vers ce qui prend la chaleur."]],
  ] },
  screen: { img: 'large_artificial_solar_neutron_activator', alt: ['The Large Artificial Sun screen, charging', "L'écran Large Artificial Sun, en charge"],
    // [x0, y0, x1, y1] on the 564 × 482 capture
    marks: [
      [[70, 56, 106, 224], ['<b>Input</b> chemical.', "Produit <b>d'entrée</b>."], true],
      [[490, 56, 526, 224], ['<b>Output</b> chemical.', 'Produit de <b>sortie</b>.'], true],
      [[532, 56, 548, 224], ['<b>Charge</b> bar.', 'Barre de <b>charge</b>.'], true],
      [[270, 228, 348, 284], ['<b>Charge</b> in percent.', '<b>Charge</b> en pourcentage.']],
      [[2, 218, 52, 268], ['<b>Heat</b> tab.', 'Onglet <b>chaleur</b>.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>The cube does not form.</b> No message says why. Check for one port of each kind and an empty centre.', '<b>Le cube ne se forme pas.</b> Aucun message ne dit pourquoi. Vérifiez un port de chaque type et le centre vide.'],
    ['<b>Still not formed.</b> Remove any port from the roof middle. Structural Glass is not accepted here.', "<b>Toujours pas formé.</b> Retirez tout port du milieu du toit. Le Verre structurel n'est pas accepté ici."],
    ['<b>Nothing happens.</b> Check that the Laser Amplifier has energy and aims at the middle of the roof.', "<b>Rien ne se passe.</b> Vérifiez que l'Amplificateur laser a de l'énergie et vise le milieu du toit."],
  ] },
  more: { folds: [
    [['Making Polonium Plasma', 'Fabriquer du plasma de polonium'], ['<p>It turns 640 mB of Polonium into 64 mB of Polonium Plasma in 1 tick. It takes 39,936 J from the charge each tick at default settings.</p><p>The <a href="@supraquantum-compressor">Supraquantum Compressor</a> uses this plasma.</p>', '<p>Il transforme 640 mB de polonium en 64 mB de plasma de polonium en 1 tick. Il prend 39 936 J sur la charge à chaque tick avec les réglages par défaut.</p><p>Le <a href="@supraquantum-compressor">Supraquantum Compressor</a> utilise ce plasma.</p>']],
    [['Opening the screen and the heat', "Ouvrir l'écran et la chaleur"], ['<p>Right-click any casing or port to open the screen.</p><p>Each joule taken from the charge gives 1 heat. It leaves only through the Heat Ports.</p>', "<p>Faites un clic droit sur une carcasse ou un port pour ouvrir l'écran.</p><p>Chaque joule pris sur la charge donne 1 de chaleur. Elle ne sort que par les ports de chaleur.</p>"]],
  ] },
  config: [
    ['largeArtificialActivatorEnergyPerOperation', '39', ['Joules one operation takes', 'Joules pris par une opération']],
    ['largeArtificialActivatorChargeStorage', '8,000,000', ['Charge held when full, in joules', 'Charge contenue, en joules']],
    ['largeArtificialActivatorTankCapacity', '80,000', ['Size of each tank, in mB', 'Taille de chaque réservoir, en mB']],
    ['largeArtificialActivatorHeatPerJoule', '1.0', ['Heat per joule taken', 'Chaleur par joule pris']],
  ],
};
