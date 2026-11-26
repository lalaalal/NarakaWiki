# Herobrine - Phase 1

## Basic Information

| Stat               | Value |
| ------------------ | ----: |
| Base Attack Damage |    10 |
| Armor              |     0 |
| Armor Toughness    |     0 |

## Damage Cap

The maximum damage Herobrine can take from a single hit is capped at `20`, and this cap decreases by `2` each time Herobrine is hit.

## Phase Gimmick

When either of the following conditions is met, Herobrine moves to his spawn location and casts only [Throw Fireball](#throw-fireball):

- **Max Damage Cap** reaches `0`
- **Phase Health** reaches `0`

**Deflecting a fireball back to hit Herobrine** resets his [Damage Cap](#damage-cap) and ends the gimmick.  
If Phase Health was `0`, he transitions to the next phase.

## Patterns

### Basic Attack

A combo attack consisting of 5 stages. Whether the attack chains into the next stage is determined by chance.

| Stage   | Chance |
| ------- | -----: |
| 1 → 2   |    80% |
| 2 → 3   |    10% |
| After 3 |   100% |

| Property  | Details                                                              |
| --------- | -------------------------------------------------------------------- |
| Damage    | [Base Attack Damage](#basic-information) + 3% of target's max health |
| Cooldown  | 7s (140 ticks)                                                       |
| Cast Time | 1s or more (20+ ticks)                                               |

### Rush

Quickly rushes toward the target. Entities hit during the dash receive knockback and a 1-second stun.

| Property   | Details                                                              |
| ---------- | -------------------------------------------------------------------- |
| Damage     | [Base Attack Damage](#basic-information) + 8% of target's max health |
| Cooldown   | 10s (200 ticks)                                                      |
| Cast Time  | 2s ~ 4s (40 ~ 80 ticks)                                              |
| Dash Start | 0.75s (15 ticks)                                                     |
| Dash End   | 1.5s (30 ticks)                                                      |

### Throw Fireball

Throws a fireball toward the target.  
Deflecting this fireball back into Herobrine briefly puts him in a staggered state and resets his [Damage Cap](#damage-cap) to `20`.

| Property  | Details                                                              |
| --------- | -------------------------------------------------------------------- |
| Damage    | [Base Attack Damage](#basic-information) + 3% of target's max health |
| Cooldown  | 7s (140 ticks)                                                       |
| Cast Time | 1s or more (20+ ticks)                                               |
