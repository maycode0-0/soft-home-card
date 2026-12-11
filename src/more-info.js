import {SoftHomeCard} from './card.js';
import {formatDeviceTime} from './device-layouts.js';
import {CARD_CSS} from './styles.js';
import {buildView, escapeHTML, DOMAIN, commandFor} from './model.js';
import {doorLockBattery, LIGHT_DEVICES, COVER_DEVICES} from './devices.js';
import {moreInfoRoute, moreInfoExtraControls, moreInfoExtraCommand, moreInfoHasHistory, moreInfoHasNativeControls, moreInfoIsText, moreInfoStateLabel, moreInfoCapabilities, moreInfoCommand} from './more-info-model.js';
import {MORE_INFO_CSS, MORE_INFO_PANEL_CSS} from './more-info-styles.js';

const addonKey=Symbol.for('soft-home-more-info');
const combinedHistory='ha-more-info-history-and-logbook';
const separateHistory=['ha-more-info-history','ha-more-info-logbook'];
const nativeControls='more-info-content';
const nativeStateControl='state-card-content';
const playbackIcons={media_previous_track:'skip-previous',media_play:'play',media_pause:'pause',media_next_track:'skip-next',media_stop:'stop'};

class SoftHomeEntityPanel extends SoftHomeCard {
  get _detailLayout(){return true;}
  _control(control){
    if(control.id!=='media_transport')return super._control(control);
    return `<div class="button-row media-transport" role="group" aria-label="播放控制">${control.buttons.map(({id,label})=>
      `<button data-command="${id}" aria-label="${escapeHTML(label)}" title="${escapeHTML(label)}" ${this._busy.has(id)?'disabled':''}><ha-icon icon="mdi:${playbackIcons[id]}" aria-hidden="true"></ha-icon></button>`).join('')}</div>`;
  }
  _execute(key,makeCommand){
    return super._execute(key,this._config?.lock_kind==='child'?()=>moreInfoCommand(this._hass,this._config,key):makeCommand);
  }
  _click(event){
    if(event.target.closest('button[data-live]')&&!customElements.get('ha-camera-stream')){
      this.dispatchEvent(new Event('soft-home-camera-fallback',{bubbles:true,composed:true}));
      return;
    }
    super._click(event);
  }
  _render(){
    if(!this._config||!this._hass||this._interaction)return;
    if(this.rich){
      super._render();
      if(!this.shadowRoot.querySelector('[data-more-info-style]')){
        const style=document.createElement('style');style.dataset.moreInfoStyle='';style.textContent=MORE_INFO_PANEL_CSS;this.shadowRoot.append(style);
      }
      return;
    }
    const c=this._config,hass=this._hass,state=hass.states?.[c.entity],v=buildView(hass,c),E=escapeHTML;
    const dark=!!hass.themes?.darkMode;
    this.toggleAttribute('dark',dark);
    const key=JSON.stringify([state,v,dark,[...this._busy],this._error]);
    if(key===this._lastRender)return;this._lastRender=key;
    const active=this.shadowRoot.activeElement;
    const childLock=c.lock_kind==='child',caps=childLock?moreInfoCapabilities(hass,c):v.caps;
    const domain=DOMAIN(c.entity),media=domain==='media_player',history=moreInfoHasHistory(c.entity);
    const toggle=!childLock&&['switch','input_boolean'].includes(domain);
    const primaryControl={number:'number',input_number:'number',select:'option',input_select:'option',media_player:'volume',fan:'percentage',cover:'position'}[domain];
    const hasPrimaryControl=caps.controls.some(control=>control.id===primaryControl);
    const numeric=!childLock&&!media&&!moreInfoIsText(c.entity)&&v.primary.number!==null&&!hasPrimaryControl;
    const showReadout=!hasPrimaryControl||!['number','option'].includes(primaryControl);
    const status=moreInfoStateLabel(hass,c.entity,c);
    const value=numeric?v.primary.text:status;
    const title=media&&v.online?state?.attributes?.media_title:'';
    const symbol=childLock?(status==='童锁已开启'?'lock-outline':'lock-open-outline'):
      ({temperature:'thermometer',humidity:'water-percent'}[state?.attributes?.device_class]||
      ({event:'history',sensor:'chart-line',binary_sensor:'pulse',media_player:'music-note',switch:'power',input_boolean:'power',fan:'fan',cover:'curtains',button:'gesture-tap-button',input_button:'gesture-tap-button'}[domain]||'tune-variant'));
    const controls=caps.controls.map(control=>this._control(control)).join('');
    const power=toggle&&caps.power?`<button class="detail-toggle" data-command="power" ${this._busy.has('power')?'disabled':''}>${v.off?'开启设备':'关闭设备'}</button>`:'';
    this.shadowRoot.innerHTML=`<style>${CARD_CSS}${MORE_INFO_PANEL_CSS}</style><ha-card>
      <section class="generic-detail ${childLock?'child-lock-detail':''}" ${childLock?'data-lock-kind="child"':''}>
        ${showReadout?`<div class="detail-readout"><span class="detail-symbol ${childLock&&status==='童锁已开启'?'enabled':''}"><ha-icon icon="mdi:${symbol}" aria-hidden="true"></ha-icon></span>
        <div>${numeric||history?`<span class="generic-detail-label">${E(numeric?v.primary.label:'当前状态')}</span>`:''}
        ${title?`<strong class="media-title">${E(title)}</strong>`:''}
        <strong class="generic-detail-value ${numeric?'':'textual'} ${title?'media-status':''}">${E(value)}${numeric&&v.primary.unit?`<small>${E(v.primary.unit)}</small>`:''}</strong>
        ${childLock?'<p class="summary">设备按键保护</p>':''}
        ${media&&!hasPrimaryControl&&v.primary.number!==null?`<p class="summary">${E(v.primary.label+' '+v.primary.text+' '+v.primary.unit)}</p>`:''}</div></div>`:''}
        ${c.read_only?'<p class="summary" role="status">只读模式</p>':''}
        ${controls||power?`<div class="controls">${controls}${power}</div>`:''}</section>
      ${this._busy.size?'<p class="busy" role="status">正在发送操作…</p>':''}${this._error?`<p class="error" role="alert">${E(this._error)}</p>`:''}</ha-card>`;
    const focus=[...this.shadowRoot.querySelectorAll('[data-control],[data-command]')].find(el=>el.dataset.control&&el.dataset.control===active?.dataset.control||el.dataset.command&&el.dataset.command===active?.dataset.command);
    focus?.focus({preventScroll:true});
  }
}
if(!customElements.get('soft-home-entity-panel'))customElements.define('soft-home-entity-panel',SoftHomeEntityPanel);

