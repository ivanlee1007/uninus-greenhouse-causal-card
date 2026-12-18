# UNiNUS Greenhouse Causal Card

![UNiNUS Greenhouse Causal Card](assets/preview.png)

一張 Home Assistant Lovelace 自訂卡片，讓你**一眼看懂溫室設施設備的因果**——誰、在什麼時候、為什麼把設備（v1：遮陰）操作成現在這個狀態。它與 `uninus-greenhouse-rollup`（整合）和 `uninus-greenhouse-rollup-card`（操作卡）互補：rollup-card 回答「它在哪＋怎麼操作」，這張卡回答「為什麼」。

## 功能（v1：遮陰 Shade）

- **遮蔭位置視覺化**：捲揚＋布料圖，布料高度＝遮蔭部署程度；位置可信度徽章（已校正／估計／未知）。未知的位置誠實顯示（`—`），絕不捏造。
- **多重 Cover 共用一個決策**：可指向多個共用同一光照 sensor／門檻／自動化的遮蔭 cover——列出各 cover 自己的位置＋可信度，並彙總因果結果（例：`3 遮蔭：1 全開 · 2 半開`）。單一 `cover` 設定與先前完全相同、繼續有效。
- **決策光照儀表**：三區光照刻度（綠＝適合開啟／琥珀＝遲滯／紅＝適合關閉），指針＝目前光照。
- **直接在儀表上拖曳門檻**：綠握把＝開啟門檻、紅握把＝關閉門檻；拖曳調整（寫回 `input_number`），鍵盤 `←` `→` 也可用。僅在連線時對管理員啟用。
- **最後動作因果鏈**：光照原因 → 時間 → 結果。
- **可編輯規則＋模板取值**：詳細抽屜的文字可自訂（`rules_text`，文字大小用 `rules_font_size`），並可嵌入 `{{ states('entity') }}`／`{{ states('entity').attributes.attr }}`——每次更新時以即時 entity 值替換（數字自動加千分位）。只有 `states('...')` 這種語法在前端解析；完整 Jinja2 需改用 HA 模板 sensor。
- **指令級馬達用語**：待機／移動中——永不聲稱「實體已確認」。
- **唯讀**：這張卡不執行開／停／關（避免與 rollup-card 重複控制）。

## 安裝（HACS）

1. HACS → Dashboards → Custom repositories，新增 `https://github.com/ivanlee1007/uninus-greenhouse-causal-card`（type：**Dashboard**）。
2. 安裝「UNiNUS Greenhouse Causal Card」。
3. 卡片資源會自動加入（`render_readme`）。

## 設定

使用視覺編輯器（entity picker 依 domain 過濾——不需手打 entity id），或 YAML：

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

多個 cover 共用同一組光照 sensor／門檻／自動化時——用 `covers`（清單）代替 `cover`：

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

## 設定參照

| 欄位 | 型別 | 預設 | 說明 |
|---|---|---|---|
| `title` | string | | 卡片標題 |
| `device_type` | string | `shade` | 裝置型別（v1：僅遮陰） |
| `cover` | entity | | 遮蔭 Cover（單一）——讀取 `current_position`／`coverage_position`／`position_confidence`。多重請用 `covers`。 |
| `covers` | list\<entity\> | | 多個遮蔭 Cover，共用下方的 `light_sensor`／門檻／`automation`。優先於 `cover`；會列出各 cover 自己的位置＋可信度，並彙總因果結果。 |
| `light_sensor` | entity | | 決策光照 sensor |
| `automation` | entity | | 自動化——讀取 `last_triggered` |
| `threshold_open`／`threshold_close` | entity | | `input_number.*` 門檻（可在儀表上拖曳） |
| `scale_max` | number | `24000` | 光照儀表刻度最大值 |
| `unit` | string | `lx` | 光照單位 |
| `rules_text` | string | | 詳細抽屜的自訂規則文字。留空＝用內建預設文字。支援 `{{ states('entity') }}`／`{{ states('entity').attributes.attr }}` 模板（即時取值）。 |
| `rules_font_size` | number | `0` | 規則文字大小（px）。`0`＝自動（隨卡寬縮放）。 |
| `show_gauge` | bool | `true` | 顯示光照儀表（含可拖曳門檻） |
| `show_last_action` | bool | `true` | 顯示最後動作因果鏈 |
| `show_confidence` | bool | `true` | 顯示位置可信度徽章 |
| `draggable_thresholds` | bool | `true` | 允許在儀表上拖曳門檻（僅管理員） |
| `show_details` | bool | `false` | 顯示可編輯規則的詳細抽屜 |

## 路線圖

- **v1**：遮陰（外／內；光照單一驅動來源的因果，忠實推導）。
- **未來**：rollup（雨／風／溫／光 多因——需要逐事件溯源）、風扇、天窗。在 `src/model.js` 新增 resolver＋`device_type`；卡片／編輯器骨架直接沿用。

## 開發

```bash
npm install
npm run build   # esbuild -> uninus-greenhouse-causal-card.js
npm test        # node --test（單元＋契約測試）
```

## 授權

MIT