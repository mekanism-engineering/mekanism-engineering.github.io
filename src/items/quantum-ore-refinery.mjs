// The Quantum Ore Refinery page. Every text is [English, French].
export default {
  view: { kind: 'refinery', build: true, bom: true },
  lead: ['Turns one iron ore into as many as five ingots, up to 64 ore in one job.', "Tire jusqu'à cinq lingots d'un minerai de fer, avec jusqu'à 64 minerais par travail."],
  facts: [
    [['Size', 'Taille'], ['10 × 4 × 3 blocks, 92 required blocks', '10 × 4 × 3 blocs, 92 blocs obligatoires']],
    [['Speed', 'Vitesse'], ['x1: one tick. x5: 200 ticks, or 4 with eight accelerators.', 'x1 : un tick. x5 : 200 ticks, ou 4 avec huit accélérateurs.']],
    [['Energy', 'Énergie'], ['4,000 RF per ore recipe at every level. Stores 256,000 RF by default.', '4 000 RF par recette de minerai à tous les niveaux. Réserve de 256 000 RF par défaut.']],
    [['Upgrades', 'Mises à niveau'], ['None. Ore Refinery Accelerator blocks make it faster.', "Aucune. Les blocs Accélérateur de raffinerie de minerai l'accélèrent."]],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Build it</b> as shown above, or let the <a href="@precision-multiblock-constructor">Precision Multiblock Constructor</a> do it. The screen then says <b>Formed</b>.', "<b>Construisez-la</b> comme montré ci-dessus, ou confiez-la au <a href=\"@precision-multiblock-constructor\">Precision Multiblock Constructor</a>. L'écran indique alors <b>Formé</b>."],
    ['<b>Bring energy</b> to an Ore Refinery Energy Port, in Joules or Forge Energy.', "<b>Amenez l'énergie</b> à un Port d'énergie de raffinerie de minerai, en joules ou en Forge Energy."],
    ['<b>Send ore</b> to an Input Port, or put it in the nine ore slots. Put a chest against the Output Port.', "<b>Envoyez le minerai</b> dans un Port d'entrée, ou mettez-le dans les neuf emplacements de minerai. Collez un coffre au Port de sortie."],
    ['<b>Tick Run anyways</b> to start at x2 without chemicals. Unticked, it waits for everything x5 needs.', '<b>Cochez Tourner quand même</b> pour démarrer à x2 sans produits chimiques. Décochée, elle attend tout ce que demande le x5.'],
    ['For x3 and above, <b>sneak and right-click</b> other Input Ports with a Configurator. Set one to <b>Fluids</b> for water and one to <b>Gases</b>.', 'Pour x3 et au-delà, faites un <b>clic droit accroupi</b> avec un Configurateur sur d\'autres Ports d\'entrée. Réglez-en un sur <b>Fluides</b> pour l\'eau et un sur <b>Gaz</b>.'],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Ore in', 'Entrée du minerai'], ['Input Port in <b>Items</b> mode. It refuses anything the refinery cannot work, so sort mixed belts first.', "Port d'entrée en mode <b>Objets</b>. Il refuse ce que la raffinerie ne peut pas traiter : triez d'abord les tapis mélangés."]],
    [['Water and gases', 'Eau et gaz'], ['Input Port in <b>Fluids</b> mode for water. In <b>Gases</b> mode for oxygen, hydrogen chloride and sulfuric acid.', "Port d'entrée en mode <b>Fluides</b> pour l'eau. En mode <b>Gaz</b> pour l'oxygène, le chlorure d'hydrogène et l'acide sulfurique."]],
    [['Ingots out', 'Sortie des lingots'], ['Output Port with a pipe, hopper or chest against it.', 'Port de sortie avec un tuyau, un entonnoir ou un coffre contre lui.']],
    [['Port places', 'Place des ports'], ['Any port fits the back row of layers 1 and 2. At both ends of the middle row of layer 1, only an Output Port or an Input Port for items.', "Tout port va sur la rangée du fond des couches 1 et 2. Aux deux bouts de la rangée du milieu de la couche 1, seulement un Port de sortie ou un Port d'entrée pour les objets."]],
  ] },
  screen: { img: 'quantum_ore_refinery', alt: ['The Quantum Ore Refinery screen, running at x2', "L'écran de la Quantum Ore Refinery, formée, en attente de minerai"],
    // [x0, y0, x1, y1] on the 584 × 480 capture
    marks: [
      [[84, 48, 192, 156], ['<b>Level</b> now running and progress of the job.', '<b>Niveau</b> en cours et avancement du travail.']],
      [[196, 48, 466, 92], ['<b>Status</b> and energy used per tick.', '<b>Statut</b> et énergie consommée par tick.']],
      [[196, 96, 466, 142], ['<b>Level cap.</b> Click x1 to x5. An orange number lacks a resource.', '<b>Plafond de niveau.</b> Cliquez de x1 à x5. Un nombre orange manque d\'une ressource.']],
      [[196, 150, 466, 172], ['<b>Run anyways</b> and the lowest level it may fall to.', '<b>Tourner quand même</b> et le niveau le plus bas où se replier.']],
      [[129, 187, 455, 230], ['<b>Ore slots.</b> One stack is refined at a time.', '<b>Emplacements de minerai.</b> Une pile est raffinée à la fois.']],
      [[72, 242, 289, 290], ['<b>Buffers.</b> Click to see the tanks and the chain.', '<b>Réservoirs.</b> Cliquez pour voir les stocks et la chaîne.']],
      [[295, 242, 512, 290], ['<b>Output.</b> Where the ingots go.', '<b>Sortie.</b> Où partent les lingots.']],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>Not formed.</b> The screen names the first wrong or missing block and its position.', "<b>Non formé.</b> L'écran nomme le premier bloc faux ou manquant et sa position."],
    ['<b>No output.</b> Add an Output Port, or choose a frequency on the Quantum Module.', '<b>Pas de sortie.</b> Ajoutez un Port de sortie, ou choisissez une fréquence sur le Module quantique.'],
    ['<b>Waiting for x5</b> or another level. Fill the tanks, click a lower level or tick Run anyways.', '<b>Attend le x5</b> ou un autre niveau. Remplissez les réservoirs, cliquez sur un niveau plus bas ou cochez Tourner quand même.'],
  ] },
  more: { folds: [
    [['Choosing the level', 'Choisir le niveau'], [
      '<p>Amounts for one iron ore. Other ores have their own ratios.</p><div class="tbl"><table><thead><tr><th>Level</th><th>Ingots</th><th>Taken from the tanks</th></tr></thead><tbody><tr><td>x1</td><td>1</td><td>nothing</td></tr><tr><td>x2</td><td>2</td><td>nothing</td></tr><tr><td>x3</td><td>3</td><td>200 mB oxygen</td></tr><tr><td>x4</td><td>4</td><td>200 mB hydrogen chloride, 800 mB oxygen</td></tr><tr><td>x5</td><td>5</td><td>200 mB sulfuric acid, 5,000 mB water, 1,000 mB hydrogen chloride, 1,000 mB oxygen</td></tr></tbody></table></div><p>Click a level to set the cap, x5 by default. With <b>Run anyways</b> on, the machine takes the best level the tanks cover, up to the cap. The <b>down to</b> setting is its floor, x2 by default, unless the cap is lower.</p><p>Chemicals are taken only when the job ends. If they cover part of the stack, the rest waits in its slot.</p><p><b>No recipe here:</b> pick another level or tick Run anyways.</p><div class="me-qor-calc not-content"></div>',
      "<p>Quantités pour un minerai de fer. Les autres minerais ont leurs propres rapports.</p><div class=\"tbl\"><table><thead><tr><th>Niveau</th><th>Lingots</th><th>Pris dans les réservoirs</th></tr></thead><tbody><tr><td>x1</td><td>1</td><td>rien</td></tr><tr><td>x2</td><td>2</td><td>rien</td></tr><tr><td>x3</td><td>3</td><td>200 mB d'oxygène</td></tr><tr><td>x4</td><td>4</td><td>200 mB de chlorure d'hydrogène, 800 mB d'oxygène</td></tr><tr><td>x5</td><td>5</td><td>200 mB d'acide sulfurique, 5 000 mB d'eau, 1 000 mB de chlorure d'hydrogène, 1 000 mB d'oxygène</td></tr></tbody></table></div><p>Cliquez sur un niveau pour fixer le plafond, x5 par défaut. Avec <b>Tourner quand même</b>, la machine prend le meilleur niveau couvert par les réservoirs, jusqu'au plafond. Le sélecteur à côté fixe son niveau le plus bas, x2 par défaut, sauf si le plafond est plus bas.</p><p>Les produits chimiques ne sont pris qu'à la fin du travail. S'ils couvrent une partie de la pile, le reste attend dans son emplacement.</p><p><b>Pas de recette ici</b> : changez de niveau ou cochez Tourner quand même.</p><div class=\"me-qor-calc not-content\"></div>",
    ]],
    [['Accelerators and tanks', 'Accélérateurs et réservoirs'], [
      '<div class="tbl"><table><thead><tr><th>Accelerators</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody><tr><td>Ticks at x5</td><td>200</td><td>123</td><td>75</td><td>46</td><td>28</td><td>17</td><td>11</td><td>7</td><td>4</td></tr></tbody></table></div><p>x4 takes three quarters of the x5 time, x3 half and x2 a quarter.</p><div class="tbl"><table><thead><tr><th>Stock</th><th>Capacity</th><th>Needed from</th></tr></thead><tbody><tr><td>Water</td><td>3,000,000 mB</td><td>x5</td></tr><tr><td>Hydrogen chloride</td><td>600,000 mB</td><td>x4</td></tr><tr><td>Oxygen</td><td>600,000 mB</td><td>x3</td></tr><tr><td>Sulfuric acid</td><td>120,000 mB</td><td>x5</td></tr></tbody></table></div>',
      '<div class="tbl"><table><thead><tr><th>Accélérateurs</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead><tbody><tr><td>Ticks à x5</td><td>200</td><td>123</td><td>75</td><td>46</td><td>28</td><td>17</td><td>11</td><td>7</td><td>4</td></tr></tbody></table></div><p>Le x4 prend les trois quarts du temps du x5, le x3 la moitié et le x2 un quart.</p><div class="tbl"><table><thead><tr><th>Stock</th><th>Capacité</th><th>Demandé dès</th></tr></thead><tbody><tr><td>Eau</td><td>3 000 000 mB</td><td>x5</td></tr><tr><td>Chlorure d\'hydrogène</td><td>600 000 mB</td><td>x4</td></tr><tr><td>Oxygène</td><td>600 000 mB</td><td>x3</td></tr><tr><td>Acide sulfurique</td><td>120 000 mB</td><td>x5</td></tr></tbody></table></div>',
    ]],
    [['Layers, ports and free cells', 'Couches, ports et cases libres'], [
      '<p>The Quantum Ore Refinery Controller sits on the bottom front row, second from the left. The structure stands behind it and to its right, never mirrored.</p><p>You need at least five Input Ports, at least one Energy Port and at most one Output Port.</p><p>Free cells inside the box take air, Ore Refinery Glass or casing only. Free cells on an outer face take any block. An accelerator place takes an accelerator or a casing.</p><p>A port or block used by one refinery cannot serve a second one.</p>',
      "<p>Le Contrôleur de la Quantum Ore Refinery est sur la rangée avant du bas, deuxième en partant de la gauche. La structure se dresse derrière lui et à sa droite, jamais en miroir.</p><p>Il faut au moins cinq Ports d'entrée, au moins un Port d'énergie et au plus un Port de sortie.</p><p>Les cases libres à l'intérieur de la boîte prennent de l'air, de la Vitre de raffinerie de minerai ou de la carcasse, rien d'autre. Sur une face extérieure, elles prennent n'importe quel bloc. Une place d'accélérateur prend un accélérateur ou une carcasse.</p><p>Un port ou un bloc utilisé par une raffinerie ne peut pas en servir une seconde.</p>",
    ]],
    [['The Quantum Module', 'Le Module quantique'], [
      '<p>The optional Ore Refinery Quantum Module goes in place of the Output Port, or directly above it. It sends ingots from a 64-stack buffer to a frequency.</p><p>On the <b>Output</b> screen, set <b>Send products to</b> <b>Quantum</b> or <b>QIO</b>, then choose a frequency. A Quantum frequency holds one item type at a time. <b>Local</b> uses the Output Port and keeps your frequencies.</p><p>If the destination is full or missing, ingots wait and nothing is lost. With an Output Port too, the overflow leaves through it.</p>',
      "<p>Le Module quantique de raffinerie de minerai, facultatif, se met à la place du Port de sortie ou juste au-dessus. Il envoie les lingots d'un tampon de 64 piles vers une fréquence.</p><p>Sur l'écran <b>Sortie</b>, réglez <b>Envoyer les produits vers</b> sur <b>Quantum</b> ou <b>QIO</b>, puis choisissez une fréquence. Une fréquence Quantum ne contient qu'un type d'objet à la fois. <b>Local</b> utilise le Port de sortie et garde vos fréquences.</p><p>Si la destination est pleine ou absente, les lingots attendent et rien n'est perdu. S'il y a aussi un Port de sortie, le surplus sort par lui.</p>",
    ]],
    [['Breaking it and chunks', 'La casser et les chunks'], [
      '<p>Break the controller with a tool: ore, products, tanks, energy and the current job stay in the item. The Quantum Module frequency is lost.</p><p>The refinery loads no chunk. It waits while part of it is unloaded.</p>',
      "<p>Cassez le contrôleur avec un outil : le minerai, les produits, les réservoirs, l'énergie et le travail en cours restent dans l'objet. La fréquence du Module quantique est perdue.</p><p>La raffinerie ne charge aucun chunk. Elle attend tant qu'une partie d'elle n'est pas chargée.</p>",
    ]],
  ] },
  config: [
    ['usage.enrichmentChamber', '50 J/t', ["Mekanism's key. Sets the energy cost of an ore recipe.", "Clé de Mekanism. Fixe le coût en énergie d'une recette de minerai."]],
    ['storage.enrichmentChamber', 'Mekanism', ["Mekanism's key. The controller stores at least this much.", 'Clé de Mekanism. Le contrôleur stocke au moins cette quantité.']],
  ],
};
