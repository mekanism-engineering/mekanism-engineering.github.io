// Radioactive Quantum Entangloporter page, short version. Every text is [English, French].
export default {
  lead: ['Moves radioactive chemicals between distant blocks, at 10 mB per tick for each receiver.', 'Déplace les produits chimiques radioactifs entre des blocs éloignés, à 10 mB par tick pour chaque récepteur.'],
  facts: [
    [['Carries', 'Transporte'], ['Radioactive chemicals only, such as Spent Nuclear Waste', 'Uniquement les produits chimiques radioactifs, comme les déchets nucléaires usés']],
    [['Buffer', 'Tampon'], ['64,000 mB, one chemical at a time', '64 000 mB, un seul produit chimique à la fois']],
    [['Energy', 'Énergie'], ['Reserve of 400,000 RF. A transfer costs 40 RF per mB at each end.', "Réserve de 400 000 RF. Un transfert coûte 40 RF par mB à chaque extrémité."]],
    [['Upgrades', 'Mises à niveau'], ['Energy', 'Énergie']],
  ],
  steps: { h: ['Get it running', 'Le mettre en marche'], li: [
    ['<b>Place</b> one block where the waste is, and one where it must go.', '<b>Posez</b> un bloc près des déchets, et un autre là où ils doivent aller.'],
    ['<b>Choose</b> the same radioactive frequency on both, from the frequency tab.', "<b>Choisissez</b> la même fréquence radioactive sur les deux, depuis l'onglet de fréquence."],
    ['<b>Set</b> a chemical face to input on the sender, and to output on the receiver.', "<b>Réglez</b> une face de produits chimiques en entrée sur l'émetteur, et en sortie sur le récepteur."],
    ['<b>Bring energy</b> to both blocks.', "<b>Amenez l'énergie</b> aux deux blocs."],
    ['<b>Pipe</b> the waste into the input face.', "<b>Amenez les déchets</b> par tube dans la face d'entrée."],
  ] },
  ports: { h: ['Where to connect it', 'Où le brancher'], rows: [
    [['Waste in', 'Entrée des déchets'], ['A chemical face set to input.', 'Une face de produits chimiques réglée en entrée.']],
    [['Waste out', 'Sortie des déchets'], ['A chemical face set to output.', 'Une face de produits chimiques réglée en sortie.']],
    [['Energy', 'Énergie'], ['Any face, unless you change the settings.', 'Toutes les faces, tant que vous ne changez pas ce réglage.']],
  ] },
  screen: { img: 'radioactive_quantum_entangloporter', alt: ['The Radioactive Quantum Entangloporter screen, holding Spent Nuclear Waste, before a frequency is chosen', "L'écran du Quantum Entangloporter radioactif, avec des déchets nucléaires usés, avant le choix d'une fréquence"],
    // [x0, y0, x1, y1] on the 504 × 480 capture
    marks: [
      [[68, 124, 436, 288], ['<b>Tank.</b> The chemical held, and its amount.', '<b>Réservoir.</b> Le produit chimique contenu, et sa quantité.']],
      [[68, 32, 246, 116], ['<b>Energy</b> reserve.', '<b>Énergie</b> en réserve.']],
      [[258, 32, 436, 116], ['<b>Frequency</b> in use. Red means none is chosen.', "<b>Fréquence</b> utilisée. En rouge, aucune n'est choisie."]],
      [[2, 14, 52, 118], ['<b>Faces.</b> Set input and output here.', '<b>Faces.</b> Réglez ici les entrées et les sorties.']],
      [[2, 126, 52, 176], ['<b>Frequency tab.</b> Opens the radioactive frequency window.', '<b>Onglet fréquence.</b> Ouvre la fenêtre des fréquences radioactives.']],
      [[452, 14, 502, 62], ['<b>Upgrades.</b> Put Energy Upgrades here.', '<b>Mises à niveau.</b> Placez ici les Mises à niveau énergétiques.']],
    ] },
  probs: { h: ['If it stops', "S'il s'arrête"], li: [
    ['<b>Nothing moves.</b> Give both blocks energy. One needs an input face, another an output face.', "<b>Rien ne bouge.</b> Alimentez les deux blocs. L'un doit avoir une face d'entrée, un autre une face de sortie."],
    ['<b>Cannot break it.</b> It still holds a chemical. Empty it through an output face. There is no dump button.', "<b>Impossible à casser.</b> Il contient encore un produit chimique. Videz-le par une face de sortie. Aucun bouton ne permet de le vider."],
  ] },
  more: { folds: [
    [['Radioactive frequencies', 'Fréquences radioactives'], ["<p>They are separate from Mekanism's frequencies. Each one is Public, Trusted or Private. A player can own 64 of them.</p><p>A Private one only works on a block its owner owns. Deleting a frequency loses no gas: each block keeps its buffer.</p>", '<p>Elles sont séparées des fréquences de Mekanism. Chacune est publique, de confiance ou privée. Un joueur peut en posséder 64.</p><p>Une fréquence privée ne fonctionne que sur un bloc de son propriétaire. Supprimer une fréquence ne fait perdre aucun gaz : chaque bloc garde son tampon.</p>']],
    [['Energy Upgrades', 'Mises à niveau énergétiques'], ["<p>With 8 of them, at Mekanism's default settings, the reserve holds 4,000,000 RF. The price drops to 4 RF per mB.</p><p>Breaking the block loses the energy in its reserve and its upgrades. Take the upgrades out first.</p>", '<p>Avec 8 mises à niveau, aux réglages par défaut de Mekanism, la réserve contient 4 000 000 RF. Le prix tombe à 4 RF par mB.</p><p>Casser le bloc fait perdre l\'énergie de sa réserve et ses mises à niveau. Retirez-les d\'abord.</p>']],
    [['Worlds from 1.1.1', 'Mondes venus de la 1.1.1'], ['<p>Gas that is not radioactive is deleted from the block when the world loads. Old radioactive stock stays. Empty it through an output face.</p>', '<p>Le gaz non radioactif contenu dans le bloc est supprimé au chargement du monde. L\'ancien stock radioactif reste. Videz-le par une face de sortie.</p>']],
  ] },
};
