// The Laser boost page of the forges. Every text is [English, French].
export default {
  view: { kind: 'block', item: 'alloy_forge', focus: 'laser' },
  lead: ["Aim a Mekanism Laser at a forge's back and it works up to twice as fast, for no extra energy.", "Visez l'arrière d'une forge avec un Laser de Mekanism et elle travaille jusqu'à deux fois plus vite, sans énergie en plus."],
  facts: [
    [['Works on', 'Fonctionne sur'], ['<a href="@alloy-forge">Alloy Forge</a>, <a href="@circuit-forge">Circuit Forge</a> and their factories. Radiant and Exoversal Forges too, with their add-on.', '<a href="@alloy-forge">Alloy Forge</a>, <a href="@circuit-forge">Circuit Forge</a> et leurs usines. Aussi les Radiant et Exoversal Forges, avec leur add-on.']],
    [['One Laser', 'Un Laser'], ['+50% speed', '+50 % de vitesse']],
    [['Amplified beam', 'Faisceau amplifié'], ['+100% speed. Feed a Laser Amplifier with two Lasers or more.', '+100 % de vitesse. Alimentez un Amplificateur laser avec deux Lasers ou plus.']],
    [['Warm-up', 'Montée'], ['4 minutes without a break', '4 minutes sans coupure']],
  ],
  steps: { h: ['Use it', "L'utiliser"], li: [
    ['<b>Aim the beam</b> at the back face, the one with the round lens.', '<b>Visez la face arrière</b>, celle avec la lentille ronde.'],
    ['<b>Keep the beam on.</b> The boost climbs to its top in 4 minutes.', "<b>Laissez le faisceau allumé.</b> L'accélération atteint son maximum en 4 minutes."],
    ['Open the forge and <b>hover the red laser tab</b> to read the speed added.', "Ouvrez la forge et <b>survolez l'onglet laser rouge</b> pour lire la vitesse ajoutée."],
  ] },
  screen: { img: 'alloy_forge-laser', alt: ['The laser tab of the Alloy Forge, hovered, with no beam', "L'onglet laser de l'Alloy Forge survolé, sans faisceau"],
    marks: [
      [[417, 137, 439, 159], ['<b>Laser tab</b>, on the right side.', '<b>Onglet laser</b>, sur le côté droit.']],
      [[415, 161, 441, 244], ['<b>Gauge.</b> 8 notches of 12.5% each. One Laser stops at half.', '<b>Jauge.</b> 8 crans de 12,5 % chacun. Un seul Laser s\'arrête à la moitié.']],
      [[465, 141, 621, 196], ['<b>Tooltip.</b> The beam and the speed it adds now.', '<b>Infobulle.</b> Le faisceau et la vitesse qu\'il ajoute en ce moment.'], false, [465, 141, 693, 196]],
    ] },
  probs: { h: ['If the boost drops', "Si l'accélération retombe"], li: [
    ['<b>Any break</b> resets it to zero. An amplifier firing in timed bursts gives nothing.', "<b>Toute coupure</b> la remet à zéro. Un amplificateur qui tire par salves sur minuterie ne donne rien."],
    ['<b>Wrong face.</b> The other five faces absorb the beam, without damage or boost.', '<b>Mauvaise face.</b> Les cinq autres faces absorbent le faisceau, sans dégât ni accélération.'],
    ['<b>Weaker beam.</b> An amplified beam that falls to one Laser keeps at most +50%.', "<b>Faisceau plus faible.</b> Un faisceau amplifié qui retombe à la force d'un Laser garde au plus +50 %."],
    ['<b>After a reload.</b> The boost is saved, but the beam must return right after the chunk loads.', "<b>Après un rechargement.</b> L'accélération est sauvegardée, mais le faisceau doit revenir dès le chargement du chunk."],
  ] },
};
