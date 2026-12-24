// Precision Logistical Distributor page, short version. Every text is [English, French]; every fact comes from the current wiki page.
export default {
  view: { kind: 'block', item: 'precision_logistical_distributor' },
  lead: ['Shares incoming items between its output faces, in equal or weighted parts that stay exact over time.', 'Répartit les objets reçus entre ses faces de sortie, en parts égales ou pondérées, exactes dans la durée.'],
  facts: [
    [['Size', 'Taille'], ['1 block', '1 bloc']],
    [['Buffer', 'Tampon'], ['9 slots, up to 576 items', "9 emplacements, jusqu'à 576 objets"]],
    [['Speed', 'Vitesse'], ['One cycle every 40 ticks (2 s), 4 ticks with 8 Speed Upgrades', 'Un cycle tous les 40 ticks (2 s), 4 ticks avec 8 Mises à niveau de la vitesse']],
    [['Energy', 'Énergie'], ['None', 'Aucune']],
    [['Upgrades', 'Mises à niveau'], ['Speed, up to 8', "Vitesse, jusqu'à 8"]],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place it</b> with its back to the item source.', "<b>Posez-le</b> avec l'arrière du côté de l'arrivée des objets."],
    ['<b>Put</b> the chests or machines to feed on its left and right.', '<b>Placez</b> à sa gauche et à sa droite les coffres ou les machines à alimenter.'],
    ['Right-click it and choose <b>Balanced</b> or <b>Weighted</b>.', 'Faites un clic droit et choisissez <b>Équilibré</b> ou <b>Pondéré</b>.'],
    ['In Weighted mode, press <b>Configure distribution</b>. Pick an output face and set its share with − and +.', 'En mode Pondéré, cliquez sur <b>Configurer la répartition</b>. Choisissez une face de sortie et réglez sa part avec − et +.'],
    ['<b>Send items</b> into the back. It distributes them by itself.', "<b>Envoyez des objets</b> par l'arrière. La distribution démarre toute seule."],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Items in', 'Entrée des objets'], ['Back face. Push items in with a transporter or a hopper. It never pulls from a chest itself.', "Face arrière. Amenez les objets avec un transporteur ou un Entonnoir. Il ne tire jamais lui-même d'un coffre."]],
    [['Items out', 'Sortie des objets'], ['Left and right faces.', 'Faces gauche et droite.']],
    [['Other faces', 'Autres faces'], ["The front has no role at first. Change any face in Mekanism's side configuration tab.", "L'avant n'a aucun rôle au départ. Changez chaque face dans l'onglet de configuration des faces de Mekanism."]],
  ] },
  screen: { img: 'precision_logistical_distributor', alt: ['The Precision Logistical Distributor screen, buffer empty', "L'écran du Precision Logistical Distributor, tampon vide"],
    // [x0, y0, x1, y1] on the 504 × 444 capture
    marks: [
      [[2, 14, 50, 62], ['<b>Side configuration.</b> Set each face to Input, Output, Input/Output or none.', '<b>Configuration des faces.</b> Réglez chaque face sur Entrée, Sortie, Entrée / Sortie ou Aucun.']],
      [[68, 41, 315, 218], ['<b>Configure distribution.</b> Click the hologram to set each face and see its share.', "<b>Configurer la répartition.</b> Cliquez sur l'hologramme pour régler chaque face et voir sa part."]],
      [[327, 40, 437, 186], ['<b>Buffer.</b> Items wait here before they are sent out.', "<b>Tampon.</b> Les objets attendent ici avant d'être envoyés."]],
      [[327, 190, 437, 246], ['<b>Balanced or Weighted.</b> Equal parts, or the parts you set.', '<b>Équilibré ou Pondéré.</b> Parts égales, ou les parts que vous réglez.']],
      [[69, 225, 315, 246], ['<b>Wait for every output.</b> When lit, nothing moves until every output can take its whole share.', "<b>Attendre chaque sortie.</b> Allumé, rien ne bouge tant que chaque sortie ne peut pas prendre toute sa part."]],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Waits for every output.</b> One output cannot take its whole share. Make room, or turn the option off.', '<b>Attend chaque sortie.</b> Une sortie ne peut pas prendre toute sa part. Faites de la place, ou désactivez l\'option.'],
    ['<b>Buffer full.</b> The 9 slots are taken. Check that your outputs are connected and have room.', '<b>Tampon plein.</b> Les 9 emplacements sont pris. Vérifiez que les sorties sont branchées et ont de la place.'],
    ['<b>No output.</b> Give at least one face the Output role.', '<b>Aucune sortie.</b> Donnez le rôle Sortie à une face au moins.'],
    ['<b>Blocked.</b> No inventory touches an Output face, or none takes this item.', "<b>Bloqué.</b> Aucun inventaire ne touche une face Sortie, ou aucun n'accepte cet objet."],
    ['<b>Stopped by redstone.</b> Check the redstone signal and the redstone mode.', '<b>Arrêté par la redstone.</b> Vérifiez le signal de redstone et le mode redstone.'],
  ] },
  more: { folds: [
    [['How the shares work', 'Comment les parts sont calculées'], ['<p>Each weight goes from 1 to 99,999. Each kind of item keeps its own balance, for the 32 kinds sent last.</p><p>A full or missing output is skipped. It does not catch up later. A face an item came in through never gets it back.</p><p>With Wait for every output off, a refused share goes to the other outputs.</p>', "<p>Chaque poids va de 1 à 99 999. Chaque type d'objet garde son propre équilibre, pour les 32 derniers types envoyés.</p><p>Une sortie pleine ou absente est sautée. Elle ne rattrape pas ensuite. Un objet ne repart jamais par la face d'où il vient.</p><p>Sans Attendre chaque sortie, une part refusée va aux autres sorties.</p>"]],
    [['Breaking and moving it', 'Le casser et le déplacer'], ['<p>The dropped item keeps its inventory, faces, upgrades, mode, weights and balance.</p>', "<p>L'objet obtenu garde l'inventaire, les faces, les mises à niveau, le mode, les poids et l'équilibre.</p>"]],
  ] },
  config: [
    ['enabled', 'true', ['Turns the block on or off', 'Active ou désactive le bloc']],
    ['intervalTicks', '40', ['Ticks between two cycles, without upgrades', 'Ticks entre deux cycles, sans mise à niveau']],
  ],
};
