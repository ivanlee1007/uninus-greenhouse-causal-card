/* UNiNUS Greenhouse Causal Card v0.1.0 | MIT */
var M=Object.freeze(["shade"]),y=Object.freeze({type:"custom:uninus-greenhouse-causal-card",title:"",device_type:"shade",cover:"",light_sensor:"",automation:"",threshold_open:"",threshold_close:"",scale_max:24e3,unit:"lx",show_gauge:!0,show_last_action:!0,show_confidence:!0,draggable_thresholds:!0,show_details:!1}),O=Object.freeze({columns:"full",min_columns:4});var V=new Set(["calibrated","estimated","unknown"]),K=Object.keys(y).filter(s=>s!=="type");function h(s,e=""){return typeof s=="string"?s.trim():e}function x(s,e){return typeof s=="boolean"?s:e}function _(...s){for(let e of s){if(e==null||e==="")continue;let t=Number(e);if(Number.isFinite(t))return t}return null}function d(s){let e=s&&typeof s=="object"?s:{},t=Number(e.scale_max);return{type:y.type,title:h(e.title),device_type:M.includes(e.device_type)?e.device_type:"shade",cover:h(e.cover),light_sensor:h(e.light_sensor),automation:h(e.automation),threshold_open:h(e.threshold_open),threshold_close:h(e.threshold_close),scale_max:Number.isFinite(t)&&t>0?Math.round(t):y.scale_max,unit:h(e.unit,y.unit),show_gauge:x(e.show_gauge,!0),show_last_action:x(e.show_last_action,!0),show_confidence:x(e.show_confidence,!0),draggable_thresholds:x(e.draggable_thresholds,!0),show_details:x(e.show_details,!1)}}function P(s){return{...d(s)}}function G(s,e){let t={...d(s)},{property:a,value:o}=e||{};return K.includes(a)&&(t[a]=o),d(t)}function I(s,e){let t=s||{},a=t[e.cover],o=t[e.light_sensor],i=t[e.threshold_open],l=t[e.threshold_close],r=t[e.automation],n=a&&a.attributes||{},c=_(n.coverage_position),f=_(n.current_position);c===null&&f!==null&&(c=100-f);let m=V.has(n.position_confidence)?n.position_confidence:a?"estimated":"unknown",S=a?.state==="opening"||a?.state==="closing";return{deviceType:"shade",hasCover:!!a,coverState:a?.state??null,coverage:c,openness:f,confidence:m,moving:S,lux:_(o?.state),openTh:_(i?.state),closeTh:_(l?.state),lastTriggered:r?.attributes?.last_triggered??null,hasAutomation:!!r}}var X=Object.freeze({shade:I});function q(s,e,t){return(X[s]||I)(e,t)}function Y(s,e){return!Number.isFinite(s)||!Number.isFinite(e)?null:{low:Math.min(s,e),high:Math.max(s,e)}}function N(s,e,t){let a=Y(e,t);return!a||!Number.isFinite(s)?"unknown":s<a.low?"green":s>a.high?"red":"amber"}function L(s){if(!Number.isFinite(s))return{big:"\u2014",sub:"\u4F4D\u7F6E\u672A\u77E5",unknown:!0};let e=Math.round(s);return s<=10?{big:"\u5168\u958B",sub:"\u7121\u906E\u852D\u90E8\u7F72",unknown:!1}:s>=90?{big:"\u5168\u95DC",sub:"\u5B8C\u5168\u90E8\u7F72",unknown:!1}:{big:"\u534A\u958B",sub:`\u906E\u852D\u90E8\u7F72 ${e}%`,unknown:!1}}function U(s){return{calibrated:"\u5DF2\u6821\u6B63",estimated:"\u4F30\u7B97",unknown:"\u672A\u77E5"}[s]||"\u672A\u77E5"}function w(s){return Number.isFinite(s)?Number(s).toLocaleString("en-US"):"\u2014"}function J(s,e){if(!s)return{time:"\u2014",ago:""};let t=new Date(s);if(Number.isNaN(t.getTime()))return{time:"\u2014",ago:""};let a=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),l=(e?new Date(e):new Date).getTime()-t.getTime(),r=Math.round(l/6e4),n="";return r>=0&&r<1?n="\u525B\u89E6\u53D1":r>=1&&r<60?n=`${r} \u5206\u949F\u524D`:r>=60&&r<1440?n=`${Math.round(r/60)} \u5C0F\u6642\u524D`:n=`${Math.floor(r/1440)} \u5929\u524D`,{time:`${a}:${o}`,ago:n}}function j(s,e){let t=N(s.lux,s.openTh,s.closeTh),a={green:"\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB",amber:"\u5149\u7167\u5728\u9072\u6EEF\u5340 \xB7 \u7DAD\u6301",red:"\u5149\u7167\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB",unknown:"\u5149\u7167\u6216\u9580\u6ABB\u8CC7\u6599\u4E0D\u5B8C\u6574"}[t],o=L(s.coverage),i=J(s.lastTriggered,e);return{zone:t,reason:a,result:o.big,time:i.time,ago:i.ago,derived:!0}}var p=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),g=500,B=2e3,Z={green:"var(--causal-green)",amber:"var(--causal-amber)",red:"var(--causal-red)",unknown:"var(--secondary-text-color,#51636c)"},Q={green:"\u652F\u6301\u958B\u555F",amber:"\u7DAD\u6301\uFF08\u9072\u6EEF\uFF09",red:"\u652F\u6301\u95DC\u9589",unknown:"\u8CC7\u6599\u4E0D\u8DB3"},W='<svg class="la-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',k=class extends HTMLElement{static styles=`
    :host{display:block;min-width:0}
    .causal-card{--causal-green:#1f883d;--causal-amber:#c2810a;--causal-red:#d93a3a;
      position:relative;display:block;width:100%;box-sizing:border-box;padding:14px 16px 11px;border-radius:16px;
      background:var(--card-background-color,#fff);color:var(--primary-text-color,#15262e);
      border:1px solid var(--divider-color,rgba(20,40,50,.1));box-shadow:var(--material-card-shadow,0 2px 6px rgba(20,40,50,.12));
      font-family:var(--paper-font-body1_-_font-family,"Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif)}
    .causal-card *{box-sizing:border-box}
    .hdr{display:flex;align-items:center;gap:8px;margin-bottom:11px}
    .hdr .ico{width:22px;height:22px;flex:0 0 22px;color:var(--causal-amber)}
    .hdr .title{font-size:19px;font-weight:800;letter-spacing:.5px}
    .hdr .pills{margin-left:auto;display:flex;gap:6px}
    .hp{font-size:10px;font-weight:700;padding:3px 9px;border-radius:999px;letter-spacing:.3px;white-space:nowrap}
    .hp.auto{background:color-mix(in srgb,var(--causal-green) 16%,transparent);color:var(--causal-green)}
    .hp.idle{background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent);color:var(--secondary-text-color,#51636c)}
    .hp.moving{background:color-mix(in srgb,var(--causal-amber) 18%,transparent);color:var(--causal-amber)}
    .pos{display:flex;gap:15px;align-items:center;margin:0 0 12px}
    .glyph{position:relative;width:50px;height:64px;flex:0 0 50px}
    .glyph .roller{position:absolute;top:0;left:0;right:0;height:8px;border-radius:4px;z-index:2;background:linear-gradient(180deg,#bcc9d0,#94a6af);box-shadow:0 1px 2px rgba(20,40,50,.2)}
    .glyph .stage{position:absolute;top:8px;left:0;right:0;bottom:0}
    .glyph .fabric{position:absolute;top:0;left:3px;right:3px;height:0;border-radius:0 0 2px 2px;background:linear-gradient(180deg,#5b7682,#3e5b67 55%,#33505c);box-shadow:0 3px 7px rgba(20,40,50,.22);transition:height .5s cubic-bezier(.2,.8,.2,1)}
    .glyph .fabric::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2.5px;background:#27424d;border-radius:0 0 2px 2px}
    .glyph.unknown .fabric{opacity:.32}
    .pos-txt{min-width:0}
    .pos-txt .big-row{display:flex;align-items:baseline;gap:7px}
    .pos-txt .big{font-size:26px;font-weight:800;line-height:1.05}
    .conf{font-size:9.5px;font-weight:700;padding:1.5px 7px;border-radius:999px;white-space:nowrap}
    .conf.calibrated{background:color-mix(in srgb,var(--causal-green) 14%,transparent);color:var(--causal-green)}
    .conf.estimated{background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent);color:var(--secondary-text-color,#51636c)}
    .conf.unknown{background:color-mix(in srgb,var(--causal-red) 12%,transparent);color:var(--causal-red)}
    .pos-txt .sub{font-size:11.5px;color:var(--secondary-text-color,#51636c);margin-top:3px;line-height:1.5}
    .g-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:2px}
    .g-cap{font-size:11px;color:var(--secondary-text-color,#51636c)}
    .g-val{font-size:24px;font-weight:800;line-height:1}
    .g-val small{font-size:12px;font-weight:600;color:var(--secondary-text-color,#51636c);margin-left:2px}
    .g-head .status{margin-left:auto}
    .status{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:3px 11px;border-radius:999px}
    .status .d{width:8px;height:8px;border-radius:50%;background:currentColor}
    .status.green{background:color-mix(in srgb,var(--causal-green) 13%,transparent);color:var(--causal-green)}
    .status.amber{background:color-mix(in srgb,var(--causal-amber) 15%,transparent);color:var(--causal-amber)}
    .status.red{background:color-mix(in srgb,var(--causal-red) 13%,transparent);color:var(--causal-red)}
    .status.unknown{background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent);color:var(--secondary-text-color,#51636c)}
    .gauge-wrap{position:relative;height:56px;margin:2px 0 4px}
    .gauge{position:absolute;left:0;right:0;top:28px;height:12px;border-radius:6px;box-shadow:inset 0 1px 2px rgba(20,40,50,.18);background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent)}
    .gchip{position:absolute;top:1px;transform:translateX(-50%);font-size:9.5px;font-weight:700;white-space:nowrap;padding:1px 7px;border-radius:999px;background:var(--card-background-color,#fff);box-shadow:0 1px 3px rgba(20,40,50,.18);pointer-events:none;z-index:4;border:1px solid var(--divider-color,rgba(20,40,50,.1))}
    .gchip.o{color:var(--causal-green)} .gchip.c{color:var(--causal-red)}
    .gchip.flash{color:#fff}
    .gchip.o.flash{background:var(--causal-green);border-color:var(--causal-green)}
    .gchip.c.flash{background:var(--causal-red);border-color:var(--causal-red)}
    .grip{position:absolute;top:18px;width:7px;height:32px;margin-left:-3.5px;border-radius:4px;z-index:3;border:1.5px solid #fff;box-shadow:0 1px 4px rgba(20,40,50,.4);touch-action:none}
    .grip.o{background:var(--causal-green)} .grip.c{background:var(--causal-red)}
    .grip.draggable{cursor:grab}
    .grip.draggable:active{cursor:grabbing;filter:brightness(1.12)}
    .grip.draggable:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}
    .grip::after{content:"";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:2px;height:12px;border-radius:1px;background:rgba(255,255,255,.85)}
    .grip[aria-disabled=true]{cursor:default;opacity:.72}
    .needle{position:absolute;top:16px;width:2px;height:24px;margin-left:-1px;background:var(--primary-text-color,#15262e);border-radius:2px;box-shadow:0 0 0 1px var(--card-background-color,#fff);z-index:5;pointer-events:none}
    .needle::after{content:"\u76EE\u524D";position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:2px;font-size:8px;font-weight:700;color:#fff;background:var(--primary-text-color,#15262e);border-radius:3px;padding:0 4px;white-space:nowrap;line-height:1.6}
    .g-edge{position:absolute;top:43px;left:0;font-size:9px;color:var(--secondary-text-color,#51636c)}
    .g-edge.max{left:auto;right:0}
    .la{background:color-mix(in srgb,var(--primary-color,#0a6ed1) 5%,transparent);border:1px solid color-mix(in srgb,var(--primary-color,#0a6ed1) 15%,transparent);border-left:3px solid var(--primary-color,#0a6ed1);border-radius:9px;padding:7px 11px}
    .la-top{display:flex;align-items:baseline;gap:8px;margin-bottom:5px}
    .la-lbl{font-size:10.5px;color:var(--secondary-text-color,#51636c);font-weight:700}
    .la-time{margin-left:auto;font-size:10.5px;color:var(--secondary-text-color,#51636c)}
    .la-cause{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:12px}
    .la-reason{display:flex;align-items:center;gap:5px}
    .la-sun{width:14px;height:14px;flex:0 0 14px;color:var(--causal-amber)}
    .la-arw{color:var(--secondary-text-color,#7d93a6);font-weight:700}
    .la .pill{font-size:10.5px;font-weight:700;padding:2.5px 9px;border-radius:999px}
    .la .pill.done{background:color-mix(in srgb,var(--causal-green) 14%,transparent);color:var(--causal-green)}
    details{margin-top:9px;border-top:1px solid var(--divider-color,rgba(20,40,50,.1));padding-top:7px}
    summary{cursor:pointer;font-size:11px;color:var(--secondary-text-color,#51636c);list-style:none}
    summary::-webkit-details-marker{display:none}
    summary::before{content:"\u25B8 ";color:var(--primary-color,#0a6ed1)}
    .more{font-size:10.5px;color:var(--secondary-text-color,#51636c);line-height:1.6;margin-top:6px}
    .more b{color:var(--primary-text-color,#15262e)}
    .empty{padding:8px 2px;color:var(--secondary-text-color,#51636c);font-size:12px;line-height:1.6}
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=d({}),this._hass=null,this._draft={o:null,c:null},this._dragging=null,this._commitTimers={},this._flashTimers={},this._boundKeydown=e=>this._onKeydown(e)}set hass(e){this._hass=e,this._dragging?this._paintGauge():(this._reconcileDraft(),this._render())}get hass(){return this._hass}setConfig(e){this._config=d(e),this._render()}connectedCallback(){this._render()}disconnectedCallback(){for(let e of Object.values(this._commitTimers))clearTimeout(e);for(let e of Object.values(this._flashTimers))clearTimeout(e)}static getConfigElement(){return document.createElement("uninus-greenhouse-causal-card-editor")}static getStubConfig(){return{type:"custom:uninus-greenhouse-causal-card",title:"\u5916\u906E\u852D",device_type:"shade",cover:"cover.wai_zhe_yin",light_sensor:"sensor.si_qu_guang_zhao_du_ping_jun_zhi",automation:"automation.outer_shade",threshold_open:"input_number.outer_shade_open_th",threshold_close:"input_number.outer_shade_close_th"}}static getGridOptions(){return O}_state(){return q(this._config.device_type,this._hass&&this._hass.states,this._config)}_thresholds(e){return{open:this._draft.o??e.openTh,close:this._draft.c??e.closeTh}}_canDrag(){return!this._config.draggable_thresholds||!this._hass?!1:this._hass.user&&this._hass.user.is_admin===!0}_reconcileDraft(){let e=this._state();this._draft.o!=null&&e.openTh===this._draft.o&&(this._draft.o=null),this._draft.c!=null&&e.closeTh===this._draft.c&&(this._draft.c=null)}_render(){if(!this.shadowRoot)return;let e=this._config,t=this._state(),a=e.title||(t.hasCover?"\u906E\u852D":"\u906E\u852D\u56E0\u679C\u5361"),o=L(t.coverage),i=this._canDrag(),l=!e.cover&&!e.light_sensor,r;l?r='<div class="empty">\u5C1A\u672A\u8A2D\u5B9A\u4F86\u6E90 entity\u3002\u8ACB\u7DE8\u8F2F\u5361\u7247\uFF0C\u9078\u64C7\u906E\u852D Cover \u8207\u6C7A\u7B56\u5149\u7167 sensor\u3002</div>':r=this._renderBody(t,o,i),this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style>
      <div class="causal-card" part="card">
        <div class="hdr">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="3" rx="1"/><path d="M6 6.5v8.5h12V6.5"/><path d="M6 9.5h12M6 12.5h12"/><path d="M12 15v3.4"/><circle cx="12" cy="19.6" r="1.1"/></svg>
          <span class="title">${p(a)}</span>
          <span class="pills">${this._renderPills(t)}</span>
        </div>
        ${r}
      </div>`,l||(this._attachInteractions(),this._paintGauge())}_renderPills(e){let t=e.hasAutomation?'<span class="hp auto">\u81EA\u52D5</span>':"",a=e.moving?'<span class="hp moving">\u79FB\u52D5\u4E2D</span>':'<span class="hp idle">\u5F85\u6A5F</span>';return t+a}_renderBody(e,t,a){let o=this._config,i=o.show_confidence?`<span class="conf ${e.coverage==null?"unknown":e.confidence}">${U(e.coverage==null?"unknown":e.confidence)}</span>`:"",l=o.show_gauge?this._renderGauge(a):"",r=o.show_last_action?this._renderLastAction(e):"",n=o.show_details?this._renderDetails(e):"";return`
      <div class="pos">
        <div class="glyph ${t.unknown?"unknown":""}"><div class="roller"></div><div class="stage"><div class="fabric" data-fabric style="height:${t.unknown?0:Math.max(0,Math.min(100,e.coverage))}%"></div></div></div>
        <div class="pos-txt">
          <div class="big-row"><span class="big" data-big>${p(t.big)}</span>${i}</div>
          <div class="sub" data-sub>${p(t.sub)}</div>
        </div>
      </div>
      ${l}
      ${r}
      ${n}`}_renderGauge(e){let t=this._config,a=e?"":'aria-disabled="true"',o=e?"draggable":"",i=t.scale_max>=1e3?`${Math.round(t.scale_max/1e3)}k`:String(t.scale_max);return`
      <div class="g-head">
        <span class="g-cap">\u6C7A\u7B56\u5149\u7167 \xB7 \u56DB\u5340\u5E73\u5747</span>
        <span class="g-val" data-gval>\u2014</span>
        <span class="status unknown" data-status><i class="d"></i><span class="status-txt" data-status-txt>\u8F09\u5165\u4E2D</span></span>
      </div>
      <div class="gauge-wrap">
        <div class="gauge" data-gauge></div>
        <span class="gchip o" data-chip-o>\u2014</span>
        <span class="gchip c" data-chip-c>\u2014</span>
        <div class="grip o ${o}" data-grip="o" role="slider" tabindex="${e?0:-1}" aria-label="\u958B\u555F\u9580\u6ABB ${p(t.unit)}" aria-valuemin="0" aria-valuemax="${t.scale_max}" ${a}></div>
        <div class="grip c ${o}" data-grip="c" role="slider" tabindex="${e?0:-1}" aria-label="\u95DC\u9589\u9580\u6ABB ${p(t.unit)}" aria-valuemin="0" aria-valuemax="${t.scale_max}" ${a}></div>
        <div class="needle" data-needle></div>
        <span class="g-edge">0</span>
        <span class="g-edge max">${p(i)}</span>
      </div>`}_renderLastAction(e){let t=j(e),a=[t.time,t.ago].filter(Boolean).join(" \xB7 ");return`
      <div class="la">
        <div class="la-top"><span class="la-lbl">\u6700\u5F8C\u52D5\u4F5C \xB7 \u5149\u7167\u6C7A\u7B56</span><span class="la-time">${p(a)}</span></div>
        <div class="la-cause">
          <span class="la-reason">${W}${p(t.reason)}</span>
          <span class="la-arw">\u2192</span>
          <span class="pill done">\u25CF ${p(t.result)}</span>
        </div>
      </div>`}_renderDetails(e){let t=this._config;return`
      <details><summary>\u898F\u5247 \xB7 \u8CC7\u6599</summary><div class="more">
        <b>\u898F\u5247</b>\uFF1A\u56DB\u5340\u5E73\u5747\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB\u6301\u7EED \u2192 \u958B\uFF1B\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB\u6301\u7EED \u2192 \u95DC\uFF08\u9072\u6EEF\u5340\u5167\u7DAD\u6301\uFF09\u3002<br>
        <b>\u8CC7\u6599</b>\uFF1A\u4F4D\u7F6E\u8B80\u81EA rollup \u6574\u5408 cover\uFF08current_position\uFF0Fcoverage_position\uFF09\uFF0C\u70BA\u4F30\u7B97\u4F4D\u7F6E\u3001\u975E\u7269\u7406\u56DE\u6388\uFF1B\u9580\u6ABB\u4F86\u81EA input_number\uFF0C\u53EF\u5728\u8272\u5E26\u4E0A\u76F4\u63A5\u62D6\u66F3\u8ABF\u6574\u3002
      </div></details>`}_paintGauge(){let e=this.shadowRoot;if(!e||!e.querySelector("[data-gauge]"))return;let t=this._config,a=this._state(),{open:o,close:i}=this._thresholds(a),l=t.scale_max||24e3,r=F=>Number.isFinite(F)?Math.max(0,Math.min(100,F/l*100)):0,n=r(o),c=r(i),f=r(a.lux),m=N(a.lux,o,i),S=e.querySelector("[data-gauge]");S.style.background=`linear-gradient(90deg,
      color-mix(in srgb, var(--causal-green) 72%, transparent) 0%,
      color-mix(in srgb, var(--causal-green) 72%, transparent) ${n}%,
      color-mix(in srgb, #e0a528 78%, transparent) ${n}%,
      color-mix(in srgb, #e0a528 78%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) 100%)`;let D=e.querySelector("[data-needle]");D&&(D.style.left=`${f}%`);let T=e.querySelector('[data-grip="o"]'),E=e.querySelector('[data-grip="c"]');T&&(T.style.left=`${n}%`,Number.isFinite(o)&&T.setAttribute("aria-valuenow",String(o))),E&&(E.style.left=`${c}%`,Number.isFinite(i)&&E.setAttribute("aria-valuenow",String(i)));let b=e.querySelector("[data-chip-o]"),v=e.querySelector("[data-chip-c]");b&&(b.style.left=`${n}%`,b.classList.contains("flash")||(b.textContent=`${w(o)} \u958B\u555F`)),v&&(v.style.left=`${c}%`,v.classList.contains("flash")||(v.textContent=`${w(i)} \u95DC\u9589`));let R=e.querySelector("[data-status]"),A=e.querySelector("[data-status-txt]");R&&(R.className=`status ${m}`),A&&(A.textContent=Q[m]);let z=e.querySelector("[data-gval]");z&&(z.innerHTML=`${w(a.lux)}<small>${p(t.unit)}</small>`,z.style.color=Z[m])}_attachInteractions(){this.shadowRoot.querySelectorAll("[data-grip]").forEach(t=>{let a=t.dataset.grip;t.addEventListener("pointerdown",o=>this._onPointerDown(o,t,a)),t.addEventListener("pointermove",o=>this._onPointerMove(o,a)),t.addEventListener("pointerup",o=>this._onPointerUp(o,t,a)),t.addEventListener("pointercancel",o=>this._onPointerUp(o,t,a)),t.addEventListener("keydown",o=>this._onKeydown(o,t,a))})}_valueFromPointer(e,t){let a=this.shadowRoot.querySelector("[data-gauge]");if(!a)return null;let o=a.getBoundingClientRect();if(!o.width)return null;let l=(e.clientX-o.left)/o.width*(this._config.scale_max||24e3);return this._clampThreshold(t,Math.round(l/g)*g)}_clampThreshold(e,t){let a=this._config.scale_max||24e3,o=this._state(),{open:i,close:l}=this._thresholds(o),r=Math.max(0,Math.min(a,t));if(e==="o"){let n=Number.isFinite(l)?l-B:a;r=Math.min(r,n)}else{let n=Number.isFinite(i)?i+B:0;r=Math.max(r,n)}return Math.max(0,Math.min(a,r))}_onPointerDown(e,t,a){if(!this._canDrag())return;e.preventDefault(),this._dragging=a;try{t.setPointerCapture(e.pointerId)}catch{}let o=this._valueFromPointer(e,a);o!=null&&(this._draft[a]=o,this._paintGauge())}_onPointerMove(e,t){if(this._dragging!==t)return;let a=this._valueFromPointer(e,t);a!=null&&(this._draft[t]=a,this._paintGauge())}_onPointerUp(e,t,a){if(this._dragging===a){this._dragging=null;try{t.releasePointerCapture(e.pointerId)}catch{}this._commitThreshold(a),this._flashChip(a)}}_onKeydown(e,t,a){if(!this._canDrag())return;let o=0;if(e.key==="ArrowRight"||e.key==="ArrowUp")o=g;else if(e.key==="ArrowLeft"||e.key==="ArrowDown")o=-g;else if(e.key==="PageUp")o=g*4;else if(e.key==="PageDown")o=-g*4;else return;e.preventDefault();let i=this._state(),{open:l,close:r}=this._thresholds(i),n=a==="o"?l:r;if(!Number.isFinite(n))return;let c=this._clampThreshold(a,n+o);this._draft[a]=c,this._paintGauge(),this._commitThreshold(a),this._flashChip(a)}_commitThreshold(e){clearTimeout(this._commitTimers[e]),this._commitTimers[e]=setTimeout(()=>{let t=this._draft[e];if(t==null)return;let a=e==="o"?this._config.threshold_open:this._config.threshold_close;!a||!this._hass||typeof this._hass.callService!="function"||Promise.resolve(this._hass.callService("input_number","set_value",{entity_id:a,value:t})).catch(o=>{this._draft[e]=null,this._paintGauge(),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`\u9580\u6ABB\u5BEB\u5165\u5931\u6557\uFF1A${o&&o.message?o.message:o}`},bubbles:!0,composed:!0}))})},350)}_flashChip(e){let t=this.shadowRoot.querySelector(e==="o"?"[data-chip-o]":"[data-chip-c]");t&&(t.classList.add("flash"),t.textContent="\u2713 \u5DF2\u5199\u5165",clearTimeout(this._flashTimers[e]),this._flashTimers[e]=setTimeout(()=>{t.classList.remove("flash"),this._paintGauge()},1200))}};var u=s=>String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ee={shade:"\u906E\u852D\uFF08shade\uFF09"},$=class extends HTMLElement{static styles=`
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
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=d({}),this._hass=null,this._boundChange=e=>this._handleChange(e),this.shadowRoot.addEventListener("change",this._boundChange),this.shadowRoot.addEventListener("value-changed",this._boundChange)}set hass(e){let t=!this._hass;this._hass=e,t?this._render():this.shadowRoot?.querySelectorAll("ha-entity-picker").forEach(a=>{a.hass=e})}get hass(){return this._hass}setConfig(e){this._config=d(e),this._render()}connectedCallback(){this._render()}_emit(e){this._config=d(e),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:P(this._config)},bubbles:!0,composed:!0})),this._render()}_handleChange(e){let t=e.target.closest?.("[data-property]")||e.target;if(!t?.dataset?.property||t.localName==="ha-entity-picker"&&e.type!=="value-changed")return;let a=t.dataset.valueType,o=e.detail?.value??(a==="boolean"?t.checked:t.value??"");t.dataset.number==="true"&&(o=Number(o)),this._emit(G(this._config,{property:t.dataset.property,value:o}))}_text(e,t,a,o=!1){return`<div class="field ${o?"full":""}"><label>${u(t)}</label><input data-property="${e}" value="${u(a)}"></div>`}_entity(e,t,a,o=[]){let i=u(o.join(",")),l=o.length?"":"allow-custom-entity";return customElements.get("ha-entity-picker")?`<div class="field"><ha-entity-picker data-property="${e}" data-value="${u(a)}" data-label="${u(t)}" data-domains="${i}" ${l} show-entity-id></ha-entity-picker></div>`:`<div class="field"><label>${u(t)}</label><input data-property="${e}" value="${u(a)}" placeholder="domain.entity"></div>`}_toggle(e,t,a){return`<label class="switch"><span>${u(t)}</span><input type="checkbox" data-property="${e}" data-value-type="boolean" ${a?"checked":""}></label>`}_render(){if(!this.shadowRoot)return;let e=this._config;this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style><div class="editor">
      <section class="section"><h3>\u5167\u5BB9</h3><div class="grid">
        ${this._text("title","\u6A19\u984C",e.title,!0)}
        <div class="field"><label>\u88DD\u7F6E\u578B\u5225</label><select data-property="device_type">${M.map(t=>`<option value="${t}" ${t===e.device_type?"selected":""}>${u(ee[t]||t)}</option>`).join("")}</select></div>
      </div></section>

      <section class="section"><h3>\u8CC7\u6599\u4F86\u6E90</h3>
        <p class="hint">\u6BCF\u9805\u7528 entity picker \u9078\u64C7\uFF08\u4F9D domain \u904E\u6FFE\uFF09\uFF0C\u4E0D\u9700\u8981\u624B\u6253 entity id\u3002</p>
        <div class="grid">
          ${this._entity("cover","\u906E\u852D Cover \xB7 cover.*",e.cover,["cover"])}
          ${this._entity("light_sensor","\u6C7A\u7B56\u5149\u7167 \xB7 sensor.*",e.light_sensor,["sensor"])}
          ${this._entity("automation","\u81EA\u52D5\u5316 \xB7 automation.*",e.automation,["automation"])}
          ${this._entity("threshold_open","\u958B\u555F\u9580\u6ABB \xB7 input_number.*",e.threshold_open,["input_number"])}
          ${this._entity("threshold_close","\u95DC\u9589\u9580\u6ABB \xB7 input_number.*",e.threshold_close,["input_number"])}
        </div>
      </section>

      <section class="section"><h3>\u5149\u7167\u523B\u5EA6</h3><div class="grid">
        <div class="field"><label>\u523B\u5EA6\u6700\u5927\u503C\uFF08scale_max\uFF09</label><input type="number" min="1" step="1" data-number="true" data-property="scale_max" value="${e.scale_max}"></div>
        ${this._text("unit","\u55AE\u4F4D",e.unit)}
      </div></section>

      <section class="section"><h3>\u986F\u793A\u9078\u9805</h3><div class="grid">
        ${this._toggle("show_gauge","\u5149\u7167\u5100\u8868\uFF08\u542B\u53EF\u62D6\u66F3\u9580\u6ABB\uFF09",e.show_gauge)}
        ${this._toggle("show_last_action","\u6700\u5F8C\u52D5\u4F5C\uFF08\u56E0\u679C\u93C8\uFF09",e.show_last_action)}
        ${this._toggle("show_confidence","\u4F4D\u7F6E\u53EF\u4FE1\u5EA6\u5FBD\u7AE0",e.show_confidence)}
        ${this._toggle("draggable_thresholds","\u9580\u6ABB\u53EF\u65BC\u9762\u677F\u62D6\u66F3\uFF08\u50C5\u7BA1\u7406\u54E1\uFF09",e.draggable_thresholds)}
        ${this._toggle("show_details","\u8A73\u7D30\uFF08\u898F\u5247/\u8CC7\u6599\uFF09",e.show_details)}
      </div></section>
    </div>`,this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(t=>{t.hass=this.hass,t.value=t.dataset.value||"",t.label=t.dataset.label||"";let a=(t.dataset.domains||"").split(",").filter(Boolean);a.length&&(t.includeDomains=a)})}};var C="uninus-greenhouse-causal-card",H="uninus-greenhouse-causal-card-editor",te="0.1.0";customElements.get(H)||customElements.define(H,$);customElements.get(C)||customElements.define(C,k);window.customCards=window.customCards||[];window.customCards.some(s=>s.type===C)||window.customCards.push({type:C,name:"UNiNUS Greenhouse Causal Card",description:"Greenhouse causal card \u2014 shows why a facility device (shade) is in its current state, with draggable light thresholds.",preview:!0,documentationURL:"https://github.com/ivanlee1007/uninus-greenhouse-causal-card"});console.info(`%c UNiNUS GREENHOUSE CAUSAL CARD %c v${te} `,"color:#10241d;background:#ffd54a;font-weight:800;padding:3px 6px","color:#fff;background:#18382e;padding:3px 6px");
