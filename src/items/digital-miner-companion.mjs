// The Quantum Digital Companion page. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'quantum_digital_miner', focus: 'companion' },
  lead: ['Controls your <a href="@quantum-digital-miner">Quantum Digital Miner</a> or Digital Miner from any distance and any dimension.', 'Commande votre <a href="@quantum-digital-miner">Quantum Digital Miner</a> ou Mineur digital à toute distance et depuis toute dimension.'],
  carry: ['The charge of the Energy Tablet you put in passes to its battery.', "La charge de la Tablette d'énergie utilisée passe dans sa batterie."],
  facts: [
    [['Links to', 'Se lie à'], ['One Digital Miner, Quantum Digital Miner, <a href="@quantum-digital-pump">Quantum Digital Pump</a> or <a href="@quantum-digital-time-overclocker">Quantum Digital Time Overclocker</a>', 'Un Mineur digital, un Quantum Digital Miner, une <a href="@quantum-digital-pump">Quantum Digital Pump</a> ou un <a href="@quantum-digital-time-overclocker">Quantum Digital Time Overclocker</a>']],
    [['Range', 'Portée'], ['Unlimited, if the chunk is already loaded. It loads none.', "Illimitée, si le chunk est déjà chargé. Il n'en charge aucun."]],
    [['Battery', 'Batterie'], ['102,400,000 RF, charged at up to 400,000 RF/t in a Mekanism charger or energy cube', "102 400 000 RF, rechargée jusqu'à 400 000 RF/t dans un chargeur ou un cube d'énergie de Mekanism"]],
    [['Energy use', 'Énergie utilisée'], ['Only to relocate a Quantum Digital Miner: 32,000,000 RF', 'Seulement pour relocaliser un Quantum Digital Miner : 32 000 000 RF']],
  ],
  steps: { h: ['Use it', "L'utiliser"], li: [
    ['<b>Shift + right-click</b> a placed machine to link it. A new link replaces the old one.', '<b>Maj + clic droit</b> sur une machine posée pour la lier. Une nouvelle liaison remplace l\'ancienne.'],
    ['<b>Right-click</b> anywhere to open its screen.', '<b>Clic droit</b> n\'importe où pour ouvrir son écran.'],
    ['Press <b>Pull</b> to copy the miner\'s filters, then <b>Scan</b> to count the blocks they would mine.', 'Cliquez sur <b>Pull</b> pour copier les filtres du mineur, puis sur <b>Scanner</b> pour compter les blocs visés.'],
    ['To change filters, stop and reset the miner, edit them, then press <b>Push</b>.', 'Pour changer les filtres, arrêtez et réinitialisez le mineur, modifiez-les, puis cliquez sur <b>Push</b>.'],
    ['Press <b>Start</b>.', 'Cliquez sur <b>Démarrer</b>.'],
  ] },
  screen: { img: 'digital_miner_companion', alt: ['The Quantum Digital Companion screen, linked to a miner', "L'écran du Quantum Digital Companion, lié à un mineur"],
    // [x0, y0, x1, y1] on the 932 × 444 capture
    marks: [
      [[586, 8, 806, 37], ['<b>Link.</b> Where the machine is, or why it is offline.', '<b>Liaison.</b> Où est la machine, ou pourquoi elle est hors ligne.']],
      [[68, 44, 344, 424], ['<b>Scan.</b> Blocks found around the miner. It never starts it.', "<b>Scanner.</b> Les blocs trouvés autour du mineur. Il ne le démarre pas."]],
      [[368, 110, 614, 378], ['<b>Machine</b> linked, its progress and state.', '<b>Machine</b> liée, sa progression et son état.']],
      [[367, 387, 617, 429], ['<b>Start, Stop, Reset, Relocate.</b>', '<b>Démarrer, Arrêt, Réinitialiser, Relocaliser.</b>']],
      [[642, 44, 916, 336], ['<b>Draft filters.</b> Enable, disable or remove them.', '<b>Filtres du brouillon.</b> Activez, désactivez ou retirez-les.']],
      [[692, 383, 906, 419], ['<b>Pull</b> reads the miner. <b>Push</b> writes to it.', '<b>Pull</b> lit le mineur. <b>Push</b> y écrit.']],
      [[2, 45, 52, 151], ['<b>Configuration</b> and <b>Machine</b> tabs.', 'Onglets <b>Configuration</b> et <b>Machine</b>.'], true],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Offline.</b> The header says why: chunk not loaded or access denied by Mekanism security.', "<b>Hors ligne.</b> L'en-tête dit pourquoi : chunk non chargé ou accès refusé par la sécurité de Mekanism."],
    ['<b>Unlinked.</b> The machine was broken or replaced. Link it again.', '<b>Non lié.</b> La machine a été cassée ou remplacée. Liez-la de nouveau.'],
    ['<b>Push refused.</b> Reset the miner first. A pump or a Time Overclocker only has to be stopped.', "<b>Envoi refusé.</b> Réinitialisez d'abord le mineur. Une pompe ou un Time Overclocker doit seulement être à l'arrêt."],
    ['<b>No Relocate.</b> It needs a Quantum Digital Miner with 0 blocks left and a charged battery.', '<b>Pas de Relocaliser.</b> Il faut un Quantum Digital Miner à 0 bloc restant et une batterie chargée.'],
  ] },
  more: { folds: [
    [['Relocating a finished miner', 'Relocaliser un mineur qui a fini'], [
      '<p>A finished Quantum Digital Miner can move to another place in its dimension, even over a part already mined with <b>Manual</b>. <b>Automatic</b> draws one of up to 8 free zones. <b>Manual</b> places it in front of you, at the height of your feet. You can turn it before confirming.</p><p><b>Plain blocks in its way are destroyed, not dropped.</b> A chest, a machine or lava there makes the place refused. A free 5 × 5 stone platform appears under it.</p><p><b>No valid neighbouring zone:</b> try again later or lower <code>gap</code>.</p>',
      "<p>Un Quantum Digital Miner qui a fini peut changer de place dans sa dimension, même sur une partie déjà minée avec <b>Manuel</b>. <b>Automatique</b> en tire une parmi 8 zones libres au plus. <b>Manuel</b> le place devant vous, à la hauteur de vos pieds. Vous pouvez le tourner avant de confirmer.</p><p><b>Les blocs ordinaires sur son chemin sont détruits, pas lâchés.</b> Un coffre, une machine ou de la lave font refuser l'endroit. Une plateforme de pierre de 5 × 5 apparaît gratuitement sous lui.</p><p><b>Aucune zone voisine valide :</b> réessayez plus tard ou baissez <code>gap</code>.</p>",
    ]],
    [['With a pump or a Time Overclocker', 'Avec une pompe ou un Time Overclocker'], [
      '<p>The <b>Configuration</b> tab sets the radius and the lowest and highest levels of the zone. On a pump, it also sets Inverse and where the fluid is exported.</p><p>Stop the machine, then press <b>Push</b>.</p>',
      "<p>L'onglet <b>Configuration</b> règle le rayon et les niveaux le plus bas et le plus haut de la zone. Sur une pompe, il règle aussi Inverse et la destination du fluide.</p><p>Arrêtez la machine, puis cliquez sur <b>Push</b>.</p>",
    ]],
    [['Filters from the world', 'Filtres pris dans le monde'], [
      '<p>Shift + right-click any other block to <b>Add a filter</b>: that block or one of its tags.</p><p>If the machine changed since your last Pull, Push asks for a second click before overwriting.</p><p>A Scan that meets unloaded chunks is marked partial.</p>',
      '<p>Maj + clic droit sur un autre bloc pour <b>Ajouter un filtre</b> : ce bloc ou l\'un de ses tags.</p><p>Si la machine a changé depuis le dernier Pull, Push demande un second clic avant d\'écraser.</p><p>Un scan qui rencontre des chunks non chargés est signalé partiel.</p>',
    ]],
    [['Light colours', 'Couleurs du voyant'], [
      [['Light', 'State'], ['Grey', 'Offline or unlinked'], ['Red', 'Not ready'], ['Blinking amber', 'Working'], ['Dim amber', 'Paused'], ['Green', 'Finished']],
      [['Voyant', 'État'], ['Gris', 'Hors ligne ou non lié'], ['Rouge', 'Non prêt'], ['Orangé clignotant', 'Au travail'], ['Orangé atténué', 'En pause'], ['Vert', 'Terminé']],
    ]],
  ] },
  config: [
    ['energyCapacity', '256,000,000 J', ['Energy its battery stores', 'Énergie stockée par sa batterie']],
    ['chargeRate', '1,000,000 J', ['Energy it accepts per tick', 'Énergie acceptée par tick']],
    ['energyCost', '80,000,000 J', ['Energy for one relocation', 'Énergie pour une relocalisation']],
    ['gap', '2', ['Blocks left between two zones', 'Blocs laissés entre deux zones']],
    ['estimateMaxBlocks', '4,000,000', ['Largest volume a Scan accepts', "Plus grand volume qu'un scan accepte"]],
  ],
};
