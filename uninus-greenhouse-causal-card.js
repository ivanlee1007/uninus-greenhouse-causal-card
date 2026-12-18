/* UNiNUS Greenhouse Causal Card v0.8.0 | MIT */
var F=Object.freeze(["shade"]),P=Object.freeze([{value:"auto",label:"\u81EA\u52D5\u8DDF\u96A8 HA \u4E3B\u984C"},{value:"light",label:"\u4EAE\u8272"},{value:"dark",label:"\u6697\u8272"}]),Q=new Set(P.map(r=>r.value)),S=Object.freeze({type:"custom:uninus-greenhouse-causal-card",title:"",theme:"auto",device_type:"shade",cover:"",covers:[],groups:[],light_sensor:"",automation:"",threshold_open:"",threshold_close:"",scale_max:24e3,unit:"lx",light_label:"",rules_text:"",rules_font_size:0,show_gauge:!0,show_last_action:!0,show_confidence:!0,draggable_thresholds:!0,show_details:!1}),U=Object.freeze({columns:"full",min_columns:4}),tt=/^[a-z_]+\.[a-z0-9_]+$/,et=new Set(["calibrated","estimated","unknown"]),at=Object.keys(S).filter(r=>r!=="type");function R(r){return typeof r=="string"&&tt.test(r.trim())}function p(r,t=""){return typeof r=="string"?r.trim():t}function k(r,t){return typeof r=="boolean"?r:t}function C(...r){for(let t of r){if(t==null||t==="")continue;let e=Number(t);if(Number.isFinite(e))return e}return null}function z(r,t){if(!Array.isArray(r))return R(t)?[String(t).trim()]:[];let e=new Set,a=[];for(let o of r){let s=String(o??"").trim();if(s===""){a.push(s);continue}R(s)&&!e.has(s)&&(e.add(s),a.push(s))}return a}function ot(r){return Array.isArray(r)?r.map(t=>{let e=t&&typeof t=="object"?t:{};return{name:p(e.name),covers:z(e.covers,e.cover),light_sensor:p(e.light_sensor),threshold_open:p(e.threshold_open),threshold_close:p(e.threshold_close),automation:p(e.automation)}}):[]}function b(r){let t=r&&typeof r=="object"?r:{},e=Number(t.scale_max),a=Number(t.rules_font_size);return{type:S.type,title:p(t.title),theme:Q.has(t.theme)?t.theme:"auto",device_type:F.includes(t.device_type)?t.device_type:"shade",cover:p(t.cover),covers:z(t.covers,t.cover),groups:ot(t.groups),light_sensor:p(t.light_sensor),automation:p(t.automation),threshold_open:p(t.threshold_open),threshold_close:p(t.threshold_close),scale_max:Number.isFinite(e)&&e>0?Math.round(e):S.scale_max,unit:p(t.unit,S.unit),light_label:p(t.light_label),rules_text:p(t.rules_text),rules_font_size:Number.isFinite(a)&&a>0?Math.round(a):0,show_gauge:k(t.show_gauge,!0),show_last_action:k(t.show_last_action,!0),show_confidence:k(t.show_confidence,!0),draggable_thresholds:k(t.draggable_thresholds,!0),show_details:k(t.show_details,!1)}}function B(r){return{...b(r)}}function H(r,t){let e={...b(r)},{property:a,value:o}=t||{};return at.includes(a)&&(e[a]=o),b(e)}function T(r){let t=r&&typeof r=="object"?r:{},e=Array.isArray(t.groups)?t.groups:[],a=(o,s)=>{let i=p(o);return i!==""?i:p(s)};return e.length>0?e.map(o=>({name:p(o.name),covers:z(o.covers,o.cover),light_sensor:a(o.light_sensor,t.light_sensor),threshold_open:a(o.threshold_open,t.threshold_open),threshold_close:a(o.threshold_close,t.threshold_close),automation:a(o.automation,t.automation)})):[{name:"",covers:z(t.covers,t.cover),light_sensor:p(t.light_sensor),threshold_open:p(t.threshold_open),threshold_close:p(t.threshold_close),automation:p(t.automation)}]}function V(r,t){let e=r||{},o=(Array.isArray(t.covers)&&t.covers.length?t.covers:t.cover?[t.cover]:[]).filter(R).map(d=>{let l=e[d],g=l&&l.attributes||{},m=C(g.coverage_position),f=C(g.current_position);m===null&&f!==null&&(m=100-f);let x=et.has(g.position_confidence)?g.position_confidence:l?"estimated":"unknown",$=l?.state==="opening"||l?.state==="closing",v=g.friendly_name,y=typeof v=="string"&&v.trim()?v.trim():d;return{entity:d,name:y,coverage:m,openness:f,confidence:x,moving:$,state:l?.state??null}}),s=e[t.light_sensor],i=e[t.threshold_open],n=e[t.threshold_close],c=e[t.automation];return{deviceType:"shade",covers:o,hasCover:o.length>0,moving:o.some(d=>d.moving),lux:C(s?.state),lightName:typeof s?.attributes?.friendly_name=="string"?s.attributes.friendly_name:null,openTh:C(i?.state),closeTh:C(n?.state),lastTriggered:c?.attributes?.last_triggered??null,hasAutomation:!!c,automationState:c?.state??null,automationOn:c?.state==="on"}}var st=Object.freeze({shade:V});function D(r,t,e){return(st[r]||V)(t,e)}function rt(r,t){return!Number.isFinite(r)||!Number.isFinite(t)?null:{low:Math.min(r,t),high:Math.max(r,t)}}function E(r,t,e){let a=rt(t,e);return!a||!Number.isFinite(r)?"unknown":r<a.low?"green":r>a.high?"red":"amber"}function N(r){if(!Number.isFinite(r))return{big:"\u2014",sub:"\u4F4D\u7F6E\u672A\u77E5",unknown:!0};let t=Math.round(r);return r<=10?{big:"\u5168\u958B",sub:"\u7121\u906E\u852D\u90E8\u7F72",unknown:!1}:r>=90?{big:"\u5168\u95DC",sub:"\u5B8C\u5168\u90E8\u7F72",unknown:!1}:{big:"\u534A\u958B",sub:`\u906E\u852D\u90E8\u7F72 ${t}%`,unknown:!1}}function G(r){return{calibrated:"\u5DF2\u6821\u6B63",estimated:"\u4F30\u7B97",unknown:"\u672A\u77E5"}[r]||"\u672A\u77E5"}function _(r){return Number.isFinite(r)?Number(r).toLocaleString("en-US"):"\u2014"}function it(r,t){if(!r)return{time:"\u2014",ago:""};let e=new Date(r);if(Number.isNaN(e.getTime()))return{time:"\u2014",ago:""};let a=String(e.getHours()).padStart(2,"0"),o=String(e.getMinutes()).padStart(2,"0"),i=(t?new Date(t):new Date).getTime()-e.getTime(),n=Math.round(i/6e4),c="";return n>=0&&n<1?c="\u525B\u89F8\u767C":n>=1&&n<60?c=`${n} \u5206\u9418\u524D`:n>=60&&n<1440?c=`${Math.round(n/60)} \u5C0F\u6642\u524D`:c=`${Math.floor(n/1440)} \u5929\u524D`,{time:`${a}:${o}`,ago:c}}function nt(r){let t=r||[];if(t.length===0)return"\u2014";if(t.length===1)return N(t[0].coverage).big;let e=0,a=0,o=0,s=0;for(let n of t){let c=n.coverage;if(!Number.isFinite(c)){s+=1;continue}c<=10?e+=1:c>=90?o+=1:a+=1}let i=[];return e&&i.push(`${e} \u5168\u958B`),a&&i.push(`${a} \u534A\u958B`),o&&i.push(`${o} \u5168\u95DC`),s&&i.push(`${s} \u672A\u77E5`),`${t.length} \u906E\u852D\uFF1A${i.join(" \xB7 ")}`}function W(r,t){let e=E(r.lux,r.openTh,r.closeTh),a={green:"\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB",amber:"\u5149\u7167\u5728\u9072\u6EEF\u5340 \xB7 \u7DAD\u6301",red:"\u5149\u7167\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB",unknown:"\u5149\u7167\u6216\u9580\u6ABB\u8CC7\u6599\u4E0D\u5B8C\u6574"}[e],o=nt(r.covers),s=it(r.lastTriggered,t);return{zone:e,reason:a,result:o,time:s.time,ago:s.ago,derived:!0}}function ct(r){let t=String(r).match(/^(-?)(\d+)(\.\d+)?$/);return t?t[1]+t[2].replace(/\B(?=(\d{3})+(?!\d))/g,",")+(t[3]||""):String(r)}function X(r,t){return typeof r!="string"||r.indexOf("{{")===-1?r:r.replace(/\{\{\s*states\(\s*['"]([^'"]+)['"]\s*\)\s*(?:\.\s*attributes\s*\.\s*([A-Za-z0-9_]+)\s*)?\}\}/g,(e,a,o)=>{let s=t&&typeof t=="object"?t[a]:null;if(!s)return"\u2014";let i=o?s.attributes?s.attributes[o]:void 0:s.state;return i==null||i===""?"\u2014":ct(i)})}var u=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),w=500,Y=2e3,K={green:"var(--causal-green)",amber:"var(--causal-amber)",red:"var(--causal-red)",unknown:"var(--secondary-text-color,#51636c)"},Z={green:"\u652F\u6301\u958B\u555F",amber:"\u7DAD\u6301\uFF08\u9072\u6EEF\uFF09",red:"\u652F\u6301\u95DC\u9589",unknown:"\u8CC7\u6599\u4E0D\u8DB3"},lt='<svg class="la-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/></svg>',M=class extends HTMLElement{static styles=`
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
    .group-sec{padding:11px 0 7px;border-top:1px solid var(--divider-color,rgba(20,40,50,.1))}
    .group-sec.first{border-top:0;padding-top:2px}
    .grp-head{display:flex;align-items:center;gap:8px;margin-bottom:4px}
    .grp-name{font-size:calc(var(--fs)*0.82);font-weight:800}
    .grp-pills{margin-left:auto;display:flex;gap:6px}
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=b({}),this._hass=null,this._draft={o:null,c:null},this._dragging=null,this._commitTimers={},this._flashTimers={},this._confirmAutoOff=!1,this._autoPending=!1,this._confirmTh=null,this._dragOriginal=null,this.shadowRoot.addEventListener("click",t=>this._onClick(t))}set hass(t){this._hass=t,this._dragging?this._paintGauge():(this._reconcileDraft(),this._render())}get hass(){return this._hass}setConfig(t){this._config=b(t),this._render()}connectedCallback(){this._render()}disconnectedCallback(){for(let t of Object.values(this._commitTimers))clearTimeout(t);for(let t of Object.values(this._flashTimers))clearTimeout(t)}static getConfigElement(){return document.createElement("uninus-greenhouse-causal-card-editor")}static getStubConfig(){return{type:"custom:uninus-greenhouse-causal-card",title:"\u5916\u906E\u852D",device_type:"shade",cover:"cover.wai_zhe_yin",light_sensor:"sensor.si_qu_guang_zhao_du_ping_jun_zhi",automation:"automation.outer_shade",threshold_open:"input_number.outer_shade_open_th",threshold_close:"input_number.outer_shade_close_th"}}static getGridOptions(){return U}_state(){return D(this._config.device_type,this._hass&&this._hass.states,this._config)}_thresholds(t){return{open:this._draft.o??t.openTh,close:this._draft.c??t.closeTh}}_canWrite(){return!!(this._hass&&typeof this._hass.callService=="function"&&this._hass.user&&this._hass.user.is_admin===!0)}_canDrag(){return this._config.draggable_thresholds&&this._canWrite()}_reconcileDraft(){let t=this._state();this._draft.o!=null&&t.openTh===this._draft.o&&(this._draft.o=null),this._draft.c!=null&&t.closeTh===this._draft.c&&(this._draft.c=null)}_render(){if(!this.shadowRoot)return;let t=this._config;if(T(t).length>1){this._renderMulti(t);return}let e=this._state(),a=t.title||(e.hasCover?"\u906E\u852D":"\u906E\u852D\u56E0\u679C\u5361"),o=this._canDrag(),s=e.covers.length===0&&!t.light_sensor,i=t.theme==="dark"?"theme-dark":t.theme==="light"?"theme-light":"theme-auto",n=this.shadowRoot.querySelector("details"),c=n?n.open:!1,d;if(s?d='<div class="empty">\u5C1A\u672A\u8A2D\u5B9A\u4F86\u6E90 entity\u3002\u8ACB\u7DE8\u8F2F\u5361\u7247\uFF0C\u9078\u64C7\u906E\u852D Cover \u8207\u6C7A\u7B56\u5149\u7167 sensor\u3002</div>':d=this._renderBody(e,o),this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style>
      <div class="causal-card ${i}" part="card">
        <div class="hdr">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="3" rx="1"/><path d="M6 6.5v8.5h12V6.5"/><path d="M6 9.5h12M6 12.5h12"/><path d="M12 15v3.4"/><circle cx="12" cy="19.6" r="1.1"/></svg>
          <span class="title">${u(a)}</span>
          <span class="pills">${this._renderPills(e)}</span>
        </div>
        ${d}
        ${this._confirmAutoOff?this._renderAutoOffConfirm():""}
        ${this._confirmTh?this._renderThresholdConfirm():""}
      </div>`,s||(this._attachInteractions(),this._paintGauge()),c){let l=this.shadowRoot.querySelector("details");l&&(l.open=!0)}}_renderPills(t){let e="";if(t.hasAutomation){let o=t.automationOn,s=o?"auto":"auto-off",i=o?"\u81EA\u52D5":"\u81EA\u52D5\u505C\u6B62";this._canWrite()&&!this._autoPending?e=`<button type="button" class="hp ${s}" data-action="toggle-automation" aria-pressed="${o}" title="${o?"\u9EDE\u64CA\u95DC\u9589\u81EA\u52D5\u63A7\u5236":"\u9EDE\u64CA\u6062\u5FA9\u81EA\u52D5\u63A7\u5236"}">${i}</button>`:e=`<span class="hp ${s}">${i}</span>`}let a=t.moving?'<span class="hp moving">\u79FB\u52D5\u4E2D</span>':'<span class="hp idle">\u5F85\u6A5F</span>';return e+a}_lightCaption(t){let a=(this._config.light_label||"").trim()||(t.lightName||"").trim();return a?`\u6C7A\u7B56\u5149\u7167 \xB7 ${a}`:"\u6C7A\u7B56\u5149\u7167"}_renderBody(t,e){let a=this._config,o=t.covers||[],s=o.length===1?this._renderSingleCover(o[0],a):this._renderCoverList(o,a),i=a.show_gauge?this._renderGauge(t,e):"",n=a.show_last_action?this._renderLastAction(t):"",c=a.show_details?this._renderDetails(t):"";return`${s}${i}${n}${c}`}_renderSingleCover(t,e){let a=N(t.coverage),o=e.show_confidence?`<span class="conf ${t.coverage==null?"unknown":t.confidence}">${G(t.coverage==null?"unknown":t.confidence)}</span>`:"";return`
      <div class="pos">
        <div class="glyph ${a.unknown?"unknown":""}"><div class="roller"></div><div class="stage"><div class="fabric" data-fabric style="height:${a.unknown?0:Math.max(0,Math.min(100,t.coverage))}%"></div></div></div>
        <div class="pos-txt">
          <div class="big-row"><span class="big" data-big>${u(a.big)}</span>${o}</div>
          <div class="sub" data-sub>${u(a.sub)}</div>
        </div>
      </div>`}_renderCoverRows(t,e){return t.map(a=>{let o=N(a.coverage),s=e.show_confidence?`<span class="conf ${a.coverage==null?"unknown":a.confidence}">${G(a.coverage==null?"unknown":a.confidence)}</span>`:"";return`<div class="cov">
        <div class="glyph ${o.unknown?"unknown":""}"><div class="roller"></div><div class="stage"><div class="fabric" style="height:${o.unknown?0:Math.max(0,Math.min(100,a.coverage))}%"></div></div></div>
        <div class="cov-txt"><div class="cov-name">${u(a.name)}</div><div class="cov-pos"><b>${u(o.big)}</b> \xB7 ${u(o.sub)}</div></div>
        ${s}
      </div>`}).join("")}_renderCoverList(t,e){return`<div class="sec-lbl">\u906E\u852D\u72C0\u614B\uFF08${t.length}\uFF09</div><div class="covers">${this._renderCoverRows(t,e)}</div>`}_renderGauge(t,e){let a=this._config,o=e?"":'aria-disabled="true"',s=e?"draggable":"",i=a.scale_max>=1e3?`${Math.round(a.scale_max/1e3)}k`:String(a.scale_max);return`
      <div class="g-head">
        <span class="g-cap">${u(this._lightCaption(t))}</span>
        <span class="g-val" data-gval>\u2014</span>
        <span class="status unknown" data-status><i class="d"></i><span class="status-txt" data-status-txt>\u8F09\u5165\u4E2D</span></span>
      </div>
      <div class="gauge-wrap">
        <div class="gauge" data-gauge></div>
        <span class="gchip o" data-chip-o>\u2014</span>
        <span class="gchip c" data-chip-c>\u2014</span>
        <div class="grip o ${s}" data-grip="o" role="slider" tabindex="${e?0:-1}" aria-label="\u958B\u555F\u9580\u6ABB ${u(a.unit)}" aria-valuemin="0" aria-valuemax="${a.scale_max}" ${o}></div>
        <div class="grip c ${s}" data-grip="c" role="slider" tabindex="${e?0:-1}" aria-label="\u95DC\u9589\u9580\u6ABB ${u(a.unit)}" aria-valuemin="0" aria-valuemax="${a.scale_max}" ${o}></div>
        <div class="needle" data-needle></div>
        <span class="g-edge">0</span>
        <span class="g-edge max">${u(i)}</span>
      </div>`}_renderLastAction(t){let e=W(t),a=[e.time,e.ago].filter(Boolean).join(" \xB7 ");return`
      <div class="la">
        <div class="la-top"><span class="la-lbl">\u6700\u5F8C\u52D5\u4F5C \xB7 \u5149\u7167\u6C7A\u7B56</span><span class="la-time">${u(a)}</span></div>
        <div class="la-cause">
          <span class="la-reason">${lt}${u(e.reason)}</span>
          <span class="la-arw">\u2192</span>
          <span class="pill done">\u25CF ${u(e.result)}</span>
        </div>
      </div>`}_renderDetails(t){let e=this._config,o=X((e.rules_text||"").trim()||"\u6C7A\u7B56\u5149\u7167\u4F4E\u65BC\u958B\u555F\u9580\u6ABB\u6301\u7E8C \u2192 \u958B\uFF1B\u9AD8\u65BC\u95DC\u9589\u9580\u6ABB\u6301\u7E8C \u2192 \u95DC\uFF08\u9072\u6EEF\u5340\u5167\u7DAD\u6301\uFF09\u3002",this._hass?.states);return`
      <details><summary>\u898F\u5247</summary><div class="more"${e.rules_font_size>0?` style="font-size:${e.rules_font_size}px"`:""}>${u(o)}</div></details>`}_groupStates(){let t=T(this._config),e=this._hass&&this._hass.states;return t.map(a=>({group:a,state:D(this._config.device_type,e,a)}))}_renderMulti(t){if(!this.shadowRoot)return;let e=t.theme==="dark"?"theme-dark":t.theme==="light"?"theme-light":"theme-auto",a=this._groupStates(),o=t.title||"\u906E\u852D",s=a.reduce((l,g)=>l+g.state.covers.length,0),i=this.shadowRoot.querySelector("details"),n=i?i.open:!1,c=a.map((l,g)=>this._renderGroupSection(g,l,t)).join(""),d=t.show_details?this._renderDetails(a[0].state):"";if(this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style>
      <div class="causal-card ${e}" part="card">
        <div class="hdr">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="3" rx="1"/><path d="M6 6.5v8.5h12V6.5"/><path d="M6 9.5h12M6 12.5h12"/><path d="M12 15v3.4"/><circle cx="12" cy="19.6" r="1.1"/></svg>
          <span class="title">${u(o)}</span>
          <span class="pills"><span class="hp idle">${a.length} \u5149\u6E90 \xB7 ${s} \u906E\u852D</span></span>
        </div>
        ${c}
        ${d}
        ${this._confirmAutoOff?this._renderAutoOffConfirm():""}
      </div>`,n){let l=this.shadowRoot.querySelector("details");l&&(l.open=!0)}}_renderGroupSection(t,e,a){let{group:o,state:s}=e,i=t===0,n="";if(s.hasAutomation){let f=s.automationOn;this._canWrite()&&!this._autoPending?n=`<button type="button" class="hp ${f?"auto":"auto-off"}" data-action="toggle-automation" data-group="${t}" aria-pressed="${f}" title="${f?"\u9EDE\u64CA\u95DC\u9589\u81EA\u52D5\u63A7\u5236":"\u9EDE\u64CA\u6062\u5FA9\u81EA\u52D5\u63A7\u5236"}">${f?"\u81EA\u52D5":"\u81EA\u52D5\u505C\u6B62"}</button>`:n=`<span class="hp ${f?"auto":"auto-off"}">${f?"\u81EA\u52D5":"\u81EA\u52D5\u505C\u6B62"}</span>`}let c=s.moving?'<span class="hp moving">\u79FB\u52D5\u4E2D</span>':'<span class="hp idle">\u5F85\u6A5F</span>',d=`<div class="grp-head">
        ${o.name?`<span class="grp-name">${u(o.name)}</span>`:""}
        <span class="grp-pills">${n}${c}</span>
      </div>`,l=a.show_gauge?this._renderGroupGauge(s,a):"",g=s.covers.length?`<div class="covers">${this._renderCoverRows(s.covers,a)}</div>`:"",m=a.show_last_action?this._renderLastAction(s):"";return`<div class="group-sec${i?" first":""}" data-group="${t}">
        ${d}${l}${g}${m}
      </div>`}_renderGroupGauge(t,e){let a=e.scale_max||24e3,o=v=>Number.isFinite(v)?Math.max(0,Math.min(100,v/a*100)):0,s=t.openTh,i=t.closeTh,n=o(s),c=o(i),d=o(t.lux),l=E(t.lux,s,i),g=a>=1e3?`${Math.round(a/1e3)}k`:String(a),m=(v,y)=>`color-mix(in srgb, var(--causal-${v}) ${y}%, transparent)`,f=`linear-gradient(90deg, ${m("green",72)} 0%, ${m("green",72)} ${n}%, ${m("amber",78)} ${n}%, ${m("amber",78)} ${c}%, ${m("red",72)} ${c}%, ${m("red",72)} 100%)`,x=(t.lightName||"").trim(),$=x?`\u6C7A\u7B56\u5149\u7167 \xB7 ${x}`:"\u6C7A\u7B56\u5149\u7167";return`
      <div class="g-head">
        <span class="g-cap">${u($)}</span>
        <span class="g-val" style="color:${K[l]}">${_(t.lux)}<small>${u(e.unit)}</small></span>
        <span class="status ${l}"><i class="d"></i><span class="status-txt">${Z[l]}</span></span>
      </div>
      <div class="gauge-wrap">
        <div class="gauge" style="background:${f}"></div>
        <span class="gchip o" style="left:${n}%">${_(s)} \u958B\u555F</span>
        <span class="gchip c" style="left:${c}%">${_(i)} \u95DC\u9589</span>
        <div class="grip o" style="left:${n}%" aria-disabled="true"></div>
        <div class="grip c" style="left:${c}%" aria-disabled="true"></div>
        <div class="needle" style="left:${d}%"></div>
        <span class="g-edge">0</span>
        <span class="g-edge max">${u(g)}</span>
      </div>`}_paintGauge(){let t=this.shadowRoot;if(!t||!t.querySelector("[data-gauge]"))return;let e=this._config,a=this._state(),{open:o,close:s}=this._thresholds(a),i=e.scale_max||24e3,n=q=>Number.isFinite(q)?Math.max(0,Math.min(100,q/i*100)):0,c=n(o),d=n(s),l=n(a.lux),g=E(a.lux,o,s),m=t.querySelector("[data-gauge]");m.style.background=`linear-gradient(90deg,
      color-mix(in srgb, var(--causal-green) 72%, transparent) 0%,
      color-mix(in srgb, var(--causal-green) 72%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-amber) 78%, transparent) ${c}%,
      color-mix(in srgb, var(--causal-amber) 78%, transparent) ${d}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) ${d}%,
      color-mix(in srgb, var(--causal-red) 72%, transparent) 100%)`;let f=t.querySelector("[data-needle]");f&&(f.style.left=`${l}%`);let x=t.querySelector('[data-grip="o"]'),$=t.querySelector('[data-grip="c"]');x&&(x.style.left=`${c}%`,Number.isFinite(o)&&x.setAttribute("aria-valuenow",String(o))),$&&($.style.left=`${d}%`,Number.isFinite(s)&&$.setAttribute("aria-valuenow",String(s)));let v=t.querySelector("[data-chip-o]"),y=t.querySelector("[data-chip-c]");v&&(v.style.left=`${c}%`,v.classList.contains("flash")||(v.textContent=`${_(o)} \u958B\u555F`)),y&&(y.style.left=`${d}%`,y.classList.contains("flash")||(y.textContent=`${_(s)} \u95DC\u9589`));let j=t.querySelector("[data-status]"),I=t.querySelector("[data-status-txt]");j&&(j.className=`status ${g}`),I&&(I.textContent=Z[g]);let L=t.querySelector("[data-gval]");L&&(L.innerHTML=`${_(a.lux)}<small>${u(e.unit)}</small>`,L.style.color=K[g])}_attachInteractions(){this.shadowRoot.querySelectorAll("[data-grip]").forEach(e=>{let a=e.dataset.grip;e.addEventListener("pointerdown",o=>this._onPointerDown(o,e,a)),e.addEventListener("pointermove",o=>this._onPointerMove(o,a)),e.addEventListener("pointerup",o=>this._onPointerUp(o,e,a)),e.addEventListener("pointercancel",o=>this._onPointerUp(o,e,a)),e.addEventListener("keydown",o=>this._onKeydown(o,e,a))})}_valueFromPointer(t,e){let a=this.shadowRoot.querySelector("[data-gauge]");if(!a)return null;let o=a.getBoundingClientRect();if(!o.width)return null;let i=(t.clientX-o.left)/o.width*(this._config.scale_max||24e3);return this._clampThreshold(e,Math.round(i/w)*w)}_clampThreshold(t,e){let a=this._config.scale_max||24e3,o=this._state(),{open:s,close:i}=this._thresholds(o),n=Math.max(0,Math.min(a,e));if(t==="o"){let c=Number.isFinite(i)?i-Y:a;n=Math.min(n,c)}else{let c=Number.isFinite(s)?s+Y:0;n=Math.max(n,c)}return Math.max(0,Math.min(a,n))}_onPointerDown(t,e,a){if(!this._canDrag())return;t.preventDefault(),this._dragging=a;let o=this._state();this._dragOriginal=a==="o"?o.openTh:o.closeTh;try{e.setPointerCapture(t.pointerId)}catch{}let s=this._valueFromPointer(t,a);s!=null&&(this._draft[a]=s,this._paintGauge())}_onPointerMove(t,e){if(this._dragging!==e)return;let a=this._valueFromPointer(t,e);a!=null&&(this._draft[e]=a,this._paintGauge())}_onPointerUp(t,e,a){if(this._dragging!==a)return;this._dragging=null;try{e.releasePointerCapture(t.pointerId)}catch{}let o=this._draft[a],s=this._dragOriginal;if(this._dragOriginal=null,o==null||o===s){this._draft[a]=null,this._paintGauge();return}this._confirmTh={which:a,value:o,original:s},this._render()}_onKeydown(t,e,a){if(!this._canDrag())return;let o=0;if(t.key==="ArrowRight"||t.key==="ArrowUp")o=w;else if(t.key==="ArrowLeft"||t.key==="ArrowDown")o=-w;else if(t.key==="PageUp")o=w*4;else if(t.key==="PageDown")o=-w*4;else return;t.preventDefault();let s=this._state(),{open:i,close:n}=this._thresholds(s),c=a==="o"?i:n;if(!Number.isFinite(c))return;let d=this._clampThreshold(a,c+o);this._draft[a]=d,this._paintGauge(),this._commitThreshold(a),this._flashChip(a)}_commitThreshold(t){clearTimeout(this._commitTimers[t]),this._commitTimers[t]=setTimeout(()=>{let e=this._draft[t];e!=null&&this._writeThreshold(t,e)},350)}_writeThreshold(t,e){let a=t==="o"?this._config.threshold_open:this._config.threshold_close;!a||!this._hass||typeof this._hass.callService!="function"||Promise.resolve(this._hass.callService("input_number","set_value",{entity_id:a,value:e})).catch(o=>{this._draft[t]=null,this._paintGauge(),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`\u9580\u6ABB\u5BEB\u5165\u5931\u6557\uFF1A${o&&o.message?o.message:o}`},bubbles:!0,composed:!0}))})}_flashChip(t){let e=this.shadowRoot.querySelector(t==="o"?"[data-chip-o]":"[data-chip-c]");e&&(e.classList.add("flash"),e.textContent="\u2713 \u5DF2\u5BEB\u5165",clearTimeout(this._flashTimers[t]),this._flashTimers[t]=setTimeout(()=>{e.classList.remove("flash"),this._paintGauge()},1200))}_commitThresholdConfirm(){if(!this._confirmTh)return;let{which:t,value:e}=this._confirmTh;this._confirmTh=null,this._render(),this._writeThreshold(t,e),this._flashChip(t)}_dismissThresholdConfirm(){if(!this._confirmTh)return;let{which:t}=this._confirmTh;this._confirmTh=null,this._draft[t]=null,this._render()}_renderThresholdConfirm(){let{which:t,value:e,original:a}=this._confirmTh,o=t==="o"?"\u958B\u555F\u9580\u6ABB":"\u95DC\u9589\u9580\u6ABB",s=u(this._config.unit),i=(this._state().covers||[]).length,n=i>1?`<div class="scope">\u26A0 \u5957\u7528\u5168\u90E8 ${i} \u500B\u906E\u852D\uFF08\u5171\u7528\u9580\u6ABB\uFF09</div>`:"";return`<div class="auto-confirm-overlay">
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
    </div>`}_onClick(t){let e=t.target.closest?.("[data-action]"),a=e?.dataset.action;if(a)if(a==="toggle-automation"){let o=e.dataset.group;this._onToggleAutomation(o!=null&&o!==""?Number(o):void 0)}else a==="confirm-auto-off"?this._commitAutomation(!1,this._confirmAutoOff?this._confirmAutoOff.group:void 0):a==="cancel-auto-off"?this._dismissAutoOff():a==="confirm-th"?this._commitThresholdConfirm():a==="cancel-th"&&this._dismissThresholdConfirm()}_onToggleAutomation(t){if(this._autoPending)return;let e=t==null?this._state():(this._groupStates()[t]||{}).state;e&&(e.automationOn?(this._confirmAutoOff={group:t},this._render()):this._commitAutomation(!0,t))}_dismissAutoOff(){this._confirmAutoOff=!1,this._render()}async _commitAutomation(t,e){this._confirmAutoOff=!1;let a=e==null?this._config.automation:(T(this._config)[e]||{}).automation;if(!a||!this._canWrite()){this._render();return}this._autoPending=!0,this._render();try{await this._hass.callService("automation",t?"turn_on":"turn_off",{entity_id:a})}catch(o){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`\u81EA\u52D5\u5316${t?"\u555F\u7528":"\u505C\u7528"}\u5931\u6557\uFF1A${o&&o.message?o.message:o}`},bubbles:!0,composed:!0}))}finally{this._autoPending=!1,this._render()}}_renderAutoOffConfirm(){let t=this._confirmAutoOff?this._confirmAutoOff.group:void 0,e=t!=null&&(T(this._config)[t]||{}).name||"",a=e?`<div class="scope">\u26A0 ${u(e)}</div>`:"";return`<div class="auto-confirm-overlay">
      <div class="auto-confirm-backdrop" data-action="cancel-auto-off"></div>
      <div class="auto-confirm-dialog" role="dialog" aria-modal="true" aria-label="\u95DC\u9589\u81EA\u52D5\u63A7\u5236\u78BA\u8A8D">
        <h3>\u95DC\u9589\u81EA\u52D5\u63A7\u5236\uFF1F</h3>
        <p>${e?`${u(e)}\u906E\u852D`:"\u906E\u852D"}\u5C07\u6539\u70BA\u624B\u52D5\u8ABF\u6574\uFF0C\u4E0D\u518D\u4F9D\u5149\u7167\u81EA\u52D5\u958B\u95DC\u3002</p>
        ${a}
        <div class="auto-confirm-actions">
          <button type="button" class="confirm-off" data-action="confirm-auto-off">\u78BA\u8A8D\u95DC\u9589</button>
          <button type="button" data-action="cancel-auto-off">\u53D6\u6D88</button>
        </div>
      </div>
    </div>`}};var h=r=>String(r??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),dt={shade:"\u906E\u852D\uFF08shade\uFF09"},A=class extends HTMLElement{static styles=`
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
    .grp-list{display:grid;gap:10px}
    .grp-box{display:grid;gap:8px;padding:10px;border:1px solid var(--divider-color,#ddd);border-radius:10px;background:var(--secondary-background-color,#f7f9fa)}
    .grp-box-head{display:flex;gap:8px;align-items:center}
    .grp-box-head input{flex:1;min-width:0}
    .grp-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}
    @media(max-width:560px){.grid{grid-template-columns:1fr}.field.full{grid-column:auto}}
  `;constructor(){super(),this.attachShadow({mode:"open"}),this._config=b({}),this._hass=null,this._boundChange=t=>this._handleChange(t),this._boundClick=t=>this._handleClick(t),this.shadowRoot.addEventListener("change",this._boundChange),this.shadowRoot.addEventListener("value-changed",this._boundChange),this.shadowRoot.addEventListener("click",this._boundClick)}set hass(t){let e=!this._hass;this._hass=t,e?this._render():this.shadowRoot?.querySelectorAll("ha-entity-picker").forEach(a=>{a.hass=t})}get hass(){return this._hass}setConfig(t){this._config=b(t),this._render()}connectedCallback(){this._render()}_emit(t){this._config=b(t),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:B(this._config)},bubbles:!0,composed:!0})),this._render()}_handleChange(t){let e=t.target.closest?.(".cov-row[data-group-index]");if(e){if(t.target.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let c=Number(e.dataset.groupIndex),d=[...this._config.groups||[]],l={...d[c]||{}},g=[...l.covers||[]];g[Number(e.dataset.coverIndex)]=t.detail?.value??t.target.value??"",l.covers=g,d[c]=l,this._emit({...this._config,groups:d});return}let a=t.target.closest?.("[data-group-field]");if(a){if(a.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let c=Number(a.dataset.groupIndex),d=[...this._config.groups||[]],l={...d[c]||{}};l[a.dataset.groupField]=t.detail?.value??a.value??"",d[c]=l,this._emit({...this._config,groups:d});return}let o=t.target.closest?.(".cov-row[data-cover-index]");if(o){if(t.target.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let c=[...this._config.covers||[]];c[Number(o.dataset.coverIndex)]=t.detail?.value??t.target.value??"",this._emit({...this._config,covers:c});return}let s=t.target.closest?.("[data-property]")||t.target;if(!s?.dataset?.property||s.localName==="ha-entity-picker"&&t.type!=="value-changed")return;let i=s.dataset.valueType,n=t.detail?.value??(i==="boolean"?s.checked:s.value??"");s.dataset.number==="true"&&(n=Number(n)),this._emit(H(this._config,{property:s.dataset.property,value:n}))}_handleClick(t){let e=t.target.closest?.("[data-action]");if(!e)return;let a=e.dataset.action,o=[...this._config.groups||[]];if(a==="add-group")o.length===0?this._emit({...this._config,groups:[{name:"",covers:[...this._config.covers||[]]}],covers:[]}):(o.push({name:"",covers:[]}),this._emit({...this._config,groups:o}));else if(a==="remove-group")o.splice(Number(e.dataset.groupIndex),1),this._emit({...this._config,groups:o});else if(a==="add-group-cover"){let s=Number(e.dataset.groupIndex),i={...o[s]||{}};i.covers=[...i.covers||[],""],o[s]=i,this._emit({...this._config,groups:o})}else if(a==="remove-group-cover"){let s=Number(e.dataset.groupIndex),i={...o[s]||{}},n=[...i.covers||[]];n.splice(Number(e.dataset.coverIndex),1),i.covers=n,o[s]=i,this._emit({...this._config,groups:o})}else if(a==="use-single-group"){let s=[];for(let i of o)for(let n of i.covers||[])n&&!s.includes(n)&&s.push(n);this._emit({...this._config,covers:s,groups:[]})}else if(a==="add-cover"){let s=[...this._config.covers||[]];s.push(""),this._emit({...this._config,covers:s})}else if(a==="remove-cover"){let s=[...this._config.covers||[]];s.splice(Number(e.dataset.coverIndex),1),this._emit({...this._config,covers:s})}}_text(t,e,a,o=!1){return`<div class="field ${o?"full":""}"><label>${h(e)}</label><input data-property="${t}" value="${h(a)}"></div>`}_textarea(t,e,a,o=""){return`<div class="field full"><label>${h(e)}</label><textarea data-property="${t}" rows="3" placeholder="${h(o)}">${h(a)}</textarea></div>`}_entity(t,e,a,o=[]){let s=h(o.join(",")),i=o.length?"":"allow-custom-entity";return customElements.get("ha-entity-picker")?`<div class="field"><ha-entity-picker data-property="${t}" data-value="${h(a)}" data-label="${h(e)}" data-domains="${s}" ${i} show-entity-id></ha-entity-picker></div>`:`<div class="field"><label>${h(e)}</label><input data-property="${t}" value="${h(a)}" placeholder="domain.entity"></div>`}_coverField(t){return`<div class="field full">
      <label>\u906E\u852D Cover\uFF08\u53EF\u591A\u9078 \u2014 \u5171\u7528\u4E0B\u65B9\u5149\u7167\uFF0F\u9580\u6ABB\uFF0F\u81EA\u52D5\u5316\uFF09</label>
      <div class="cov-list">${(t||[]).map((o,s)=>`
      <div class="cov-row" data-cover-index="${s}">
        ${this._coverPicker(o)}
        <button type="button" class="icon-btn" data-action="remove-cover" data-cover-index="${s}" title="\u79FB\u9664\u9019\u500B\u906E\u852D" aria-label="\u79FB\u9664\u9019\u500B\u906E\u852D">\u2715</button>
      </div>`).join("")||'<p class="hint">\u5C1A\u672A\u9078\u64C7\u906E\u852D Cover\uFF0C\u9EDE\u4E0B\u65B9\u6309\u9215\u65B0\u589E\u3002</p>'}</div>
      <button type="button" class="add-btn" data-action="add-cover">\uFF0B \u65B0\u589E\u906E\u852D</button>
    </div>`}_coverPicker(t){return customElements.get("ha-entity-picker")?`<ha-entity-picker data-value="${h(t)}" data-label="\u906E\u852D Cover" data-domains="cover" show-entity-id></ha-entity-picker>`:`<input value="${h(t)}" placeholder="cover.entity">`}_groupField(t){let e=t||[];return e.length===0?`<div class="field full">
        <p class="hint">\u76EE\u524D\u70BA\u55AE\u4E00\u7FA4\u7D44\u6A21\u5F0F\uFF1A\u4F7F\u7528\u4E0A\u65B9\u300C\u906E\u852D Cover\u300D\uFF0B\u5168\u57DF\u8CC7\u6599\u4F86\u6E90\u3002\u65B0\u589E\u7FA4\u7D44\u5207\u63DB\u5230\u591A\u7FA4\u7D44\u6A21\u5F0F\uFF08\u6BCF\u7D44\u53EF\u7368\u7ACB\u5149\u6E90\uFF0F\u9580\u6ABB\uFF0F\u81EA\u52D5\u5316\uFF09\u3002</p>
        <button type="button" class="add-btn" data-action="add-group">\uFF0B \u65B0\u589E\u7FA4\u7D44\uFF08\u5207\u63DB\u591A\u7FA4\u7D44\uFF09</button>
      </div>`:`<div class="field full">
      <p class="hint">\u591A\u7FA4\u7D44\u6A21\u5F0F\uFF1A\u6BCF\u7D44\u7368\u7ACB\u6C7A\u7B56\uFF08\u5149\u6E90\uFF0F\u9580\u6ABB\uFF0F\u81EA\u52D5\u5316\uFF0F\u906E\u852D\uFF09\u3002\u7A7A\u767D\u6B04\u4F4D\u7E7C\u627F\u4E0A\u65B9\u300C\u5168\u57DF\u9ED8\u8A8D\u300D\u3002</p>
      <div class="grp-list">${e.map((o,s)=>this._groupBox(o,s)).join("")}</div>
      <div class="grp-actions">
        <button type="button" class="add-btn" data-action="add-group">\uFF0B \u65B0\u589E\u7FA4\u7D44</button>
        <button type="button" class="add-btn" data-action="use-single-group">\u56DE\u5230\u55AE\u4E00\u7FA4\u7D44</button>
      </div>
    </div>`}_groupBox(t,e){let o=(t.covers||[]).map((s,i)=>`
      <div class="cov-row" data-group-index="${e}" data-cover-index="${i}">
        ${this._coverPicker(s)}
        <button type="button" class="icon-btn" data-action="remove-group-cover" data-group-index="${e}" data-cover-index="${i}" title="\u79FB\u9664\u9019\u500B\u906E\u852D" aria-label="\u79FB\u9664\u9019\u500B\u906E\u852D">\u2715</button>
      </div>`).join("");return`<div class="grp-box" data-group-index="${e}">
      <div class="grp-box-head">
        <input data-group-field="name" data-group-index="${e}" value="${h(t.name||"")}" placeholder="\u7FA4\u7D44\u540D\u7A31\uFF08\u4F8B\uFF1A\u5317\u5340\uFF09" aria-label="\u7FA4\u7D44\u540D\u7A31">
        <button type="button" class="icon-btn" data-action="remove-group" data-group-index="${e}" title="\u79FB\u9664\u9019\u500B\u7FA4\u7D44" aria-label="\u79FB\u9664\u9019\u500B\u7FA4\u7D44">\u2715</button>
      </div>
      <label>\u906E\u852D Cover\uFF08\u4E00\u8D77\u52D5\u4F5C\uFF09</label>
      <div class="cov-list">${o||'<p class="hint">\u5C1A\u672A\u9078\u64C7\u906E\u852D Cover\u3002</p>'}</div>
      <button type="button" class="add-btn" data-action="add-group-cover" data-group-index="${e}">\uFF0B \u65B0\u589E\u906E\u852D</button>
      <div class="grid">
        ${this._groupEntity(e,"light_sensor","\u6C7A\u7B56\u5149\u7167 \xB7 \u7A7A\u767D\uFF1D\u7E7C\u627F\u5168\u57DF",t.light_sensor,["sensor"])}
        ${this._groupEntity(e,"threshold_open","\u958B\u555F\u9580\u6ABB \xB7 \u7A7A\u767D\uFF1D\u7E7C\u627F\u5168\u57DF",t.threshold_open,["input_number"])}
        ${this._groupEntity(e,"threshold_close","\u95DC\u9589\u9580\u6ABB \xB7 \u7A7A\u767D\uFF1D\u7E7C\u627F\u5168\u57DF",t.threshold_close,["input_number"])}
        ${this._groupEntity(e,"automation","\u81EA\u52D5\u5316 \xB7 \u7A7A\u767D\uFF1D\u7E7C\u627F\u5168\u57DF",t.automation,["automation"])}
      </div>
    </div>`}_groupEntity(t,e,a,o,s){let i=h((s||[]).join(","));return customElements.get("ha-entity-picker")?`<div class="field"><ha-entity-picker data-group-field="${e}" data-group-index="${t}" data-value="${h(o||"")}" data-label="${h(a)}" data-domains="${i}" allow-custom-entity show-entity-id></ha-entity-picker></div>`:`<div class="field"><label>${h(a)}</label><input data-group-field="${e}" data-group-index="${t}" value="${h(o||"")}" placeholder="\u7A7A\u767D\uFF1D\u7E7C\u627F"></div>`}_toggle(t,e,a){return`<label class="switch"><span>${h(e)}</span><input type="checkbox" data-property="${t}" data-value-type="boolean" ${a?"checked":""}></label>`}_render(){if(!this.shadowRoot)return;let t=this._config;this.shadowRoot.innerHTML=`<style>${this.constructor.styles}</style><div class="editor">
      <section class="section"><h3>\u5167\u5BB9</h3><div class="grid">
        ${this._text("title","\u6A19\u984C",t.title,!0)}
        <div class="field"><label>\u88DD\u7F6E\u578B\u5225</label><select data-property="device_type">${F.map(e=>`<option value="${e}" ${e===t.device_type?"selected":""}>${h(dt[e]||e)}</option>`).join("")}</select></div>
        <div class="field"><label>\u80CC\u666F\u4E3B\u984C</label><select data-property="theme">${P.map(e=>`<option value="${e.value}" ${e.value===t.theme?"selected":""}>${h(e.label)}</option>`).join("")}</select></div>
      </div></section>

      <section class="section"><h3>${t.groups.length?"\u8CC7\u6599\u4F86\u6E90\uFF08\u5168\u57DF\u9ED8\u8A8D\uFF09":"\u8CC7\u6599\u4F86\u6E90"}</h3>
        <p class="hint">${t.groups.length?"\u4EE5\u4E0B\u70BA\u5168\u57DF\u9ED8\u8A8D\u503C\uFF1B\u5404\u7FA4\u7D44\u7684\u7A7A\u767D\u6B04\u4F4D\u7E7C\u627F\u9019\u88E1\u3002":"\u6BCF\u9805\u7528 entity picker \u9078\u64C7\uFF08\u4F9D domain \u904E\u6FFE\uFF09\uFF0C\u4E0D\u9700\u8981\u624B\u6253 entity id\u3002"}</p>
        <div class="grid">
          ${t.groups.length===0?this._coverField(t.covers):""}
          ${this._entity("light_sensor","\u6C7A\u7B56\u5149\u7167 \xB7 sensor.*",t.light_sensor,["sensor"])}
          ${this._entity("automation","\u81EA\u52D5\u5316 \xB7 automation.*",t.automation,["automation"])}
          ${this._entity("threshold_open","\u958B\u555F\u9580\u6ABB \xB7 input_number.*",t.threshold_open,["input_number"])}
          ${this._entity("threshold_close","\u95DC\u9589\u9580\u6ABB \xB7 input_number.*",t.threshold_close,["input_number"])}
        </div>
      </section>

      <section class="section"><h3>\u63A7\u5236\u7FA4\u7D44\uFF08\u9032\u968E\uFF09</h3>
        <div class="grid">${this._groupField(t.groups)}</div>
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
    </div>`,this.shadowRoot.querySelectorAll("ha-entity-picker").forEach(e=>{e.hass=this.hass,e.value=e.dataset.value||"",e.label=e.dataset.label||"";let a=(e.dataset.domains||"").split(",").filter(Boolean);a.length&&(e.includeDomains=a)})}};var O="uninus-greenhouse-causal-card",J="uninus-greenhouse-causal-card-editor",ut="0.8.0";customElements.get(J)||customElements.define(J,A);customElements.get(O)||customElements.define(O,M);window.customCards=window.customCards||[];window.customCards.some(r=>r.type===O)||window.customCards.push({type:O,name:"UNiNUS Greenhouse Causal Card",description:"Greenhouse causal card \u2014 shows why a facility device (shade) is in its current state, with draggable light thresholds.",preview:!0,documentationURL:"https://github.com/ivanlee1007/uninus-greenhouse-causal-card"});console.info(`%c UNiNUS GREENHOUSE CAUSAL CARD %c v${ut} `,"color:#10241d;background:#ffd54a;font-weight:800;padding:3px 6px","color:#fff;background:#18382e;padding:3px 6px");
