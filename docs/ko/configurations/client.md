# 클라이언트 설정 (`naraka-client`)

화면 렌더링, UI 표시, 배경음악, 카메라 연출 등 로컬 클라이언트 환경을 제어하는 설정(`naraka-client.properties`)입니다.

## UI 및 편의 기능

| 키                                                             | 타입      |  기본값 | 설명                                                              |
| -------------------------------------------------------------- | --------- | ------: | ----------------------------------------------------------------- |
| <code>show_<wbr>reinforcement_<wbr>value</code>                | `Boolean` | `false` | 강화 수치를 표시할지 여부입니다.                                  |
| <code>enable_ore_<wbr>see_through</code>                       | `Boolean` |  `true` | 광물 투시 기능 활성화 여부입니다.                                 |
| <code>ore_<wbr>see_through_<wbr>range</code>                   | `Integer` |    `20` | 광물 투시 기능이 적용되는 범위입니다.                             |
| <code>disable_world_open_<wbr>experimental_<wbr>warning</code> | `Boolean` | `false` | 월드를 열 때 표시되는 실험적 기능 경고를 비활성화할지 여부입니다. |

## 오디오 및 화면 연출

| 키                                                     | 타입      |  기본값 | 설명                                          |
| ------------------------------------------------------ | --------- | ------: | --------------------------------------------- |
| <code>play_herobrine_<wbr>boss_music</code>            | `Boolean` |  `true` | 히로빈 보스전 음악을 재생할지 여부입니다.     |
| <code>camera_<wbr>shaking_<wbr>speed</code>            | `Float`   |   `4.0` | 카메라 흔들림 연출의 속도입니다.              |
| <code>camera_<wbr>shaking_<wbr>strength</code>         | `Float`   | `0.025` | 카메라 흔들림 연출의 강도입니다.              |
| <code>chromatic_<wbr>aberration_<wbr>multiplier</code> | `Float`   |   `1.0` | 색수차(Chromatic Aberration) 효과 배율입니다. |
