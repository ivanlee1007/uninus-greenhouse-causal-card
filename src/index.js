import { UninusGreenhouseCausalCard } from './card.js';
import { UninusGreenhouseCausalCardEditor } from './editor.js';

const CARD_TAG='uninus-greenhouse-causal-card';
const EDITOR_TAG='uninus-greenhouse-causal-card-editor';
const VERSION=__CARD_VERSION__;
if(!customElements.get(EDITOR_TAG))customElements.define(EDITOR_TAG,UninusGreenhouseCausalCardEditor);
if(!customElements.get(CARD_TAG))customElements.define(CARD_TAG,UninusGreenhouseCausalCard);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type===CARD_TAG))window.customCards.push({
  type:CARD_TAG,
  name:'UNiNUS Greenhouse Causal Card',
  description:'Greenhouse causal card — shows why a facility device (shade) is in its current state, with draggable light thresholds.',
  preview:true,
  documentationURL:'https://github.com/ivanlee1007/uninus-greenhouse-causal-card',
});
console.info(`%c UNiNUS GREENHOUSE CAUSAL CARD %c v${VERSION} `,'color:#10241d;background:#ffd54a;font-weight:800;padding:3px 6px','color:#fff;background:#18382e;padding:3px 6px');