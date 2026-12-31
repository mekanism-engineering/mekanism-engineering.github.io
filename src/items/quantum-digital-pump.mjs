export default {
  view: { kind: 'block', item: 'quantum_digital_pump' },
  lead: ['Takes every fluid source up to 128 blocks around it into one tank of 1,000 buckets.', "Aspire dans un réservoir de 1 000 seaux toutes les sources de fluide jusqu'à 128 blocs autour d'elle."],
  carry: ['The <a href="@large-fluid-pump">Large Fluid Pump</a> you put in hands over its fluid, energy and fitting upgrades. Its settings are not copied. The contents of the two Electric Pumps are returned.', 'La <a href="@large-fluid-pump">Large Fluid Pump</a> utilisée transmet son fluide, son énergie et ses mises à niveau compatibles. Ses réglages ne sont pas copiés. Le contenu des deux Pompes électriques est rendu.'],
  facts: [
    [['Size', 'Taille'], ['3 × 3 blocks on the ground, 2.5 blocks tall', '3 × 3 blocs au sol, 2,5 blocs de haut']],
    [['Tank', 'Réservoir'], ['Up to 8 different fluids share it', "Jusqu'à 8 fluides différents s'y partagent la place"]],
    [['Energy', 'Énergie'], ['12,800 RF/t, stores 6,400,000 RF (no upgrades). Lava costs 12 times more than water.', "12 800 RF/t, réserve de 6 400 000 RF (sans mise à niveau). La lave coûte 12 fois plus que l'eau."]],
    [['Upgrades', 'Mises à niveau'], ['Speed, Energy, Muffling', 'Vitesse, énergie, sourdine']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Place it</b> with the screen toward you.', "<b>Posez-la</b> avec l'écran tourné vers vous."],
    ['<b>Bring energy</b> to a side or underneath.', "<b>Amenez l'énergie</b> par un côté ou par le dessous."],
    ['Open <b>Config</b>. Set the radius, then Min Y and Max Y for a slice only. Confirm each value with its check button.', 'Ouvrez <b>Configuration</b>. Réglez le rayon, puis Min Y et Max Y pour une seule tranche. Validez chaque valeur avec son bouton.'],
    ['Add a filter to take only some fluids. With an empty list, it takes everything.', 'Ajoutez un filtre pour ne prendre que certains fluides. Avec une liste vide, elle prend tout.'],
    ['Press <b>Start</b>. A new pump does nothing before that.', 'Cliquez sur <b>Démarrer</b>. Une pompe neuve ne fait rien avant.'],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Fluid out', 'Sortie du fluide'], ['Blue port at the back, one block up. Put a tank or a pipe on it. With <b>Export</b> on, the pump pushes by itself.', "Port bleu à l'arrière, un bloc plus haut. Posez-y un réservoir ou un tuyau. Avec <b>Export</b> activé, la pompe pousse seule."]],
    [['Energy', 'Énergie'], ['The two sides and underneath.', 'Les deux côtés et le dessous.']],
  ] },
  screen: { img: 'quantum_digital_pump', alt: ['The Quantum Digital Pump screen, running', "L'écran de la Quantum Digital Pump, en marche"],
    marks: [
      [[66, 37, 350, 134], ['<b>State</b> of the pump and the fluid it gives out.', "<b>État</b> de la pompe et fluide qu'elle donne."]],
      [[66, 138, 350, 170], ['<b>Start</b> or <b>Pause, Config, Reset.</b> Reset stops the pump: press Start to scan the zone from the beginning.', '<b>Démarrer</b> ou <b>Pause, Configuration, Réinitialiser.</b> Réinitialiser arrête la pompe : cliquez sur Démarrer pour analyser la zone depuis le début.']],
      [[366, 38, 390, 122], ['<b>Energy</b> left in the pump.', '<b>Énergie</b> qui reste dans la pompe.'], true],
      [[66, 182, 394, 266], ['<b>Stored.</b> The tank, one segment for each fluid.', '<b>Stocké.</b> Le réservoir, avec un segment par fluide.']],
      [[412, 32, 636, 142], ['<b>Quantum link.</b> Power the pump and send its fluid through a frequency.', '<b>Liaison quantique.</b> Alimentez la pompe et envoyez son fluide par une fréquence.']],
      [[412, 332, 636, 448], ['<b>Pump zone.</b> Its radius and the sources left to pump.', '<b>Zone de pompage.</b> Son rayon et les sources à pomper.']],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>No sources left in the zone.</b> Widen the radius or change the filters. It looks again every 30 seconds.', '<b>Zone épuisée.</b> Élargissez le rayon ou changez les filtres. Elle regarde de nouveau toutes les 30 secondes.'],
    ['<b>Output blocked.</b> The tank is full. Connect the back port, or set Export to Quantum.', '<b>Sortie bloquée.</b> Le réservoir est plein. Branchez le port arrière, ou réglez Export sur Quantique.'],
    ['<b>Low on energy</b> with lava. Add Energy Upgrades, or set Energy to Quantum.', "<b>Manque d'énergie</b> avec la lave. Ajoutez des Mises à niveau énergétiques, ou réglez Énergie sur Quantique."],
  ] },
  more: { folds: [
    [['Sources stay gone while it is started', 'Pas de source de retour tant que la pompe est démarrée'], ['<p>While the pump is started, a source it took does not come back, even in an ocean. Once it is stopped, reset or removed, water can fill the zone again. This pump does not make water.</p>', "<p>Tant que la pompe est démarrée, une source prise ne revient pas, même dans un océan. Une fois la pompe arrêtée, réinitialisée ou retirée, l\'eau peut remplir la zone de nouveau. Cette pompe ne fabrique pas d'eau.</p>"]],
    [['Filters and settings', 'Filtres et réglages'], ['<p>Filter by fluid, tag or mod, with an Inverse switch. Click the list with a full bucket to add its fluid. Saved lists load on another pump.</p><p>Mekanism\'s Configuration Card copies the radius, the levels, the filters and Export to another pump, never the fluids.</p><p>Stop the pump before you change the radius or the levels, or paste them.</p><p>The pump takes at most 32 sources per tick, with a Time Overclocker too. Four Speed Upgrades reach that limit. The next ones cost no extra energy.</p>', '<p>Filtrez par fluide, tag ou mod, avec un interrupteur Inverse. Cliquez sur la liste avec un seau plein pour ajouter son fluide. Les listes enregistrées se chargent sur une autre pompe.</p><p>La Configuration Card de Mekanism copie le rayon, les niveaux, les filtres et Export vers une autre pompe, jamais les fluides.</p><p>Arrêtez la pompe avant de changer le rayon ou les niveaux, ou de les coller.</p><p>La pompe prend 32 sources au plus par tick, même avec un Time Overclocker. Quatre mises à niveau de la vitesse suffisent pour atteindre ce maximum. Les suivantes ne coûtent pas d\'énergie en plus.</p>']],
    [['Choosing the fluid given out', 'Choisir le fluide donné'], ['<p>It gives out one fluid at a time, the first one it pumped. Pick another in the tab "Fluids stored: choose the output".</p>', "<p>Elle donne un seul fluide à la fois, le premier pompé. Choisissez-en un autre dans l'onglet « Fluides stockés : choisir la sortie ».</p>"]],
    [['Breaking it and chunks', 'La casser et les chunks'], ['<p>Break it: the stored fluid and the settings stay in the item. It never loads chunks by itself.</p>', "<p>Cassez-la : le fluide stocké et les réglages restent dans l'objet. Elle ne charge jamais de chunk d'elle-même.</p>"]],
  ] },
  config: [
    ['zoneRadius', '10', ['Radius of a new pump', "Rayon d'une pompe neuve"]],
    ['maxRadius', '128', ['Largest radius', 'Rayon le plus grand']],
    ['lavaEnergyFactor', '12', ['Energy cost of lava compared with water', "Coût de la lave par rapport à l'eau"]],
    ['digitalPumpCapacity', '1,000,000', ['Tank size in mB, in the Large Fluid Pump section', 'Taille du réservoir en mB, dans la section de la Large Fluid Pump']],
  ],
};
