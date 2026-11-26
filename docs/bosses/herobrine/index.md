# Herobrine: Tyrant of Naraka

## Basic Information

Herobrine has a total health of `666`, and his phases change based on his remaining health.  
His base Armor and Armor Toughness are `0`, but increase to `12` and `16` respectively upon entering Phase 3.

| Phase | Health | Armor | Armor Toughness |
| ----: | -----: | ----: | --------------: |
|     1 |    106 |     0 |               0 |
|     2 |    210 |     0 |               0 |
|     3 |    350 |    12 |              16 |

## Stigma

Stigma applies to all `LivingEntity` targets and stacks up to `2` times.

- If Stigma is applied while already at 2 stacks, existing stacks are removed and 20% of the target's max health is [locked](#health-lock).
- If 60 seconds pass after Stigma is applied, existing stacks are also removed and 20% of the target's max health is [locked](#health-lock).
- From Phase 2 onward, entities hit by Herobrine's attacks gain 1 stack of Stigma.
- Entities hit by Shadow Herobrine's attacks have all Stigma stacks removed and take bonus damage equal to `previous Stigma stacks × 25% of max health`.

## Health Lock

An entity with locked health has its recoverable max health reduced by the number of health locks.  
Locked health is restored when Herobrine disappears.

## Phases

- [Phase 1](./phase-1)
- [Phase 2](./phase-2)
- [Phase 3](./phase-3)
