import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEVICE_TYPES,
  normalizeConfig,
  configForSave,
  applyEditorChange,
  resolveShadeState,
  resolveDeviceState,
  zoneFor,
  thresholdBounds,
  positionLabel,
  confidenceLabel,
  formatLux,
  formatTriggered,
  resolveCausalChain,
  isValidEntity,
} from '../src/model.js';

test('DEVICE_TYPES ships shade in v1', () => {
  assert.deepEqual([...DEVICE_TYPES], ['shade']);
});

test('normalizeConfig fills defaults and coerces types', () => {
  const c = normalizeConfig({ title: ' 外遮蔭 ', cover: 'cover.wai_zhe_yin', scale_max: '18000', show_gauge: false, device_type: 'fan' });
  assert.equal(c.title, '外遮蔭');
  assert.equal(c.cover, 'cover.wai_zhe_yin');
  assert.equal(c.scale_max, 18000);
  assert.equal(c.show_gauge, false);
  assert.equal(c.device_type, 'shade');
  assert.equal(c.type, 'custom:uninus-greenhouse-causal-card');
});

test('normalizeConfig handles garbage input', () => {
  const c = normalizeConfig(null);
  assert.equal(c.device_type, 'shade');
  assert.equal(c.scale_max, 24000);
  assert.equal(c.show_details, false);
  assert.equal(c.unit, 'lx');
});

test('normalizeConfig: theme defaults to auto and validates', () => {
  assert.equal(normalizeConfig({}).theme, 'auto');
  assert.equal(normalizeConfig({ theme: 'dark' }).theme, 'dark');
  assert.equal(normalizeConfig({ theme: 'light' }).theme, 'light');
  assert.equal(normalizeConfig({ theme: 'neon' }).theme, 'auto');
});

test('normalizeConfig: light_label defaults empty and trims', () => {
  assert.equal(normalizeConfig({}).light_label, '');
  assert.equal(normalizeConfig({ light_label: '  自訂光照  ' }).light_label, '自訂光照');
});

test('resolveShadeState: lightName from sensor friendly_name', () => {
  const states = { 'sensor.lux': { state: '12000', attributes: { friendly_name: '溫室光照計' } } };
  const s = resolveShadeState(states, normalizeConfig({ light_sensor: 'sensor.lux' }));
  assert.equal(s.lightName, '溫室光照計');
  const none = resolveShadeState({}, normalizeConfig({ light_sensor: 'sensor.lux' }));
  assert.equal(none.lightName, null);
});

test('configForSave round-trips through normalizeConfig', () => {
  const saved = configForSave({ cover: 'cover.x', title: 'T' });
  assert.equal(saved.cover, 'cover.x');
  assert.equal(saved.title, 'T');
  assert.equal(saved.type, 'custom:uninus-greenhouse-causal-card');
});

test('applyEditorChange only touches known keys', () => {
  const c = normalizeConfig({});
  const next = applyEditorChange(c, { property: 'cover', value: 'cover.a' });
  assert.equal(next.cover, 'cover.a');
  const ignored = applyEditorChange(c, { property: 'evil', value: 'x' });
  assert.equal(ignored.evil, undefined);
});

test('isValidEntity matches domain.entity', () => {
  assert.equal(isValidEntity('cover.wai_zhe_yin'), true);
  assert.equal(isValidEntity('input_number.outer_shade_open_th'), true);
  assert.equal(isValidEntity('not an entity'), false);
  assert.equal(isValidEntity(''), false);
});

test('thresholdBounds sorts open/close regardless of order', () => {
  assert.deepEqual(thresholdBounds(8000, 18000), { low: 8000, high: 18000 });
  assert.deepEqual(thresholdBounds(15000, 8000), { low: 8000, high: 15000 });
  assert.equal(thresholdBounds(null, 18000), null);
});

test('zoneFor: below / between / above + unknown', () => {
  assert.equal(zoneFor(5000, 8000, 18000), 'green');
  assert.equal(zoneFor(12000, 8000, 18000), 'amber');
  assert.equal(zoneFor(20000, 8000, 18000), 'red');
  assert.equal(zoneFor(5000, 15000, 8000), 'green');
  assert.equal(zoneFor(16000, 15000, 8000), 'red');
  assert.equal(zoneFor(null, 8000, 18000), 'unknown');
  assert.equal(zoneFor(12000, null, 18000), 'unknown');
});

