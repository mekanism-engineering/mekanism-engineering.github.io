// Supraquantum Cables page, short version. Every text is [English, French].
const five = [['universal', 'Universal Cable'], ['mechanical_pipe', 'Mechanical Pipe'], ['pressurized_tube', 'Pressurized Tube'], ['logistical_transporter', 'Logistical Transporter'], ['thermodynamic_conductor', 'Thermodynamic Conductor']];
const html = `<ul class="five">${five.map(([x, n]) => `<li><img src="/img/cable_${x}.gif" width="290" height="180" alt="" loading="lazy"><span>Supraquantum ${n}</span></li>`).join('')}</ul>`;

export default {
  view: { html: [html, html] },
  lead: ['A cable, pipe, tube, transporter and heat conductor one tier above Ultimate.', "Câble, tuyau, tube, transporteur et conducteur de chaleur, un palier au-dessus de l'Ultimate."],
  facts: [
    [['Size', 'Taille'], ['1 block each', '1 bloc chacun']],
    [['Networks', 'Réseaux'], ['They connect to Mekanism transmitters of the same kind.', 'Ils se raccordent aux transmetteurs de Mekanism du même genre.']],
    [['Limits', 'Limites'], ['The tooltip says Nearly Infinite.', "L'infobulle dit Presque infini."]],
    [['Craft', 'Fabrication'], ['Only in the <a href="@supraquantum-compressor">Supraquantum Compressor</a>, not in a crafting table.', "Uniquement dans le <a href=\"@supraquantum-compressor\">Supraquantum Compressor</a>, pas à l'établi."]],
  ],
  more: { folds: [
    [['Limits of each one', 'Limites de chacun'], [
      [['Transmitter', 'Limit'], ['Universal Cable', '8,796,093,022,207 J of energy (about 3.5 trillion RF), buffer and flow'], ['Pressurized Tube', '8,796,093,022,207 chemicals, buffer and flow'], ['Mechanical Pipe', '2,147,483,647 mB of fluid, buffer and flow'], ['Thermodynamic Conductor', 'Over four times as fast as Ultimate on long lines, no loss to the air'], ['Logistical Transporter', 'Instant; 8 item types per pull, 4,096 items per tick']],
      [['Transmetteur', 'Limite'], ['Universal Cable', 'Énergie : 8 796 093 022 207 J (environ 3 500 milliards de RF), tampon et débit'], ['Pressurized Tube', 'Produits chimiques : 8 796 093 022 207, tampon et débit'], ['Mechanical Pipe', 'Fluides : 2 147 483 647 mB, tampon et débit'], ['Thermodynamic Conductor', "Plus de quatre fois plus rapide que l'Ultimate sur les longues lignes, aucune perte dans l'air"], ['Logistical Transporter', "Instantané ; 8 types d'objets par prélèvement, 4 096 objets par tick"]],
    ]],
    [['Instant item delivery', 'Livraison instantanée'], ['<p>The item teleports to its destination in the same tick. Colours and sorters work as with Mekanism.</p><p>A refused item goes back to its chest, then into the network. It drops in the world only if both refuse.</p>', "<p>L'objet se téléporte à destination dans le même tick. Les couleurs et les trieurs fonctionnent comme chez Mekanism.</p><p>Un objet refusé retourne à son coffre, puis dans le réseau. Il tombe dans le monde seulement si les deux refusent.</p>"]],
    [['Breaking a piece', 'Casser un morceau'], ['<p>A cable, a pipe or a tube does not break when that would erase what its line holds. A message says how much. Let a machine or a tank take it first, or sneak and break the piece to lose it. When the loss is no more than one Ultimate piece holds, it breaks as usual.</p>', "<p>Un câble, un tuyau ou un tube ne se casse pas quand cela effacerait ce que contient sa ligne. Un message dit combien. Laissez d'abord une machine ou un réservoir le prendre, ou accroupissez-vous et cassez le morceau pour le perdre. Quand la perte ne dépasse pas ce que contient un morceau Ultimate, il se casse normalement.</p>"]],
    [['Heat', 'Chaleur'], ["<p>The conductor mixes with Mekanism's conductors of any tier. It can carry the heat of the <a href=\"@artificial-solar-neutron-activator\">Artificial Solar Neutron Activator</a>.</p>", "<p>Le conducteur se mélange aux conducteurs de Mekanism de tous les paliers. Il peut porter la chaleur de l'<a href=\"@artificial-solar-neutron-activator\">Artificial Solar Neutron Activator</a>.</p>"]],
  ] },
};
