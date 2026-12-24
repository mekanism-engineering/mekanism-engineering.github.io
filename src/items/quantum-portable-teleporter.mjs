// Quantum Portable Teleporter page, short version. Every text is [English, French].
export default {
  lead: ['Jumps you to a Mekanism Teleporter, to coordinates or to a safe place up to 8,000 blocks away.', "Vous envoie vers un Téléporteur de Mekanism, vers des coordonnées ou vers un endroit sûr jusqu'à 8 000 blocs."],
  carry: ['The Portable Teleporter you put in keeps its stored energy and its frequency.', 'Le Téléporteur portable utilisé garde son énergie et sa fréquence.'],
  facts: [
    [['Battery', 'Batterie'], ['400,000,000 RF, charges at up to 2,000,000 RF/t', "400 000 000 RF, se recharge jusqu'à 2 000 000 RF/t"]],
    [['Cost per jump', 'Coût par saut'], ['Teleporter 1 %, coordinates 50 %, random 25 % of a full battery', 'Téléporteur 1 %, coordonnées 50 %, aléatoire 25 % de la batterie pleine']],
    [['Random jump', 'Saut aléatoire'], ['1,000 to 8,000 blocks, in your dimension', 'De 1 000 à 8 000 blocs, dans votre dimension']],
    [['Upgrades', 'Mises à niveau'], ['None', 'Aucune']],
  ],
  steps: { h: ['Use it', "L'utiliser"], li: [
    ['<b>Right-click</b> with it, in either hand.', "<b>Faites un clic droit</b>, dans l'une ou l'autre main."],
    ['<b>Charge it</b> in the slot beside the battery bar, or in a Mekanism charger.', "<b>Rechargez-le</b> dans l'emplacement à côté de la barre de batterie, ou dans un chargeur de Mekanism."],
    ['<b>Pick a tab.</b> On Teleporter, choose a ready frequency. On Coordinates, type X, Y, Z and press <b>Check</b>. On Random, set the farthest distance and press <b>Search</b>.', '<b>Choisissez un onglet.</b> Sur Teleporter, prenez une fréquence « prêt ». Sur Coordonnées, tapez X, Y, Z puis <b>Vérifier</b>. Sur Aléatoire, réglez la distance maximale puis cliquez sur <b>Chercher</b>.'],
    ['<b>Hold Teleport</b> for 2.5 seconds. Leaving the button cancels.', '<b>Maintenez Téléporter</b> pendant 2,5 secondes. Quitter le bouton annule.'],
  ] },
  screen: { img: 'quantum_portable_teleporter', alt: ['The Quantum Portable Teleporter screen on the Coordinates tab', "L'écran du Quantum Portable Teleporter sur l'onglet Coordonnées"],
    // [x0, y0, x1, y1] on the 960 × 504 capture
    marks: [
      [[182, 40, 662, 74], ['<b>Tabs.</b> The three ways to jump.', '<b>Onglets.</b> Les trois façons de sauter.']],
      [[184, 84, 548, 388], ['<b>Distance ring.</b> Direction and distance of the destination.', '<b>Anneau de distance.</b> Direction et distance de la destination.']],
      [[564, 84, 888, 296], ['<b>Destination.</b> Dimension and X, Y, Z. <b>Here</b> fills in your position, <b>Surface</b> aims for the highest ground.', '<b>Destination.</b> Dimension et X, Y, Z. <b>Ici</b> remplit votre position, <b>Surface</b> vise le sol le plus haut.']],
      [[182, 396, 504, 450], ['<b>Battery.</b> Its charge, and the cost of this jump in amber.', '<b>Batterie.</b> Sa charge, et le coût de ce saut en ambre.']],
      [[512, 398, 548, 434], ['<b>Charging slot.</b>', '<b>Emplacement de recharge.</b>']],
      [[184, 458, 547, 493], ['<b>Teleport.</b> Hover it to see why it is not ready.', "<b>Téléporter.</b> Survolez-le pour savoir pourquoi il n'est pas prêt."]],
      [[0, 74, 160, 216], ['<b>Last destination.</b> <b>Use again</b> puts it back without jumping.', '<b>Dernière destination.</b> <b>Reprendre</b> la remet en place sans sauter.']],
    ] },
  probs: { h: ['If it does not jump', 'S\'il ne saute pas'], li: [
    ['<b>A red line</b> replaces the cost and says why.', '<b>Une ligne rouge</b> remplace le coût et dit pourquoi.'],
    ['<b>Inactive.</b> No Teleporter on that frequency is loaded.', "<b>Inactif.</b> Aucun Téléporteur de cette fréquence n'est chargé."],
    ['<b>Destination expired.</b> It is held for 10 seconds by default. Check or search again.', "<b>Destination expirée.</b> Elle est réservée 10 secondes par défaut. Vérifiez ou cherchez à nouveau."],
    ['<b>Blocked dimension.</b> The server can forbid jumps into it and out of it.', "<b>Dimension bloquée.</b> Le serveur peut interdire les sauts vers elle et depuis elle."],
    ['<b>The destination is protected.</b> You cannot land where you may not build.', "<b>La destination est protégée.</b> On n'arrive pas là où l'on n'a pas le droit de construire."],
    ['<b>Server is checking other places.</b> Wait a moment and try again.', '<b>Le serveur vérifie d\'autres endroits.</b> Attendez un instant et réessayez.'],
  ] },
  more: { folds: [
    [['Checking and searching', 'Vérifier et chercher'], ['<p>They cost no energy. Only the jump does. Check shows the real arrival, which may move to the nearest safe spot.</p>', "<p>Vérifier et chercher ne coûtent aucune énergie. Seul le saut en coûte. La vérification montre l'arrivée réelle, parfois déplacée vers l'endroit sûr le plus proche.</p>"]],
    [['The radar', 'Le radar'], ['<p>You are at the centre and north is up. The rings stand at 10, 100 and 1,000 blocks. The screen takes the colour of the destination\'s dimension.</p>', "<p>Vous êtes au centre et le nord est en haut. Les cercles sont à 10, 100 et 1 000 blocs. L'écran prend la couleur de la dimension visée.</p>"]],
    [['New Teleporter frequency', 'Nouvelle fréquence de Téléporteur'], ["<p>The list shows existing frequencies only. Create one on a placed Teleporter or an ordinary Portable Teleporter.</p>", '<p>La liste ne montre que les fréquences existantes. Créez-en une sur un Téléporteur posé ou un Téléporteur portable ordinaire.</p>']],
    [['Security', 'Sécurité'], ['<p>Set it to Public, Trusted or Private in its Security tab. A Private one only works for its owner.</p>', "<p>Réglez-le sur Public, Confiance ou Privé dans son onglet de sécurité. Un exemplaire privé ne sert qu'à son propriétaire.</p>"]],
  ] },
  config: [
    ['costCoordinatesPercent', '50.0', ['Cost of a jump to coordinates, in percent', 'Coût d\'un saut vers des coordonnées, en pourcentage']],
    ['costRandomPercent', '25.0', ['Cost of a random jump, in percent', 'Coût d\'un saut aléatoire, en pourcentage']],
    ['randomMaxDistance', '8,000', ['Farthest random destination, in blocks', 'Destination aléatoire la plus lointaine, en blocs']],
    ['blockedDimensions', 'none', ['Dimensions it never jumps to or from', 'Dimensions vers ou depuis lesquelles il ne saute jamais']],
  ],
};
