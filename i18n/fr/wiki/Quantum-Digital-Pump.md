<!-- source: 206dad8a0a9af9356ea234bfbb4a9fc213507061 -->
# Quantum Digital Pump

> La Large Fluid Pump devenue cousine du Digital Miner : on règle une zone autour d'elle, on choisit quoi prendre
> avec des filtres, on appuie sur Démarrer, et toutes les sources du cube coulent dans un seul réservoir partagé. Rayon
> jusqu'à 128, stock de 1 000 seaux, énergie et sortie par fréquences quantiques.

| | |
|---|---|
| Type | Machine |
| Taille | Emprise de 3 × 3, 2,5 blocs de haut (celle du Quantum Digital Miner, avec une tourelle sur le toit) : bloc principal + 26 blocs de délimitation sur trois couches |
| Énergie | Consommation de base de 32 000 J (`quantum_digital_pump.energyUsage`), 16 000 000 J de stockage (`quantum_digital_pump.energyStorage`). L'énergie se paie à chaque tick de travail, en proportion de ce que la pompe prend |
| Améliorations | Vitesse, Énergie et Étouffement |
| Configuration des faces | Oui : l'énergie et le fluide se règlent face par face dans l'écran de configuration des côtés. Par défaut l'énergie entre par les deux côtés et par le dessous, et le fluide sort à l'arrière (voir [Automatisation](#automatisation)) |

## Ce qu'elle fait

La Quantum Digital Pump aspire dans son propre réservoir toutes les sources de fluide d'un cube autour d'elle. Là où une
Large Fluid Pump travaille un bloc d'eau ou de lave à la fois, cette machine reçoit une zone une seule fois, puis la
vide entièrement, source après source, sans tuyau ni tube.

- **Zone** : un cube autour de la machine, rayon de 10 par défaut et jusqu'à 128 blocs (`quantum_digital_pump.maxRadius`,
  la limite du Quantum Digital Miner). Min Y et Max Y coupent la zone par le bas et par le haut.
- **Démarre à l'arrêt** : une pompe neuve ne fait rien tant qu'on n'appuie pas sur **Démarrer**. Le rayon et les niveaux ne
  se changent que pendant l'arrêt.
- **Filtres** : filtres de fluide, de tag et de mod, avec un interrupteur Inverse, une fenêtre de recherche et des
  listes de filtres enregistrables (voir [L'interface](#linterface)).
- **Un seul stock partagé** : jusqu'à 1 000 seaux pour 8 fluides différents au plus dans un réservoir. Elle ne donne
  qu'un fluide à la fois, le premier pompé ; on en choisit un autre dans l'onglet « Fluides stockés : choisir la
  sortie ». Le stock et les réglages suivent l'objet quand on casse la machine.
- **Pas de source de retour tant qu'elle est démarrée** : une source prise ne revient pas, même dans un océan. Une fois
  la pompe arrêtée, réinitialisée ou retirée, l'eau peut remplir la zone de nouveau. La pompe ne fabrique pas d'eau.
- **Zone vide** : quand il ne reste rien à prendre, l'écran l'indique et la pompe regarde de nouveau toutes les
  30 secondes.
- **La lave coûte plus cher** : pomper de la lave coûte 12 fois l'énergie de l'eau (`quantum_digital_pump.lavaEnergyFactor`).
- **Améliorations de Vitesse et d'Énergie acceptées**, et d'Étouffement pour le bruit. Pas d'amélioration de Filtre,
  d'Ancrage ni de Stabilisateur de source.
- **Chargement de chunks** : elle ne charge jamais de chunk d'elle-même.

Sa face avant porte un écran vivant dans le style du Quantum Digital Miner : un état (`RECHERCHE`, `POMPAGE` avec un
pourcentage, une `ALERTE` ambre, `PAUSE`), le nombre de sources restantes, le fluide, le rayon et le débit, et une
barre qui prend la couleur du fluide.

## Fabrication

```
UTU
QPQ
ETE
```

- **U** (×2) : Circuit de contrôle ultime
- **T** : Noyau de téléportation
- **Q** (×2) : Entangloporteur quantique
- **P** : Large Fluid Pump
- **E** (×2) : Pompe électrique

Ce n'est pas une recette ordinaire : la Large Fluid Pump transmet son fluide, son énergie et ses améliorations
compatibles à la nouvelle machine, et le contenu des deux Pompes électriques est rendu. Les réglages de la Large Fluid
Pump ne sont pas copiés : il faut régler de nouveau la nouvelle machine.

## Pour commencer

1. Posez la pompe, face avant (l'écran) tournée vers vous, et donnez-lui de l'énergie par un côté ou par le dessous, ou
   reliez sa carte Énergie à une fréquence Quantum.
2. Ouvrez-la. Appuyez sur **Configuration** et choisissez le **rayon** (10 par défaut), puis **Min Y** et **Max Y** si vous ne
   voulez qu'une tranche du cube. Chaque valeur se confirme avec son bouton de validation.
3. Ajoutez un filtre si vous ne voulez que certains fluides, ou laissez la liste vide pour tout prendre. Cliquez sur la
   liste avec un seau plein pour ajouter son fluide d'un clic.
4. Appuyez sur **Démarrer**. L'écran compte les sources restantes et la jauge du stock monte.
5. Récupérez le fluide à l'arrière, ou laissez la pompe le pousser dans un tuyau, un réservoir ou une fréquence Quantum.

Pour changer le rayon ou les niveaux plus tard, arrêtez d'abord la pompe.

## L'interface

![Interface de la Quantum Digital Pump](images/quantum_digital_pump-gui.png)

- **État** : l'état de la machine, « À pomper » (les sources en attente et l'avancée dans la zone) et « Sortie » (le
  fluide donné). Une pompe dont la zone est vide le dit au lieu de faire semblant de travailler.
- **Interrupteur Export** : allumé par défaut. Tant qu'il est allumé, la pompe pousse son réservoir par son port de sortie.
- **Stock** : « Stocké : n / 1 000 000 mB » au-dessus d'une barre qui a un segment par fluide stocké.
- **Boutons** : **Démarrer**, **Arrêt**, **Configuration** (rayon, Min Y, Max Y, filtres) et **Réinitialiser** (analyse de
  nouveau la zone).
- **Onglet Info** : ouvre la liste des fluides stockés, où l'on choisit celui à donner.
- **Carte Énergie** : puise dans la batterie de la pompe, ou dans une fréquence Quantum.
- **Carte Export** : **Local** pousse le stock par le port arrière. **Quantum** le verse dans une fréquence de Quantum
  Entangloporter qui lui est propre, un fluide à la fois.

### Filtres et listes de filtres enregistrées

Filtres de fluide, de tag et de mod, avec un interrupteur Inverse. La fenêtre de recherche trouve un fluide ou un tag par
son nom. Les listes de filtres s'enregistrent sous un nom et se rechargent sur une autre pompe.

## Automatisation

- **L'énergie** entre par les deux côtés et par le dessous.
- **Le fluide** sort à l'arrière, par le port bleu situé un bloc plus haut. Interrupteur Export allumé (par défaut), la
  pompe pousse son réservoir d'elle-même : un réservoir ou un tuyau sur ce port suffit.
- Rien n'entre ni ne sort par l'avant ni par le toit.
- La carte Export peut envoyer le stock vers une fréquence Quantum, et la carte Énergie peut y puiser du courant.

Le port bleu, les faces d'énergie et leurs couleurs se changent dans l'écran de configuration des côtés.

## Configuration

Configuration serveur, section `quantum_digital_pump` :

| Clé | Défaut | Rôle |
|---|---|---|
| `zoneRadius` | 10 | Rayon d'une pompe neuve |
| `maxRadius` | 128 | Plus grand rayon réglable par un joueur ; un monde qui a encore l'ancienne valeur par défaut de 32 passe à 128 une fois, à son premier démarrage |
| `scanBudget` | 512 | Positions examinées par tick pendant l'analyse de la zone |
| `emptyZoneRetryTicks` | 600 | Ticks (30 secondes) entre deux regards sur une zone vide |
| `lavaEnergyFactor` | 12 | Coût en énergie de la lave par rapport à l'eau |
| `energyUsage` | 32 000 J | Consommation de base sans amélioration |
| `energyStorage` | 16 000 000 J | Taille de la batterie de la pompe |

La taille du stock est `digitalPumpCapacity`, dans la section de la Large Fluid Pump : 1 000 000 mB par défaut,
1 000 au minimum.

## Conseils et dépannage

- **Elle ne démarre pas** : une pompe neuve est à l'arrêt. Appuyez sur Démarrer.
- **« Plus de sources dans la zone »** : la zone est vide ou les filtres ne laissent rien. Elle regarde de nouveau toutes
  les 30 secondes ; élargissez le rayon ou changez les filtres.
- **« Sortie bloquée »** : le réservoir est plein et rien ne prend le fluide à l'arrière. Videz-le, ou envoyez-le vers une
  fréquence Quantum.
- **Elle se vide plus vite qu'elle ne se remplit** : la lave coûte 12 fois l'énergie de l'eau. Ajoutez des améliorations
  d'Énergie ou puisez dans une fréquence Quantum.
- **L'océan n'est pas sans fin ici** : les sources prises ne reviennent pas tant qu'elle est démarrée, même dans un
  océan.
- À ne pas confondre avec la [Large Fluid Pump](Large-Fluid-Pump.md), la pompe de 3 × 3 × 3 à partir de
  laquelle celle-ci se fabrique.
