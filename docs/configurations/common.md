# Common Configuration (`naraka-common`)

Common settings (`naraka-common.properties`) controlling gameplay, boss balance, mechanics, and item stats.

## General & Items

| Key                                                | Type      | Default | Description                                                    |
| -------------------------------------------------- | --------- | ------: | -------------------------------------------------------------- |
| <code>show_test_<wbr>creative_mode_<wbr>tab</code> | `Boolean` | `false` | Whether to show the test Creative Mode tab. (Restart required) |
| <code>naraka_<wbr>pickaxe_<wbr>damage</code>       | `Float`   |  `66.0` | Attack damage of the Naraka Pickaxe. (Need to restart game)    |
| <code>soul_<wbr>stabilizer_<wbr>capacity</code>    | `Integer` |    `10` | Maximum capacity of the Soul Stabilizer.                       |
| <code>soul_<wbr>stabilizer_<wbr>consume</code>     | `Integer` |     `2` | Consumption amount of the Soul Stabilizer.                     |

## Herobrine Boss Fight

| Key                                                              | Type      | Default | Description                                                                |
| ---------------------------------------------------------------- | --------- | ------: | -------------------------------------------------------------------------- |
| <code>herobrine_<wbr>hurt_limit_<wbr>reduce</code>               | `Float`   |   `2.0` | Amount by which Herobrine's max damage cap decreases per hit.              |
| <code>max_shadow_<wbr>herobrine_<wbr>spawn</code>                | `Integer` |     `3` | Maximum number of Shadow Herobrines Herobrine can summon.                  |
| <code>disable_herobrine_<wbr>destroying_<wbr>structure</code>    | `Boolean` | `false` | Whether to disable Herobrine from destroying structures/blocks.            |
| <code>despawn_herobrine_<wbr>when_target_<wbr>is_dead</code>     | `Boolean` |  `true` | Whether Herobrine despawns when his target dies.                           |
| <code>naraka_fireball_<wbr>direction_update_<wbr>interval</code> | `Integer` |     `2` | Direction update interval of Naraka Fireballs.                             |
| <code>herobrine_phase_3_<wbr>dps_limit</code>                    | `Float`   |  `15.0` | DPS (damage per second) limit for Phase 3 Herobrine. (Updated every 2 sec) |

## Stigma, Health Lock & Combo

| Key                                                    | Type      | Default | Description                                                                      |
| ------------------------------------------------------ | --------- | ------: | -------------------------------------------------------------------------------- |
| `enable_stigma`                                        | `Boolean` |  `true` | Whether the Stigma mechanic is enabled.                                          |
| <code>stigma_<wbr>consume_<wbr>tick</code>             | `Integer` |  `1200` | Duration (in ticks) before Stigma is consumed. `1200` ticks equals `60 seconds`. |
| <code>stigma_<wbr>stun_<wbr>duration</code>            | `Integer` |     `0` | Stigma-related stun duration in ticks.                                           |
| `lock_health_ratio`                                    | `Float`   |   `0.1` | Health ratio applied when Health Lock triggers.                                  |
| <code>break_combo_<wbr>when_skill_<wbr>disabled</code> | `Boolean` | `false` | Whether combos break when a skill is disabled.                                   |
| `always_combo`                                         | `Boolean` | `false` | Whether combos are always active.                                                |

## Dimension & Movement

| Key                                                                | Type    | Default | Description                                                           |
| ------------------------------------------------------------------ | ------- | ------: | --------------------------------------------------------------------- |
| <code>faster_liquid_<wbr>swimming_<wbr>speed</code>                | `Float` |   `2.0` | Fast swimming speed value in liquids.                                 |
| <code>naraka_dimension_<wbr>in_liquid_<wbr>speed_multiplier</code> | `Float` |   `0.5` | Movement speed multiplier inside liquids within the Naraka Dimension. |
