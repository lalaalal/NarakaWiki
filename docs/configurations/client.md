# Client Configuration (`naraka-client`)

Client-side settings (`naraka-client.properties`) controlling local visuals, UI display, boss music, and camera effects.

## UI & Utility

| Key                                                            | Type      | Default | Description                                                               |
| -------------------------------------------------------------- | --------- | ------: | ------------------------------------------------------------------------- |
| <code>show_<wbr>reinforcement_<wbr>value</code>                | `Boolean` | `false` | Whether to display reinforcement values.                                  |
| <code>enable_ore_<wbr>see_through</code>                       | `Boolean` |  `true` | Whether the ore see-through feature is enabled.                           |
| <code>ore_<wbr>see_through_<wbr>range</code>                   | `Integer` |    `20` | Range within which the ore see-through feature applies.                   |
| <code>disable_world_open_<wbr>experimental_<wbr>warning</code> | `Boolean` | `false` | Whether to disable the experimental feature warning when opening a world. |

## Audio & Screen Effects

| Key                                                    | Type      | Default | Description                                     |
| ------------------------------------------------------ | --------- | ------: | ----------------------------------------------- |
| <code>play_herobrine_<wbr>boss_music</code>            | `Boolean` |  `true` | Whether to play Herobrine's boss fight music.   |
| <code>camera_<wbr>shaking_<wbr>speed</code>            | `Float`   |   `4.0` | Speed of camera shaking effects.                |
| <code>camera_<wbr>shaking_<wbr>strength</code>         | `Float`   | `0.025` | Strength of camera shaking effects.             |
| <code>chromatic_<wbr>aberration_<wbr>multiplier</code> | `Float`   |   `1.0` | Multiplier for the chromatic aberration effect. |
