export const MORE_INFO_CSS = `
:host {
  --mi-bg:#f8fbff;--mi-inset:#e9f0f9;--mi-text:#243a55;--mi-muted:#596f8a;
  --mi-line:#d7e2ef;--mi-edge:#fff;--mi-blue:#286abc;--mi-green:#2c7966;--mi-error:#b64035;
  font-family:var(--primary-font-family,"Microsoft YaHei","PingFang SC",system-ui,sans-serif);
}
:host([dark]) {
  --mi-bg:#243449;--mi-inset:#202d40;--mi-text:#ecf3fc;--mi-muted:#b5c5da;
  --mi-line:#3b506a;--mi-edge:#40536c;--mi-blue:#93c5fd;--mi-green:#8cdbbb;--mi-error:#ffb4a9;
}
*{box-sizing:border-box}
dialog {
  --gutter:24px;
  color:var(--mi-text);background:var(--mi-bg);border:1px solid var(--mi-edge);border-radius:28px;
  box-shadow:0 24px 90px #08101e38;padding:0;width:min(600px,calc(100vw - 32px));max-width:none;
  max-height:calc(100dvh - 48px);overflow:hidden;font:inherit;color-scheme:light;
}
dialog[open]{display:flex;flex-direction:column}
dialog.dark{color-scheme:dark}
dialog::backdrop{background:#08101e55;backdrop-filter:blur(5px)}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;min-height:44px;transition:background .18s,border-color .18s;touch-action:manipulation}
button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--mi-blue);outline-offset:2px}
button:disabled,input:disabled,select:disabled{opacity:.5;cursor:not-allowed}
.dialog-header{display:flex;align-items:center;flex-shrink:0;gap:4px;padding:18px var(--gutter) 14px}
.heading{flex:1;min-width:0;padding-inline-end:8px}
.heading-meta,.title-row{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px}
.heading-meta{margin-bottom:3px}
.eyebrow{margin:0;font-size:11px;color:var(--mi-muted);overflow-wrap:anywhere}
h2{font-size:22px;font-weight:700;line-height:1.35;margin:0;overflow-wrap:anywhere}
h2:focus{outline:none}
.icon-button {
  border:1px solid transparent;border-radius:14px;width:44px;height:44px;display:grid;place-items:center;
  flex-shrink:0;background:transparent;color:var(--mi-muted);padding:0;
}
.icon-button:hover{background:var(--mi-inset);color:var(--mi-text)}
.icon-button.close{font-size:25px;line-height:1;font-weight:400}
.icon-button.power{border-color:var(--mi-line);color:var(--mi-blue);margin-inline-end:2px}
.icon-button.power.active{background:var(--mi-blue);color:var(--mi-bg);border-color:var(--mi-blue)}
ha-icon{--mdc-icon-size:20px;display:inline-flex}
.status-pill,.dialog-battery{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--mi-muted)}
.status-pill{color:var(--mi-green);overflow-wrap:anywhere}
.status-pill::before{content:'';width:6px;height:6px;flex:none;border-radius:50%;background:currentColor}
.status-pill.neutral{color:var(--mi-muted)}
.dialog-battery ha-icon{--mdc-icon-size:15px;color:var(--mi-green)}
.dialog-battery strong{color:var(--mi-text);font-variant-numeric:tabular-nums}
.content{flex:1;min-height:0;overflow-y:auto;padding:4px var(--gutter) 20px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--mi-line) transparent}
.panel-host{min-width:0}
.door-lock-dialog{margin-block:24px auto}
.door-lock-dialog .content{overflow-anchor:none;scrollbar-gutter:stable}
.extras{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:16px}
.extras[slot]{display:contents}
.extras:empty{display:none}
.extra-control{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--mi-muted);min-width:0}
.extra-control select,.extra-control input{background:var(--mi-bg);border:1px solid var(--mi-line);border-radius:12px;min-height:44px;width:100%;padding:8px 10px;color:var(--mi-text);font-size:13px}
.extra-input{display:flex;align-items:center;gap:7px}
.extra-input input{min-width:0}
.extra-input span{font-size:11px;white-space:nowrap}
.detail-error{font-size:12px;line-height:1.6;color:var(--mi-error);padding:12px;border:1px solid var(--mi-error);border-radius:12px;margin:16px 0 0}
.native-button{display:flex;align-items:center;gap:6px;border:1px solid var(--mi-line);border-radius:12px;padding:8px 12px;background:transparent;color:var(--mi-blue);font-size:12px}
.native-button:hover{background:var(--mi-inset)}
.native-history{min-width:0;margin-top:14px;padding-top:6px;border-top:1px solid var(--mi-line)}
.native-history>ha-more-info-history-and-logbook,.native-history>ha-more-info-history,.native-history>ha-more-info-logbook{display:block;min-width:0}
.native-history>ha-more-info-logbook{margin-top:20px}
.history-message{font-size:12px;line-height:1.8;color:var(--mi-muted);margin:8px 0 10px}
[hidden]{display:none!important}
@media(max-width:500px){
  dialog{--gutter:16px;width:calc(100vw - 20px);max-height:calc(100dvh - 24px);border-radius:24px}
  .dialog-header{padding-block:14px 12px;gap:0}
  .heading{padding-inline-end:4px}
  h2{font-size:19px}
  .title-row{gap:3px 7px}
  .door-lock-dialog{margin-block-start:12px}
}
@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important}}
`;

