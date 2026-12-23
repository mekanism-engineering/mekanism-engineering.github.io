// Supraquantum Annihilator page, short version. Every text is [English, French].
const fig = (alt, cap) => `<figure><img src="/img/sword_effect.webp" alt="${alt}" loading="lazy"><figcaption>${cap}</figcaption></figure>`;

export default {
  view: { html: [
    fig('The Antimatter Singularity thrown by the sword', 'Hold right-click to charge the Singularity, release to throw it.'),
    fig("La Singularité d'antimatière lancée par l'épée", 'Maintenez le clic droit pour charger la Singularité, relâchez pour la lancer.'),
  ] },
  lead: ['A sword whose charged hit deals the most damage the game allows, and which throws an Antimatter Singularity.', "Une épée dont le coup chargé inflige le plus de dégâts que le jeu permet, et qui lance une Singularité d'antimatière."],
  facts: [
    [['Battery', 'Batterie'], ['100,000,000 RF, or 100 charged hits of 1,000,000 RF', '100 000 000 RF, soit 100 coups chargés de 1 000 000 RF']],
    [['Empty battery', 'Batterie vide'], ['Below 1,000,000 RF, it only deals 8 damage.', "Sous 1 000 000 RF, elle n'inflige que 8 de dégâts."]],
    [['Fuel tank', 'Réservoir'], ['10,000 mB of Antimatter by default', "10 000 mB d'Antimatière par défaut"]],
    [['Sword', 'Épée'], ['Unbreakable, cannot be enchanted', 'Incassable, non enchantable']],
  ],
  steps: { h: ['Use it', "L'utiliser"], li: [
    ['<b>Charge the battery</b>, for example in the energy slot of an Energy Cube.', "<b>Chargez la batterie</b>, par exemple dans l'emplacement d'énergie d'un Cube d'énergie."],
    ['<b>Fill the tank</b>, for example in the item slot of a Chemical Tank holding Antimatter.', "<b>Remplissez le réservoir</b>, par exemple dans l'emplacement d'objet d'un Réservoir chimique d'Antimatière."],
    ['<b>Hit</b> with the sword in your main hand. Each charged hit costs 1,000,000 RF.', "<b>Frappez</b>, l'épée dans la main principale. Chaque coup chargé coûte 1 000 000 RF."],
    ['<b>Hold right-click</b> up to 3 seconds. The ring on the ground shows the reach.', "<b>Maintenez le clic droit</b> jusqu'à 3 secondes. L'anneau au sol montre la portée."],
    ['<b>Release</b> to throw. Within 8 blocks it goes straight to the point you aim at. Farther, it falls as it flies.', "<b>Relâchez</b> pour lancer. À moins de 8 blocs, elle va droit au point visé. Plus loin, elle retombe en volant."],
  ] },
  probs: { h: ['If it does not work', 'Si elle ne marche pas'], li: [
    ['<b>A hit does not kill.</b> Charge the battery. Shields, armour, a Totem of Undying and Creative mode still protect.', "<b>Un coup ne tue pas.</b> Rechargez la batterie. Bouclier, armure, Totem d'immortalité et mode Créatif protègent encore."],
    ['<b>Right-click does nothing.</b> Check the fuel and the cooldown. Throwing is forbidden in Adventure mode.', '<b>Le clic droit ne fait rien.</b> Vérifiez le carburant et la recharge. Le lancer est impossible en mode Aventure.'],
    ['<b>Wrong fuel in the tank.</b> Nothing can empty it. The server must set that fuel again to use it up.', "<b>Mauvais carburant dans le réservoir.</b> Rien ne peut le vider. Le serveur doit remettre ce carburant pour l'utiliser."],
    ['<b>It only deals 8 damage, even charged.</b> The server has banned the sword. Its tooltip says so.', "<b>Elle n'inflige que 8 de dégâts, même chargée.</b> Le serveur a interdit l'épée. Son infobulle l'indique."],
    ['<b>Other players take no damage.</b> The server forbids PvP or protects the area.', '<b>Les autres joueurs ne prennent rien.</b> Le serveur interdit le PvP ou protège la zone.'],
  ] },
  more: { folds: [
    [['What the Singularity does', 'Ce que fait la Singularité'], ['<p>It pulls every living thing in reach for 2 seconds, then implodes and kills them. Drops and experience fall at the centre.</p><p>Thrown level, it lands about 50 blocks away. It opens on the first block or living thing it touches, or after 30 seconds. If it falls out of the world, it is lost.</p><p>It spares you, your mount and pets, spectators, armor stands, Creative players, players you may not hurt and protected areas. It also spares invulnerable creatures. It leaves blocks and items alone.</p><p>It has no effect if you log off, die or change dimension, or if its chunk is not loaded.</p>', "<p>Elle attire tous les êtres vivants à sa portée pendant 2 secondes, puis implose et les tue. Butins et expérience tombent au centre.</p><p>Lancée à l'horizontale, elle retombe à environ 50 blocs. Elle s'ouvre sur le premier bloc ou être vivant touché, ou après 30 secondes. Si elle tombe hors du monde, elle est perdue.</p><p>Elle vous épargne, ainsi que votre monture, vos animaux, les spectateurs, les supports d'armure, les joueurs en Créatif, ceux que vous ne pouvez pas blesser et les zones protégées. Elle épargne aussi les créatures invulnérables. Elle ne touche ni aux blocs ni aux objets.</p><p>Elle reste sans effet si vous vous déconnectez, mourez ou changez de dimension, ou si son chunk n'est pas chargé.</p>"]],
    [['Charge, reach and cooldown', 'Charge, portée et recharge'], [
      [['Charge', 'Antimatter', 'Reach', 'Cooldown'], ['Short click', '100 mB', '8 blocks', '10 seconds'], ['3 seconds held', '1,000 mB', '16 blocks', '30 seconds']],
      [['Charge', 'Antimatière', 'Portée', 'Recharge'], ['Clic court', '100 mB', '8 blocs', '10 secondes'], ['3 secondes maintenu', '1 000 mB', '16 blocs', '30 secondes']],
    ]],
    [['Other fuels', 'Autres carburants'], ['<p>A server can use Polonium or DT Fuel: 2,000 to 20,000 mB per throw, 200,000 mB tank. DT Fuel needs Mekanism: Generators.</p>', '<p>Un serveur peut choisir le Polonium ou le Carburant D-T : 2 000 à 20 000 mB par lancer, réservoir de 200 000 mB. Le Carburant D-T demande Mekanism: Generators.</p>']],
  ] },
  config: [
    ['singularityFuel', 'ANTIMATTER', ['Fuel of the Singularity: ANTIMATTER, POLONIUM or DT_FUEL', 'Carburant de la Singularité : ANTIMATTER, POLONIUM ou DT_FUEL']],
    ['singularityFallDistance', '50', ['Blocks a Singularity thrown level flies before it lands, 10 to 100', "Blocs parcourus par une Singularité lancée à l'horizontale avant de retomber, de 10 à 100"]],
    ['annihilatorEnabled', 'true', ['false bans the sword and its recipes', "false interdit l'épée et ses recettes"]],
    ['annihilatorHitCost', '1,000,000', ['RF per charged hit, 0 to 100,000,000', 'RF par coup chargé, de 0 à 100 000 000']],
    ['annihilatorHitDamage', '0', ['Damage of a charged hit, up to 1,000,000. 0 means no limit', "Dégâts d'un coup chargé, jusqu'à 1 000 000. 0 : sans limite"]],
    ['singularityEnabled', 'true', ['false bans the Singularity only', 'false interdit seulement la Singularité']],
    ['singularityDamage', '0', ['Damage of the implosion, up to 1,000,000. 0 means no limit', "Dégâts de l'implosion, jusqu'à 1 000 000. 0 : sans limite"]],
    ['singularityRadius', '8', ['Reach of a short click in blocks, 1 to 16. A full charge doubles it', "Portée d'un clic court en blocs, de 1 à 16. La charge complète la double"]],
    ['singularityAntimatterCost', '100', ['mB of Antimatter for a short click, 1 to 10,000', "mB d'antimatière pour un clic court, de 1 à 10 000"]],
    ['singularityAntimatterMaxCost', '1,000', ['mB of Antimatter for a full charge, 1 to 10,000', "mB d'antimatière pour la charge complète, de 1 à 10 000"]],
  ],
};
