# Herobrine - Phase 2

All attacks from Phase 1's [patterns](./phase-1#patterns) now apply [Stigma](./index#stigma).  
The same [stats](./phase-1#basic-information) and [Damage Cap](./phase-1#damage-cap) as Phase 1 apply.

## Shadow Herobrine

- Upon entering Phase 2, Herobrine summons 1 Shadow Herobrine.
- Shadow Herobrine has an attack damage of `10`.
- Entities hit by Shadow Herobrine have all Stigma stacks removed and take bonus damage equal to `previous Stigma stacks × 25% of max health`.
- Whenever Shadow Herobrine removes Stigma with an attack, Herobrine summons an additional Shadow Herobrine.
- All Shadow Herobrines share the same health pool.
- Herobrine can summon up to `3` Shadow Herobrines.

## Phase Gimmick

When either of the following conditions is met, Herobrine moves to his spawn location and casts only [Apply Stigma](#apply-stigma):

- **Max Damage Cap** reaches `0`
- **Phase Health** reaches `0`

Defeating Shadow Herobrine resets the [Damage Cap](./phase-1#damage-cap) and ends the gimmick.  
If Phase Health was `0`, he transitions to the next phase.

## Patterns

Uses all [patterns](./phase-1#patterns) from Phase 1.

### Apply Stigma

Applies Stigma to all entities within range every 3 seconds.  
To stop this pattern, you must defeat [Shadow Herobrine](#shadow-herobrine).