export const MORE_INFO_PANEL_CSS = `
:host{display:block;--accent:var(--soft-blue)}
ha-card{border:0!important;border-radius:0!important;padding:0!important;background:transparent!important;box-shadow:none!important;overflow:visible}
.header{display:none!important}
.availability-note,.device-alert{margin:0 0 10px}
.device-overview,.fridge-overview,.washer-overview,.cover-overview,.camera-preview,.generic-overview,.lock-overview,.sensor-overview{margin-top:0}
.device-overview,.cover-overview,.generic-overview {
  --detail-tint:var(--accent);
  padding:16px 18px;gap:16px;margin-bottom:12px;border-radius:20px;
  background:linear-gradient(120deg,color-mix(in srgb,var(--detail-tint),var(--soft-bg) 91%),var(--soft-bg));
  border:1px solid color-mix(in srgb,var(--detail-tint),var(--soft-line) 88%);
}
.device-overview .hero,.cover-overview .hero,.generic-overview .hero{height:116px;padding:0;background:none;min-width:0}
.generic-overview{min-height:0}
.generic-card .panel{padding:0;background:transparent;border:0;box-shadow:none}
.device-overview>div,.control-surface>*,.climate-options>*{min-width:0}
.control-surface,.climate-options .mode-chips{background:transparent;border:0;box-shadow:none;padding:0}
.control-surface .control-label,.climate-target .control-label,.light-level .control-label,.position-control .control-label{font-size:12px}
.device-card .control-label output{font-variant-numeric:tabular-nums}
.device-card .select-control{display:flex;flex-direction:column;align-items:stretch;gap:5px;font-size:12px}
.device-card .select-control select{flex:none;font-size:13px;padding-inline:10px}
.device-card .mini-reading{align-items:center;justify-content:flex-start;padding:5px 10px;min-height:44px}
.device-card .mini-reading>span{display:block}
.environment-readings{gap:0;margin:0 0 12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,84px),1fr))}
.environment-readings:empty{display:none}
.device-details{margin-top:12px}
.device-details summary{font-size:12px}
.device-details summary>span:last-child{margin-inline-start:auto}
.device-details[open]>summary>ha-icon[icon="mdi:chevron-down"]{transform:rotate(180deg)}
.detail-content>.device-details:first-child{margin-top:0}
.preset-row{gap:4px}
.preset-row button{border:1px solid var(--soft-line);background:var(--soft-panel);padding-inline:1px}
.preset-row [aria-pressed=true]{border-color:color-mix(in srgb,var(--accent),var(--soft-line) 60%);box-shadow:none}

:host .climate-overview{grid-template-columns:minmax(0,1fr) minmax(0,48%);min-height:144px;gap:6px}
.climate-target .control-label{margin-bottom:2px}
.climate-target .stepper{display:grid;grid-template-columns:repeat(2,minmax(44px,1fr));gap:8px;width:max-content;max-width:100%}
.climate-target .stepper output{grid-area:1/1/2/3;color:var(--soft-text);text-align:start;font-size:clamp(32px,10cqi,50px);font-weight:680;letter-spacing:-.04em;line-height:1.12}
.climate-target .stepper button{width:44px;border-radius:14px;box-shadow:none}
.climate-target .device-note{margin-top:8px}
.climate-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.climate-options slot{display:contents}
.climate-options .mode-chips {
  grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:4px;
  padding:4px;background:var(--soft-bg);border:1px solid var(--soft-line);border-radius:15px;
}
.mode-chips button{min-width:0;padding:7px 1px;font-size:11px;justify-content:center}
.mode-chips [aria-pressed=true]{background:var(--soft-panel);box-shadow:0 1px 4px #08101e19;font-weight:650}

.light-overview,.cover-overview{display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr);align-items:center;min-height:128px}
.light-overview{--detail-tint:var(--soft-warm)}
.light-overview:has(.light-level:empty),.cover-overview:has(.position-control:empty){grid-template-columns:1fr}
.light-overview .hero,.cover-overview .hero{width:100%;margin:0}
.light-level .control-label output,.position-control .control-label output{font-size:20px;line-height:1}
.light-level input[type=range],.position-control input[type=range]{margin-bottom:4px}
.light-controls{gap:6px;padding-top:12px;border-top:1px solid var(--soft-line);border-radius:0}
.temperature-presets{padding-top:6px;gap:6px;border:0}
.temperature-presets button{display:grid;grid-template-columns:auto minmax(0,auto);justify-content:center;align-content:center;gap:1px 8px;padding:7px 3px}
.temperature-presets i{grid-row:span 2;width:18px;height:18px;align-self:center}
.temperature-presets small{text-align:start}
.cover-controls .button-row{gap:6px}

.vacuum-overview{min-height:136px}
.vacuum-overview .cleaning-progress{margin:10px 0 0}
.vacuum-overview .control-label{font-size:12px}
.vacuum-controls{gap:8px}
.lock-summary .lock-art{background:none}
.lock-safety{column-gap:6px}
.lock-safety button{padding:0 4px;min-height:44px}

.generic-detail{display:grid;gap:12px;min-width:0}
.detail-readout{display:flex;align-items:center;gap:14px;padding-block:6px}
.detail-readout>div{min-width:0}
.detail-symbol {
  display:grid;place-items:center;flex:none;width:46px;height:46px;border-radius:15px;
  background:color-mix(in srgb,var(--soft-blue),var(--soft-bg) 88%);color:var(--soft-blue);
}
.detail-symbol ha-icon{--mdc-icon-size:24px}
.detail-symbol.enabled{background:var(--soft-status);color:var(--soft-green)}
.generic-detail-label{display:block;font-size:12px;line-height:1.5;color:var(--soft-muted)}
.generic-detail-value{display:block;font-size:44px;font-weight:680;line-height:1.1;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.generic-detail-value.textual{font-size:22px;line-height:1.3}
.generic-detail-value small{font-size:16px;font-weight:500;color:var(--soft-muted);margin-inline-start:5px}
.generic-detail .controls{margin:0}
.generic-detail .button-row{flex-wrap:wrap}
.generic-detail .button-row button{flex:1 1 75px;font-size:13px}
.child-lock-detail .button-row button,.detail-toggle{font-size:13px;font-weight:650;color:var(--soft-blue)}
.media-title{font-size:18px;line-height:1.4;overflow-wrap:anywhere}
.generic-detail-value.media-status{font-size:12px;color:var(--soft-muted);font-weight:500;margin-top:3px}
.generic-detail .media-transport{justify-content:center;gap:12px;border-radius:18px;padding:10px;background:var(--soft-bg)}
.generic-detail .media-transport button{display:grid;place-items:center;flex:0 0 46px;min-height:46px}
.media-transport button:is([data-command=media_play],[data-command=media_pause]){background:var(--soft-blue);color:var(--soft-bg);border-color:var(--soft-blue)}
.media-transport button:is([data-command=media_play],[data-command=media_pause]):hover:not(:disabled){background:color-mix(in srgb,var(--soft-blue),var(--soft-text) 14%)}
.media-transport ha-icon{--mdc-icon-size:23px}
.entity-attributes{margin-top:12px;border-top:1px solid var(--soft-line)}
.entity-attributes summary{min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;font-size:12px;color:var(--soft-muted)}
.entity-attributes summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.entity-attributes[open] summary ha-icon{transform:rotate(180deg)}
.entity-attributes dl{margin:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:8px 12px;font-size:12px}
.entity-attributes dt{color:var(--soft-muted);overflow-wrap:anywhere}
.entity-attributes dd{margin:0;text-align:right;overflow-wrap:anywhere}

@container(max-width:430px){
  .climate-options{grid-template-columns:repeat(2,minmax(0,1fr))}
  .light-overview,.cover-overview{grid-template-columns:minmax(0,30%) minmax(0,1fr);gap:8px;padding-inline:10px}
  .lock-summary .device-state{font-size:22px}
}
@container(max-width:295px){
  .light-overview,.cover-overview{grid-template-columns:minmax(0,1fr);gap:0}
  .light-overview .hero,.cover-overview .hero{height:90px}
  .device-card .mini-reading{padding-inline:5px}
  .mini-reading+.mini-reading{border-left:1px solid var(--soft-line);border-top:0}
  .lock-summary>ha-icon{display:none}
}
`;
