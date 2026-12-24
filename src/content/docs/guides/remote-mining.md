---
title: Mine far away with the Quantum Digital Miner
description: "Set up a Quantum Digital Miner, prepare its filters from anywhere with the Quantum Digital Companion, and move it to a fresh zone when it is done."
sidebar:
  order: 2
---

The [Quantum Digital Miner](../../quantum-digital-miner/) is the Digital Miner's endgame successor:
the same filters and settings, a radius up to 128 blocks and eight times the mining speed (both server settings). The
[Quantum Digital Companion](../../digital-miner-companion/) is the remote that goes with it.

## 1. Craft and place the miner

1. Gather the ingredients ([recipe](../../quantum-digital-miner/)). A Digital Miner goes into
   it: its upgrades and stored items travel into the new machine, its filters and settings do not.
2. Place it and give it power: its own ports, or a quantum frequency (step 3).
3. Right-click it, then click **Config**: set the radius, the Y range, the filters, the replacement block and
   Whitelist or Blacklist, with the same rules as the Digital Miner. Silk touch is a box on the main screen; Auto-eject and Auto-pull are the
   **Eject to** and **Pull from** choices of the main screen.
   The **New filter** window adds quick ore filters, saved filter lists and, since 1.4.0, a **Search** row over blocks,
   block tags and mods.

## 2. Collect what it mines

The ports have the Digital Miner's fixed layout: items in on top, items out through the centre of the upper rear
face, energy on the bottom (also left and right). For the simplest setup, put a chest directly against the rear
port and set **Eject to** to **Local** (Off turns auto-eject off).

## 3. Or go quantum

In the **Quantum link** column, choose each source on its own: **Energy** from Local or a Quantum frequency (shared
with your Quantum Entangloporters), and **Pull from** and **Eject to** from Off, Local, a Quantum frequency or QIO. A Quantum frequency holds one item type and one
energy pool at a time. Then click **Start**.

:::caution[Chunk loading]
The miner never loads chunks on its own. With an **Anchor Upgrade** it keeps its own chunk and the chunk it is mining
loaded, like the Digital Miner. Without one, unloaded chunks in range are skipped and the search is marked partial.
:::

## 4. Control it from anywhere

1. Shift + right-click the miner with the Companion to link it.
2. Right-click anywhere to open the Companion. Add filters (shift + right-click blocks in the world) or **Pull** the machine's own, then **Scan** to count what they would currently mine. A scan never loads a
   chunk and never starts the machine.
3. **Push** the draft to the machine (only while it is stopped and reset), or use **Start / Stop / Reset** in the
   centre of the screen.

The Companion works at any distance and in any dimension, as long as the miner's chunk is already loaded and
Mekanism's security lets you in. Its LED tells you the state at a glance: grey offline or unlinked, red not ready,
blinking amber working, dim amber paused, green finished.

## 5. Move to a fresh zone

Once its zone is fully mined, a Quantum Digital Miner can move to another place:

- **Automatic**: drawn at random among up to 8 neighbouring zones it never mined.
- **Manual**: placed in front of you, anywhere in the miner's dimension, past a safety margin of 1 to 8 blocks (3 by
  default). The preview shows the part already mined.

The move costs 32,000,000 RF by default, taken from the **Companion's own battery**: charge it in any Mekanism charger or
energy cube first. The miner lands on a free 5 × 5 stone platform.

Plain blocks in its way are destroyed, not dropped. A chest, a machine or lava there makes the place refused.

## Next

- [Your first Quantum Ore Refinery](../../guides/first-ore-refinery/): turn the ore into up to five ingots each.
- [Notifications](../../quantum-digital-miner/#more) and
  [quick filters](../../quantum-digital-miner/#more) of the miner.