class SoftHomeMoreInfoDialog extends HTMLElement {
  constructor(){
    super();this.attachShadow({mode:'open'});this._pending=new Set();
    this.shadowRoot.innerHTML=`<style>${MORE_INFO_CSS}</style><dialog aria-labelledby="soft-detail-title"><header class="dialog-header"><button class="icon-button back" aria-label="返回上一项详情" hidden><ha-icon icon="mdi:arrow-left" aria-hidden="true"></ha-icon></button><div class="heading"><div class="heading-meta" hidden><p class="eyebrow"></p><span class="dialog-battery" hidden><ha-icon icon="mdi:battery-outline" aria-hidden="true"></ha-icon>电池电量 <strong></strong></span></div><div class="title-row"><h2 id="soft-detail-title" tabindex="-1" autofocus></h2><span class="status-pill" hidden></span></div></div><button class="icon-button power" aria-label="电源" hidden><ha-icon icon="mdi:power" aria-hidden="true"></ha-icon></button>
      <button class="icon-button close" aria-label="关闭设备详情">×</button></header><div class="content"><div class="panel-host"></div><p class="detail-error" role="alert" hidden></p>
      <details class="detail-section extra-entity-controls" hidden><summary>更多设备控制<ha-icon icon="mdi:chevron-down" aria-hidden="true"></ha-icon></summary><div class="entity-controls-host"></div></details>
      <section class="native-history" tabindex="-1" aria-label="历史与活动" hidden></section>
      <details class="detail-section entity-attributes"><summary>状态属性<ha-icon icon="mdi:chevron-down" aria-hidden="true"></ha-icon></summary><dl></dl></details></div></dialog>`;
    this._dialog=this.shadowRoot.querySelector('dialog');
    this._historyHost=this.shadowRoot.querySelector('.native-history');
    this._nativeSection=this.shadowRoot.querySelector('.extra-entity-controls');
    this._nativeHost=this.shadowRoot.querySelector('.entity-controls-host');
    this._attributes=this.shadowRoot.querySelector('.entity-attributes');
    this._extras=document.createElement('div');this._extras.className='extras';
    this._nativeSection.addEventListener('toggle',()=>this._refreshNativeControls());
    this.addEventListener('soft-home-camera-fallback',()=>{
      if(!moreInfoHasNativeControls(this._hass,this._params.config))return;
      this._nativeSection.open=true;this._refreshNativeControls();
    });
    for(const name of [combinedHistory,...separateHistory,nativeControls,nativeStateControl]){
      customElements.whenDefined(name).then(()=>{this._refreshHistory();this._refreshNativeControls();});
    }
    customElements.whenDefined('ha-camera-stream').then(()=>this._refreshNativeControls());
    this.shadowRoot.querySelector('.close').onclick=()=>this.closeDialog();
    this.shadowRoot.querySelector('.back').onclick=()=>{
      const previous=this._previousDetails.pop();
      this._showEntity(previous.params,previous.source,previous.controlsOpen);
      this._attributes.open=previous.attributesOpen;
      this.shadowRoot.querySelector('.content').scrollTop=previous.scrollTop;
    };
    this.shadowRoot.querySelector('.power').onclick=async()=>{
      const panel=this._panel,params=this._params;if(!panel||!params)return;
      this.shadowRoot.querySelector('.power').disabled=true;
      await panel._execute('power',()=>commandFor(this._hass,params.config,'power'));
      if(this._params===params)this._refresh();
    };
    this.addEventListener('hass-more-info',event=>{
      if(event.detail?.entityId===null){this.closeDialog();event.stopPropagation();return;}
      if(this._showRelated(event.detail))event.stopPropagation();
    });
    this.addEventListener('close-dialog',event=>{event.stopPropagation();this.closeDialog();});
    this._dialog.addEventListener('cancel',event=>{event.preventDefault();this.closeDialog();});
    this._dialog.addEventListener('close',()=>{if(!this._dialog.open)this._finishClose();});
    this._dialog.addEventListener('click',event=>{
      const rect=this._dialog.getBoundingClientRect();
      if(event.target===this._dialog&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom))this.closeDialog();
    });
    this.shadowRoot.addEventListener('change',event=>{
      if(event.target.dataset.extra)this._executeExtra(event.target.dataset.extra,event.target.value);
    });
    this.shadowRoot.addEventListener('focusout',()=>queueMicrotask(()=>this._refreshExtras()));
  }
  set hass(value){this._hass=value;if(this._params)this._refresh();}
  get hass(){return this._hass;}
  connectedCallback(){this._openWhenReady();}
  disconnectedCallback(){this.closeDialog();}
  showDialog(params){
    if(!params?.entityId||!params.config)return;
    this._previousDetails=[];
    this._showEntity(params,params.config);
  }
  _showEntity(params,source,controlsOpen){
    this._sourceConfig=source;
    clearTimeout(this._componentTimer);
    this._componentsTimedOut=false;
    this._historyHost.replaceChildren();
    this._nativeHost.replaceChildren();
    this._historyComponents=[];this._nativeComponent=null;this._nativeEntry=undefined;
    this._params=params;this._active=true;this._extraKey='';this._error='';this._pending=new Set();this._showError();
    this._dialog.classList.toggle('door-lock-dialog',params.config.device==='door_lock'&&params.rich);
    this._panel=document.createElement('soft-home-entity-panel');this._panel.rich=params.rich;
    this._panel.setConfig(params.config);this._panel.hass=this._hass;
    const panelHost=this.shadowRoot.querySelector('.panel-host');
    panelHost.replaceChildren(this._panel);
    this._extras.slot=params.rich&&params.config.device==='air_conditioner'?'more-info-extras':'';
    (this._extras.slot?this._panel:panelHost).append(this._extras);
    const {config,entityId,rich,view}=params,hass=this._hass;
    const pinLock=DOMAIN(entityId)==='lock'&&!!hass?.states?.[entityId]?.attributes?.code_format;
    this._nativeSection.open=DOMAIN(entityId)!=='camera'&&(controlsOpen??(view==='info'&&moreInfoHasNativeControls(hass,config)&&
      (pinLock||!rich&&!buildView(hass,config).caps.controls.length)));
    this._attributes.open=params.view==='details';
    this.shadowRoot.querySelector('.back').hidden=!this._previousDetails.length;
    this.shadowRoot.querySelector('.content').scrollTop=0;
    this._refresh();
    if(this._dialog.open)this._focusView(view);
    else this._openWhenReady();
    this._componentTimer=setTimeout(()=>{
      this._componentsTimedOut=true;this._refreshHistory();this._refreshNativeControls();
    },3000);
  }
  _openWhenReady(){
    if(!this.isConnected||!this._active||this._dialog.open)return;
    this._dialog.showModal();
    this._focusView(this._params.view);
  }
  _refresh(){
    const params=this._params,hass=this._hass;if(!params||!hass)return;
    const {config,entityId,rich}=params,state=hass.states?.[entityId],v=buildView(hass,config),dark=!!hass.themes?.darkMode;
    this.toggleAttribute('dark',dark);this._dialog.classList.toggle('dark',dark);
    const room=this.shadowRoot.querySelector('.eyebrow');
    room.textContent=config.room||'';
    room.hidden=!config.room;
    this.shadowRoot.querySelector('h2').textContent=config.name||state?.attributes?.friendly_name||entityId;
    const batteryBadge=this.shadowRoot.querySelector('.dialog-battery');
    const battery=config.device==='door_lock'&&rich?doorLockBattery(hass,config,v.online):null;
    batteryBadge.hidden=!battery;
    batteryBadge.querySelector('strong').textContent=battery?battery.text+battery.unit:'';
    this.shadowRoot.querySelector('.heading-meta').hidden=room.hidden&&batteryBadge.hidden;
    const mode=v.caps.controls.find(control=>control.id==='mode');
    const showStatus=rich&&(LIGHT_DEVICES.includes(config.device)||COVER_DEVICES.includes(config.device)||
      config.device==='air_conditioner'&&v.online&&!mode?.options.includes(mode.value));
    const pill=this.shadowRoot.querySelector('.status-pill');
    pill.hidden=!showStatus;
    pill.textContent=showStatus?v.status:'';
    pill.classList.toggle('neutral',!v.online||v.off||state?.state==='closed');
    const power=this.shadowRoot.querySelector('.power');
    power.hidden=!v.caps.power||config.lock_kind==='child'||!rich&&['switch','input_boolean'].includes(v.caps.domain);
    power.classList.toggle('active',!v.off);power.setAttribute('aria-label',v.off?'开启设备':'关闭设备');
    power.title=power.getAttribute('aria-label');
    power.disabled=this._panel?._busy.has('power')||false;
    if(this._panel)this._panel.hass=hass;
    this._refreshExtras();
    this._refreshHistory();
    this._refreshNativeControls();
    this._refreshAttributes(state);
  }
  _refreshHistory(){
    const params=this._params,hass=this._hass;
    if(!params||!hass)return;
    const {entityId}=params,host=this._historyHost;
    host.hidden=!moreInfoHasHistory(entityId,hass);
    if(host.hidden){
      host.replaceChildren();this._historyComponents=[];return;
    }
    const names=customElements.get(combinedHistory)?[combinedHistory]:separateHistory.filter(name=>customElements.get(name));
    if(!names.length){
      this._componentMessage(host,this._componentsTimedOut?'历史与活动暂不可用。':'正在加载历史与活动…');
      return;
    }
    if(names.join()!==this._historyComponents.map(component=>component.localName).join()){
      this._historyComponents=names.map(name=>{
        const component=document.createElement(name);
        Object.assign(component,{hass,entityId});return component;
      });
      host.replaceChildren(...this._historyComponents);
    }
    for(const component of this._historyComponents)component.hass=hass;
  }
  _componentMessage(host,text){
    if(host.firstElementChild?.textContent===text)return;
    const status=document.createElement('p');status.className='component-message';status.setAttribute('role','status');
    status.textContent=text;host.replaceChildren(status);
  }
  _refreshNativeControls(){
    const params=this._params,hass=this._hass;
    if(!params||!hass)return;
    const {config,entityId}=params,host=this._nativeHost;
    const inlineCamera=params.rich&&DOMAIN(entityId)==='camera';
    // The native fallback loads HA's player lazily. Hand playback back once ready.
    if(inlineCamera&&this._nativeSection.open&&customElements.get('ha-camera-stream')){
      this._nativeSection.open=false;
      this._panel._live=true;this._panel._schedule();
    }
    this._nativeSection.hidden=!moreInfoHasNativeControls(hass,config)||(inlineCamera&&!this._nativeSection.open);
    if(this._nativeSection.hidden||!this._nativeSection.open){
      this._panel.removeAttribute('native-camera');
      host.replaceChildren();this._nativeComponent=null;return;
    }
    const tag=moreInfoIsText(entityId)?nativeStateControl:nativeControls;
    if(!customElements.get(tag)){
      this._componentMessage(host,this._componentsTimedOut?'更多设备控制暂不可用。':'正在加载更多设备控制…');
      return;
    }
    const props={hass,stateObj:hass.states[entityId]};
    if(tag===nativeStateControl)props.inDialog=true;
    else props.entry=this._nativeEntry;
    if(!this._nativeComponent){
      if(inlineCamera)this._panel.setAttribute('native-camera','');
      const component=document.createElement(tag);
      Object.assign(component,props);
      this._nativeComponent=component;host.replaceChildren(component);
      if(tag===nativeControls&&this._nativeEntry===undefined){
        this._nativeEntry=null;this._loadNativeEntry(params);
      }
    }else{
      Object.assign(this._nativeComponent,props);
    }
  }
  async _loadNativeEntry(params){
    let entry=null;
    try{entry=await this._hass.callWS?.({type:'config/entity_registry/get',entity_id:params.entityId})||null;}catch{/* Some entities have no registry entry. */}
    if(this._params!==params)return;
    this._nativeEntry=entry;
    if(this._nativeComponent)this._nativeComponent.entry=entry;
  }
  _refreshAttributes(state){
    const hass=this._hass,E=escapeHTML,list=this._attributes.querySelector('dl');
    const attrs=Object.entries(state?.attributes||{}).filter(([name])=>!['friendly_name','entity_picture','icon'].includes(name)&&!/token|password|secret|auth/i.test(name));
    const entries=[['实体 ID',this._params.entityId]];
    if(state){
      entries.push(['当前状态',moreInfoStateLabel(hass,this._params.entityId,this._params.config)]);
      for(const [label,time] of [['最后变化',state.last_changed],['最后更新',state.last_updated]])if(time)entries.push([label,formatDeviceTime(time)]);
    }
    for(const [name,value] of attrs){
      let label=name,formatted=typeof value==='object'&&value!==null?JSON.stringify(value):String(value??'—');
      try{
        label=hass.formatEntityAttributeName?.(state,name)||label;
        formatted=hass.formatEntityAttributeValue?.(state,name)||formatted;
      }catch{/* Use the raw attribute when HA cannot format it. */}
      entries.push([label,formatted]);
    }
    const markup=entries.map(([label,value])=>`<dt>${E(label)}</dt><dd>${E(value)}</dd>`).join('');
    if(list.innerHTML!==markup)list.innerHTML=markup;
  }
  _focusView(view){
    if(!this._dialog.open)return;
    if(view==='history'&&!this._historyHost.hidden){this._historyHost.focus();return;}
    if(view==='details'){this._attributes.open=true;this._attributes.querySelector('summary').focus();return;}
    this.shadowRoot.querySelector('h2').focus();
  }
  _showRelated(detail){
    if(!this._params)return false;
    const source={...this._sourceConfig,read_only:this._params.config.read_only};
    const route=moreInfoRoute(this._hass,detail,source,window.softHomeMoreInfoConfig||{});
    if(!route)return false;
    if(detail.entityId===this._params.entityId){
      if(route.view==='info'&&!this._nativeSection.hidden){
        this._nativeSection.open=true;
        this._nativeSection.querySelector('summary').focus();
      }else this._focusView(route.view);
      return true;
    }
    this._previousDetails.push({params:this._params,source:this._sourceConfig,controlsOpen:this._nativeSection.open,
      attributesOpen:this._attributes.open,scrollTop:this.shadowRoot.querySelector('.content').scrollTop});
    this._showEntity({entityId:detail.entityId,...route},source);
    return true;
  }
  _refreshExtras(){
    if(!this._params||!this._hass)return;
    const extras=this._extras;
    if(extras.contains(this.shadowRoot.activeElement))return;
    const controls=moreInfoExtraControls(this._hass,this._params.config),key=JSON.stringify([controls,[...this._pending]]);
    if(key===this._extraKey)return;this._extraKey=key;
    const E=escapeHTML,labels={none:'无',home:'在家',away:'离家',sleep:'睡眠',eco:'节能',comfort:'舒适',boost:'强力',auto:'自动'};
    extras.innerHTML=controls.map(control=>`<label class="extra-control"><span>${E(control.label)}</span>${control.kind==='select'?`<select data-extra="${control.id}" ${this._pending.has(control.id)?'disabled':''}>${!control.options.includes(control.value)?'<option value="" selected disabled>选择</option>':''}${control.options.map(option=>`<option value="${E(option)}" ${option===control.value?'selected':''}>${E(labels[option]||option)}</option>`).join('')}</select>`:`<div class="extra-input"><input type="number" data-extra="${control.id}" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" ${this._pending.has(control.id)?'disabled':''}><span>${E(control.unit)}</span></div>`}</label>`).join('');
  }
  async _executeExtra(id,input){
    if(this._pending.has(id)||!this._params)return;
    const request=this._params,pending=this._pending;
    try{
      const command=moreInfoExtraCommand(this._hass,request.config,id,input);
      this._error='';pending.add(id);this.shadowRoot.activeElement?.blur();this._refreshExtras();this._showError();
      await this._hass.callService(command.domain,command.service,command.data,command.target);
    }catch(error){if(this._params===request)this._error=error?.message||'操作失败，请检查设备连接。';}
    finally{pending.delete(id);if(this._params===request){this._refreshExtras();this._showError();}}
  }
  _showError(){const error=this.shadowRoot.querySelector('.detail-error');error.hidden=!this._error;error.textContent=this._error||'';}
  closeDialog(){
    if(this._dialog.open)this._dialog.close();
    this._finishClose();return true;
  }
  _finishClose(){
    if(!this._active)return;
    this._active=false;this._params=null;this._panel=null;this._extraKey='';this._error='';
    clearTimeout(this._componentTimer);
    this._sourceConfig=null;this._previousDetails=[];
    this._nativeComponent=null;this._nativeEntry=undefined;this._nativeHost.replaceChildren();
    this._historyComponents=[];this._historyHost.replaceChildren();this._historyHost.hidden=true;
    this._attributes.querySelector('dl').replaceChildren();
    this.shadowRoot.querySelector('.panel-host').replaceChildren();
    this._extras.replaceChildren();
    this._showError();
    this.dispatchEvent(new CustomEvent('dialog-closed',{detail:{dialog:this.localName},bubbles:true,composed:true}));
  }
}
if(!customElements.get('soft-home-more-info-dialog'))customElements.define('soft-home-more-info-dialog',SoftHomeMoreInfoDialog);

