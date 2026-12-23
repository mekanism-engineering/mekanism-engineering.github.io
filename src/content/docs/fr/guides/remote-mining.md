---
title: Miner à distance avec le Quantum Digital Miner
description: "Installer un Quantum Digital Miner, préparer ses filtres de n'importe où avec le Quantum Digital Companion, et le déplacer vers une nouvelle zone une fois terminé."
sidebar:
  order: 2
---

Le [Quantum Digital Miner](../../quantum-digital-miner/) est le successeur de fin de jeu du Mineur digital :
les mêmes filtres et réglages, un rayon jusqu'à 128 blocs et une vitesse de minage multipliée par huit (deux réglages
du serveur). Le [Quantum Digital Companion](../../digital-miner-companion/) est la télécommande qui l'accompagne.

## 1. Fabriquer et placer le mineur

1. Réunir les ingrédients ([recette](../../quantum-digital-miner/)). Un Mineur digital entre dans la recette :
   ses améliorations et ses objets stockés passent dans la nouvelle machine, ses filtres et ses réglages non.
2. Le placer et l'alimenter : par ses propres ports, ou par une fréquence quantique (étape 3).
3. Faire un clic droit dessus, puis cliquer sur **Configuration** : régler le rayon, la plage de Y, les filtres, le bloc de
   remplacement et Liste blanche ou Liste noire, avec les mêmes règles que le Mineur digital. Le Toucher de soie est une case de
   l'écran principal ; l'Éjection et le Tirage automatiques sont les choix **Éjecter vers** et **Tirer depuis** de
   l'écran principal. La fenêtre **Nouveau filtre** ajoute des
   filtres rapides de minerais, des listes de filtres enregistrées et, depuis la 1.4.0, une ligne **Chercher** parmi les
   blocs, les tags de blocs et les mods.

## 2. Récupérer ce qu'il mine

Les ports ont la disposition fixe du Mineur digital : entrée des objets par le dessus, sortie des objets par le centre
de la face arrière supérieure, énergie par le dessous (et aussi à gauche et à droite). Pour l'installation la plus
simple, placer un coffre directement contre le port arrière et régler **Éjecter vers** sur **Locale**
(Désactivé coupe l'éjection automatique).

## 3. Ou passer au quantique

Dans la colonne **Liaison quantique**, choisir chaque source séparément : l'**Énergie** en Locale ou depuis
une fréquence Quantique (partagée avec les Entangloporteurs quantiques), et **Tirer depuis** et **Éjecter vers** parmi
Désactivé, Locale, une fréquence Quantique ou QIO. Une fréquence
quantique contient un seul type d'objet et une seule réserve d'énergie à la fois. Cliquer ensuite sur **Démarrer**.

:::caution[Chargement des chunks]
Le mineur ne charge jamais de chunk de lui-même. Avec une **Mise à niveau d'ancrage**, il garde chargés son propre
chunk et le chunk qu'il mine, comme le Mineur digital. Sans elle, les chunks non chargés du rayon sont sautés et la recherche est signalée partielle.
:::

## 4. Le piloter de n'importe où

1. Faire Maj + clic droit sur le mineur avec le Companion pour le lier.
2. Faire un clic droit n'importe où pour ouvrir le Companion. Ajouter des filtres (Maj + clic droit sur des blocs
   dans le monde) ou récupérer ceux de la machine avec **Pull**, puis **Scanner** pour compter ce
   qu'ils mineraient actuellement. Un scan ne charge jamais de chunk et ne démarre jamais la machine.
3. Envoyer le brouillon à la machine avec **Push** (seulement quand elle est arrêtée et réinitialisée), ou utiliser
   **Démarrer / Arrêt / Réinitialiser** au centre de l'écran.

Le Companion fonctionne à n'importe quelle distance et dans n'importe quelle dimension, tant que le chunk du mineur est
déjà chargé et que la sécurité de Mekanism autorise l'accès. Son voyant indique l'état d'un coup d'œil : gris hors
ligne ou non lié, rouge non prêt, ambre clignotant en marche, ambre atténué en pause, vert terminé.

## 5. Passer à une nouvelle zone

Une fois sa zone entièrement minée, un Quantum Digital Miner peut se déplacer ailleurs :

- **Automatique** : tirée au hasard parmi jusqu'à 8 zones voisines qu'il n'a jamais minées.
- **Manuel** : placée devant le joueur, n'importe où dans la dimension du mineur, au-delà d'une marge de sécurité de 1 à
  8 blocs (3 par défaut). L'aperçu montre la partie déjà minée.

Le déplacement coûte 32 000 000 RF par défaut, prélevés sur la **batterie du Companion lui-même** : le recharger d'abord dans
n'importe quel chargeur ou cube énergétique de Mekanism. Le mineur atterrit sur une plateforme de pierre de 5 × 5, créée gratuitement.

Les blocs ordinaires sur son chemin sont détruits, pas lâchés. Un coffre, une machine ou de la lave font refuser l'endroit.

## Ensuite

- [Construire sa première Quantum Ore Refinery](../../guides/first-ore-refinery/) : transformer le minerai en jusqu'à cinq lingots chacun.
- [Notifications](../../quantum-digital-miner/#more) et
  [filtres rapides](../../quantum-digital-miner/#more) du mineur.
