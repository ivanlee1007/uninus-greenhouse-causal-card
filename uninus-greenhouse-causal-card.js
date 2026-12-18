/* UNiNUS Greenhouse Causal Card v0.7.0 | MIT */
var A=Object.freeze(["shade"]),L=Object.freeze([{value:"auto",label:"\u81EA\u52D5\u8DDF\u96A8 HA \u4E3B\u984C"},{value:"light",label:"\u4EAE\u8272"},{value:"dark",label:"\u6697\u8272"}]),Y=new Set(L.map(r=>r.value)),C=Object.freeze({type:"custom:uninus-greenhouse-causal-card",title:"",theme:"auto",device_type:"shade",cover:"",covers:[],light_sensor:"",automation:"",threshold_open:"",threshold_close:"",scale_max:24e3,unit:"lx",light_label:"",rules_text:"",rules_font_size:0,show_gauge:!0,show_last_action:!0,show_confidence:!0,draggable_thresholds:!0,show_details:!1}),G=Object.freeze({columns:"full",min_columns:4}),K=/^[a-z_]+\.[a-z0-9_]+$/,Z=new Set(["calibrated","estimated","unknown"]),J=Object.keys(C).filter(r=>r!=="type");function O(r){return typeof r=="string"&&K.test(r.trim())}function g(r,t=""){return typeof r=="string"?r.trim():t}function k(r,t){return typeof r=="boolean"?r:t}function T(...r){for(let t of r){if(t==null||t==="")continue;let e=Number(t);if(Number.isFinite(e))return e}return null}function Q(r,t){if(!Array.isArray(r))return O(t)?[String(t).trim()]:[];let e=new Set,a=[];for(let o of r){let s=String(o??"").trim();if(s===""){a.push(s);continue}O(s)&&!e.has(s)&&(e.add(s),a.push(s))}return a}function p(r){let t=r&&typeof r=="object"?r:{},e=Number(t.scale_max),a=Number(t.rules_font_size);return{type:C.type,title:g(t.title),theme:Y.has(t.theme)?t.theme:"auto",device_type:A.includes(t.device_type)?t.device_type:"shade",cover:g(t.cover),covers:Q(t.covers,t.cover),light_sensor:g(t.light_sensor),automation:g(t.automation),threshold_open:g(t.threshold_open),threshold_close:g(t.threshold_close),scale_max:Number.isFinite(e)&&e>0?Math.round(e):C.scale_max,unit:g(t.unit,C.unit),light_label:g(t.light_label),rules_text:g(t.rules_text),rules_font_size:Number.isFinite(a)&&a>0?Math.round(a):0,show_gauge:k(t.show_gauge,!0),show_last_action:k(t.show_last_action,!0),show_confidence:k(t.show_confidence,!0),draggable_thresholds:k(t.draggable_thresholds,!0),show_details:k(t.show_details,!1)}}function j(r){return{...p(r)}}function q(r,t){let e={...p(r)},{property:a,value:o}=t||{};return J.includes(a)&&(e[a]=o),p(e)}function U(r,t){let e=r||{},o=(Array.isArray(t.covers)&&t.covers.length?t.covers:t.cover?[t.cover]:[]).filter(O).map(l=>{let h=e[l],f=h&&h.attributes||{},y=T(f.coverage_position),v=T(f.current_position);y===null&&v!==null&&(y=100-v);let w=Z.has(f.position_confidence)?f.position_confidence:h?"estimated":"unknown",$=h?.state==="opening"||h?.state==="closing",m=f.friendly_name,b=typeof m=="string"&&m.trim()?m.trim():l;return{entity:l,name:b,coverage:y,openness:v,confidence:w,moving:$,state:h?.state??null}}),s=e[t.light_sensor],i=e[t.threshold_open],n=e[t.threshold_close],c=e[t.automation];return{deviceType:"shade",covers:o,hasCover:o.length>0,moving:o.some(l=>l.moving),lux:T(s?.state),lightName:typeof s?.attributes?.friendly_name=="string"?s.attributes.friendly_name:null,openTh:T(i?.state),closeTh:T(n?.state),lastTriggered:c?.attributes?.last_triggered??null,hasAutomation:!!c,automationState:c?.state??null,automationOn:c?.state==="on"}}var tt=Object.freeze({shade:U});function H(r,t,e){return(tt[r]||U)(t,e)}function et(r,t){return!Number.isFinite(r)||!Number.isFinite(t)?null:{low:Math.min(r,t),high:Math.max(r,t)}}function R(r,t,e){let a=et(t,e);return!a||!Number.isFinite(r)?"unknown":r<a.low?"green":r>a.high?"red":"amber"}function S(r){if(!Number.isFinite(r))return{big:"\u2014",sub:"\u4F4D\u7F6E\u672A\u77E5",unknown:!0};let t=Math.round(r);return r<=10?{big:"\u5168\u958B",sub:"\u7121\u906E\u852D\u90E8\u7F72",unknown:!1}:r>=90?{big:"\u5168\u95DC",sub:"\u5B8C\u5168\u90E8\u7F72",unknown:!1}:{big:"\u534A\u958B",sub:`\u906E\u852D\u90E8\u7F72 ${t}%`,unknown:!1}}function P(r){return{calibrated:"\u5DF2\u6821\u6B63",estimated:"\u4F30\u7B97",unknown:"\u672A\u77E5"}[r]||"\u672A\u77E5"}function _(r){return Number.isFinite(r)?Number(r).toLocaleString("en-US"):"\u2014"}function at(r,t){if(!r)return{time:"\u2014",ago:""};let e=new Date(r);if(Number.isNaN(e.getTime()))return{time:"\u2014",ago:""};let a=String(e.getHours()).padStart(2,"0"),o=String(e.getMinutes()).padStart(2,"0"),i=(t?new Date(t):new Date).getTime()-e.getTime(),n=Math.round(i/6e4),c="";return n>=0&&n<1?c="\u525B\u89F8\u767C":n>=1&&n<60?c=`${n} \u5206\u9418\u524D`:n>=60&&n<1440?c=`${Math.round(n/60)} \u5C0F\u6642\u524D`:c=`${Math.floor(n/1440)} \u5929\u524D`,{time:`${a}:${o}`,ago:c}}function ot(r){let t=r||[];if(t.length===0)return"\u2014";if(t.length===1)return S(t[0].coverage).big;let e=0,a=0,o=0,s=0;for(let n of t){let c=n.coverage;if(!Number.isFinite(c)){s+=1;continue}c<=10?e+=1:c>=90?o+=1:a+=1}let i=[];return e&&i.push(`${e} \u5168\u958B`),a&&i.push(`${a} \u534A\u958B`),o&&i.push(`${o} \u5168\u95DC`),s&&i.push(`${s} \u672A\u77E5`),`${t.length} \u906E\u852D\uFF1A${i.join(" \xB7 ")}`}function B(r,t){let e=R(r.lux,r.openTh,r.closeTh),a={green:"\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB",amber:"\u5149\u7167\u5728\u9072\u6EEF\u5340 \xB7 \u7DAD\u6301",red:"\u5149\u7167\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB",unknown:"\u5149\u7167\u6216\u9580\u6ABB\u8CC7\u6599\u4E0D\u5B8C\u6574"}[e],o=ot(r.covers),s=at(r.lastTriggered,t);return{zone:e,reason:a,result:o,time:s.time,ago:s.ago,derived:!0}}function rt(r){let t=String(r).match(/^(-?)(\d+)(\.\d+)?$/);return t?t[1]+t[2].replace(/\B(?=(\d{3})+(?!\d))/g,",")+(t[3]||""):String(r)}function V(r,t){return typeof r!="string"||r.indexOf("{{")===-1?r:r.replace(/\{\{\s*states\(\s*['"]([^'"]+)['"]\s*\)\s*(?:\.\s*attributes\s*\.\s*([A-Za-z0-9_]+)\s*)?\}\}/g,(e,a,o)=>{let s=t&&typeof t=="object"?t[a]:null;if(!s)return"\u2014";let i=o?s.attributes?s.attributes[o]:void 0:s.state;return i==null||i===""?"\u2014":rt(i)})}var d=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),x=500,W=2e3,st={green:"var(--causal-green)",amber:"var(--causal-amber)",red:"var(--causal-red)",unknown:"var(--secondary-text-color,#51636c)"},it={green:"\u652F\u6301\u958B\u555F",amber:"\u7DAD\u6301\uFF08\u9072\u6EEF\uFF09",red:"\u652F\u6301\u95DC\u9589",unknown:"\u8CC7\u6599\u4E0D\u8DB3"},nt='<svg class="la-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',z=class extends HTMLElement{static styles=`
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
    .auto-confirm-dialog .scope{margin:0 0 12px;font-size:calc(var(--fs)*0.7);font-weight:700;color:var(--causal-amber);background:color-mix(in srgb,var(--causal-amber) 12%,transparent);border-radius:7px;padding:5px 8px}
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
    .sec-lbl{font-size:calc(var(--fs)*0.68);font-weight:700;color:var(--secondary-text-color,#51636c);margin:0 0 6px;letter-spacing:.3px}
    .covers{display:flex;flex-direction:column;gap:2px;margin:0 0 13px}
    .cov{display:flex;align-items:center;gap:11px;padding:7px 4px;border-radius:9px}
    .cov + .cov{border-top:1px solid var(--divider-color,rgba(20,40,50,.1))}
    .cov .glyph{width:calc(var(--fs)*1.35);height:calc(var(--fs)*1.8);flex:0 0 calc(var(--fs)*1.35)}
    .cov .glyph .roller{height:calc(var(--fs)*0.22)}
    .cov .glyph .stage{top:calc(var(--fs)*0.22)}
    .cov-txt{min-width:0;flex:1}
    .cov-name{font-size:calc(var(--fs)*0.85);font-weight:700;line-height:1.2}
    .cov-pos{font-size:calc(var(--fs)*0.72);color:var(--secondary-text-color,#51636c);margin-top:1px}
    .cov-pos b{color:var(--primary-text-color,#15262e);font-weight:700}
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
    .more{font-size:calc(var(--fs)*0.62);color:var(--secondary-text-color,#51636c);line-height:1.6;margin-top:6px;white-space:pre-line}
    .more b{color:var(--primary-text-color,#15262e)}
    .empty{padding:8px 2px;color:var(--secondary-text-color,#51636c);font-size:calc(var(--fs)*0.7);line-height:1.6}
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=p({}),this._hass=null,this._draft={o:null,c:null},this._dragging=null,this._commitTimers={},this._flashTimers={},this._confirmAutoOff=!1,this._autoPending=!1,this._confirmTh=null,this._dragOriginal=null,this.shadowRoot.addEventListener("click",t=>this._onClick(t))}set hass(t){this._hass=t,this._dragging?this._paintGauge():(this._reconcileDraft(),this._render())}get hass(){return this._hass}setConfig(t){this._config=p(t),this._render()}connectedCallback(){this._render()}disconnectedCallback(){for(let t of Object.values(this._commitTimers))clearTimeout(t);for(let t of Object.values(this._flashTimers))clearTimeout(t)}static getConfigElement(){return document.createElement("uninus-greenhouse-causal-card-editor")}static getStubConfig(){return{type:"custom:uninus-greenhouse-causal-card",title:"\u5916\u906E\u852D",device_type:"shade",cover:"cover.wai_zhe_yin",light_sensor:"sensor.si_qu_guang_zhao_du_ping_jun_zhi",automation:"automation.outer_shade",threshold_open:"input_number.outer_shade_open_th",threshold_close:"input_number.outer_shade_close_th"}}static getGridOptions(){return G}_state(){return H(this._config.device_type,this._hass&&this._hass.states,this._config)}_thresholds(t){return{open:this._draft.o??t.openTh,close:this._draft.c??t.closeTh}}_canWrite(){return!!(this._hass&&typeof this._hass.callService=="function"&&this._hass.user&&this._hass.user.is_admin===!0)}_canDrag(){return this._config.draggable_thresholds&&this._canWrite()}_reconcileDraft(){let t=this._state();this._draft.o!=null&&t.openTh===this._draft.o&&(this._draft.o=null),this._draft.c!=null&&t.closeTh===this._draft.c&&(this._draft.c=null)}_render(){if(!this.shadowRoot)return;let t=this._config,e=this._state(),a=t.title||(e.hasCover?"\u906E\u852D":"\u906E\u852D\u56E0\u679C\u5361"),o=this._canDrag(),s=e.covers.length===0&&!t.light_sensor,i=t.theme==="dark"?"theme-dark":t.theme==="light"?"theme-light":"theme-auto",n=this.shadowRoot.querySelector("details"),c=n?n.open:!1,l;if(s?l='<div class="empty">\u5C1A\u672A\u8A2D\u5B9A\u4F86\u6E90 entity\u3002\u8ACB\u7DE8\u8F2F\u5361\u7247\uFF0C\u9078\u64C7\u906E\u852D Cover \u8207\u6C7A\u7B56\u5149\u7167 sensor\u3002</div>':l=this._renderBody(e,o),this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style>
      <div class="causal-card ${i}" part="card">
        <div class="hdr">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="3" rx="1"/><path d="M6 6.5v8.5h12V6.5"/><path d="M6 9.5h12M6 12.5h12"/><path d="M12 15v3.4"/><circle cx="12" cy="19.6" r="1.1"/></svg>
          <span class="title">${d(a)}</span>
          <span class="pills">${this._renderPills(e)}</span>
        </div>
        ${l}
        ${this._confirmAutoOff?this._renderAutoOffConfirm():""}
        ${this._confirmTh?this._renderThresholdConfirm():""}
      </div>`,s||(this._attachInteractions(),this._paintGauge()),c){let h=this.shadowRoot.querySelector("details");h&&(h.open=!0)}}_renderPills(t){let e="";if(t.hasAutomation){let o=t.automationOn,s=o?"auto":"auto-off",i=o?"\u81EA\u52D5":"\u81EA\u52D5\u505C\u6B62";this._canWrite()&&!this._autoPending?e=`<button type="button" class="hp ${s}" data-action="toggle-automation" aria-pressed="${o}" title="${o?"\u9EDE\u64CA\u95DC\u9589\u81EA\u52D5\u63A7\u5236":"\u9EDE\u64CA\u6062\u5FA9\u81EA\u52D5\u63A7\u5236"}">${i}</button>`:e=`<span class="hp ${s}">${i}</span>`}let a=t.moving?'<span class="hp moving">\u79FB\u52D5\u4E2D</span>':'<span class="hp idle">\u5F85\u6A5F</span>';return e+a}_lightCaption(t){let a=(this._config.light_label||"").trim()||(t.lightName||"").trim();return a?`\u6C7A\u7B56\u5149\u7167 \xB7 ${a}`:"\u6C7A\u7B56\u5149\u7167"}_renderBody(t,e){let a=this._config,o=t.covers||[],s=o.length===1?this._renderSingleCover(o[0],a):this._renderCoverList(o,a),i=a.show_gauge?this._renderGauge(t,e):"",n=a.show_last_action?this._renderLastAction(t):"",c=a.show_details?this._renderDetails(t):"";return`${s}${i}${n}${c}`}_renderSingleCover(t,e){let a=S(t.coverage),o=e.show_confidence?`<span class="conf ${t.coverage==null?"unknown":t.confidence}">${P(t.coverage==null?"unknown":t.confidence)}</span>`:"";return`
      <div class="pos">
        <div class="glyph ${a.unknown?"unknown":""}"><div class="roller"></div><div class="stage"><div class="fabric" data-fabric style="height:${a.unknown?0:Math.max(0,Math.min(100,t.coverage))}%"></div></div></div>
        <div class="pos-txt">
          <div class="big-row"><span class="big" data-big>${d(a.big)}</span>${o}</div>
          <div class="sub" data-sub>${d(a.sub)}</div>
        </div>
      </div>`}_renderCoverList(t,e){let a=t.map(o=>{let s=S(o.coverage),i=e.show_confidence?`<span class="conf ${o.coverage==null?"unknown":o.confidence}">${P(o.coverage==null?"unknown":o.confidence)}</span>`:"";return`<div class="cov">
        <div class="glyph ${s.unknown?"unknown":""}"><div class="roller"></div><div class="stage"><div class="fabric" style="height:${s.unknown?0:Math.max(0,Math.min(100,o.coverage))}%"></div></div></div>
        <div class="cov-txt"><div class="cov-name">${d(o.name)}</div><div class="cov-pos"><b>${d(s.big)}</b> \xB7 ${d(s.sub)}</div></div>
        ${i}
      </div>`}).join("");return`<div class="sec-lbl">\u906E\u852D\u72C0\u614B\uFF08${t.length}\uFF09</div><div class="covers">${a}</div>`}_renderGauge(t,e){let a=this._config,o=e?"":'aria-disabled="true"',s=e?"draggable":"",i=a.scale_max>=1e3?`${Math.round(a.scale_max/1e3)}k`:String(a.scale_max);return`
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
        <span class="g-edge max">${d(i)}</span>
      </div>`}_renderLastAction(t){let e=B(t),a=[e.time,e.ago].filter(Boolean).join(" \xB7 ");return`
      <div class="la">
        <div class="la-top"><span class="la-lbl">\u6700\u5F8C\u52D5\u4F5C \xB7 \u5149\u7167\u6C7A\u7B56</span><span class="la-time">${d(a)}</span></div>
        <div class="la-cause">
          <span class="la-reason">${nt}${d(e.reason)}</span>
          <span class="la-arw">\u2192</span>
          <span class="pill done">\u25CF ${d(e.result)}</span>
        </div>
      </div>`}_renderDetails(t){let e=this._config,o=V((e.rules_text||"").trim()||"\u6C7A\u7B56\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB\u6301\u7E8C \u2192 \u958B\uFF1B\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB\u6301\u7E8C \u2192 \u95DC\uFF08\u9072\u6EEF\u5340\u5167\u7DAD\u6301\uFF09\u3002",this._hass?.states);return`
      <details><summary>\u898F\u5247</summary><div class="more"${e.rules_font_size>0?` style="font-size:${e.rules_font_size}px"`:""}>${d(o)}</div></details>`}_paintGauge(){let t=this.shadowRoot;if(!t||!t.querySelector("[data-gauge]"))return;let e=this._config,a=this._state(),{open:o,close:s}=this._thresholds(a),i=e.scale_max||24e3,n=I=>Number.isFinite(I)?Math.max(0,Math.min(100,I/i*100)):0,c=n(o),l=n(s),h=n(a.lux),f=R(a.lux,o,s),y=t.querySelector("[data-gauge]");y.style.background=`linear-gradient(90deg,
      color-mix(in srgb, var(--causal-green) 72%, transparent) 0%,
      color-mix(in srgb, var(--causal-green) 72%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-amber) 78%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-amber) 78%, transparent) ${l}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) ${l}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) 100%)`;let v=t.querySelector("[data-needle]");v&&(v.style.left=`${h}%`);let w=t.querySelector('[data-grip="o"]'),$=t.querySelector('[data-grip="c"]');w&&(w.style.left=`${c}%`,Number.isFinite(o)&&w.setAttribute("aria-valuenow",String(o))),$&&($.style.left=`${l}%`,Number.isFinite(s)&&$.setAttribute("aria-valuenow",String(s)));let m=t.querySelector("[data-chip-o]"),b=t.querySelector("[data-chip-c]");m&&(m.style.left=`${c}%`,m.classList.contains("flash")||(m.textContent=`${_(o)} \u958B\u555F`)),b&&(b.style.left=`${l}%`,b.classList.contains("flash")||(b.textContent=`${_(s)} \u95DC\u9589`));let D=t.querySelector("[data-status]"),F=t.querySelector("[data-status-txt]");D&&(D.className=`status ${f}`),F&&(F.textContent=it[f]);let M=t.querySelector("[data-gval]");M&&(M.innerHTML=`${_(a.lux)}<small>${d(e.unit)}</small>`,M.style.color=st[f])}_attachInteractions(){this.shadowRoot.querySelectorAll("[data-grip]").forEach(e=>{let a=e.dataset.grip;e.addEventListener("pointerdown",o=>this._onPointerDown(o,e,a)),e.addEventListener("pointermove",o=>this._onPointerMove(o,a)),e.addEventListener("pointerup",o=>this._onPointerUp(o,e,a)),e.addEventListener("pointercancel",o=>this._onPointerUp(o,e,a)),e.addEventListener("keydown",o=>this._onKeydown(o,e,a))})}_valueFromPointer(t,e){let a=this.shadowRoot.querySelector("[data-gauge]");if(!a)return null;let o=a.getBoundingClientRect();if(!o.width)return null;let i=(t.clientX-o.left)/o.width*(this._config.scale_max||24e3);return this._clampThreshold(e,Math.round(i/x)*x)}_clampThreshold(t,e){let a=this._config.scale_max||24e3,o=this._state(),{open:s,close:i}=this._thresholds(o),n=Math.max(0,Math.min(a,e));if(t==="o"){let c=Number.isFinite(i)?i-W:a;n=Math.min(n,c)}else{let c=Number.isFinite(s)?s+W:0;n=Math.max(n,c)}return Math.max(0,Math.min(a,n))}_onPointerDown(t,e,a){if(!this._canDrag())return;t.preventDefault(),this._dragging=a;let o=this._state();this._dragOriginal=a==="o"?o.openTh:o.closeTh;try{e.setPointerCapture(t.pointerId)}catch{}let s=this._valueFromPointer(t,a);s!=null&&(this._draft[a]=s,this._paintGauge())}_onPointerMove(t,e){if(this._dragging!==e)return;let a=this._valueFromPointer(t,e);a!=null&&(this._draft[e]=a,this._paintGauge())}_onPointerUp(t,e,a){if(this._dragging!==a)return;this._dragging=null;try{e.releasePointerCapture(t.pointerId)}catch{}let o=this._draft[a],s=this._dragOriginal;if(this._dragOriginal=null,o==null||o===s){this._draft[a]=null,this._paintGauge();return}this._confirmTh={which:a,value:o,original:s},this._render()}_onKeydown(t,e,a){if(!this._canDrag())return;let o=0;if(t.key==="ArrowRight"||t.key==="ArrowUp")o=x;else if(t.key==="ArrowLeft"||t.key==="ArrowDown")o=-x;else if(t.key==="PageUp")o=x*4;else if(t.key==="PageDown")o=-x*4;else return;t.preventDefault();let s=this._state(),{open:i,close:n}=this._thresholds(s),c=a==="o"?i:n;if(!Number.isFinite(c))return;let l=this._clampThreshold(a,c+o);this._draft[a]=l,this._paintGauge(),this._commitThreshold(a),this._flashChip(a)}_commitThreshold(t){clearTimeout(this._commitTimers[t]),this._commitTimers[t]=setTimeout(()=>{let e=this._draft[t];e!=null&&this._writeThreshold(t,e)},350)}_writeThreshold(t,e){let a=t==="o"?this._config.threshold_open:this._config.threshold_close;!a||!this._hass||typeof this._hass.callService!="function"||Promise.resolve(this._hass.callService("input_number","set_value",{entity_id:a,value:e})).catch(o=>{this._draft[t]=null,this._paintGauge(),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`\u9580\u6ABB\u5BEB\u5165\u5931\u6557\uFF1A${o&&o.message?o.message:o}`},bubbles:!0,composed:!0}))})}_flashChip(t){let e=this.shadowRoot.querySelector(t==="o"?"[data-chip-o]":"[data-chip-c]");e&&(e.classList.add("flash"),e.textContent="\u2713 \u5DF2\u5BEB\u5165",clearTimeout(this._flashTimers[t]),this._flashTimers[t]=setTimeout(()=>{e.classList.remove("flash"),this._paintGauge()},1200))}_commitThresholdConfirm(){if(!this._confirmTh)return;let{which:t,value:e}=this._confirmTh;this._confirmTh=null,this._render(),this._writeThreshold(t,e),this._flashChip(t)}_dismissThresholdConfirm(){if(!this._confirmTh)return;let{which:t}=this._confirmTh;this._confirmTh=null,this._draft[t]=null,this._render()}_renderThresholdConfirm(){let{which:t,value:e,original:a}=this._confirmTh,o=t==="o"?"\u958B\u555F\u9580\u6ABB":"\u95DC\u9589\u9580\u6ABB",s=d(this._config.unit),i=(this._state().covers||[]).length,n=i>1?`<div class="scope">\u26A0 \u5957\u7528\u5168\u90E8 ${i} \u500B\u906E\u852D\uFF08\u5171\u7528\u9580\u6ABB\uFF09</div>`:"";return`<div class="auto-confirm-overlay">
      <div class="auto-confirm-backdrop" data-action="cancel-th"></div>
      <div class="auto-confirm-dialog" role="dialog" aria-modal="true" aria-label="\u8B8A\u66F4\u9580\u6ABB\u78BA\u8A8D">
        <h3>\u8B8A\u66F4\u9580\u6ABB\uFF1F</h3>
        <p>\u78BA\u5B9A\u5C07\u3010${o}\u3011\u5F9E ${_(a)} \u8ABF\u6574\u70BA ${_(e)} ${s}\uFF1F</p>
        ${n}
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
    </div>`}};var u=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ct={shade:"\u906E\u852D\uFF08shade\uFF09"},E=class extends HTMLElement{static styles=`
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
    textarea{width:100%;min-width:0;box-sizing:border-box;padding:8px 10px;border:1px solid var(--divider-color,#bbb);border-radius:9px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#15262e);font:inherit;line-height:1.5;resize:vertical;min-height:56px}
    ha-entity-picker{display:block;min-width:0}
    .switch{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px}
    .switch input{width:18px;height:18px}
    .cov-list{display:grid;gap:8px}
    .cov-row{display:flex;gap:8px;align-items:center}
    .cov-row ha-entity-picker,.cov-row input{flex:1;min-width:0}
    .icon-btn{flex:0 0 auto;width:34px;height:34px;border-radius:8px;border:1px solid var(--divider-color,#bbb);background:var(--card-background-color,#fff);color:var(--secondary-text-color,#51636c);cursor:pointer;font-size:15px;line-height:1}
    .icon-btn:hover{border-color:var(--error-color,#d33);color:var(--error-color,#d33)}
    .add-btn{justify-self:start;margin-top:2px;padding:7px 13px;border-radius:9px;border:1px dashed var(--divider-color,#bbb);background:transparent;color:var(--primary-color,#03a9f4);cursor:pointer;font:inherit;font-size:12px;font-weight:700}
    .add-btn:hover{border-style:solid;border-color:var(--primary-color,#03a9f4)}
    @media(max-width:560px){.grid{grid-template-columns:1fr}.field.full{grid-column:auto}}
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=p({}),this._hass=null,this._boundChange=t=>this._handleChange(t),this._boundClick=t=>this._handleClick(t),this.shadowRoot.addEventListener("change",this._boundChange),this.shadowRoot.addEventListener("value-changed",this._boundChange),this.shadowRoot.addEventListener("click",this._boundClick)}set hass(t){let e=!this._hass;this._hass=t,e?this._render():this.shadowRoot?.querySelectorAll("ha-entity-picker").forEach(a=>{a.hass=t})}get hass(){return this._hass}setConfig(t){this._config=p(t),this._render()}connectedCallback(){this._render()}_emit(t){this._config=p(t),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:j(this._config)},bubbles:!0,composed:!0})),this._render()}_handleChange(t){let e=t.target.closest?.(".cov-row[data-cover-index]");if(e){if(t.target.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let i=[...this._config.covers||[]];i[Number(e.dataset.coverIndex)]=t.detail?.value??t.target.value??"",this._emit({...this._config,covers:i});return}let a=t.target.closest?.("[data-property]")||t.target;if(!a?.dataset?.property||a.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let o=a.dataset.valueType,s=t.detail?.value??(o==="boolean"?a.checked:a.value??"");a.dataset.number==="true"&&(s=Number(s)),this._emit(q(this._config,{property:a.dataset.property,value:s}))}_handleClick(t){let e=t.target.closest?.("[data-action]");if(!e)return;let a=[...this._config.covers||[]];e.dataset.action==="add-cover"?(a.push(""),this._emit({...this._config,covers:a})):e.dataset.action==="remove-cover"&&(a.splice(Number(e.dataset.coverIndex),1),this._emit({...this._config,covers:a}))}_text(t,e,a,o=!1){return`<div class="field ${o?"full":""}"><label>${u(e)}</label><input data-property="${t}" value="${u(a)}"></div>`}_textarea(t,e,a,o=""){return`<div class="field full"><label>${u(e)}</label><textarea data-property="${t}" rows="3" placeholder="${u(o)}">${u(a)}</textarea></div>`}_entity(t,e,a,o=[]){let s=u(o.join(",")),i=o.length?"":"allow-custom-entity";return customElements.get("ha-entity-picker")?`<div class="field"><ha-entity-picker data-property="${t}" data-value="${u(a)}" data-label="${u(e)}" data-domains="${s}" ${i} show-entity-id></ha-entity-picker></div>`:`<div class="field"><label>${u(e)}</label><input data-property="${t}" value="${u(a)}" placeholder="domain.entity"></div>`}_coverField(t){return`<div class="field full">
      <label>\u906E\u852D Cover\uFF08\u53EF\u591A\u9078 \u2014 \u5171\u7528\u4E0B\u65B9\u5149\u7167\uFF0F\u9580\u6ABB\uFF0F\u81EA\u52D5\u5316\uFF09</label>
      <div class="cov-list">${(t||[]).map((o,s)=>`
      <div class="cov-row" data-cover-index="${s}">
        ${this._coverPicker(o)}
        <button type="button" class="icon-btn" data-action="remove-cover" data-cover-index="${s}" title="\u79FB\u9664\u9019\u500B\u906E\u852D" aria-label="\u79FB\u9664\u9019\u500B\u906E\u852D">\u2715</button>
      </div>`).join("")||'<p class="hint">\u5C1A\u672A\u9078\u64C7\u906E\u852D Cover\uFF0C\u9EDE\u4E0B\u65B9\u6309\u9215\u65B0\u589E\u3002</p>'}</div>
      <button type="button" class="add-btn" data-action="add-cover">\uFF0B \u65B0\u589E\u906E\u852D</button>
    </div>`}_coverPicker(t){return customElements.get("ha-entity-picker")?`<ha-entity-picker data-value="${u(t)}" data-label="\u906E\u852D Cover" data-domains="cover" show-entity-id></ha-entity-picker>`:`<input value="${u(t)}" placeholder="cover.entity">`}_toggle(t,e,a){return`<label class="switch"><span>${u(e)}</span><input type="checkbox" data-property="${t}" data-value-type="boolean" ${a?"checked":""}></label>`}_render(){if(!this.shadowRoot)return;let t=this._config;this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style><div class="editor">
      <section class="section"><h3>\u5167\u5BB9</h3><div class="grid">
        ${this._text("title","\u6A19\u984C",t.title,!0)}
        <div class="field"><label>\u88DD\u7F6E\u578B\u5225</label><select data-property="device_type">${A.map(e=>`<option value="${e}" ${e===t.device_type?"selected":""}>${u(ct[e]||e)}</option>`).join("")}</select></div>
        <div class="field"><label>\u80CC\u666F\u4E3B\u984C</label><select data-property="theme">${L.map(e=>`<option value="${e.value}" ${e.value===t.theme?"selected":""}>${u(e.label)}</option>`).join("")}</select></div>
      </div></section>

      <section class="section"><h3>\u8CC7\u6599\u4F86\u6E90</h3>
        <p class="hint">\u6BCF\u9805\u7528 entity picker \u9078\u64C7\uFF08\u4F9D domain \u904E\u6FFE\uFF09\uFF0C\u4E0D\u9700\u8981\u624B\u6253 entity id\u3002</p>
        <div class="grid">
          ${this._coverField(t.covers)}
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

      <section class="section"><h3>\u898F\u5247\u8AAA\u660E\uFF08\u8A73\u7D30\u62BD\u5C5C\uFF09</h3><div class="grid">
        ${this._textarea("rules_text","\u898F\u5247\u5167\u5BB9\uFF08\u7559\u7A7A\uFF1D\u7528\u9810\u8A2D\u6587\u5B57\uFF09",t.rules_text,"\u6C7A\u7B56\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB\u6301\u7E8C \u2192 \u958B\uFF1B\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB\u6301\u7E8C \u2192 \u95DC\uFF08\u9072\u6EEF\u5340\u5167\u7DAD\u6301\uFF09\u3002")}
        <div class="field"><label>\u898F\u5247\u6587\u5B57\u5927\u5C0F\uFF08px\uFF0C0\uFF1D\u81EA\u52D5\uFF09</label><input type="number" min="0" step="1" data-number="true" data-property="rules_font_size" value="${t.rules_font_size}"></div>
      </div></section>

      <section class="section"><h3>\u986F\u793A\u9078\u9805</h3><div class="grid">
        ${this._toggle("show_gauge","\u5149\u7167\u5100\u8868\uFF08\u542B\u53EF\u62D6\u66F3\u9580\u6ABB\uFF09",t.show_gauge)}
        ${this._toggle("show_last_action","\u6700\u5F8C\u52D5\u4F5C\uFF08\u56E0\u679C\u93C8\uFF09",t.show_last_action)}
        ${this._toggle("show_confidence","\u4F4D\u7F6E\u53EF\u4FE1\u5EA6\u5FBD\u7AE0",t.show_confidence)}
        ${this._toggle("draggable_thresholds","\u9580\u6ABB\u53EF\u65BC\u9762\u677F\u62D6\u66F3\uFF08\u50C5\u7BA1\u7406\u54E1\uFF09",t.draggable_thresholds)}
        ${this._toggle("show_details","\u8A73\u7D30\uFF08\u898F\u5247\uFF09",t.show_details)}
      </div></section>
    </div>`,this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(e=>{e.hass=this.hass,e.value=e.dataset.value||"",e.label=e.dataset.label||"";let a=(e.dataset.domains||"").split(",").filter(Boolean);a.length&&(e.includeDomains=a)})}};var N="uninus-greenhouse-causal-card",X="uninus-greenhouse-causal-card-editor",lt="0.7.0";customElements.get(X)||customElements.define(X,E);customElements.get(N)||customElements.define(N,z);window.customCards=window.customCards||[];window.customCards.some(r=>r.type===N)||window.customCards.push({type:N,name:"UNiNUS Greenhouse Causal Card",description:"Greenhouse causal card \u2014 shows why a facility device (shade) is in its current state, with draggable light thresholds.",preview:!0,documentationURL:"https://github.com/ivanlee1007/uninus-greenhouse-causal-card"});console.info(`%c UNiNUS GREENHOUSE CAUSAL CARD %c v${lt} `,"color:#10241d;background:#ffd54a;font-weight:800;padding:3px 6px","color:#fff;background:#18382e;padding:3px 6px");