if(!window[addonKey]){
  let enabled=false;
  const handle=event=>{
    const path=event.composedPath(),root=path.find(node=>node?.localName==='home-assistant')||document.querySelector('home-assistant');
    if(path.some(node=>node?.localName==='soft-home-more-info-dialog'))return;
    if(!root?.hass||typeof root.provideHass!=='function'||!root.shadowRoot)return;
    if(event.detail?.entityId===null){root.shadowRoot.querySelector('soft-home-more-info-dialog')?.closeDialog();return;}
    if(typeof globalThis.HTMLDialogElement?.prototype.showModal!=='function')return;
    const source=path.find(node=>node?.localName==='soft-home-card')?._config||{};
    const route=moreInfoRoute(root.hass,event.detail,source,window.softHomeMoreInfoConfig||{});
    if(!route||event.type==='soft-home-camera-settings'&&(!route.rich||route.config.device!=='camera'))return;
    const openEvent=new CustomEvent('show-dialog',{detail:{dialogTag:'soft-home-more-info-dialog',dialogImport:()=>Promise.resolve(),dialogParams:{entityId:event.detail.entityId,...route},addHistory:true},bubbles:true,composed:true});
    root.dispatchEvent(openEvent);
    event.preventDefault();event.stopImmediatePropagation();
  };
  const api={
    get enabled(){return enabled;},
    enable(){if(!enabled){window.addEventListener('hass-more-info',handle,true);window.addEventListener('soft-home-camera-settings',handle,true);enabled=true;}},
    disable(){if(enabled){window.removeEventListener('hass-more-info',handle,true);window.removeEventListener('soft-home-camera-settings',handle,true);enabled=false;}document.querySelector('home-assistant')?.shadowRoot?.querySelector('soft-home-more-info-dialog')?.closeDialog();},
    open(entityId){document.querySelector('home-assistant')?.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId},bubbles:true,composed:true}));},
  };
  window[addonKey]=api;window.softHomeMoreInfo=api;api.enable();
}
