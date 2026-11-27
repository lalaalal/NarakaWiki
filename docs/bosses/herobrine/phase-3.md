# Herobrine - Phase 3

As in Phase 2, getting hit by Herobrine's attacks adds [Stigma](./index#stigma), while getting hit by Shadow Herobrine removes all Stigma stacks and deals damage proportional to the number of stacks consumed.

## Basic Information

| Stat               |                    Value |
| ------------------ | -----------------------: |
| Base Attack Damage | 10 + (Locked Health × 3) |
| Armor              |                       12 |
| Armor Toughness    |                       16 |

## Damage Cap

Herobrine can only take up to `30` cumulative damage over 2 seconds.

## Recovery

Restores HP by `Total Stigma Stacks × Total Locked Health × 1.5` every 66 ticks.

> [!NOTE]
> Stigma and Locked Health are aggregated from all living entities attacked by Herobrine.

## Patterns

Phase 3 features 8 distinct attack patterns. Patterns follow a priority order, and one is chosen at random within the same priority tier.

| Priority | Patterns                                                                                                                                                   |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1st      | [Earth Shock](#earth-shock), [Storm](#storm), [Star Shooting](#star-shooting), [Pickaxe Slash](#pickaxe-slash) (3x)                                        |
| 2nd      | [Magic Explosion](#magic-explosion), [Parry](#parry), [Ryoiki Tenkai](#ryoiki-tenkai), [Combo Attack](#combo-attack), [Pickaxe Slash](#pickaxe-slash) (1x) |

### <img src="/assets/images/items/soul_infused_redstone.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Storm

Emits 3 shockwaves that apply [Stigma](./index#stigma).  
When the pattern begins, Herobrine **pulls in** nearby entities and emits **2** shockwaves. Afterward, he **pushes out** entities inside the red area beneath him before releasing the final shockwave.  
After the pattern ends, there is an 80% chance to cast [Parry](#parry).

| Property  | Details                    |
| --------- | -------------------------- |
| Damage    | 20% of target's max health |
| Cooldown  | 45s (900 ticks)            |
| Cast Time | 4s (80 ticks)              |

> [!TIP]
> After the second shockwave goes off, step outside the red area beneath Herobrine, then move back inside before the third shockwave triggers.

<video src="/assets/videos/herobrine/storm_success.mp4" controls style="width: 100%; border-radius: 8px;"></video>

### <img src="/assets/images/items/soul_infused_copper.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Star Shooting

Summons numerous Stars of Corruption and launches them toward the ground, aiming 3 of them directly at the target.  
Stars of Corruption cause an explosion with a radius of 2 upon hitting a block or entity, and direct hits on an entity apply [Stigma](./index#stigma).  
After the pattern ends, there is a 50% chance to cast [Ryoiki Tenkai](#ryoiki-tenkai).

| Property       | Details                                        |
| -------------- | ---------------------------------------------- |
| Cast Condition | Straight-line distance to target is 7m or more |
| Cooldown       | 30s (600 ticks)                                |
| Cast Time      | 4s (80 ticks)                                  |

### <img src="/assets/images/items/soul_infused_gold.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Magic Explosion

Summons a magic circle that lasts for 4 seconds.  
2 seconds after spawning, it deals magic damage every 0.25s (5 ticks) to entities standing on the circle and applies [Stigma](./index#stigma).

| Property       | Details                                        |
| -------------- | ---------------------------------------------- |
| Cast Condition | Straight-line distance to target is 4m or more |
| Damage         | 20% of target's max health                     |
| Cooldown       | 15s (300 ticks)                                |
| Cast Time      | 6.5s (130 ticks)                               |

### <img src="/assets/images/items/soul_infused_emerald.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Ryoiki Tenkai

Herobrine expands his domain, displaying a grid-patterned area.  
While Ryoiki Tenkai is being cast, everything except Herobrine and players freezes. Herobrine behaves differently depending on the target's condition:

- **If the target has no [Stigma](./index#stigma)**
  - The background appears monochrome.
  - Adds 4 stacks of Stigma to targets standing on the green zones.
- **If the target has 1 or more stacks of [Stigma](./index#stigma)**
  - The background also appears tinted green.
  - Adds 4 stacks of Stigma to targets standing in empty spaces.
  - Removes all [Stigma](./index#stigma) from targets standing on the green zones.

> [!TIP]
> Stand in an **empty space** when the background looks monochrome, and on a **green zone** when the background looks green.

|                 When there is no Stigma (Grayscale Background)                  |                     When Stigma is active (Green Background)                     |
| :-----------------------------------------------------------------------------: | :------------------------------------------------------------------------------: |
| <img src="/assets/images/herobrine/ryoiki_gray.gif" width="300" height="300" /> | <img src="/assets/images/herobrine/ryoiki_green.gif" width="300" height="300" /> |

| Property  | Details         |
| --------- | --------------- |
| Cooldown  | 40s (800 ticks) |
| Cast Time | 3.5s (70 ticks) |

### <img src="/assets/images/items/soul_infused_diamond.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Combo Attack

Herobrine and Shadow Herobrine coordinate to perform up to 3 stages of attacks.  
In each stage, both Herobrine and Shadow Herobrine strike once, with the attack order changing by stage.  
After Stage 1, there is a 50% chance to continue to Stage 2, and Stage 2 always chains into Stage 3.  
After Stage 3 ends, there is a 50% chance to cast [Parry](#parry).

| Property  | Details                                                               |
| --------- | --------------------------------------------------------------------- |
| Damage    | [Base Attack Damage](#basic-information) + 10% of target's max health |
| Cooldown  | 4s (80 ticks)                                                         |
| Cast Time | 3s ~ 7.25s (60 ~ 145 ticks)                                           |

### <img src="/assets/images/items/soul_infused_lapis.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Pickaxe Slash

Herobrine swings his Scythe of Ruin to launch a slash. Herobrine's slash applies [Stigma](./index#stigma).  
It is cast either 1 time or 3 times; when cast 3 times, he summons a Shadow Herobrine that also launches 1 slash.  
Shadow Herobrine's slash stuns hit targets for 1 second, removes all Stigma stacks, and deals damage proportional to the stacks removed.

| Property           | Details                         |
| ------------------ | ------------------------------- |
| Damage             | 10 + 10% of target's max health |
| Cooldown (1x Cast) | 18s (360 ticks)                 |
| Cooldown (3x Cast) | 23s (460 ticks)                 |
| Cast Time          | 4s (65 ~ 80 ticks)              |

### <img src="/assets/images/items/soul_infused_amethyst.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Earth Shock

Herobrine rises into the air and slams down with a devastating ground strike.  
He unleashes a cross-shaped shockwave and pillars of light, then pulls nearby entities in before delivering 3 ground slams.  
The 3 ground slams generate expanding purple ring shockwaves that move slowly outward. Standing on the ground when a ring passes through deals damage and applies [Stigma](./index#stigma).

> [!TIP]
> The cross-shaped shockwave right after Herobrine lands is aimed based on your position. Keep moving left or right without stopping.  
> Once the shockwave passes, move away from Herobrine to prepare for the pull-in.

| Property            | Details                    |
| ------------------- | -------------------------- |
| Initial Shockwave   | 67% of target's max health |
| Light Pillar Damage | 66% of target's max health |
| 3-Hit Slam Damage   | 15% of target's max health |
| Cooldown            | 60s (1200 ticks)           |
| Cast Time           | 12s (240 ticks)            |

### <img src="/assets/images/items/soul_infused_nectarium.png" width="28" style="display: inline; vertical-align: middle; image-rendering: pixelated;" /> Parry

Herobrine guards against attacks with his Scythe of Ruin.  
If Herobrine is attacked while parrying, he recovers health and counterattacks, then chases the target for a follow-up strike.

| Property       | Details                                            |
| -------------- | -------------------------------------------------- |
| Cast Condition | Straight-line distance to target is within 5m      |
| Counter Damage | `min(Incoming Damage, 40% of target's max health)` |
| Cooldown       | 15s (300 ticks)                                    |
| Cast Time      | 3s (60 ticks)                                      |
