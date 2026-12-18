# UNiNUS Greenhouse Causal Card

![UNiNUS Greenhouse Causal Card](assets/preview.png)

A Lovelace custom card for Home Assistant that shows **the "cause and effect" of a greenhouse facility device at a glance** — who, when, and why put a device (v1: shade/遮陰) into its current state. It complements `uninus-greenhouse-rollup` (integration) and `uninus-greenhouse-rollup-card` (operation card): the rollup-card answers "where is it + operate it", this card answers "why".

## Features (v1: Shade 遮陰)

- **Shade position visualization**: roller + fabric diagram, fabric height = shade deployment; position confidence badge (calibrated / estimated / unknown). Unknown position is shown honestly (`—`), never fabricated.
- **Multiple covers, one decision**: point the card at several shade covers that share one light sensor / thresholds / automation — it lists each cover's own position + confidence and aggregates the causal result (e.g. `3 遮蔭：1 全開 · 2 半開`). The single `cover` key still works exactly as before.
- **Decision light gauge**: three-zone light scale (green = supports opening / amber = hysteresis / red = supports closing), needle = current light.
- **Drag thresholds directly on the gauge**: green grip = open threshold, red grip = close threshold; drag to adjust (writes back to `input_number`), keyboard `←` `→` also works. Enabled only for admins while connected.
- **Last-action causal chain**: light reason → time → result.
- **Editable rules with live values**: the details-drawer text is user-editable (`rules_text`, font size via `rules_font_size`) and can embed `{{ states('entity') }}` / `{{ states('entity').attributes.attr }}` — substituted with live entity values (numbers thousands-formatted) on every update. Only the `states('...')` pattern resolves client-side; full Jinja2 needs a HA template sensor.
- **Command-level motor wording**: 待機 / 移動中 — never claims "physically confirmed".
- **Read-only**: this card performs no open/stop/close (avoids duplicate control with rollup-card).

## Installation (HACS)

1. HACS → Dashboards → Custom repositories, add `https://github.com/ivanlee1007/uninus-greenhouse-causal-card` (type: **Dashboard**).
2. Install "UNiNUS Greenhouse Causal Card".
3. The dashboard resource is added automatically (`render_readme`).

## Configuration

Use the visual editor (entity pickers filtered by domain — no typing entity ids), or YAML:

```yaml
type: custom:uninus-greenhouse-causal-card
title: 外遮蔭
device_type: shade
cover: cover.wai_zhe_yin
light_sensor: sensor.si_qu_guang_zhao_du_ping_jun_zhi
automation: automation.outer_shade
threshold_open: input_number.outer_shade_open_th
threshold_close: input_number.outer_shade_close_th
scale_max: 24000
unit: lx
```

Multiple covers sharing one light sensor / thresholds / automation — use `covers` (a list) instead of `cover`:

```yaml
type: custom:uninus-greenhouse-causal-card
title: 外遮蔭
device_type: shade
covers:
  - cover.wai_zhe_yin_north
  - cover.wai_zhe_yin_south
  - cover.wai_zhe_yin_west
light_sensor: sensor.si_qu_guang_zhao_du_ping_jun_zhi
automation: automation.outer_shade
threshold_open: input_number.outer_shade_open_th
threshold_close: input_number.outer_shade_close_th
```

## Config reference

| Key | Type | Default | Description |
|---|---|---|---|
| `title` | string | | Card title |
| `device_type` | string | `shade` | Device type (v1: shade only) |
| `cover` | entity | | Shade Cover (single) — reads `current_position` / `coverage_position` / `position_confidence`. Use `covers` for multiple. |
| `covers` | list\<entity\> | | Multiple shade Covers sharing the `light_sensor` / thresholds / `automation` below. Takes precedence over `cover`; each cover is listed with its own position + confidence and the causal result is aggregated. |
| `light_sensor` | entity | | Decision light sensor |
| `automation` | entity | | Automation — reads `last_triggered` |
| `threshold_open` / `threshold_close` | entity | | `input_number.*` thresholds (draggable on the gauge) |
| `scale_max` | number | `24000` | Light gauge scale maximum |
| `unit` | string | `lx` | Light unit |
| `rules_text` | string | | Custom rules text for the details drawer. Empty = built-in default. Supports `{{ states('entity') }}` / `{{ states('entity').attributes.attr }}` templates (live values). |
| `rules_font_size` | number | `0` | Rules text font size in px. `0` = auto (scales with the card). |
| `show_gauge` | bool | `true` | Show the light gauge (with draggable thresholds) |
| `show_last_action` | bool | `true` | Show the last-action causal chain |
| `show_confidence` | bool | `true` | Show the position confidence badge |
| `draggable_thresholds` | bool | `true` | Allow dragging thresholds on the gauge (admin only) |
| `show_details` | bool | `false` | Show the editable rules details drawer |

## Roadmap

- **v1**: Shade (outer/inner; light single-driver causality, faithfully derived).
- **Future**: rollup (rain/wind/temp/light multi-cause — needs per-event provenance), fan, skylight. Add a resolver to `src/model.js` + a `device_type`; the card/editor skeleton is reused as-is.

## Development

```bash
npm install
npm run build   # esbuild -> uninus-greenhouse-causal-card.js
npm test        # node --test (unit + contract tests)
```

## License

MIT