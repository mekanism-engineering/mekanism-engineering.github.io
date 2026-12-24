<!-- source: 02948826f0536b9ec1ac158ddcfd22f6a33cd05f -->
# Règles pour toutes les machines

Les règles qui s'appliquent à toutes les machines de Mekanism: Engineering, pas seulement à l'une d'elles.

## Configuration des faces

Chaque machine du mod dispose de la configuration des faces de Mekanism (clic droit avec le Configurateur, ou ouvrir l'écran de la machine), **sauf** neuf :

- le **Quantum Digital Miner** et la **Large Petrogenic Synthesizer**, qui ont des ports fixes, comme le Mineur digital de Mekanism ;
- la **Quantum Ore Refinery**, dont les portes sont les blocs de port de sa structure (sept sur le plan) (accroupi + clic droit sur un Port d'entrée avec un Configurateur le fait passer entre objets, fluides et gaz ; un simple clic droit affiche son mode) ;
- le **Contrôleur de réseau quantique**, un écran en lecture seule sans aucun port (la Tablette de réseau quantique est un objet) ;
- les **[Time Overclockers](Time-Overclocker.md)** (tous les paliers), dont les six faces sont les faces de leur écran : on active ou on coupe chacune depuis cet écran ;
- le **[Quantum Digital Time Overclocker](Quantum-Digital-Time-Overclocker.md)** (1.4.0), qui agit sur toute une zone autour de lui ;
- le **[Quantum Chargepad](Quantum-Chargepad.md)**, dont l'énergie n'entre que par l'arrière et par-dessous, faces fixes.
- l'**[Antiproton Catalysis Chamber](Antiproton-Catalysis-Chamber.md)** et le **[Large Artificial Solar Neutron Activator](Large-Artificial-Solar-Neutron-Activator.md)** (2.0), dont les connexions sont les blocs de port de leur structure.

L'[Alloy Forge](Alloy-Forge.md) et la [Circuit Forge](Circuit-Forge.md), avec leurs usines, disposent de la configuration des faces de Mekanism pour les objets et l'énergie ; leur face jaune (Extra) est celle qui prend les objets des réservoirs, et la face violette (Entrée / Sortie, 1.4.0) les alimente et les vide par un seul tuyau.

Sur la Large Fluid Pump et la Quantum Digital Pump, le Configurateur agit aussi sur les **blocs extérieurs de la structure** : cliquer sur l'un d'eux revient à cliquer sur la machine elle-même. Les ports de la Large Fluid Pump sont fixes depuis la 2.0 : un clic ne fait qu'échanger son entrée et sa sortie de fluide.

## Installer des améliorations

Installer une amélioration Mekanism (vitesse, énergie, filtre, ancrage, etc.) en faisant un **clic droit accroupi** sur la machine, l'amélioration en main : le même geste que pour les machines de Mekanism. Cela fonctionne sur n'importe quel bloc de la machine, y compris les blocs extérieurs d'un multibloc.

Les Time Overclockers (tous les paliers, et le Quantum Digital Time Overclocker) n'acceptent aucune amélioration. Certains objets s'installent autrement et ne passent **pas** par l'onglet Améliorations : le Stabilisateur de source (Large Fluid Pump) se pose avec le même clic droit accroupi, mais dans son propre emplacement dédié plutôt que dans la liste générale des améliorations. Voir la page de chaque machine pour les détails.

## Sécurité et fréquences

Les machines qui ont un propriétaire (la plupart des machines du mod) utilisent **le système de sécurité de Mekanism** : Publique, Confiance ou Privé, réglé depuis l'écran de la machine ou depuis le Bureau de sécurité de Mekanism. Les Récepteurs d'énergie quantique, le Quantum Chargepad, le Quantum Digital Miner, la Quantum Digital Pump et le Quantum Digital Time Overclocker (1.4.0), le Contrôleur de réseau quantique et le module Quantum de la Quantum Ore Refinery utilisent **les fréquences de l'Entangloporteur quantique (Inventaire) de Mekanism** : la même liste de fréquences et la même visibilité Publique/Confiance/Privé qu'un Entangloporteur ordinaire. Le Quantum Entangloporter radioactif a **ses propres fréquences radioactives**, avec les mêmes règles Publique/Confiance/Privé (voir sa page).

## Les machines cassées gardent leurs données

Casser une machine à la pioche (ou par un autre moyen de retrait approuvé) donne un objet qui garde ses données : le propriétaire, le réglage de sécurité, le mode de contrôle par redstone, la configuration des faces, l'énergie, les objets et les fluides stockés, et l'état propre à la machine (par exemple la face choisie d'un Récepteur d'énergie quantique, ou le coffre d'un Contrôleur d'améliorations de précision) reviennent tous avec lui. Le reposer restaure cet état. **Les produits radioactifs ne restent pas dans l'objet** : vider d'abord la machine.

**Les fréquences font exception.** Un Récepteur d'énergie quantique, un Quantum Chargepad, une Quantum Digital Pump, un Quantum Digital Time Overclocker ou un Contrôleur de la Quantum Ore Refinery ne garde jamais sa fréquence dans l'objet : il faut la choisir de nouveau sur son écran après l'avoir posé. Un Quantum Digital Miner ne garde ses fréquences et ses liens que si c'est son **propriétaire** qui le casse. Ainsi, personne ne peut ramasser le bloc d'un autre joueur et utiliser son réseau privé.

## Pas de chargement de chunks

Aucune machine ne charge de chunks par elle-même. Deux actions le font un court instant : le déplacement d'un Quantum Digital Miner et un saut du Quantum Portable Teleporter. Le Quantum Digital Companion, le Contrôleur d'améliorations de précision, le Contrôleur de réseau quantique et la Tablette de réseau quantique ne lisent que des chunks déjà chargés, et l'indiquent quand l'un d'eux ne l'est pas. La Quantum Ore Refinery ne charge jamais de chunk pour vérifier sa structure. Les machines qui acceptent la **Mise à niveau d'ancrage** de Mekanism (le Quantum Digital Miner, la Large Fluid Pump et la Large Petrogenic Synthesizer) ne gardent des chunks chargés que lorsqu'une telle amélioration y est installée, exactement comme les machines de Mekanism.

## Le Guide Book

Chaque joueur le reçoit à sa première connexion (un serveur peut couper ce cadeau). Ses 16 chapitres sont en anglais et en français. Un livre perdu se refabrique avec un Livre et un Alliage infusé, n'importe où dans la grille.

## Voir aussi

[Configuration](Configuration.md) pour chaque réglage du serveur, et la [FAQ](FAQ.md) pour les questions courantes.
