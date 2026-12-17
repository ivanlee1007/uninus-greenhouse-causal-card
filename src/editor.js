import { DEVICE_TYPES, THEME_OPTIONS, applyEditorChange, configForSave, normalizeConfig } from './model.js';

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const DEVICE_LABELS = { shade: '遮蔭（shade）' };

export class UninusGreenhouseCausalCardEditor extends HTMLElement {

  static styles = `
    :host{display:block;color:var(--primary-text-color,#15262e);font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
    .editor{display:grid;gap:14px;padding:4px}
    .section{display:grid;gap:11px;padding:14px;border:1px solid var(--divider-color,#ddd);border-radius:14px;background:var(--card-background-color,#fff)}
    h3{margin:0;font-size:15px}
    .hint{margin:0;font-size:11px;color:var(--secondary-text-color,#51636c);line-height:1.5}
    .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    .field{display:grid;gap:5px;min-width:0}
    .field.full{grid-column:1/-1}
    label{font-size:11px;color:var(--secondary-text-color,#51636c)}
    input,select{width:100%;min-width:0;height:40px;box-sizing:border-box;padding:0 10px;border:1px solid var(--divider-color,#bbb);border-radius:9px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#15262e);font:inherit}
    ha-entity-picker{display:block;min-width:0}
    .switch{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px}
    .switch input{width:18px;height:18px}
    @media(max-width:560px){.grid{grid-template-columns:1fr}.field.full{grid-column:auto}}
  `;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = normalizeConfig({});
    this._hass = null;
    this._boundChange = (event) => this._handleChange(event);
    this.shadowRoot.addEventListener('change', this._boundChange);
    this.shadowRoot.addEventListener('value-changed', this._boundChange);
  }

  set hass(value) {
    const first = !this._hass;
    this._hass = value;
    if (first) this._render();
    else this.shadowRoot?.querySelectorAll('ha-entity-picker').forEach((picker) => { picker.hass = value; });
  }
  get hass() { return this._hass; }

  setConfig(config) { this._config = normalizeConfig(config); this._render(); }
  connectedCallback() { this._render(); }

  _emit(next) {
    this._config = normalizeConfig(next);
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: configForSave(this._config) }, bubbles: true, composed: true }));
    this._render();
  }

  _handleChange(event) {
    const element = event.target.closest?.('[data-property]') || event.target;
    if (!element?.dataset?.property) return;
    // HA pickers emit native search-blur changes before the value is ready.
    if (element.localName === 'ha-entity-picker' && event.type !== 'value-changed') return;
    const valueType = element.dataset.valueType;
    let value = event.detail?.value ?? (valueType === 'boolean' ? element.checked : element.value ?? '');
    if (element.dataset.number === 'true') value = Number(value);
    this._emit(applyEditorChange(this._config, { property: element.dataset.property, value }));
  }

  _text(property, label, value, full = false) {
    return `<div class="field ${full ? 'full' : ''}"><label>${escapeHtml(label)}</label><input data-property="${property}" value="${escapeHtml(value)}"></div>`;
  }

  _entity(property, label, value, domains = []) {
    const domainData = escapeHtml(domains.join(','));
    const allowCustom = domains.length ? '' : 'allow-custom-entity';
    if (!customElements.get('ha-entity-picker')) {
      return `<div class="field"><label>${escapeHtml(label)}</label><input data-property="${property}" value="${escapeHtml(value)}" placeholder="domain.entity"></div>`;
    }
    return `<div class="field"><ha-entity-picker data-property="${property}" data-value="${escapeHtml(value)}" data-label="${escapeHtml(label)}" data-domains="${domainData}" ${allowCustom} show-entity-id></ha-entity-picker></div>`;
  }

  _toggle(property, label, checked) {
    return `<label class="switch"><span>${escapeHtml(label)}</span><input type="checkbox" data-property="${property}" data-value-type="boolean" ${checked ? 'checked' : ''}></label>`;
  }

  _render() {
    if (!this.shadowRoot) return;
    const c = this._config;
    this.shadowRoot.innerHTML = `<style>${this.constructor.styles}</style><div class="editor">
      <section class="section"><h3>內容</h3><div class="grid">
        ${this._text('title', '標題', c.title, true)}
        <div class="field"><label>裝置型別</label><select data-property="device_type">${DEVICE_TYPES.map((type) => `<option value="${type}" ${type === c.device_type ? 'selected' : ''}>${escapeHtml(DEVICE_LABELS[type] || type)}</option>`).join('')}</select></div>
        <div class="field"><label>背景主題</label><select data-property="theme">${THEME_OPTIONS.map((option) => `<option value="${option.value}" ${option.value === c.theme ? 'selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}</select></div>
      </div></section>

      <section class="section"><h3>資料來源</h3>
        <p class="hint">每項用 entity picker 選擇（依 domain 過濾），不需要手打 entity id。</p>
        <div class="grid">
          ${this._entity('cover', '遮蔭 Cover · cover.*', c.cover, ['cover'])}
          ${this._entity('light_sensor', '決策光照 · sensor.*', c.light_sensor, ['sensor'])}
          ${this._entity('automation', '自動化 · automation.*', c.automation, ['automation'])}
          ${this._entity('threshold_open', '開啟門檻 · input_number.*', c.threshold_open, ['input_number'])}
          ${this._entity('threshold_close', '關閉門檻 · input_number.*', c.threshold_close, ['input_number'])}
        </div>
      </section>

      <section class="section"><h3>光照刻度</h3><div class="grid">
        ${this._text('light_label', '光照名稱（預設用 sensor 名稱，可自訂）', c.light_label, true)}
        <div class="field"><label>刻度最大值（scale_max）</label><input type="number" min="1" step="1" data-number="true" data-property="scale_max" value="${c.scale_max}"></div>
        ${this._text('unit', '單位', c.unit)}
      </div></section>

      <section class="section"><h3>顯示選項</h3><div class="grid">
        ${this._toggle('show_gauge', '光照儀表（含可拖曳門檻）', c.show_gauge)}
        ${this._toggle('show_last_action', '最後動作（因果鏈）', c.show_last_action)}
        ${this._toggle('show_confidence', '位置可信度徽章', c.show_confidence)}
        ${this._toggle('draggable_thresholds', '門檻可於面板拖曳（僅管理員）', c.draggable_thresholds)}
        ${this._toggle('show_details', '詳細（規則/資料）', c.show_details)}
      </div></section>
    </div>`;

    this.shadowRoot.querySelectorAll('ha-entity-picker').forEach((picker) => {
      picker.hass = this.hass;
      picker.value = picker.dataset.value || '';
      picker.label = picker.dataset.label || '';
      const domains = (picker.dataset.domains || '').split(',').filter(Boolean);
      if (domains.length) picker.includeDomains = domains;
    });
  }
}