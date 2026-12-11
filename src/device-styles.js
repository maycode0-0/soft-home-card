import {DIALOG_VIEWPORT_CSS} from './styles.js';

export const DEVICE_CSS=`
.device-card{padding:22px;--device-inset:inset 2px 2px 6px #8098b61c,inset -2px -2px 6px #ffffff90}
:host([dark]) .device-card{--soft-muted:#afbed3;--soft-blue:#88baf6;--soft-warm:#edba7e;--device-inset:inset 2px 2px 6px #07112345,inset -2px -2px 6px #51607918}
.device-card:before{display:none}.device-header{gap:10px;align-items:center}.device-header .room{margin:0 0 5px;font-size:11px;letter-spacing:.3px}.device-header .name{font-size:20px;letter-spacing:.2px;line-height:1.5}.device-header .icon-button{width:44px;height:44px;border-radius:50%;background:var(--soft-panel)}.device-header .status{font-size:11px;padding:6px 9px;max-width:108px}.device-header button.name:hover{background:none;color:var(--accent)}
.device-overview{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,48%);align-items:center;min-height:174px;gap:8px;padding:16px;margin:20px 0;border-radius:22px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%)}.device-kicker{font-size:11px;line-height:1.6;color:var(--soft-muted);display:flex;align-items:center;gap:6px}.device-kicker ha-icon{--mdc-icon-size:17px}.device-value{display:block;font-size:50px;line-height:1.35;font-weight:650;letter-spacing:-2px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.device-value.textual{font-size:30px;letter-spacing:0}.device-value small{font-size:18px;line-height:1.3;font-weight:450;letter-spacing:0;margin-left:4px;color:var(--soft-muted)}.device-note{display:flex;align-items:center;gap:5px;color:var(--soft-muted);font-size:11px;line-height:1.6;margin:4px 0 0}.device-note ha-icon{--mdc-icon-size:17px}.device-state{display:block;font-size:25px;line-height:1.5;font-weight:650;overflow-wrap:anywhere}.device-art{height:145px;padding:4px 0;min-width:0}.device-art svg{width:100%;max-width:260px}.control-surface{border-radius:20px;background:var(--soft-panel);border:1px solid var(--soft-edge);padding:16px;box-shadow:0 3px 12px #7892b00d;display:grid;gap:14px}.control-surface:empty{display:none}.device-card .control-label{font-size:11px}.device-card .button-row{flex-wrap:wrap;gap:8px}.device-card .button-row button{min-height:44px;border-radius:12px;font-size:12px;flex:1 1 70px}.device-card .stepper button{flex:0 0 44px;font-size:22px;box-shadow:var(--soft-shadow);border-color:var(--soft-edge)}.device-card .stepper output{font-size:23px;font-variant-numeric:tabular-nums}.device-card .select-control{font-size:11px;min-width:0;flex-wrap:wrap}.device-card .select-control select{height:44px;font-size:12px;flex:1 1 90px}.mode-chips{display:flex;flex-wrap:wrap;gap:7px;padding-top:14px;border-top:1px solid var(--soft-line)}.mode-chips button{flex:1 0 43px;display:flex;align-items:center;flex-direction:column;gap:5px;border:0;background:transparent;font-size:11px;padding:9px 4px;min-height:52px}.mode-chips ha-icon{--mdc-icon-size:19px}.mode-chips [aria-pressed=true],.preset-row [aria-pressed=true]{color:var(--accent);background:color-mix(in srgb,var(--accent),var(--soft-panel) 88%);box-shadow:var(--device-inset)}
.environment-readings{display:grid;grid-template-columns:repeat(auto-fit,minmax(75px,1fr));gap:8px;margin:18px 0}.mini-reading{border:0;background:transparent;min-width:0;display:flex;align-items:flex-start;justify-content:center;gap:6px;padding:4px 0;text-align:left}.mini-reading+.mini-reading{border-left:1px solid var(--soft-line);border-radius:0}.mini-reading>ha-icon{color:var(--accent);--mdc-icon-size:17px;flex-shrink:0}.mini-reading>span{font-size:11px;color:var(--soft-muted);line-height:1.5}.mini-reading strong{display:block;font-size:15px;line-height:1.5;color:var(--soft-text);font-variant-numeric:tabular-nums}.mini-reading small{font-size:10px;font-weight:400}.feature-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.feature-tile{display:flex;align-items:center;gap:8px;min-width:0;min-height:65px;padding:12px 10px;border:1px solid var(--soft-edge);background:color-mix(in srgb,var(--soft-panel),var(--soft-bg) 25%);border-radius:13px;text-align:left}.feature-tile>ha-icon{--mdc-icon-size:19px;color:var(--accent);flex-shrink:0}.feature-tile>span:not(.tile-trailing){min-width:0;flex:1}.feature-name{font-size:11px;color:var(--soft-muted);display:block;line-height:1.6;overflow-wrap:anywhere}.feature-tile strong{font-size:13px;line-height:1.5;font-weight:550;display:block;overflow-wrap:anywhere}.feature-tile small{font-size:10px;font-weight:400}.tile-trailing{color:var(--soft-muted);font-size:17px;flex-shrink:0}.tile-trailing ha-icon{--mdc-icon-size:21px}.feature-tile.active{border-color:color-mix(in srgb,var(--accent),transparent 70%);background:color-mix(in srgb,var(--accent),var(--soft-panel) 94%)}.feature-tile.active .tile-trailing{color:var(--accent)}
.device-details{border-top:1px solid var(--soft-line);margin-top:18px;padding-top:2px}.device-details summary{padding-inline:12px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:12px;min-height:48px;cursor:pointer;list-style:none;font-weight:550}.device-details summary::-webkit-details-marker{display:none}.device-details summary>span:first-child{display:flex;align-items:center;gap:8px}.device-details summary ha-icon{--mdc-icon-size:18px;color:var(--soft-muted)}.device-details summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:5px}.device-details summary:hover{background:color-mix(in srgb,var(--accent),transparent 95%)}.device-details[open] summary{margin-bottom:8px}.device-details[open] summary>span:last-child{transform:rotate(180deg)}.device-extras{margin-top:16px}.device-extras button{min-height:40px}.device-stats{box-shadow:none;background:transparent;padding:0;border:0}.section-caption{display:flex;gap:7px;align-items:center;color:var(--soft-muted);font-size:11px;margin:15px 0 10px}.section-caption ha-icon{--mdc-icon-size:18px}.device-footnote{display:flex;align-items:center;gap:6px;color:var(--soft-muted);font-size:10px;line-height:1.7;margin-top:16px}.device-footnote ha-icon{--mdc-icon-size:15px;flex-shrink:0}.device-alert{display:flex;align-items:center;gap:7px;background:#c5751914;border:1px solid #c5751940;color:var(--error-color,#a25b14);padding:10px 12px;border-radius:12px;font-size:12px;line-height:1.5;margin-top:16px}.device-alert ha-icon{--mdc-icon-size:19px;flex-shrink:0}
.fridge-overview{display:grid;grid-template-columns:minmax(0,45%) minmax(0,1fr);gap:12px;align-items:center;margin:20px 0 16px;padding:12px;border-radius:22px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%)}.fridge-overview .hero{height:245px}.fridge-overview .hero svg{max-width:none;transform:scale(1.23)}.temperature-zones{display:grid;gap:9px}.temperature-zone{padding:11px 14px;text-align:left;background:var(--soft-panel);border:1px solid var(--soft-edge);border-radius:15px;box-shadow:0 2px 8px #7892b00a}.temperature-zone>span{display:flex;align-items:center;gap:6px;font-size:10px;color:var(--soft-muted)}.temperature-zone ha-icon{--mdc-icon-size:16px;color:var(--accent)}.temperature-zone .device-value{font-size:30px;letter-spacing:-1px;margin-top:2px}.temperature-zone .device-value small{font-size:13px}.sensor-readings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:28px;gap:10px}.sensor-reading{background:transparent;border:0;padding:0 4px;text-align:center;min-width:0}.sensor-reading .device-kicker{justify-content:center}.sensor-reading+.sensor-reading{border-left:1px solid var(--soft-line);border-radius:0}.sensor-reading .device-value{font-size:41px;margin-top:7px;letter-spacing:-1.3px}.sensor-reading .device-value small{font-size:15px}.sensor-art{height:130px;margin-top:15px}.sensor-footer{display:flex;justify-content:space-between;align-items:center;gap:8px;border-top:1px solid var(--soft-line);padding-top:11px;font-size:11px;color:var(--soft-muted)}.sensor-footer>span{display:flex;align-items:center;gap:5px}.sensor-footer ha-icon{--mdc-icon-size:17px}.sensor-footer button{display:flex;align-items:center;gap:5px;background:transparent;border:0;color:var(--accent);font-size:11px;padding:5px 0}
.light-overview{min-height:174px}.light-overview .device-art{height:145px}.light-controls{position:relative}.light-controls input[type=range]{height:44px}.light-controls input[type=range]::-webkit-slider-runnable-track{height:8px}.light-controls input[type=range]::-webkit-slider-thumb{width:22px;height:22px;margin-top:-7px;border-width:4px}.preset-row{display:flex;gap:7px;min-width:0}.preset-row button{flex:1;min-width:0;background:var(--soft-bg);border:0;border-radius:9px;font-size:11px;min-height:44px;padding:9px 2px}.brightness-presets{order:0}.temperature-presets{display:flex;gap:8px;border-top:1px solid var(--soft-line);padding-top:13px}.temperature-presets button{flex:1;display:flex;align-items:center;flex-direction:column;gap:5px;background:transparent;border:1px solid transparent;min-width:0;font-size:11px;padding:8px 4px;border-radius:12px}.temperature-presets i{width:27px;height:27px;border-radius:50%;background:var(--swatch);box-shadow:inset 0 0 0 1px #23334c12,0 3px 5px #23334c14}.temperature-presets small{font-size:9px;color:var(--soft-muted)}.temperature-presets [aria-pressed=true]{border-color:color-mix(in srgb,var(--accent),transparent 65%);background:color-mix(in srgb,var(--accent),var(--soft-panel) 95%)}
.cover-overview{position:relative;margin:20px 0;padding:12px;border-radius:22px;background:color-mix(in srgb,var(--accent),var(--soft-bg) 94%)}.cover-overview .hero{height:185px;padding-right:75px}.cover-controls .button-row{flex-wrap:nowrap}.cover-controls .button-row button{flex:1;min-width:0;font-size:11px}.position-control{display:grid;gap:8px}.cover-controls .stop{color:var(--accent);background:color-mix(in srgb,var(--accent),var(--soft-panel) 92%)}.cleaning-progress{margin:0 0 15px}.device-progress{height:6px;border-radius:8px;background:var(--soft-line);overflow:hidden;box-shadow:var(--device-inset)}.device-progress>span{display:block;height:100%;border-radius:8px;background:var(--accent)}.vacuum-overview .device-art{height:145px}.vacuum-controls .button-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.vacuum-controls [data-command=start]{background:var(--accent);color:white;border-color:var(--accent)}
.battery-badge{display:flex;align-items:center;gap:6px;flex-shrink:0;padding:6px 9px;border-color:var(--soft-line);text-align:left}
.battery-badge ha-icon{color:var(--soft-green);--mdc-icon-size:19px}
.battery-badge small{display:block;font-size:10px;color:var(--soft-muted)}
.battery-badge strong{display:block;font-size:16px;line-height:1.25;font-variant-numeric:tabular-nums}
.lock-summary{display:flex;align-items:center;gap:16px;border-radius:15px;padding:12px 18px;margin-top:18px;background:var(--soft-panel);border:1px solid var(--soft-edge)}
.lock-summary>div{min-width:0}
.lock-summary>ha-icon{--mdc-icon-size:36px;flex-shrink:0;color:var(--soft-muted)}
.lock-summary.secure{background:color-mix(in srgb,var(--soft-green),var(--soft-panel) 94%);border-color:color-mix(in srgb,var(--soft-green),transparent 72%)}
.lock-summary.secure>ha-icon{color:var(--soft-green)}
.lock-summary.warning{border-color:#c5751950}
.lock-safety{display:flex;flex-wrap:wrap;column-gap:12px}
.lock-safety button{display:flex;align-items:center;gap:4px;background:transparent;border:0;font-size:11px;color:var(--soft-muted);padding:2px 6px;min-height:32px}
.lock-safety ha-icon{--mdc-icon-size:14px;flex-shrink:0}
.lock-art{height:125px}
.lock-controls{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-top:8px}
.lock-actions{display:grid;gap:8px;min-width:0}
.lock-actions>.button-row{align-items:stretch}
.lock-unavailable small{display:block;font-size:10px;line-height:1.3;color:var(--soft-muted)}
.lock-doorbell{display:flex;justify-content:center;align-items:center;gap:7px;min-width:0;padding:4px 8px;font-size:12px}
.lock-doorbell ha-icon{--mdc-icon-size:18px;flex-shrink:0;color:var(--soft-muted)}
.lock-doorbell>span{min-width:0;text-align:left}
.lock-doorbell small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;color:var(--soft-muted)}
.recent-event{display:flex;align-items:center;gap:10px;width:100%;border:0;margin-block:8px;padding:10px 12px;background:transparent;text-align:left}
.recent-event-icon{display:grid;place-items:center;width:40px;height:40px;flex-shrink:0;border-radius:12px;background:var(--soft-panel);color:var(--soft-muted)}
.recent-event-icon ha-icon{--mdc-icon-size:19px}
.recent-event strong{display:block;font-size:15px;color:var(--soft-text);line-height:1.35}
.event-date{display:block;min-height:1lh;font-size:11px;color:var(--soft-muted)}
.history-heading{display:flex;align-items:center;gap:8px;border-top:1px solid var(--soft-line);padding-block:8px}
.history-heading button{display:flex;align-items:center;gap:8px;border:0;background:transparent;font-size:13px;font-weight:600;padding:0 12px}
.history-heading [data-history-refresh]{width:44px;flex-shrink:0;justify-content:center;padding:0}
.history-heading ha-icon{--mdc-icon-size:18px;color:var(--soft-muted)}
.history-heading [data-history]{flex:1;justify-content:flex-start}
.history-count{border-radius:999px;background:var(--soft-panel);padding:1px 6px;color:var(--soft-muted);font-size:10px;font-variant-numeric:tabular-nums}
:is([data-history],[data-device-section=access]>summary)>ha-icon[icon="mdi:chevron-down"]{--mdc-icon-size:18px;flex:none;color:var(--soft-muted)}
[data-history]>ha-icon[icon="mdi:chevron-down"]{margin-inline-start:auto}
:is([data-history][aria-expanded=true],[data-device-section=access][open]>summary)>ha-icon[icon="mdi:chevron-down"]{transform:rotate(180deg)}
.history-list{max-height:260px;overflow:auto;scrollbar-width:thin}
.history-list p{margin:8px 10px;font-size:11px;line-height:1.6;color:var(--soft-muted)}
.history-item{display:flex;align-items:center;gap:8px;border-top:1px solid var(--soft-line);padding:9px 10px}
.history-item>ha-icon{--mdc-icon-size:18px;flex:none;color:var(--soft-muted)}
.history-item strong{display:block;font-size:12px;font-weight:550;overflow-wrap:anywhere}
.history-item time{display:block;margin-top:3px;font-size:10px;color:var(--soft-muted)}
.lock-snapshot{border-top:1px solid var(--soft-line);margin-bottom:20px}
.snapshot-heading{display:flex;align-items:center;justify-content:space-between;gap:8px}
.lock-snapshot .section-caption{font-size:13px;font-weight:600;color:var(--soft-text);margin:10px 0 8px}
.lock-snapshot .section-caption ha-icon{color:var(--soft-muted)}
.snapshot-refresh{display:grid;place-items:center;width:44px;padding:0;border:0;background:transparent;color:var(--soft-muted)}
.snapshot-refresh ha-icon{--mdc-icon-size:18px}
.snapshot-strip{display:grid;grid-auto-flow:column;grid-auto-columns:min(30%,96px);gap:8px;overflow-x:auto;scrollbar-width:thin;margin-top:10px;padding:4px}
.snapshot-thumb{display:grid;gap:4px;min-width:0;padding:0;border:0;background:transparent;text-align:left;font-size:10px;color:var(--soft-muted)}
.snapshot-thumb-image{position:relative;display:grid;place-items:center;aspect-ratio:8/5;border:1px solid var(--soft-line);border-radius:8px;background:var(--soft-panel);overflow:hidden}
.snapshot-thumb-image ha-icon{--mdc-icon-size:18px}
.snapshot-thumb-image img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.snapshot-thumb-image img:not([src]){display:none}
.snapshot-thumb time{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.snapshot-status{font-size:11px;color:var(--soft-muted);margin:8px 0 0}
.snapshot-button{width:100%;display:block;overflow:hidden;padding:0;border:1px solid var(--soft-line);border-radius:12px}
.snapshot-button img{display:block;width:100%;aspect-ratio:16/9;max-height:210px;object-fit:cover}
.snapshot-dialog{
  --dialog-block-gap:12px;--dialog-inline-gap:12px;
  ${DIALOG_VIEWPORT_CSS}
  width:960px;padding:0;border:1px solid var(--soft-line);border-radius:18px;background:var(--soft-bg);color:var(--soft-text);
}
.snapshot-dialog[open]{display:flex;flex-direction:column}
.snapshot-dialog>header,.snapshot-dialog>footer{flex-shrink:0}
.snapshot-dialog::backdrop{background:#101a2acc}
.snapshot-dialog header{display:flex;gap:18px;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--soft-panel)}
.snapshot-dialog h2{margin:0;font-size:15px}
.snapshot-dialog header button{width:44px;font-size:22px;padding:0}
.snapshot-date{display:block;margin-top:4px;color:var(--soft-muted);font-size:11px}
.snapshot-original{display:grid;place-items:center;height:min(54vw,540px);min-height:0;overflow:hidden}
.snapshot-original img{display:block;width:100%;height:100%;min-height:0;object-fit:contain}
.snapshot-navigation{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;padding:8px 12px;border-top:1px solid var(--soft-line);background:var(--soft-panel)}
.snapshot-navigation span{color:var(--soft-muted);font-size:12px;font-variant-numeric:tabular-nums}
.snapshot-navigation button{font-size:12px;padding-inline:8px}
.door_lock-card [data-device-section=access] .feature-grid{grid-template-columns:minmax(0,1fr)}
.lock-access-note{margin:0;padding:6px 12px 10px;color:var(--soft-muted);font-size:12px}
.door_lock-card slot[name=orvibo-lock-access]::slotted(*){display:block;min-width:0}
.media-unavailable{display:flex;align-items:center;justify-content:center;gap:8px;min-height:100px;color:var(--soft-muted);font-size:11px}
.camera-preview{position:relative;margin-top:22px;border-radius:17px;overflow:hidden;box-shadow:var(--soft-shadow);border:1px solid var(--soft-edge);background:var(--soft-panel)}
.camera-frame{aspect-ratio:16/10;background:var(--soft-bg);overflow:hidden;isolation:isolate}
.camera-frame img,.camera-frame [data-stream-host],slot[name=camera-stream]::slotted(ha-camera-stream){display:block;width:100%;height:100%}.camera-frame img{object-fit:cover}
.camera-frame .media-unavailable{height:100%;min-height:0}
.camera-feedback{position:absolute;z-index:1;inset-block-start:10px;inset-inline:10px;display:flex;align-items:flex-start;gap:6px;pointer-events:none}
.camera-feedback .status{display:flex;margin-inline-start:auto;min-width:0;max-width:100%;flex-shrink:1;font-size:11px;overflow-wrap:anywhere}
.camera-feedback .busy{margin:0;padding:6px 9px;border-radius:20px;background:#172438df;color:#f8fbff;line-height:1.3}
.camera-live{position:absolute;z-index:1;inset:0;margin:auto;width:44px;height:44px;padding:0;display:grid;place-items:center;border-radius:50%;color:#f8fbff;background:#172438df;border-color:#f8fbff66}
.camera-live:hover:not(:disabled){background:#172438}.camera-live:focus-visible{outline-color:#f8fbff;outline-offset:2px}
@media(hover:hover) and (pointer:fine){
  .camera-preview[data-playing]:not(:hover) .camera-live:not(:focus-visible){opacity:0;pointer-events:none}
}
.ptz-section{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:18px 0;padding-inline:8px}.ptz-section .section-caption{margin:0 0 5px}.ptz-pad{display:grid;grid-template-areas:'. up .' 'left home right' '. down .';grid-template-columns:repeat(3,44px);grid-template-rows:repeat(3,44px);gap:3px;background:var(--soft-panel);padding:8px;border-radius:50%;border:1px solid var(--soft-edge);box-shadow:var(--soft-shadow);flex-shrink:0}.ptz-pad button{border:0;background:transparent;display:flex;align-items:center;justify-content:center;padding:5px;min-height:0;border-radius:50%}.ptz-pad [data-feature=ptz_home],.ptz-pad [data-feature=ptz_stop]{background:var(--soft-bg);color:var(--accent)}.ptz-pad ha-icon{--mdc-icon-size:19px}
.vacuum-controls [data-command=start]{background:var(--device-action);border-color:var(--device-action)}
@container(max-width:340px){.device-card{padding:17px}.device-header .name{font-size:18px}.device-header .status{max-width:79px}.device-header .icon-button{width:44px;height:44px}.device-value{font-size:42px}.device-overview{grid-template-columns:minmax(0,1fr) minmax(0,45%);padding:13px;margin:17px 0}.device-card .control-surface{padding:13px}.feature-tile{gap:6px;padding:10px 8px}.feature-tile>ha-icon{--mdc-icon-size:17px}.feature-tile .tile-trailing ha-icon{--mdc-icon-size:18px}.sensor-reading .device-value{font-size:35px}.sensor-reading .device-value small{font-size:13px}.fridge-overview{gap:10px}.temperature-zone{padding:10px}.mini-reading{gap:3px}.mini-reading strong{font-size:13px}}
@container(max-width:260px){.device-card{padding:14px}.device-header .name{font-size:16px}.device-header .status{display:none}.feature-grid{grid-template-columns:1fr}.device-value{font-size:34px}.device-value small{font-size:14px}.device-overview{min-height:145px;grid-template-columns:minmax(0,1fr) minmax(0,44%);padding:10px;gap:3px}.device-overview .hero{height:140px}.temperature-zone .device-value{font-size:25px}.sensor-reading .device-value{font-size:30px}.fridge-overview{grid-template-columns:minmax(0,40%) minmax(0,1fr)}.fridge-overview .hero{height:210px}.battery-badge{padding:4px;font-size:11px}.device-state{font-size:22px}.device-card .stepper output{font-size:19px}.device-card .stepper button{flex-basis:44px}.device-card .cover-controls .button-row button{font-size:10px;padding:5px 2px}.environment-readings{grid-template-columns:1fr}.mini-reading{justify-content:flex-start;padding:8px 0}.mini-reading+.mini-reading{border-left:0;border-top:1px solid var(--soft-line)}.mini-reading>span{display:flex;justify-content:space-between;width:100%;align-items:center}.ptz-section{flex-wrap:wrap}.sensor-footer{flex-wrap:wrap}.recent-event{flex-wrap:wrap}}
.light-overview,.cover-overview{
  display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr);align-items:center;gap:8px;
}
.light-overview{--overview-color:var(--soft-warm)}
.light-overview:has(.light-level:empty),.cover-overview:has(.position-control:empty){grid-template-columns:1fr}
.cover-overview .hero{padding:0;height:145px}
.cover-overview .position-control,.light-overview .light-level{min-width:0}
.light-level .control-label output,.position-control .control-label output{font-size:18px;line-height:1.08}
:host .dashboard-card .control-surface.cover-controls,:host .dashboard-card .control-surface.climate-controls{
  padding:0;border:0;box-shadow:none;background:transparent;
}
.dashboard-card .cover-controls .button-row{gap:5px}
.dashboard-card .cover-controls .button-row button{padding-inline:2px}
.dashboard-card .climate-controls .mode-chips{
  border:1px solid var(--soft-line);border-radius:13px;padding:3px;background:var(--soft-bg);
}
.device-details[open]>summary>ha-icon[icon="mdi:chevron-down"]{transform:rotate(180deg)}
.vacuum-overview .cleaning-progress{margin:8px 0 0}
.sensor-overview{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,30%);align-items:center;gap:12px;
  padding:10px 16px;margin:14px 0 0;border-radius:20px;background:var(--soft-bg);
}
.sensor-overview .sensor-readings{display:grid;grid-template-columns:1fr;gap:4px;margin:0}
.sensor-overview .sensor-reading{
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:3px 8px;
  padding:3px 6px;min-width:0;text-align:start;border:0;border-radius:9px;
}
.sensor-overview .sensor-reading+.sensor-reading{border-top:1px solid var(--soft-line)}
.sensor-overview .sensor-reading .device-value{font-size:clamp(22px,7cqi,36px);margin:0;line-height:1.2}
.sensor-overview .sensor-reading .device-value small{font-size:12px}
.sensor-overview .sensor-art{height:110px;margin:0;padding:0}
.sensor-footer{min-height:44px;padding-top:2px;border:0}
.sensor-footer button{margin-inline-start:auto}
.lock-overview{
  margin-top:14px;padding:10px;border:1px solid var(--soft-line);
  border-radius:18px;background:var(--soft-bg);
}
.lock-overview.secure{
  background:color-mix(in srgb,var(--soft-green),var(--soft-bg) 93%);
  border-color:color-mix(in srgb,var(--soft-green),var(--soft-line) 76%);
}
.lock-overview.warning{border-color:#c5751977}
.lock-overview .lock-summary{margin:0;padding:0 3px;border:0;background:transparent;gap:8px}
.lock-overview .lock-summary>ha-icon{--mdc-icon-size:29px}
.lock-overview .lock-art{height:92px;width:min(112px,27%);margin-inline-start:auto;flex:none;padding:0}
.lock-overview .lock-controls{margin-top:6px}
.dashboard-card .battery-badge{border-color:transparent;background:transparent}
.camera-preview{border-radius:16px;box-shadow:none}
.camera-frame{aspect-ratio:16/9}
.camera-resolution{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:10px;font-size:13px}
.camera-resolution select{min-width:0;max-width:100%;min-height:38px;padding:4px 9px;border:1px solid var(--soft-line);border-radius:9px;background:var(--soft-bg);color:inherit;font:inherit}
.camera-settings-dialog{
  --dialog-block-gap:16px;--dialog-inline-gap:12px;--accent:var(--soft-blue);
  ${DIALOG_VIEWPORT_CSS}
  width:360px;padding:16px;overflow:auto;border:1px solid var(--soft-line);border-radius:20px;
  background:var(--soft-bg);color:var(--soft-text);color-scheme:light;
}
:host([dark]) .camera-settings-dialog{color-scheme:dark}
.camera-settings-dialog::backdrop{background:#101c30aa}
.camera-settings-dialog header{display:flex;align-items:center;justify-content:space-between;gap:8px}
.camera-settings-dialog h2{margin:0;font-size:18px}
.camera-settings-dialog header button{font-size:22px;box-shadow:none;background:transparent}
.camera-settings-dialog select{min-height:44px;background:var(--soft-panel)}
.camera-settings-dialog [role="status"]{color:var(--soft-muted);font-size:12px}
.camera-entity-details{display:block;margin:16px 0 0 auto;color:var(--soft-blue)}
.camera-controls{
  margin-top:8px;padding:3px 5px;border:1px solid var(--soft-line);
  background:var(--soft-bg);border-radius:13px;
}
.camera-controls .feature-grid{gap:3px}
.camera-controls .feature-tile{min-height:44px;border:0;background:transparent;padding:6px 7px}
.camera-controls .feature-tile.active{background:color-mix(in srgb,var(--accent),var(--soft-bg) 87%)}
@container(max-width:300px){
  .light-overview,.cover-overview{grid-template-columns:minmax(0,30%) minmax(0,1fr)}
  .sensor-overview{grid-template-columns:minmax(0,1fr) minmax(0,24%);gap:4px}
  .sensor-overview .sensor-reading{padding-inline:3px}
  .sensor-overview .sensor-art{height:84px}
}
`;