test('resolveShadeState reads cover / light / thresholds / automation', () => {
  const states = {
    'cover.wai_zhe_yin': { state: 'open', attributes: { current_position: 50, coverage_position: 50, position_confidence: 'estimated' } },
    'sensor.light': { state: '12000' },
    'input_number.open_th': { state: '8000' },
    'input_number.close_th': { state: '18000' },
    'automation.outer_shade': { state: 'on', attributes: { last_triggered: '2026-12-17T14:20:00' } },
  };
  const config = normalizeConfig({ cover: 'cover.wai_zhe_yin', light_sensor: 'sensor.light', threshold_open: 'input_number.open_th', threshold_close: 'input_number.close_th', automation: 'automation.outer_shade' });
  const s = resolveShadeState(states, config);
  assert.equal(s.coverage, 50);
  assert.equal(s.openness, 50);
  assert.equal(s.confidence, 'estimated');
  assert.equal(s.moving, false);
  assert.equal(s.lux, 12000);
  assert.equal(s.openTh, 8000);
  assert.equal(s.closeTh, 18000);
  assert.equal(s.lastTriggered, '2026-12-17T14:20:00');
  assert.equal(s.automationState, 'on');
  assert.equal(s.automationOn, true);
});

test('resolveShadeState: automation off and missing', () => {
  const off = resolveShadeState({ 'automation.x': { state: 'off' } }, normalizeConfig({ automation: 'automation.x' }));
  assert.equal(off.automationState, 'off');
  assert.equal(off.automationOn, false);
  const none = resolveShadeState({}, normalizeConfig({ automation: 'automation.x' }));
  assert.equal(none.hasAutomation, false);
  assert.equal(none.automationOn, false);
});

test('resolveShadeState: coverage falls back to 100 - current_position', () => {
  const s = resolveShadeState({ 'cover.x': { state: 'closed', attributes: { current_position: 0 } } }, normalizeConfig({ cover: 'cover.x' }));
  assert.equal(s.coverage, 100);
});

test('resolveShadeState: moving state + estimated confidence default', () => {
  const s = resolveShadeState({ 'cover.x': { state: 'closing', attributes: {} } }, normalizeConfig({ cover: 'cover.x' }));
  assert.equal(s.moving, true);
  assert.equal(s.confidence, 'estimated');
});

test('resolveShadeState: missing cover yields unknown', () => {
  const s = resolveShadeState({}, normalizeConfig({ cover: 'cover.missing' }));
  assert.equal(s.hasCover, false);
  assert.equal(s.coverage, null);
  assert.equal(s.confidence, 'unknown');
});

test('resolveDeviceState dispatches by device_type', () => {
  const s = resolveDeviceState('shade', {}, normalizeConfig({}));
  assert.equal(s.deviceType, 'shade');
});

test('positionLabel maps coverage to big / sub', () => {
  assert.equal(positionLabel(0).big, '全開');
  assert.equal(positionLabel(5).big, '全開');
  assert.equal(positionLabel(50).big, '半開');
  assert.equal(positionLabel(95).big, '全關');
  assert.equal(positionLabel(null).big, '—');
  assert.equal(positionLabel(null).unknown, true);
});

test('confidenceLabel maps levels', () => {
  assert.equal(confidenceLabel('calibrated'), '已校正');
  assert.equal(confidenceLabel('estimated'), '估算');
  assert.equal(confidenceLabel('unknown'), '未知');
});

test('formatLux uses thousands separators', () => {
  assert.equal(formatLux(12000), '12,000');
  assert.equal(formatLux(8000), '8,000');
  assert.equal(formatLux(null), '—');
});

test('formatTriggered renders HH:MM + relative ago', () => {
  const now = new Date('2026-12-17T16:20:00');
  const r = formatTriggered('2026-12-17T14:20:00', now);
  assert.equal(r.time, '14:20');
  assert.equal(r.ago, '2 小時前');
  assert.deepEqual(formatTriggered(null), { time: '—', ago: '' });
});

test('resolveCausalChain derives reason from zone + result from position', () => {
  const state = { lux: 12000, openTh: 8000, closeTh: 18000, coverage: 50, lastTriggered: '2026-12-17T14:20:00' };
  const chain = resolveCausalChain(state, new Date('2026-12-17T16:20:00'));
  assert.equal(chain.zone, 'amber');
  assert.equal(chain.reason, '光照在遲滯區 · 維持');
  assert.equal(chain.result, '半開');
  assert.equal(chain.time, '14:20');
  assert.equal(chain.derived, true);
});