---
title: Endless water, lava and rock
description: "Pump water and lava at scale with the Large Fluid Pump, then turn them into stone, obsidian and 11 other rocks."
sidebar:
  order: 4
---

## 1. Pump the fluids

The [Large Fluid Pump](../../large-fluid-pump/) is a 3 × 3 × 3 pump that draws
through the far end of a Mekanism Mechanical Pipe network.

1. Clear a 3 × 3 × 3 space and place the pump.
2. From the intake face (the left side, seen from the front; the faces are fixed, the configuration tab can only swap the fluid input and output), run Mechanical Pipes to water or lava. The last pipe
   must be **fluid-logged**: placed inside the source, or filled with a bucket. A pipe next to a source does not prime it.
3. Feed the back or the bottom with energy, and connect a pipe or tank to the output face (the right side).

Water flows without end. Lava sources are consumed, unless you install a **Source Stabilizer Upgrade** (shift +
right-click the pump with it): then lava stays in place and never runs out, for four times the energy. Since 1.4.0 the
Stabilizer keeps any fluid in place, not only lava (fluids of other mods cost five times the energy by default). With a
Filter Upgrade, pumping water gives heavy water.

:::tip[A whole lake at once]
The [Quantum Digital Pump](../../quantum-digital-pump/) (1.4.0) needs no pipe in the fluid: it takes every source in a
cube around itself, radius up to 128 (a server setting), into one tank. The sources it takes do not come back while it is started, even in an ocean.
:::

## 2. Make rock: the Petrogenic Synthesizer

The [Petrogenic Synthesizer](../../petrogenic-synthesizer/) turns water and lava into one
chosen rock at a time. By default: water and lava go in by the left or the right face (either fluid on either face),
energy comes in on any face, and finished blocks leave by the front. Pick the product on its screen. Some of the 13 products:

| Product | Water / block | Lava / block |
|---|---|---|
| Cobblestone | 250 mB | 250 mB |
| Stone | 250 mB | 250 mB |
| Obsidian | 1,000 mB | 1,000 mB |
| Basalt | 500 mB | 500 mB |
| Deepslate | 250 mB | 500 mB |

The full list, with times and energy, is on [its page](../../petrogenic-synthesizer/#more).

## 3. Scale up: the Large Petrogenic Synthesizer

The [Large Petrogenic Synthesizer](../../petrogenic-synthesis-plant/) is the Synthesizer at
industrial scale: **eight independent production lines**, sixteen times the output for the same upgrades, and ten
times less water and lava per block at full speed. Four Synthesizers go into its recipe.

1. Place the main block at the centre of the bottom layer of a clear 3 × 3 × 3 space.
2. Water and lava pipes to the top of the left side and the top of the right side, either way round: each port takes both.
3. Energy into the bottom of the back; an item pipe or inventory against the bottom of the front, the one item output.
4. Click one of the eight product cells to choose its product (shift-click a product to set every line at once).
