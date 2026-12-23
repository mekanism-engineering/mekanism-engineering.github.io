// The items of the wiki: family, picture, one line, crafts (keys of public/data/recipes.json), words for the search.
// Their names come from the wiki pages' titles; the texts of their pages are in src/items/<slug>.mjs.
const R = 'Road to Supraquantum', Q = 'Quantum machines and tools', M = 'Mekanism-style machines', T = 'Supraquantum cables', S = 'Supraquantum Annihilator';
export const FAMS = [
  { key: 'or', name: R, scene: 'road' }, { key: 'blue', name: Q, scene: 'machines' }, { key: 'grey', name: M, scene: 'mekanism' },
];
const it = (fam, slug, img, line, recipes, more = {}) => ({ fam, slug, img, line, recipes, ...more });
const tiers = (s, extra = []) => [...extra, ...['basic', 'advanced', 'elite', 'ultimate'].map(t => `${t}_${s}`)];
export const ITEMS = [
  it('or', 'artificial-solar-neutron-activator', 'sq_artificial_sun.png', 'A Solar Neutron Activator that needs no sky. A Laser fired into its roof charges it.', ['artificial_solar_neutron_activator'], { alias: 'ASNA artificial sun soleil artificiel polonium plasma', nick: 'Artificial Solar Neutron Activator' }),
  it('or', 'spallation-transmuter', 'sq_spallation_transmuter.png', 'Turns Spent Nuclear Waste into Minor Actinides.', ['spallation_transmuter'], { alias: 'waste déchets actinides' }),
  it('or', 'antiproton-catalysis-chamber', 'sq_antiproton_catalysis_chamber.png', 'A 3 × 3 × 3 multiblock. It makes the Catalyzed Actinide Core, which goes into the sword.', ['antiproton_catalysis_chamber_casing', 'catalysis_gas_port', 'catalysis_energy_port', 'catalysis_core_output_port', 'penning_trap_cell', 'radiation_stabilizer'], { alias: 'ACC core coeur antimatter multiblock multibloc' }),
  it('or', 'large-artificial-solar-neutron-activator', 'sq_large_artificial_sun.png', 'A 3 × 3 × 3 multiblock. It turns Polonium into Polonium Plasma six times as fast as the ASNA.', ['large_artificial_solar_neutron_activator_casing', 'large_artificial_solar_neutron_activator_laser_receiver', 'large_artificial_solar_neutron_activator_gas_port', 'large_artificial_solar_neutron_activator_heat_port'], { alias: 'large ASNA grand soleil multiblock multibloc', nick: 'Large Artificial Solar Neutron Activator' }),
  it('or', 'supraquantum-compressor', 'sq_supraquantum_compressor.png', 'Presses Polonium Plasma into Ultimate transmitters to turn them Supraquantum.', ['supraquantum_compressor'], { alias: 'compresseur' }),
  it('or', 'supraquantum-transmitters', 'cable_universal.gif', 'The Compressor turns an Ultimate transmitter into a Supraquantum one, in 10 seconds and 1,000 mB of Polonium Plasma. In game, their capacity reads Nearly Infinite.', [], { alias: 'cable câble pipe tuyau tube transporter conductor universal mechanical pressurized logistical thermodynamic', scene: 'transmitters' }),
  it('or', 'supraquantum-annihilator', 'sword.gif', 'A sword with a battery and no durability. A hit with 1,000,000 RF stored takes that energy and deals huge damage.', ['unstable_supraquantum_annihilator'], { alias: 'sword épée weapon arme antimatter singularity', scene: 'new', game: 'Annihilateur supraquantique' }),
  it('blue', 'quantum-ore-refinery', 'b_ore_refinery_controller.png', 'Mekanism’s whole ore-processing chain in one multiblock.', ['controller', 'casing', 'glass', 'girder', 'pillar', 'conveyor', 'accelerator', 'input_port', 'output_port', 'energy_port', 'module_enrichment', 'module_purification', 'module_injection', 'module_dissolution', 'module_washing', 'module_crystallization', 'module_smelting', 'module_quantum', 'tank_water', 'tank_oxygen', 'tank_hydrogen_chloride', 'tank_sulfuric_acid'].map(x => `ore_refinery_${x}`), { alias: 'QOR raffinerie minerai multiblock multibloc' }),
  it('blue', 'quantum-digital-miner', 'b_quantum_digital_miner.png', 'The Digital Miner at endgame scale: radius up to 128, eight times the speed.', ['quantum_digital_miner'], { alias: 'QDM mineur digital mining minage foreuse drill quarry range radius portée rayon' }),
  it('blue', 'quantum-digital-pump', 'b_quantum_digital_pump.png', 'Takes every fluid source of a zone into one shared tank.', ['quantum_digital_pump'], { alias: 'QDP pompe fluid fluide range portée water eau lava lave' }),
  it('blue', 'quantum-digital-time-overclocker', 'b_quantum_digital_time_overclocker.png', 'Speeds up every machine, generator and plant in a zone.', ['quantum_digital_time_overclocker'], { alias: 'QDTO accélérer accelerator accélérateur temps speed vitesse range portée' }),
  it('blue', 'quantum-energy-receiver', 'b_ultimate_quantum_energy_receiver.png', 'Draws energy from a Quantum frequency into the machine it sits on.', tiers('quantum_energy_receiver'), { alias: 'wireless sans fil power énergie' }),
  it('blue', 'quantum-network-controller', 'm_quantum_network_controller.png', 'One overview of your quantum frequencies, buffers and equipment.', ['quantum_network_controller'], { alias: 'QNC réseau' }),
  it('blue', 'quantum-network-tablet', 'b_quantum_network_tablet.png', 'The Quantum Network Controller in your hand.', ['quantum_network_tablet'], { alias: 'tablette réseau' }),
  it('blue', 'radioactive-quantum-entangloporter', 'm_radioactive_quantum_entangloporter.png', 'Shielded quantum transport for radioactive chemicals.', ['radioactive_quantum_entangloporter'], { alias: 'waste déchets radiation' }),
  it('blue', 'quantum-chargepad', 'b_quantum_chargepad.png', 'Step on it and every energy item you carry charges at once.', ['quantum_chargepad'], { alias: 'charge recharge charger chargeur' }),
  it('blue', 'quantum-portable-teleporter', 'b_quantum_portable_teleporter.png', 'Jump to a Teleporter, to coordinates or to a random safe place.', ['quantum_portable_teleporter'], { alias: 'téléporteur random' }),
  it('grey', 'alloy-forge', 'b_alloy_forge.png', 'A stronger Metallurgic Infuser for alloys, in four factory sizes.', tiers('alloy_forge_factory', ['alloy_forge']), { alias: 'alliage factory usine' }),
  it('grey', 'circuit-forge', 'b_circuit_forge.png', 'Makes Mekanism’s four control circuits and keeps the alloys in reserve.', tiers('circuit_forge_factory', ['circuit_forge']), { alias: 'control circuit factory usine' }),
  it('grey', 'time-overclocker', 'b_basic_time_overclocker.png', 'Next to a machine or a crop, it works 16 to 1,024 times as fast.', [...tiers('time_overclocker'), 'supraquantum_time_overclocker'], { alias: 'accélérer accelerator accélérateur temps speed vitesse crop culture' }),
  it('grey', 'large-fluid-pump', 'b_large_fluid_pump.png', 'One 3 × 3 × 3 endgame pump instead of a hundred Electric Pumps.', ['large_fluid_pump', 'source_stabilizer_upgrade'], { alias: 'pompe fluid fluide water eau' }),
  it('grey', 'petrogenic-synthesis-plant', 'b_petrogenic_synthesis_plant.png', 'Eight production lines of rock side by side, placed in one go.', ['petrogenic_synthesis_plant'], { alias: 'plant stone roche cobblestone' }),
  it('grey', 'petrogenic-synthesizer', 'b_petrogenic_synthesizer.png', 'Makes stone, obsidian, basalt and the other rocks from water and lava.', ['petrogenic_synthesizer'], { alias: 'stone roche cobblestone obsidienne' }),
  it('grey', 'precision-logistical-distributor', 'b_precision_logistical_distributor.png', 'Splits items across its output sides in balanced or weighted shares.', ['precision_logistical_distributor'], { alias: 'PLD sorter splitter répartir' }),
  it('grey', 'precision-upgrade-controller', 'b_precision_upgrade_controller.png', 'Stocks Mekanism upgrades and fits them into every machine around it.', ['precision_upgrade_controller'], { alias: 'PUC améliorations' }),
  it('grey', 'precision-multiblock-constructor', 'b_precision_multiblock_constructor.png', 'Builds a Mekanism multiblock for you, layer by layer.', ['precision_multiblock_constructor'], { alias: 'PMC build construire reactor réacteur' }),
  it('grey', 'digital-miner-companion', 'b_digital_miner_surveyor.png', 'Start, pause and reset a Digital Miner from anywhere.', ['digital_miner_companion'], { alias: 'surveyor remote télécommande mineur' }),
];
// a page laid out like an item's, with no craft of its own
export const EXTRA = [it('grey', 'forge-laser-boost', 'b_alloy_forge.png', '', [])];
// pages with no item of their own: group, address, more words for the search
export const PAGES = [
  ['start', 'overview', 'install installer download télécharger java neoforge minecraft requirements dependencies dépendances about support bug'],
  ['start', 'machines', 'list liste all tout blocks blocs items objets'],
  ['start', 'getting-started', 'getting started premiers pas start commencer side configuration faces chunk loading security sécurité upgrades'],
  ['start', 'faq', 'help aide question problem problème license licence permission modpack'],
  ['guide', 'guides/first-ore-refinery'], ['guide', 'guides/remote-mining'], ['guide', 'guides/quantum-energy'], ['guide', 'guides/water-lava-rock'],
  ['ref', 'crafting', 'recipe recette craft id'], ['ref', 'forge-laser-boost'], ['ref', 'configuration', 'config settings options réglages server serveur client toml'],
  ['ref', 'jei-jade-wthit', 'recipe viewer recette mod compatibility compatibilité'], ['ref', 'in-game-texts', 'tooltip infobulle description'], ['ref', 'changelog', 'version update mise à jour patch notes'],
];
// what a machine makes, not a crafting table: input, fluid, machine, time, output
export const MACHINE = {
  'supraquantum-transmitters': ['universal_cable', 'mechanical_pipe', 'pressurized_tube', 'logistical_transporter', 'thermodynamic_conductor'].map(x => ({
    name: x, in: [{ show: `mekanism:ultimate_${x}` }], fluid: { en: '1,000 mB<br>Polonium Plasma', fr: '1 000 mB<br>Plasma de polonium' }, by: { slug: 'supraquantum-compressor', show: 'mekanismengineering:supraquantum_compressor' }, secs: 10, out: `mekanismengineering:supraquantum_${x}` })),
  'supraquantum-annihilator': [{ name: 'supraquantum_annihilator', in: [{ show: 'mekanismengineering:unstable_supraquantum_annihilator' }], inName: { en: 'Unstable Supraquantum Annihilator', fr: "Annihilateur supraquantique instable" }, fluid: { en: '3,000 mB<br>Antimatter', fr: "3 000 mB<br>d'antimatière" }, by: { name: { en: 'Antiprotonic Nucleosynthesizer', fr: 'Nucléosynthétiseur antiprotonique' } }, secs: 50, out: 'mekanismengineering:supraquantum_annihilator' }],
};
