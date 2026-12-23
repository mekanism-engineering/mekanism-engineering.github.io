// Quantum Chargepad page, short version. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'quantum_chargepad' },
  lead: ['Step on it and every energy item you carry charges at once, up to 102,400,000 RF per tick.', "Montez dessus : tous vos objets à énergie se rechargent en même temps, jusqu'à 102 400 000 RF par tick."],
  carry: ['The energy stored in the Chargepad and the Energy Cube you use goes into it.', "L'énergie stockée dans la Plaque de rechargement et le Cube d'énergie utilisés passe dans la nouvelle plaque."],
  facts: [
    [['Size', 'Taille'], ['1 block, a flat plate', '1 bloc, une plaque plate']],
    [['Energy', 'Énergie'], ['Stores 400,000,000 RF', 'Réserve de 400 000 000 RF']],
    [['Charges', 'Recharge'], ['Armour, hands, inventory and Curios slots, plus Robits', 'Armure, mains, inventaire et emplacements Curios, plus les Robits']],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Get it running', 'La mettre en marche'], li: [
    ['<b>Place it.</b>', '<b>Posez-la.</b>'],
    ['<b>Local mode</b> (default): bring energy to the back or from below.', "<b>Mode Local</b> (par défaut) : amenez l'énergie par l'arrière ou par-dessous."],
    ['<b>Quantum mode</b> instead: right-click it, press <b>Quantum</b> and click a frequency.', '<b>Mode Quantum</b> au choix : faites un clic droit, appuyez sur <b>Quantum</b> et cliquez sur une fréquence.'],
    ['<b>Walk onto it.</b> It lights up while it charges.', "<b>Montez dessus.</b> Elle s'allume pendant la recharge."],
  ] },
  ports: { h: ['Where to connect it', 'Où la brancher'], rows: [
    [['Energy', 'Énergie'], ['Back and bottom faces, in Local mode only. In Quantum mode no face takes energy.', "Faces arrière et dessous, en mode Locale seulement. En mode Quantique, aucune face ne prend d'énergie."]],
  ] },
  screen: { img: 'quantum_chargepad', alt: ['The Quantum Chargepad screen in Quantum mode', "L'écran du Quantum Chargepad en mode Quantique"],
    // [x0, y0, x1, y1] on the 552 × 456 capture
    marks: [
      [[73, 47, 88, 258], ['<b>Reserve</b> of the pad.', '<b>Réserve</b> de la plaque.'], true],
      [[224, 48, 260, 84], ['<b>Item slot.</b> The pad empties an energy item into its reserve.', '<b>Emplacement.</b> La plaque vide dans sa réserve un objet à énergie.']],
      [[281, 47, 479, 74], ['<b>Local</b> or <b>Quantum</b> mode.', 'Mode <b>Locale</b> ou <b>Quantique</b>.']],
      [[281, 80, 479, 194], ['<b>Frequencies.</b> Search, filter and click one to link it.', '<b>Fréquences.</b> Cherchez, filtrez et cliquez pour en lier une.']],
      [[281, 198, 479, 220], ['<b>New frequency.</b>', '<b>Nouvelle fréquence.</b>']],
      [[281, 223, 479, 262], ['<b>Available.</b> Energy held by the linked frequency.', '<b>Disponible.</b> Énergie que contient la fréquence liée.']],
      [[501, 69, 551, 119], ['<b>Security.</b> Who may change the mode and frequency.', '<b>Sécurité.</b> Qui peut changer le mode et la fréquence.']],
    ] },
  probs: { h: ['If it stops', "Si elle s'arrête"], li: [
    ['<b>Nothing charges in Quantum mode.</b> Select a frequency and check that <b>Available</b> shows energy.', "<b>Rien ne se recharge en mode Quantique.</b> Choisissez une fréquence et vérifiez que <b>Disponible</b> affiche de l'énergie."],
    ['<b>Charging is slow.</b> The pad is only as fast as its supply. Each item also keeps its own charge rate.', '<b>La recharge est lente.</b> La plaque ne va pas plus vite que son alimentation. Chaque objet garde aussi son propre débit.'],
    ['<b>A stored item does not charge.</b> Take it out of the backpack or shulker box.', '<b>Un objet rangé ne se recharge pas.</b> Sortez-le du sac à dos ou de la boîte de Shulker.'],
  ] },
  more: { folds: [
    [['Who gets charged first', 'Qui est rechargé en premier'], ['<p>Several players can stand on it, each with their own transfer rate. It charges anyone, whatever its security.</p><p>When energy runs short: armour, off hand, selected slot, hot bar, inventory, then Curios.</p>', "<p>Plusieurs joueurs peuvent s'y tenir, chacun avec son propre débit. Elle recharge tout le monde, quelle que soit sa sécurité.</p><p>Quand l'énergie manque : armure, main secondaire, emplacement sélectionné, barre d'accès rapide, inventaire, puis Curios.</p>"]],
    [['Frequencies you can use', 'Fréquences utilisables'], ['<p>A Public frequency, your own Private ones, or a Trusted one while its owner trusts you. The pad loads no chunk.</p>', '<p>Une fréquence publique, vos fréquences privées, ou une fréquence de confiance tant que son propriétaire vous fait confiance. La plaque ne charge aucun chunk.</p>']],
    [['Breaking and moving it', 'La casser et la déplacer'], ['<p>Mine it with a pickaxe. It keeps its owner, security, mode and stored energy.</p><p>It <b>loses its frequency</b>: link it again. The item in its slot drops on the ground.</p>', "<p>Minez-la à la pioche. Elle garde son propriétaire, sa sécurité, son mode et son énergie.</p><p>Elle <b>perd sa fréquence</b> : liez-la de nouveau. L'objet de son emplacement tombe par terre.</p>"]],
  ] },
  config: [
    ['energyStorage', '1,000,000,000', ['Joules the pad stores', 'Joules que la plaque stocke']],
    ['transferRate', '256,000,000', ['Joules per tick given to each player', 'Joules par tick donnés à chaque joueur']],
  ],
};
