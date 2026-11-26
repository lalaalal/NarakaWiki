# 공통 설정 (`naraka-common`)

게임플레이, 보스 밸런스, 메커니즘, 아이템 수치 등을 제어하는 공통 설정(`naraka-common.properties`)입니다.

## 일반 및 아이템

| 키                                                 | 타입      |  기본값 | 설명                                                         |
| -------------------------------------------------- | --------- | ------: | ------------------------------------------------------------ |
| <code>show_test_<wbr>creative_mode_<wbr>tab</code> | `Boolean` | `false` | 테스트용 크리에이티브 모드 탭 표시 여부입니다. (재시작 필요) |
| <code>naraka_<wbr>pickaxe_<wbr>damage</code>       | `Float`   |  `66.0` | 나락 곡괭이의 공격력입니다. (게임 재시작 필요)               |
| <code>soul_<wbr>stabilizer_<wbr>capacity</code>    | `Integer` |    `10` | 영혼 안정기의 최대 수용량입니다.                             |
| <code>soul_<wbr>stabilizer_<wbr>consume</code>     | `Integer` |     `2` | 영혼 안정기의 소모량입니다.                                  |

## 히로빈 보스전

| 키                                                               | 타입      |  기본값 | 설명                                                               |
| ---------------------------------------------------------------- | --------- | ------: | ------------------------------------------------------------------ |
| <code>herobrine_<wbr>hurt_limit_<wbr>reduce</code>               | `Float`   |   `2.0` | 히로빈이 1회 피격될 때마다 최대 데미지 제한이 감소하는 수치입니다. |
| <code>max_shadow_<wbr>herobrine_<wbr>spawn</code>                | `Integer` |     `3` | 히로빈이 소환할 수 있는 그림자 히로빈의 최대 수입니다.             |
| <code>disable_herobrine_<wbr>destroying_<wbr>structure</code>    | `Boolean` | `false` | 히로빈이 구조물(블록)을 파괴하지 않도록 비활성화할지 여부입니다.   |
| <code>despawn_herobrine_<wbr>when_target_<wbr>is_dead</code>     | `Boolean` |  `true` | 대상이 사망했을 때 히로빈이 사라질지 여부입니다.                   |
| <code>naraka_fireball_<wbr>direction_update_<wbr>interval</code> | `Integer` |     `2` | 나락 화염구의 방향 갱신 주기입니다.                                |
| <code>herobrine_phase_3_<wbr>dps_limit</code>                    | `Float`   |  `15.0` | 페이즈 3 히로빈의 DPS(초당 데미지) 제한 수치입니다. (2초마다 갱신) |

## 낙인 · 체력 잠금 · 콤보

| 키                                                     | 타입      |  기본값 | 설명                                                                       |
| ------------------------------------------------------ | --------- | ------: | -------------------------------------------------------------------------- |
| `enable_stigma`                                        | `Boolean` |  `true` | 낙인 메커니즘 활성화 여부입니다.                                           |
| <code>stigma_<wbr>consume_<wbr>tick</code>             | `Integer` |  `1200` | 낙인이 소모되기까지의 시간(틱 단위)입니다. `1200`틱은 `60초`에 해당합니다. |
| <code>stigma_<wbr>stun_<wbr>duration</code>            | `Integer` |     `0` | 낙인 관련 스턴 지속 시간(틱 단위)입니다.                                   |
| `lock_health_ratio`                                    | `Float`   |   `0.1` | 체력 잠금 시 적용되는 체력 비율입니다.                                     |
| <code>break_combo_<wbr>when_skill_<wbr>disabled</code> | `Boolean` | `false` | 스킬이 비활성화될 때 콤보를 중단할지 여부입니다.                           |
| `always_combo`                                         | `Boolean` | `false` | 항상 콤보를 적용할지 여부입니다.                                           |

## 차원 및 이동

| 키                                                                 | 타입    | 기본값 | 설명                                          |
| ------------------------------------------------------------------ | ------- | -----: | --------------------------------------------- |
| <code>faster_liquid_<wbr>swimming_<wbr>speed</code>                | `Float` |  `2.0` | 액체 내 빠른 수영 속도 수치입니다.            |
| <code>naraka_dimension_<wbr>in_liquid_<wbr>speed_multiplier</code> | `Float` |  `0.5` | 나락 차원 내 액체에서의 이동 속도 배율입니다. |
