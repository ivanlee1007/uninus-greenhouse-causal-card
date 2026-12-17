/* UNiNUS Greenhouse Causal Card v0.4.1 | MIT */
var M=Object.freeze(["shade"]),O=Object.freeze([{value:"auto",label:"\u81EA\u52D5\u8DDF\u96A8 HA \u4E3B\u984C"},{value:"light",label:"\u4EAE\u8272"},{value:"dark",label:"\u6697\u8272"}]),W=new Set(O.map(r=>r.value)),w=Object.freeze({type:"custom:uninus-greenhouse-causal-card",title:"",theme:"auto",device_type:"shade",cover:"",light_sensor:"",automation:"",threshold_open:"",threshold_close:"",scale_max:24e3,unit:"lx",light_label:"",show_gauge:!0,show_last_action:!0,show_confidence:!0,draggable_thresholds:!0,show_details:!1}),F=Object.freeze({columns:"full",min_columns:4});var X=new Set(["calibrated","estimated","unknown"]),Y=Object.keys(w).filter(r=>r!=="type");function f(r,t=""){return typeof r=="string"?r.trim():t}function _(r,t){return typeof r=="boolean"?r:t}function v(...r){for(let t of r){if(t==null||t==="")continue;let e=Number(t);if(Number.isFinite(e))return e}return null}function u(r){let t=r&&typeof r=="object"?r:{},e=Number(t.scale_max);return{type:w.type,title:f(t.title),theme:W.has(t.theme)?t.theme:"auto",device_type:M.includes(t.device_type)?t.device_type:"shade",cover:f(t.cover),light_sensor:f(t.light_sensor),automation:f(t.automation),threshold_open:f(t.threshold_open),threshold_close:f(t.threshold_close),scale_max:Number.isFinite(e)&&e>0?Math.round(e):w.scale_max,unit:f(t.unit,w.unit),light_label:f(t.light_label),show_gauge:_(t.show_gauge,!0),show_last_action:_(t.show_last_action,!0),show_confidence:_(t.show_confidence,!0),draggable_thresholds:_(t.draggable_thresholds,!0),show_details:_(t.show_details,!1)}}function G(r){return{...u(r)}}function I(r,t){let e={...u(r)},{property:a,value:o}=t||{};return Y.includes(a)&&(e[a]=o),u(e)}function q(r,t){let e=r||{},a=e[t.cover],o=e[t.light_sensor],s=e[t.threshold_open],l=e[t.threshold_close],i=e[t.automation],n=a&&a.attributes||{},c=v(n.coverage_position),p=v(n.current_position);c===null&&p!==null&&(c=100-p);let g=X.has(n.position_confidence)?n.position_confidence:a?"estimated":"unknown",C=a?.state==="opening"||a?.state==="closing";return{deviceType:"shade",hasCover:!!a,coverState:a?.state??null,coverage:c,openness:p,confidence:g,moving:C,lux:v(o?.state),lightName:typeof o?.attributes?.friendly_name=="string"?o.attributes.friendly_name:null,openTh:v(s?.state),closeTh:v(l?.state),lastTriggered:i?.attributes?.last_triggered??null,hasAutomation:!!i,automationState:i?.state??null,automationOn:i?.state==="on"}}var K=Object.freeze({shade:q});function j(r,t,e){return(K[r]||q)(t,e)}function J(r,t){return!Number.isFinite(r)||!Number.isFinite(t)?null:{low:Math.min(r,t),high:Math.max(r,t)}}function N(r,t,e){let a=J(t,e);return!a||!Number.isFinite(r)?"unknown":r<a.low?"green":r>a.high?"red":"amber"}function A(r){if(!Number.isFinite(r))return{big:"\u2014",sub:"\u4F4D\u7F6E\u672A\u77E5",unknown:!0};let t=Math.round(r);return r<=10?{big:"\u5168\u958B",sub:"\u7121\u906E\u852D\u90E8\u7F72",unknown:!1}:r>=90?{big:"\u5168\u95DC",sub:"\u5B8C\u5168\u90E8\u7F72",unknown:!1}:{big:"\u534A\u958B",sub:`\u906E\u852D\u90E8\u7F72 ${t}%`,unknown:!1}}function U(r){return{calibrated:"\u5DF2\u6821\u6B63",estimated:"\u4F30\u7B97",unknown:"\u672A\u77E5"}[r]||"\u672A\u77E5"}function m(r){return Number.isFinite(r)?Number(r).toLocaleString("en-US"):"\u2014"}function Z(r,t){if(!r)return{time:"\u2014",ago:""};let e=new Date(r);if(Number.isNaN(e.getTime()))return{time:"\u2014",ago:""};let a=String(e.getHours()).padStart(2,"0"),o=String(e.getMinutes()).padStart(2,"0"),l=(t?new Date(t):new Date).getTime()-e.getTime(),i=Math.round(l/6e4),n="";return i>=0&&i<1?n="\u525B\u89F8\u767C":i>=1&&i<60?n=`${i} \u5206\u9418\u524D`:i>=60&&i<1440?n=`${Math.round(i/60)} \u5C0F\u6642\u524D`:n=`${Math.floor(i/1440)} \u5929\u524D`,{time:`${a}:${o}`,ago:n}}function H(r,t){let e=N(r.lux,r.openTh,r.closeTh),a={green:"\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB",amber:"\u5149\u7167\u5728\u9072\u6EEF\u5340 \xB7 \u7DAD\u6301",red:"\u5149\u7167\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB",unknown:"\u5149\u7167\u6216\u9580\u6ABB\u8CC7\u6599\u4E0D\u5B8C\u6574"}[e],o=A(r.coverage),s=Z(r.lastTriggered,t);return{zone:e,reason:a,result:o.big,time:s.time,ago:s.ago,derived:!0}}var d=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),b=500,B=2e3,Q={green:"var(--causal-green)",amber:"var(--causal-amber)",red:"var(--causal-red)",unknown:"var(--secondary-text-color,#51636c)"},tt={green:"\u652F\u6301\u958B\u555F",amber:"\u7DAD\u6301\uFF08\u9072\u6EEF\uFF09",red:"\u652F\u6301\u95DC\u9589",unknown:"\u8CC7\u6599\u4E0D\u8DB3"},et='<svg class="la-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',k=class extends HTMLElement{static styles=`
    :host{display:block;min-width:0;container-type:inline-size}
    .causal-card{--fs:clamp(16px,4cqw,22px);--causal-green:#1f883d;--causal-amber:#c2810a;--causal-red:#d93a3a;
      position:relative;display:block;width:100%;box-sizing:border-box;padding:14px 16px 11px;border-radius:16px;
      background:var(--card-background-color,#fff);color:var(--primary-text-color,#15262e);
      border:1px solid var(--divider-color,rgba(20,40,50,.1));box-shadow:var(--material-card-shadow,0 2px 6px rgba(20,40,50,.12));
      font-family:var(--paper-font-body1_-_font-family,"Noto Sans TC","Microsoft JhengHei",system-ui,sans-serif)}
    .causal-card *{box-sizing:border-box}
    .causal-card.theme-light{--card-background-color:#ffffff;--primary-text-color:#15262e;--secondary-text-color:#51636c;--divider-color:rgba(20,40,50,.1);--primary-color:#0a6ed1;--secondary-background-color:#eef1f3;--material-card-shadow:0 2px 6px rgba(20,40,50,.12);--causal-green:#1f883d;--causal-amber:#c2810a;--causal-red:#d93a3a}
    .causal-card.theme-dark{--card-background-color:#1b2b33;--primary-text-color:#e9eff2;--secondary-text-color:#aec0c9;--divider-color:rgba(255,255,255,.15);--primary-color:#4a9eed;--secondary-background-color:#26383f;--material-card-shadow:0 2px 10px rgba(0,0,0,.45);--causal-green:#4cc472;--causal-amber:#e0a528;--causal-red:#f06565;--cc-fab-a:#8aa5b1;--cc-fab-b:#617f8c;--cc-fab-c:#517080;--cc-fab-edge:#a7bec8}
    .hdr{display:flex;align-items:center;gap:8px;margin-bottom:11px}
    .hdr .ico{width:calc(var(--fs)*1.2);height:calc(var(--fs)*1.2);flex:0 0 calc(var(--fs)*1.2);color:var(--causal-amber)}
    .hdr .title{font-size:calc(var(--fs)*1.15);font-weight:800;letter-spacing:.5px}
    .hdr .pills{margin-left:auto;display:flex;gap:6px}
    .hp{font-size:calc(var(--fs)*0.62);font-weight:700;padding:3px 9px;border-radius:999px;letter-spacing:.3px;white-space:nowrap}
    .hp.auto{background:color-mix(in srgb,var(--causal-green) 16%,transparent);color:var(--causal-green)}
    .hp.idle{background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent);color:var(--secondary-text-color,#51636c)}
    .hp.moving{background:color-mix(in srgb,var(--causal-amber) 18%,transparent);color:var(--causal-amber)}
    .hp.auto-off{background:color-mix(in srgb,var(--primary-text-color,#15262e) 10%,transparent);color:var(--secondary-text-color,#51636c)}
    button.hp{border:0;font-family:inherit;cursor:pointer;transition:filter .12s,transform .08s}
    button.hp:hover{filter:brightness(1.1)}
    button.hp:active{transform:scale(.95)}
    button.hp:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}
    .auto-confirm-overlay{position:absolute;inset:0;z-index:30;display:grid;place-items:center;border-radius:16px}
    .auto-confirm-backdrop{position:absolute;inset:0;background:rgba(15,30,40,.5);border-radius:16px}
    .auto-confirm-dialog{position:relative;z-index:1;width:min(280px,86%);padding:14px;border-radius:12px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#15262e);box-shadow:0 10px 34px rgba(0,0,0,.32);font-size:calc(var(--fs)*0.7)}
    .auto-confirm-dialog h3{margin:0 0 6px;font-size:calc(var(--fs)*0.85)}
    .auto-confirm-dialog p{margin:0 0 12px;color:var(--secondary-text-color,#51636c);line-height:1.55}
    .auto-confirm-actions{display:flex;gap:8px;justify-content:flex-end}
    .auto-confirm-actions button{font:inherit;font-size:calc(var(--fs)*0.7);font-weight:700;padding:6px 13px;border-radius:8px;border:1px solid var(--divider-color,#bbb);background:var(--secondary-background-color,#eee);color:var(--primary-text-color,#15262e);cursor:pointer}
    .auto-confirm-actions .confirm-off{background:var(--causal-red);border-color:var(--causal-red);color:#fff}
    .auto-confirm-actions .confirm-th{background:var(--primary-color,#0a6ed1);border-color:var(--primary-color,#0a6ed1);color:#fff}
    .auto-confirm-actions button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}
    .pos{display:flex;gap:calc(var(--fs)*0.8);align-items:center;margin:0 0 12px}
    .glyph{position:relative;width:calc(var(--fs)*2.6);height:calc(var(--fs)*3.35);flex:0 0 calc(var(--fs)*2.6)}
    .glyph .roller{position:absolute;top:0;left:0;right:0;height:calc(var(--fs)*0.42);border-radius:4px;z-index:2;background:linear-gradient(180deg,#bcc9d0,#94a6af);box-shadow:0 1px 2px rgba(20,40,50,.2)}
    .glyph .stage{position:absolute;top:calc(var(--fs)*0.42);left:0;right:0;bottom:0}
    .glyph .fabric{position:absolute;top:0;left:3px;right:3px;height:0;border-radius:0 0 2px 2px;background:linear-gradient(180deg,var(--cc-fab-a,#5b7682),var(--cc-fab-b,#3e5b67) 55%,var(--cc-fab-c,#33505c));box-shadow:0 3px 7px rgba(20,40,50,.22);transition:height .5s cubic-bezier(.2,.8,.2,1)}
    .glyph .fabric::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2.5px;background:var(--cc-fab-edge,#27424d);border-radius:0 0 2px 2px}
    .glyph.unknown .fabric{opacity:.32}
    .pos-txt{min-width:0}
    .pos-txt .big-row{display:flex;align-items:baseline;gap:7px}
    .pos-txt .big{font-size:calc(var(--fs)*1.4);font-weight:800;line-height:1.05}
    .conf{font-size:calc(var(--fs)*0.6);font-weight:700;padding:1.5px 7px;border-radius:999px;white-space:nowrap}
    .conf.calibrated{background:color-mix(in srgb,var(--causal-green) 14%,transparent);color:var(--causal-green)}
    .conf.estimated{background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent);color:var(--secondary-text-color,#51636c)}
    .conf.unknown{background:color-mix(in srgb,var(--causal-red) 12%,transparent);color:var(--causal-red)}
    .pos-txt .sub{font-size:calc(var(--fs)*0.65);color:var(--secondary-text-color,#51636c);margin-top:3px;line-height:1.5}
    .g-head{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:7px}
    .g-cap{font-size:calc(var(--fs)*0.68);color:var(--secondary-text-color,#51636c)}
    .g-val{font-size:calc(var(--fs)*1.35);font-weight:800;line-height:1}
    .g-val small{font-size:calc(var(--fs)*0.7);font-weight:600;color:var(--secondary-text-color,#51636c);margin-left:2px}
    .g-head .status{margin-left:auto}
    .status{display:inline-flex;align-items:center;gap:6px;font-size:calc(var(--fs)*0.7);font-weight:700;padding:3px 11px;border-radius:999px}
    .status .d{width:8px;height:8px;border-radius:50%;background:currentColor}
    .status.green{background:color-mix(in srgb,var(--causal-green) 13%,transparent);color:var(--causal-green)}
    .status.amber{background:color-mix(in srgb,var(--causal-amber) 15%,transparent);color:var(--causal-amber)}
    .status.red{background:color-mix(in srgb,var(--causal-red) 13%,transparent);color:var(--causal-red)}
    .status.unknown{background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent);color:var(--secondary-text-color,#51636c)}
    .gauge-wrap{position:relative;height:62px;margin:2px 0 6px}
    .gauge{position:absolute;left:0;right:0;top:28px;height:12px;border-radius:6px;box-shadow:inset 0 1px 2px rgba(20,40,50,.18);background:color-mix(in srgb,var(--primary-text-color,#15262e) 8%,transparent)}
    .gchip{position:absolute;top:1px;transform:translateX(-50%);font-size:calc(var(--fs)*0.6);font-weight:700;white-space:nowrap;padding:1px 7px;border-radius:999px;background:var(--card-background-color,#fff);box-shadow:0 1px 3px rgba(20,40,50,.18);pointer-events:none;z-index:4;border:1px solid var(--divider-color,rgba(20,40,50,.1))}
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
    .needle::after{content:"\u76EE\u524D";position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:2px;font-size:calc(var(--fs)*0.52);font-weight:700;color:var(--card-background-color,#fff);background:var(--primary-text-color,#15262e);border-radius:3px;padding:0 4px;white-space:nowrap;line-height:1.6}
    .g-edge{position:absolute;top:45px;left:0;font-size:calc(var(--fs)*0.58);color:var(--secondary-text-color,#51636c)}
    .g-edge.max{left:auto;right:0}
    .la{background:color-mix(in srgb,var(--primary-color,#0a6ed1) 5%,transparent);border:1px solid color-mix(in srgb,var(--primary-color,#0a6ed1) 15%,transparent);border-left:3px solid var(--primary-color,#0a6ed1);border-radius:9px;padding:7px 11px}
    .la-top{display:flex;align-items:baseline;gap:8px;margin-bottom:5px}
    .la-lbl{font-size:calc(var(--fs)*0.62);color:var(--secondary-text-color,#51636c);font-weight:700}
    .la-time{margin-left:auto;font-size:calc(var(--fs)*0.62);color:var(--secondary-text-color,#51636c)}
    .la-cause{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-size:calc(var(--fs)*0.7)}
    .la-reason{display:flex;align-items:center;gap:5px}
    .la-sun{width:calc(var(--fs)*0.74);height:calc(var(--fs)*0.74);flex:0 0 calc(var(--fs)*0.74);color:var(--causal-amber)}
    .la-arw{color:var(--secondary-text-color,#7d93a6);font-weight:700}
    .la .pill{font-size:calc(var(--fs)*0.62);font-weight:700;padding:2.5px 9px;border-radius:999px}
    .la .pill.done{background:color-mix(in srgb,var(--causal-green) 14%,transparent);color:var(--causal-green)}
    details{margin-top:9px;border-top:1px solid var(--divider-color,rgba(20,40,50,.1));padding-top:7px}
    summary{cursor:pointer;font-size:calc(var(--fs)*0.66);color:var(--secondary-text-color,#51636c);list-style:none}
    summary::-webkit-details-marker{display:none}
    summary::before{content:"\u25B8 ";color:var(--primary-color,#0a6ed1)}
    .more{font-size:calc(var(--fs)*0.62);color:var(--secondary-text-color,#51636c);line-height:1.6;margin-top:6px}
    .more b{color:var(--primary-text-color,#15262e)}
    .empty{padding:8px 2px;color:var(--secondary-text-color,#51636c);font-size:calc(var(--fs)*0.7);line-height:1.6}
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=u({}),this._hass=null,this._draft={o:null,c:null},this._dragging=null,this._commitTimers={},this._flashTimers={},this._confirmAutoOff=!1,this._autoPending=!1,this._confirmTh=null,this._dragOriginal=null,this.shadowRoot.addEventListener("click",t=>this._onClick(t))}set hass(t){this._hass=t,this._dragging?this._paintGauge():(this._reconcileDraft(),this._render())}get hass(){return this._hass}setConfig(t){this._config=u(t),this._render()}connectedCallback(){this._render()}disconnectedCallback(){for(let t of Object.values(this._commitTimers))clearTimeout(t);for(let t of Object.values(this._flashTimers))clearTimeout(t)}static getConfigElement(){return document.createElement("uninus-greenhouse-causal-card-editor")}static getStubConfig(){return{type:"custom:uninus-greenhouse-causal-card",title:"\u5916\u906E\u852D",device_type:"shade",cover:"cover.wai_zhe_yin",light_sensor:"sensor.si_qu_guang_zhao_du_ping_jun_zhi",automation:"automation.outer_shade",threshold_open:"input_number.outer_shade_open_th",threshold_close:"input_number.outer_shade_close_th"}}static getGridOptions(){return F}_state(){return j(this._config.device_type,this._hass&&this._hass.states,this._config)}_thresholds(t){return{open:this._draft.o??t.openTh,close:this._draft.c??t.closeTh}}_canWrite(){return!!(this._hass&&typeof this._hass.callService=="function"&&this._hass.user&&this._hass.user.is_admin===!0)}_canDrag(){return this._config.draggable_thresholds&&this._canWrite()}_reconcileDraft(){let t=this._state();this._draft.o!=null&&t.openTh===this._draft.o&&(this._draft.o=null),this._draft.c!=null&&t.closeTh===this._draft.c&&(this._draft.c=null)}_render(){if(!this.shadowRoot)return;let t=this._config,e=this._state(),a=t.title||(e.hasCover?"\u906E\u852D":"\u906E\u852D\u56E0\u679C\u5361"),o=A(e.coverage),s=this._canDrag(),l=!t.cover&&!t.light_sensor,i=t.theme==="dark"?"theme-dark":t.theme==="light"?"theme-light":"theme-auto",n=this.shadowRoot.querySelector("details"),c=n?n.open:!1,p;if(l?p='<div class="empty">\u5C1A\u672A\u8A2D\u5B9A\u4F86\u6E90 entity\u3002\u8ACB\u7DE8\u8F2F\u5361\u7247\uFF0C\u9078\u64C7\u906E\u852D Cover \u8207\u6C7A\u7B56\u5149\u7167 sensor\u3002</div>':p=this._renderBody(e,o,s),this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style>
      <div class="causal-card ${i}" part="card">
        <div class="hdr">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="3" rx="1"/><path d="M6 6.5v8.5h12V6.5"/><path d="M6 9.5h12M6 12.5h12"/><path d="M12 15v3.4"/><circle cx="12" cy="19.6" r="1.1"/></svg>
          <span class="title">${d(a)}</span>
          <span class="pills">${this._renderPills(e)}</span>
        </div>
        ${p}
        ${this._confirmAutoOff?this._renderAutoOffConfirm():""}
        ${this._confirmTh?this._renderThresholdConfirm():""}
      </div>`,l||(this._attachInteractions(),this._paintGauge()),c){let g=this.shadowRoot.querySelector("details");g&&(g.open=!0)}}_renderPills(t){let e="";if(t.hasAutomation){let o=t.automationOn,s=o?"auto":"auto-off",l=o?"\u81EA\u52D5":"\u81EA\u52D5\u505C\u6B62";this._canWrite()&&!this._autoPending?e=`<button type="button" class="hp ${s}" data-action="toggle-automation" aria-pressed="${o}" title="${o?"\u9EDE\u64CA\u95DC\u9589\u81EA\u52D5\u63A7\u5236":"\u9EDE\u64CA\u6062\u5FA9\u81EA\u52D5\u63A7\u5236"}">${l}</button>`:e=`<span class="hp ${s}">${l}</span>`}let a=t.moving?'<span class="hp moving">\u79FB\u52D5\u4E2D</span>':'<span class="hp idle">\u5F85\u6A5F</span>';return e+a}_lightCaption(t){let a=(this._config.light_label||"").trim()||(t.lightName||"").trim();return a?`\u6C7A\u7B56\u5149\u7167 \xB7 ${a}`:"\u6C7A\u7B56\u5149\u7167"}_renderBody(t,e,a){let o=this._config,s=o.show_confidence?`<span class="conf ${t.coverage==null?"unknown":t.confidence}">${U(t.coverage==null?"unknown":t.confidence)}</span>`:"",l=o.show_gauge?this._renderGauge(t,a):"",i=o.show_last_action?this._renderLastAction(t):"",n=o.show_details?this._renderDetails(t):"";return`
      <div class="pos">
        <div class="glyph ${e.unknown?"unknown":""}"><div class="roller"></div><div class="stage"><div class="fabric" data-fabric style="height:${e.unknown?0:Math.max(0,Math.min(100,t.coverage))}%"></div></div></div>
        <div class="pos-txt">
          <div class="big-row"><span class="big" data-big>${d(e.big)}</span>${s}</div>
          <div class="sub" data-sub>${d(e.sub)}</div>
        </div>
      </div>
      ${l}
      ${i}
      ${n}`}_renderGauge(t,e){let a=this._config,o=e?"":'aria-disabled="true"',s=e?"draggable":"",l=a.scale_max>=1e3?`${Math.round(a.scale_max/1e3)}k`:String(a.scale_max);return`
      <div class="g-head">
        <span class="g-cap">${d(this._lightCaption(t))}</span>
        <span class="g-val" data-gval>\u2014</span>
        <span class="status unknown" data-status><i class="d"></i><span class="status-txt" data-status-txt>\u8F09\u5165\u4E2D</span></span>
      </div>
      <div class="gauge-wrap">
        <div class="gauge" data-gauge></div>
        <span class="gchip o" data-chip-o>\u2014</span>
        <span class="gchip c" data-chip-c>\u2014</span>
        <div class="grip o ${s}" data-grip="o" role="slider" tabindex="${e?0:-1}" aria-label="\u958B\u555F\u9580\u6ABB ${d(a.unit)}" aria-valuemin="0" aria-valuemax="${a.scale_max}" ${o}></div>
        <div class="grip c ${s}" data-grip="c" role="slider" tabindex="${e?0:-1}" aria-label="\u95DC\u9589\u9580\u6ABB ${d(a.unit)}" aria-valuemin="0" aria-valuemax="${a.scale_max}" ${o}></div>
        <div class="needle" data-needle></div>
        <span class="g-edge">0</span>
        <span class="g-edge max">${d(l)}</span>
      </div>`}_renderLastAction(t){let e=H(t),a=[e.time,e.ago].filter(Boolean).join(" \xB7 ");return`
      <div class="la">
        <div class="la-top"><span class="la-lbl">\u6700\u5F8C\u52D5\u4F5C \xB7 \u5149\u7167\u6C7A\u7B56</span><span class="la-time">${d(a)}</span></div>
        <div class="la-cause">
          <span class="la-reason">${et}${d(e.reason)}</span>
          <span class="la-arw">\u2192</span>
          <span class="pill done">\u25CF ${d(e.result)}</span>
        </div>
      </div>`}_renderDetails(t){let e=this._config;return`
      <details><summary>\u898F\u5247 \xB7 \u8CC7\u6599</summary><div class="more">
        <b>\u898F\u5247</b>\uFF1A\u6C7A\u7B56\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB\u6301\u7E8C \u2192 \u958B\uFF1B\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB\u6301\u7E8C \u2192 \u95DC\uFF08\u9072\u6EEF\u5340\u5167\u7DAD\u6301\uFF09\u3002<br>
        <b>\u8CC7\u6599</b>\uFF1A\u4F4D\u7F6E\u8B80\u81EA rollup \u6574\u5408 cover\uFF08current_position\uFF0Fcoverage_position\uFF09\uFF0C\u70BA\u4F30\u7B97\u4F4D\u7F6E\u3001\u975E\u7269\u7406\u56DE\u6388\uFF1B\u9580\u6ABB\u4F86\u81EA input_number\uFF0C\u53EF\u5728\u8272\u5E36\u4E0A\u76F4\u63A5\u62D6\u66F3\u8ABF\u6574\u3002
      </div></details>`}_paintGauge(){let t=this.shadowRoot;if(!t||!t.querySelector("[data-gauge]"))return;let e=this._config,a=this._state(),{open:o,close:s}=this._thresholds(a),l=e.scale_max||24e3,i=R=>Number.isFinite(R)?Math.max(0,Math.min(100,R/l*100)):0,n=i(o),c=i(s),p=i(a.lux),g=N(a.lux,o,s),C=t.querySelector("[data-gauge]");C.style.background=`linear-gradient(90deg,
      color-mix(in srgb, var(--causal-green) 72%, transparent) 0%,
      color-mix(in srgb, var(--causal-green) 72%, transparent) ${n}%,
      color-mix(in srgb, var(--causal-amber) 78%, transparent) ${n}%,
      color-mix(in srgb, var(--causal-amber) 78%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) 100%)`;let L=t.querySelector("[data-needle]");L&&(L.style.left=`${p}%`);let S=t.querySelector('[data-grip="o"]'),E=t.querySelector('[data-grip="c"]');S&&(S.style.left=`${n}%`,Number.isFinite(o)&&S.setAttribute("aria-valuenow",String(o))),E&&(E.style.left=`${c}%`,Number.isFinite(s)&&E.setAttribute("aria-valuenow",String(s)));let x=t.querySelector("[data-chip-o]"),y=t.querySelector("[data-chip-c]");x&&(x.style.left=`${n}%`,x.classList.contains("flash")||(x.textContent=`${m(o)} \u958B\u555F`)),y&&(y.style.left=`${c}%`,y.classList.contains("flash")||(y.textContent=`${m(s)} \u95DC\u9589`));let D=t.querySelector("[data-status]"),P=t.querySelector("[data-status-txt]");D&&(D.className=`status ${g}`),P&&(P.textContent=tt[g]);let z=t.querySelector("[data-gval]");z&&(z.innerHTML=`${m(a.lux)}<small>${d(e.unit)}</small>`,z.style.color=Q[g])}_attachInteractions(){this.shadowRoot.querySelectorAll("[data-grip]").forEach(e=>{let a=e.dataset.grip;e.addEventListener("pointerdown",o=>this._onPointerDown(o,e,a)),e.addEventListener("pointermove",o=>this._onPointerMove(o,a)),e.addEventListener("pointerup",o=>this._onPointerUp(o,e,a)),e.addEventListener("pointercancel",o=>this._onPointerUp(o,e,a)),e.addEventListener("keydown",o=>this._onKeydown(o,e,a))})}_valueFromPointer(t,e){let a=this.shadowRoot.querySelector("[data-gauge]");if(!a)return null;let o=a.getBoundingClientRect();if(!o.width)return null;let l=(t.clientX-o.left)/o.width*(this._config.scale_max||24e3);return this._clampThreshold(e,Math.round(l/b)*b)}_clampThreshold(t,e){let a=this._config.scale_max||24e3,o=this._state(),{open:s,close:l}=this._thresholds(o),i=Math.max(0,Math.min(a,e));if(t==="o"){let n=Number.isFinite(l)?l-B:a;i=Math.min(i,n)}else{let n=Number.isFinite(s)?s+B:0;i=Math.max(i,n)}return Math.max(0,Math.min(a,i))}_onPointerDown(t,e,a){if(!this._canDrag())return;t.preventDefault(),this._dragging=a;let o=this._state();this._dragOriginal=a==="o"?o.openTh:o.closeTh;try{e.setPointerCapture(t.pointerId)}catch{}let s=this._valueFromPointer(t,a);s!=null&&(this._draft[a]=s,this._paintGauge())}_onPointerMove(t,e){if(this._dragging!==e)return;let a=this._valueFromPointer(t,e);a!=null&&(this._draft[e]=a,this._paintGauge())}_onPointerUp(t,e,a){if(this._dragging!==a)return;this._dragging=null;try{e.releasePointerCapture(t.pointerId)}catch{}let o=this._draft[a],s=this._dragOriginal;if(this._dragOriginal=null,o==null||o===s){this._draft[a]=null,this._paintGauge();return}this._confirmTh={which:a,value:o,original:s},this._render()}_onKeydown(t,e,a){if(!this._canDrag())return;let o=0;if(t.key==="ArrowRight"||t.key==="ArrowUp")o=b;else if(t.key==="ArrowLeft"||t.key==="ArrowDown")o=-b;else if(t.key==="PageUp")o=b*4;else if(t.key==="PageDown")o=-b*4;else return;t.preventDefault();let s=this._state(),{open:l,close:i}=this._thresholds(s),n=a==="o"?l:i;if(!Number.isFinite(n))return;let c=this._clampThreshold(a,n+o);this._draft[a]=c,this._paintGauge(),this._commitThreshold(a),this._flashChip(a)}_commitThreshold(t){clearTimeout(this._commitTimers[t]),this._commitTimers[t]=setTimeout(()=>{let e=this._draft[t];e!=null&&this._writeThreshold(t,e)},350)}_writeThreshold(t,e){let a=t==="o"?this._config.threshold_open:this._config.threshold_close;!a||!this._hass||typeof this._hass.callService!="function"||Promise.resolve(this._hass.callService("input_number","set_value",{entity_id:a,value:e})).catch(o=>{this._draft[t]=null,this._paintGauge(),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`\u9580\u6ABB\u5BEB\u5165\u5931\u6557\uFF1A${o&&o.message?o.message:o}`},bubbles:!0,composed:!0}))})}_flashChip(t){let e=this.shadowRoot.querySelector(t==="o"?"[data-chip-o]":"[data-chip-c]");e&&(e.classList.add("flash"),e.textContent="\u2713 \u5DF2\u5BEB\u5165",clearTimeout(this._flashTimers[t]),this._flashTimers[t]=setTimeout(()=>{e.classList.remove("flash"),this._paintGauge()},1200))}_commitThresholdConfirm(){if(!this._confirmTh)return;let{which:t,value:e}=this._confirmTh;this._confirmTh=null,this._render(),this._writeThreshold(t,e),this._flashChip(t)}_dismissThresholdConfirm(){if(!this._confirmTh)return;let{which:t}=this._confirmTh;this._confirmTh=null,this._draft[t]=null,this._render()}_renderThresholdConfirm(){let{which:t,value:e,original:a}=this._confirmTh,o=t==="o"?"\u958B\u555F\u9580\u6ABB":"\u95DC\u9589\u9580\u6ABB",s=d(this._config.unit);return`<div class="auto-confirm-overlay">
      <div class="auto-confirm-backdrop" data-action="cancel-th"></div>
      <div class="auto-confirm-dialog" role="dialog" aria-modal="true" aria-label="\u8B8A\u66F4\u9580\u6ABB\u78BA\u8A8D">
        <h3>\u8B8A\u66F4\u9580\u6ABB\uFF1F</h3>
        <p>\u78BA\u5B9A\u5C07\u3010${o}\u3011\u5F9E ${m(a)} \u8ABF\u6574\u70BA ${m(e)} ${s}\uFF1F</p>
        <div class="auto-confirm-actions">
          <button type="button" class="confirm-th" data-action="confirm-th">\u78BA\u8A8D\u8B8A\u66F4</button>
          <button type="button" data-action="cancel-th">\u53D6\u6D88</button>
        </div>
      </div>
    </div>`}_onClick(t){let e=t.target.closest?.("[data-action]")?.dataset.action;e&&(e==="toggle-automation"?this._onToggleAutomation():e==="confirm-auto-off"?this._commitAutomation(!1):e==="cancel-auto-off"?this._dismissAutoOff():e==="confirm-th"?this._commitThresholdConfirm():e==="cancel-th"&&this._dismissThresholdConfirm())}_onToggleAutomation(){if(this._autoPending)return;this._state().automationOn?(this._confirmAutoOff=!0,this._render()):this._commitAutomation(!0)}_dismissAutoOff(){this._confirmAutoOff=!1,this._render()}async _commitAutomation(t){this._confirmAutoOff=!1;let e=this._config.automation;if(!e||!this._canWrite()){this._render();return}this._autoPending=!0,this._render();try{await this._hass.callService("automation",t?"turn_on":"turn_off",{entity_id:e})}catch(a){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`\u81EA\u52D5\u5316${t?"\u555F\u7528":"\u505C\u7528"}\u5931\u6557\uFF1A${a&&a.message?a.message:a}`},bubbles:!0,composed:!0}))}finally{this._autoPending=!1,this._render()}}_renderAutoOffConfirm(){return`<div class="auto-confirm-overlay">
      <div class="auto-confirm-backdrop" data-action="cancel-auto-off"></div>
      <div class="auto-confirm-dialog" role="dialog" aria-modal="true" aria-label="\u95DC\u9589\u81EA\u52D5\u63A7\u5236\u78BA\u8A8D">
        <h3>\u95DC\u9589\u81EA\u52D5\u63A7\u5236\uFF1F</h3>
        <p>\u906E\u852D\u5C07\u6539\u70BA\u624B\u52D5\u8ABF\u6574\uFF0C\u4E0D\u518D\u4F9D\u5149\u7167\u81EA\u52D5\u958B\u95DC\u3002</p>
        <div class="auto-confirm-actions">
          <button type="button" class="confirm-off" data-action="confirm-auto-off">\u78BA\u8A8D\u95DC\u9589</button>
          <button type="button" data-action="cancel-auto-off">\u53D6\u6D88</button>
        </div>
      </div>
    </div>`}};var h=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),at={shade:"\u906E\u852D\uFF08shade\uFF09"},$=class extends HTMLElement{static styles=`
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
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=u({}),this._hass=null,this._boundChange=t=>this._handleChange(t),this.shadowRoot.addEventListener("change",this._boundChange),this.shadowRoot.addEventListener("value-changed",this._boundChange)}set hass(t){let e=!this._hass;this._hass=t,e?this._render():this.shadowRoot?.querySelectorAll("ha-entity-picker").forEach(a=>{a.hass=t})}get hass(){return this._hass}setConfig(t){this._config=u(t),this._render()}connectedCallback(){this._render()}_emit(t){this._config=u(t),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:G(this._config)},bubbles:!0,composed:!0})),this._render()}_handleChange(t){let e=t.target.closest?.("[data-property]")||t.target;if(!e?.dataset?.property||e.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let a=e.dataset.valueType,o=t.detail?.value??(a==="boolean"?e.checked:e.value??"");e.dataset.number==="true"&&(o=Number(o)),this._emit(I(this._config,{property:e.dataset.property,value:o}))}_text(t,e,a,o=!1){return`<div class="field ${o?"full":""}"><label>${h(e)}</label><input data-property="${t}" value="${h(a)}"></div>`}_entity(t,e,a,o=[]){let s=h(o.join(",")),l=o.length?"":"allow-custom-entity";return customElements.get("ha-entity-picker")?`<div class="field"><ha-entity-picker data-property="${t}" data-value="${h(a)}" data-label="${h(e)}" data-domains="${s}" ${l} show-entity-id></ha-entity-picker></div>`:`<div class="field"><label>${h(e)}</label><input data-property="${t}" value="${h(a)}" placeholder="domain.entity"></div>`}_toggle(t,e,a){return`<label class="switch"><span>${h(e)}</span><input type="checkbox" data-property="${t}" data-value-type="boolean" ${a?"checked":""}></label>`}_render(){if(!this.shadowRoot)return;let t=this._config;this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style><div class="editor">
      <section class="section"><h3>\u5167\u5BB9</h3><div class="grid">
        ${this._text("title","\u6A19\u984C",t.title,!0)}
        <div class="field"><label>\u88DD\u7F6E\u578B\u5225</label><select data-property="device_type">${M.map(e=>`<option value="${e}" ${e===t.device_type?"selected":""}>${h(at[e]||e)}</option>`).join("")}</select></div>
        <div class="field"><label>\u80CC\u666F\u4E3B\u984C</label><select data-property="theme">${O.map(e=>`<option value="${e.value}" ${e.value===t.theme?"selected":""}>${h(e.label)}</option>`).join("")}</select></div>
      </div></section>

      <section class="section"><h3>\u8CC7\u6599\u4F86\u6E90</h3>
        <p class="hint">\u6BCF\u9805\u7528 entity picker \u9078\u64C7\uFF08\u4F9D domain \u904E\u6FFE\uFF09\uFF0C\u4E0D\u9700\u8981\u624B\u6253 entity id\u3002</p>
        <div class="grid">
          ${this._entity("cover","\u906E\u852D Cover \xB7 cover.*",t.cover,["cover"])}
          ${this._entity("light_sensor","\u6C7A\u7B56\u5149\u7167 \xB7 sensor.*",t.light_sensor,["sensor"])}
          ${this._entity("automation","\u81EA\u52D5\u5316 \xB7 automation.*",t.automation,["automation"])}
          ${this._entity("threshold_open","\u958B\u555F\u9580\u6ABB \xB7 input_number.*",t.threshold_open,["input_number"])}
          ${this._entity("threshold_close","\u95DC\u9589\u9580\u6ABB \xB7 input_number.*",t.threshold_close,["input_number"])}
        </div>
      </section>

      <section class="section"><h3>\u5149\u7167\u523B\u5EA6</h3><div class="grid">
        ${this._text("light_label","\u5149\u7167\u540D\u7A31\uFF08\u9810\u8A2D\u7528 sensor \u540D\u7A31\uFF0C\u53EF\u81EA\u8A02\uFF09",t.light_label,!0)}
        <div class="field"><label>\u523B\u5EA6\u6700\u5927\u503C\uFF08scale_max\uFF09</label><input type="number" min="1" step="1" data-number="true" data-property="scale_max" value="${t.scale_max}"></div>
        ${this._text("unit","\u55AE\u4F4D",t.unit)}
      </div></section>

      <section class="section"><h3>\u986F\u793A\u9078\u9805</h3><div class="grid">
        ${this._toggle("show_gauge","\u5149\u7167\u5100\u8868\uFF08\u542B\u53EF\u62D6\u66F3\u9580\u6ABB\uFF09",t.show_gauge)}
        ${this._toggle("show_last_action","\u6700\u5F8C\u52D5\u4F5C\uFF08\u56E0\u679C\u93C8\uFF09",t.show_last_action)}
        ${this._toggle("show_confidence","\u4F4D\u7F6E\u53EF\u4FE1\u5EA6\u5FBD\u7AE0",t.show_confidence)}
        ${this._toggle("draggable_thresholds","\u9580\u6ABB\u53EF\u65BC\u9762\u677F\u62D6\u66F3\uFF08\u50C5\u7BA1\u7406\u54E1\uFF09",t.draggable_thresholds)}
        ${this._toggle("show_details","\u8A73\u7D30\uFF08\u898F\u5247/\u8CC7\u6599\uFF09",t.show_details)}
      </div></section>
    </div>`,this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(e=>{e.hass=this.hass,e.value=e.dataset.value||"",e.label=e.dataset.label||"";let a=(e.dataset.domains||"").split(",").filter(Boolean);a.length&&(e.includeDomains=a)})}};var T="uninus-greenhouse-causal-card",V="uninus-greenhouse-causal-card-editor",ot="0.4.1";customElements.get(V)||customElements.define(V,$);customElements.get(T)||customElements.define(T,k);window.customCards=window.customCards||[];window.customCards.some(r=>r.type===T)||window.customCards.push({type:T,name:"UNiNUS Greenhouse Causal Card",description:"Greenhouse causal card \u2014 shows why a facility device (shade) is in its current state, with draggable light thresholds.",preview:!0,documentationURL:"https://github.com/ivanlee1007/uninus-greenhouse-causal-card"});console.info(`%c UNiNUS GREENHOUSE CAUSAL CARD %c v${ot} `,"color:#10241d;background:#ffd54a;font-weight:800;padding:3px 6px","color:#fff;background:#18382e;padding:3px 6px");
