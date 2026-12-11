import { ART } from './art.js';
import { DEVICES, DEFAULT_SNAPSHOT_LIMIT, validateConfig, buildView, commandFor, auxiliaryCommand, actionCommand, escapeHTML, available } from './model.js';
import { CARD_CSS } from './styles.js';
import { washerView, washerCommand } from './washer.js';
import { WASHER_CSS } from './washer-styles.js';
import { deviceLayout, formatDeviceTime } from './device-layouts.js';
import { cameraStreamResolution, deviceCommand, doorEventLabel, onvifPtzTarget, orviboPtzTarget, orviboLockDevice, orviboLockScope, orviboSnapshotRecords, resolveOrviboSnapshot, ORVIBO_PASSWORD_CARD } from './devices.js';
import { DEVICE_CSS } from './device-styles.js';
import { deviceMotion } from './motion.js';
import { COMPACT_CSS } from './compact-styles.js';

const CAMERA_PTZ_DEBOUNCE_MS=400;
const ORVIBO_ACCESS_SERVICES=new Set(['grant_temp_password','list_temp_passwords','revoke_temp_password']);

export class SoftHomeCard extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._busy=new Set();this._ptzCoolingDown=false;this._error='';this._interaction=false;
    this.shadowRoot.addEventListener('click',event=>this._click(event));
    this.shadowRoot.addEventListener('input',event=>this._input(event));
    this.shadowRoot.addEventListener('change',event=>this._change(event));
    this.shadowRoot.addEventListener('toggle',event=>{
      if(event.target.matches('details[data-device-section=access]'))this._syncOrviboLockAccess();
    },true);
    this.shadowRoot.addEventListener('pointerdown',event=>{if(event.target.matches('input,select'))this._interaction=true;});
    this.shadowRoot.addEventListener('pointerup',()=>{setTimeout(()=>{this._interaction=false;this._schedule();},0);});
    this.shadowRoot.addEventListener('pointercancel',()=>{this._interaction=false;this._schedule();});
    this.shadowRoot.addEventListener('focusout',()=>{this._interaction=false;this._schedule();});
    this.shadowRoot.addEventListener('error',event=>{
      if(event.target.matches?.('[data-device-picture]')){
        event.target.hidden=true;
        const message=document.createElement('span');
        message.className='media-unavailable';
        const snapshot=event.target.closest('.snapshot-button,.snapshot-dialog');
        message.textContent=snapshot?'抓拍暂不可用':event.target.closest('.camera-frame')?'画面暂不可用':'画面暂不可用，点按查看实体详情';
        if(snapshot?.matches('button'))snapshot.disabled=true;
        event.target.parentElement.append(message);
      }
    },true);
  }
  setConfig(config){const next=validateConfig(config);if(next.device!==this._config?.device||next.entity!==this._config?.entity||next.features?.event!==this._config?.features?.event){this._cameraSettings?.close();this._history=null;this._historyOpen=false;this._lastDoorEvent=null;this._live=false;this._syncCameraStream(false);}this._config=next;this._lastRender='';this._error='';this._interaction=false;this._schedule();}
  set hass(hass){this._hass=hass;if(this._streamElement)Object.assign(this._streamElement,{hass,stateObj:hass.states?.[this._config?.entity]});this._updateOrviboLockAccess();this._schedule();}
  get hass(){return this._hass;}
  get _ptzLocked(){return this._ptzCoolingDown||this._busy.has('camera-ptz');}
  connectedCallback(){
    this._motionVisibility=()=>this.toggleAttribute('motion-paused',document.hidden||this._motionVisible===false);
    if(globalThis.IntersectionObserver){this._motionObserver=new IntersectionObserver(([entry])=>{this._motionVisible=entry.isIntersecting;this._motionVisibility();},{rootMargin:'60px'});this._motionObserver.observe(this);}
    document.addEventListener('visibilitychange',this._motionVisibility);this._motionVisibility();this._schedule();
  }
  disconnectedCallback(){this._cameraSettings?.close();this._snapshotDialog?.close();this._snapshotObserver?.disconnect();this._snapshotArchive=null;cancelAnimationFrame(this._raf);this._raf=0;this._interaction=false;this._motionObserver?.disconnect();document.removeEventListener('visibilitychange',this._motionVisibility);}
  getCardSize(){return this._config?.compact?7:this._config?.show_stats===false?9:11;}
  getGridOptions(){return {columns:12,rows:'auto',min_columns:6};}
  static getConfigElement(){return document.createElement('soft-home-card-editor');}
  static getStubConfig(){return {type:'custom:soft-home-card',device:'washing_machine',show_stats:true};}
  _schedule(){if(this._raf||!this.isConnected)return;this._raf=requestAnimationFrame(()=>{this._raf=0;this._render();});}
  _info(entity=this._config.entity){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:entity},bubbles:true,composed:true}));}
  _detailsButton(label='查看详情'){
    const text=escapeHTML(label);
    return `<button class="icon-button device-info" data-info data-device-info aria-label="${text}" title="${text}"><ha-icon icon="mdi:cog-outline" aria-hidden="true"></ha-icon></button>`;
  }
  _powerButton(v){
    return `<button class="icon-button card-power ${v.off?'':'is-on'}" data-command="power" aria-label="${v.off?'开启':'关闭'}" ${this._busy.has('power')?'disabled':''}><ha-icon icon="mdi:power" aria-hidden="true"></ha-icon></button>`;
  }
  _showSnapshot(button){
    const source=button.querySelector('img')?.getAttribute('src');
    const items=this._snapshotArchive?.items||[],mediaId=button.dataset.archiveSnapshot;
    if(this._snapshotDialog?.open||!source&&!mediaId)return;
    let index=mediaId?items.findIndex(item=>item.id===mediaId):0;
    if(index<0)return;
    const dialog=document.createElement('dialog');
    dialog.className='snapshot-dialog';
    dialog.setAttribute('aria-labelledby','snapshot-title');
    dialog.innerHTML=`<header><div><h2 id="snapshot-title">猫眼抓拍</h2><time class="snapshot-date" hidden></time></div><button type="button" aria-label="关闭抓拍" autofocus>×</button></header><div class="snapshot-original"></div>
      ${items.length?`<footer class="snapshot-navigation"><button type="button" data-snapshot-step="-1">上一张</button><span aria-live="polite"></span><button type="button" data-snapshot-step="1">下一张</button></footer>`:''}`;
    const content=dialog.querySelector('.snapshot-original');
    const date=dialog.querySelector('.snapshot-date'),navigation=dialog.querySelector('.snapshot-navigation');
    const previous=navigation?.querySelector('[data-snapshot-step="-1"]'),next=navigation?.querySelector('[data-snapshot-step="1"]');
    let revision=0;
    const showPhoto=async()=>{
      const item=items[index],request=++revision;
      const time=item?.time!=null?formatDeviceTime(item.time*1000):'';
      date.textContent=time;date.hidden=!time;
      if(navigation){
        previous.disabled=index===0;next.disabled=index===items.length-1;
        navigation.querySelector('span').textContent=`${index+1} / ${items.length}`;
      }
      const status=document.createElement('span');
      status.className='media-unavailable';status.setAttribute('role','status');status.textContent='正在读取抓拍…';
      content.replaceChildren(status);
      let url=source;
      if(item){
        try{url=await resolveOrviboSnapshot(this._hass,item.id);}
        catch{url=!mediaId&&index===0?source:null;}
      }
      if(!dialog.open||request!==revision)return;
      if(!url){status.textContent='抓拍暂不可用';return;}
      const image=document.createElement('img');
      image.dataset.devicePicture='';
      image.alt=item?`第 ${index+1} 张抓拍${time?' · '+time:''}`:'猫眼最新抓拍';
      content.replaceChildren(image);image.src=url;
    };
    const move=step=>{
      const target=index+step;
      if(target<0||target>=items.length)return;
      index=target;showPhoto();
    };
    dialog.querySelector('button').onclick=()=>dialog.close();
    if(navigation){
      previous.onclick=()=>move(-1);next.onclick=()=>move(1);
      dialog.addEventListener('keydown',event=>{
        const step={ArrowLeft:-1,ArrowRight:1}[event.key];
        if(step){event.preventDefault();move(step);}
      });
    }
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>{
      dialog.remove();
      this._snapshotDialog=null;
      button.focus({preventScroll:true});
      this._schedule();
    },{once:true});
    this._snapshotDialog=dialog;
    this.shadowRoot.append(dialog);
    dialog.showModal();
    showPhoto();
  }
  _getOrviboLockScope(deviceId,entity){
    const current=this._orviboScope;
    if(current?.deviceId===deviceId&&current.entity===entity)return current.promise;
    const scope={deviceId,entity,promise:orviboLockScope(this._hass,deviceId,entity)};
    this._orviboScope=scope;
    scope.promise.catch(()=>{if(this._orviboScope===scope)this._orviboScope=null;});
    return scope.promise;
  }
  _syncSnapshotArchive(c,v){
    const deviceId=orviboLockDevice(this._hass,c,v,'list_events');
    if(!deviceId){this._snapshotArchive=null;return;}
    const limit=c.snapshot_limit??DEFAULT_SNAPSHOT_LIMIT;
    const source=c.features?.snapshot,revision=this._hass.states?.[source]?.attributes?.entity_picture;
    const key=JSON.stringify([deviceId,c.entity,limit,source,revision]);
    if(this._snapshotArchive?.key!==key)this._loadSnapshotArchive({key,deviceId,entity:c.entity,limit});
  }
  async _loadSnapshotArchive({key,deviceId,entity,limit}){
    const previous=this._snapshotArchive,sameDevice=previous?.deviceId===deviceId&&previous.entity===entity;
    const archive={key,deviceId,entity,limit,loading:true,items:sameDevice?previous.items.slice(0,limit):[],thumbnails:new Map()};
    this._snapshotArchive=archive;this._schedule();
    const hass=this._hass;
    try{
      const scope=await this._getOrviboLockScope(deviceId,entity);
      if(this._snapshotArchive!==archive)return;
      archive.items=await orviboSnapshotRecords(hass,scope,limit);
    }catch{
      archive.error='无法读取本地抓拍';
    }finally{
      archive.loading=false;
      if(this._snapshotArchive===archive)this._schedule();
    }
  }
  _observeSnapshotThumbnails(strip){
    this._snapshotObserver?.disconnect();
    const archive=this._snapshotArchive;
    if(!strip||!archive)return;
    const load=async image=>{
      const id=image.dataset.archiveImage;
      let url=archive.thumbnails.get(id);
      if(!url){
        url=resolveOrviboSnapshot(this._hass,id);
        archive.thumbnails.set(id,url);
      }
      try{
        const source=await url;
        if(this._snapshotArchive===archive&&image.isConnected)image.src=source;
      }catch{
        archive.thumbnails.delete(id);
      }
    };
    const images=[...strip.querySelectorAll('[data-archive-image]')];
    if(!globalThis.IntersectionObserver){images.slice(0,6).forEach(load);return;}
    this._snapshotObserver=new IntersectionObserver((entries,observer)=>{
      for(const entry of entries)if(entry.isIntersecting){
        observer.unobserve(entry.target);
        load(entry.target.querySelector('[data-archive-image]'));
      }
    },{root:strip,rootMargin:'0px 90px'});
    images.forEach(image=>this._snapshotObserver.observe(image.parentElement));
  }
  _syncCameraStream(show){
    const state=this._hass?.states?.[this._config?.entity],resolution=state?.attributes?.stream_resolution;
    if(!show||resolution!==this._streamResolution){
      this._streamElement?.remove();
      this._streamElement=null;
    }
    if(!show||this._streamElement)return;
    const stream=document.createElement('ha-camera-stream');
    Object.assign(stream,{slot:'camera-stream',hass:this._hass,stateObj:state,controls:true,muted:true});
    // Keep the player connected when a control or readout rebuilds the shadow DOM.
    this._streamElement=stream;
    this._streamResolution=resolution;
    this.append(stream);
  }
  _openCameraSettings(){
    if(this._cameraSettings?.open)return;
    const request=new CustomEvent('soft-home-camera-settings',{
      detail:{entityId:this._config.entity},bubbles:true,composed:true,cancelable:true,
    });
    // The optional full details add-on takes over when it can show this camera.
    if(!this.dispatchEvent(request))return;
    if(typeof globalThis.HTMLDialogElement?.prototype.showModal!=='function')return this._info();
    const dialog=document.createElement('dialog');
    dialog.className='camera-settings-dialog';
    dialog.setAttribute('aria-labelledby','camera-settings-title');
    dialog.innerHTML=`<header><h2 id="camera-settings-title">摄像头设置</h2><button type="button" class="icon-button" aria-label="关闭摄像头设置">×</button></header>
      <label class="camera-resolution">分辨率<select data-control="camera-resolution"></select></label>
      <p role="status" hidden>正在切换分辨率…</p><p class="error" role="alert" hidden></p>
      <button type="button" class="camera-entity-details">查看录像与设备详情</button>`;
    dialog.querySelector('header button').onclick=()=>dialog.close();
    dialog.querySelector('.camera-entity-details').onclick=()=>{dialog.close();this._info();};
    dialog.addEventListener('close',()=>{
      dialog.remove();
      if(this._cameraSettings!==dialog)return;
      this._cameraSettings=null;
      this._interaction=false;
      this._schedule();
    },{once:true});
    this._cameraSettings=dialog;
    this.shadowRoot.append(dialog);
    this._refreshCameraSettings(buildView(this._hass,this._config));
    dialog.showModal();
  }
  _refreshCameraSettings(view){
    const dialog=this._cameraSettings,select=dialog.querySelector('select');
    const resolution=cameraStreamResolution(this._hass,this._config),choices=resolution?.choices||[];
    if(select.options.length!==choices.length||choices.some(([value,label],i)=>select.options[i].value!==value||select.options[i].text!==label)){
      select.replaceChildren(...choices.map(([value,label])=>new Option(label,value)));
    }
    select.value=resolution?.value||'';
    const switching=this._busy.has('camera-resolution');
    select.disabled=!resolution||!view.online||this._config.read_only||switching;
    dialog.querySelector('[role="status"]').hidden=!switching;
    const error=dialog.querySelector('[role="alert"]');
    error.textContent=this._error;
    error.hidden=!this._error;
    this._syncCameraStream(view.online&&!!this.shadowRoot.querySelector('slot[name="camera-stream"]'));
  }
  _updateOrviboLockAccess(){
    const access=this._orviboAccess,hass=this._hass;
    if(!access?.panel)return;
    access.panel.hass={...hass,callWS:async message=>{
      if(message.type==='config/entity_registry/list')return access.entities;
      if(message.type==='config/device_registry/list')return [access.device];
      if(message.type==='call_service'&&(
        this._orviboAccess!==access||this._config.entity!==access.entity||this._config.read_only||
        this._hass.connected===false||!available(this._hass.states?.[access.entity])||
        message.domain!=='orvibo_smart_control'||!ORVIBO_ACCESS_SERVICES.has(message.service)||message.service_data?.device_id!==access.identifier
      ))throw new Error('当前门锁授权操作不可用。');
      return this._hass.callWS(message);
    }};
  }
  _syncOrviboLockAccess(){
    const slot=this.shadowRoot.querySelector('slot[name="orvibo-lock-access"]');
    const deviceId=slot?.dataset.deviceId,entity=this._config?.entity;
    if(this._orviboAccess?.deviceId!==deviceId||this._orviboAccess?.entity!==entity){
      this._orviboAccess?.panel?.remove();
      this._orviboAccess=deviceId?{deviceId,entity}:null;
    }
    const access=this._orviboAccess;
    if(!access||!this.isConnected||access.loading||access.panel||access.error||!slot.closest('details').open)return;
    if(!customElements.get(ORVIBO_PASSWORD_CARD)){
      if(!this._waitingForOrviboCard){
        this._waitingForOrviboCard=true;
        customElements.whenDefined(ORVIBO_PASSWORD_CARD).then(()=>this._syncOrviboLockAccess());
      }
      return;
    }
    this._mountOrviboLockAccess(access);
  }
  async _mountOrviboLockAccess(access){
    access.loading=true;
    try{
      const scope=await this._getOrviboLockScope(access.deviceId,access.entity);
      if(this._orviboAccess!==access||!this.isConnected||this._config.entity!==access.entity||this._config.read_only)return;
      const panel=document.createElement(ORVIBO_PASSWORD_CARD);
      panel.setConfig({device_id:scope.identifier});
      Object.assign(access,scope,{panel});
      panel.slot='orvibo-lock-access';
      this._updateOrviboLockAccess();
      this.append(panel);
    }catch{
      access.error='暂时无法加载当前门锁的欧瑞博授权面板。';
    }finally{
      access.loading=false;
      if(this._orviboAccess===access){this._lastRender='';this._schedule();}
    }
  }
  _control(control){const E=escapeHTML,busy=this._busy.has(control.id),disabled=busy?'disabled':'';
    if(control.kind==='color')return `<label class="select-control"><span>${E(control.label)}</span><input type="color" data-control="${control.id}" value="${control.value}" aria-label="选择灯光颜色" ${disabled}></label>`;
    if(control.kind==='range'){
      const progress=this._rangeProgress(control,control.value);
      return `<div><label class="control-label" for="${control.id}"><span>${E(control.label)}</span><output data-output="${control.id}">${E(control.value)} ${E(control.unit)}</output></label><input id="${control.id}" data-control="${control.id}" class="${control.id==='color_temperature'?'color-temperature':''}" type="range" min="${control.min}" max="${control.max}" step="${control.step}" value="${control.value}" style="--range-progress:${progress}%" aria-label="${E(control.label)}" aria-valuetext="${E(control.value+' '+control.unit)}" ${disabled}></div>`;
    }
    if(control.kind==='stepper')return `<div><div class="control-label">${E(control.label)}</div><div class="button-row stepper"><button data-command="temperature" data-value="${control.value-control.step}" aria-label="降低温度" ${busy||control.value<=control.min?'disabled':''}>−</button><output>${E(control.value)} ${E(control.unit)}</output><button data-command="temperature" data-value="${control.value+control.step}" aria-label="升高温度" ${busy||control.value>=control.max?'disabled':''}>＋</button></div></div>`;
    if(control.kind==='select')return `<label class="select-control"><span>${E(control.label)}</span><select data-control="${control.id}" aria-label="${E(control.label)}" ${disabled}>${!control.options.includes(control.value)?'<option value="" disabled selected>选择</option>':''}${control.options.map(o=>`<option value="${E(o)}" ${o===control.value?'selected':''}>${E(({heat:'制热',cool:'制冷',heat_cool:'自动温控',auto:'自动',off:'关闭',dry:'除湿',fan_only:'送风'})[o]||o)}</option>`).join('')}</select></label>`;
    return `<div class="button-row">${control.buttons.map(b=>`<button data-command="${b.id}" class="${b.id==='stop'?'stop':''}" aria-label="${E(b.label)}" ${this._busy.has(b.id)?'disabled':''}>${E(b.label)}</button>`).join('')}</div>`;
  }
  _rangeProgress({min,max},value){
    return max>min?Math.min(100,Math.max(0,(value-min)/(max-min)*100)):0;
  }
  _washerMarkup(v,w,art,extras){
    const E=escapeHTML,c=this._config,icon=name=>`<ha-icon icon="${name}" aria-hidden="true"></ha-icon>`;
    const detail=this._detailLayout;
    const tile=field=>`<button class="washer-setting" data-info="${E(field.entity)}" aria-label="${E(field.name+'：'+field.text+(field.unit?' '+field.unit:'')+'，查看详情')}">${icon(field.icon)}<span><span class="washer-label">${E(field.name)}</span><strong>${E(field.text)}${field.unit?` <small>${E(field.unit)}</small>`:''}</strong></span><span class="washer-chevron" aria-hidden="true">›</span></button>`;
    const program=w.fields.program,quick=w.groups('quick'),safety=w.groups('safety').filter(f=>!['error','overheat'].includes(f.key));
    const settings=[...w.groups('settings'),...w.groups('safety').filter(f=>['error','overheat'].includes(f.key)),...w.groups('usage').filter(f=>['wash_time','spin_time'].includes(f.key))];
    const usage=c.show_stats?(c.metrics?v.metrics:[...w.groups('usage').filter(f=>['water_usage','energy'].includes(f.key)),...(v.power?[v.power]:[])]):[];
    const opened=this.shadowRoot.querySelector('details[data-washer-settings]')?.open;
    const remaining=w.hasRemaining?v.primary.text:'—',unit=v.primary.unit==='min'?'分钟':v.primary.unit;
    const progress=w.progress===null?null:Math.round(w.progress*100);
    const quickMarkup=quick.length?`<section class="washer-quick" style="--washer-columns:${quick.length}" aria-label="常用洗涤参数">${quick.map(tile).join('')}</section>`:'';
    const safetyMarkup=safety.length?`<section class="washer-safety" aria-label="安全状态">${safety.map(field=>`<button class="${field.warning?'warning':''}" data-info="${E(field.entity)}">${icon(field.icon)}<span>${E(field.name)} · ${E(field.text)}</span></button>`).join('')}</section>`:'';
    const usageMarkup=usage.length?`<section class="washer-usage" aria-label="用量与概览"><span class="washer-label">${c.metrics?'设备概览':v.power?'用量与功率':'本次用量'}</span><div class="metric-grid" style="--metrics:${usage.length}">${usage.map(m=>`<div class="metric"><span class="metric-label">${E(m.name)}</span><span class="metric-value">${E(v.online?m.text:'—')} <span class="metric-unit">${E(v.online?m.unit:'')}</span></span></div>`).join('')}</div></section>`:'';
    const phase=detail||w.phase!==w.status?w.phase:'';
    const programMarkup=program?`<button class="washer-program" data-info="${E(program.entity)}"><span><span class="washer-label">当前程序</span><strong>${E(program.valid?program.text:'程序未知')}</strong></span><span class="washer-chevron" aria-hidden="true">›</span></button>`:'';
    const artClasses=`hero ${!v.online?'offline':v.off?'inactive':''}`;
    const picture=art.replace('viewBox="0 0 320 210"','viewBox="65 0 195 210"');
    const illustration=detail?`<div class="${artClasses}" aria-hidden="true">${picture}</div>`:
      `<button class="${artClasses}" data-info aria-label="查看${E(v.name)}详情">${picture}</button>`;
    return `<ha-card class="washer-card ${detail?'':'dashboard-card'}" style="--accent:var(--soft-${v.accent});--washer-action:${v.accent==='warm'?'#966022':'#286fc4'}" aria-label="${E(v.name)}">
      <header class="header"><div class="identity"><button class="name" data-info>${E(v.name)}</button><div class="room" title="${E(v.room)}">${E(v.room)}</div></div><span class="status ${!v.online||v.off||/待机|暂停/.test(w.status)?'neutral':''}">${E(w.status)}</span>${this._detailsButton('查看'+v.name+'详情')}</header>
      ${w.alerts.length?`<div class="washer-alert" role="alert">${icon('mdi:alert-circle-outline')}<span>${E(w.alerts.map(f=>f.name+' · '+f.text).join('，'))}</span></div>`:''}
      <section class="washer-overview" aria-label="洗涤概况">
        <div class="washer-hero-row"><div class="washer-countdown">${programMarkup}<span class="washer-label">${E(c.primary_label||'剩余时间')}</span><div class="washer-time ${remaining.length>5?'long':''}">${E(remaining)}${w.hasRemaining&&v.primary.number!==null?`<span>${E(unit)}</span>`:''}</div></div>${illustration}</div>
        ${phase||progress!==null?`<div class="washer-progress-label"><span>${phase?icon('mdi:progress-clock')+E(phase):'洗涤进度'}</span><span>${progress===null?'':`${progress}%`}</span></div>`:''}
        ${progress!==null?`<div class="washer-progress" role="progressbar" aria-label="洗涤进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div>`:''}
      </section>
      ${c.compact?'':quickMarkup}
      ${w.controls.length?`<div class="washer-actions">${w.controls.map(control=>`<button class="${control.key==='start'?'washer-start':''}" ${control.key==='main-power'?'data-command="power"':`data-washer="${control.key}"`} ${control.disabled||this._busy.has(control.key==='main-power'?'power':'washer-'+control.key)?'disabled':''}>${icon(control.icon)}${E(control.label)}</button>`).join('')}</div>`:''}
      ${extras?`<div class="extra washer-extras">${extras}</div>`:''}
      ${v.caps.controls.length?`<div class="controls">${v.caps.controls.map(control=>this._control(control)).join('')}</div>`:''}
      ${this._busy.size?'<div class="busy" role="status">正在发送操作…</div>':''}
      ${c.compact?'':safetyMarkup}
      ${settings.length||c.compact&&(quick.length||safety.length||usage.length)?`<details class="washer-details" data-washer-settings ${opened?'open':''}><summary><span>${icon('mdi:tune-variant')}${c.compact?'参数与更多设置':'更多设置与状态'}</span><span class="washer-chevron" aria-hidden="true">⌄</span></summary>${c.compact?quickMarkup+safetyMarkup:''}<div class="washer-setting-grid">${settings.map(tile).join('')}</div>${c.compact?usageMarkup:''}</details>`:''}
      ${c.compact?'':usageMarkup}
      ${this._error?`<div class="error" role="alert">${E(this._error)}</div>`:''}
    </ha-card>`;
  }
  _genericMarkup(v,art,extras){
    const c=this._config,E=escapeHTML,detail=this._detailLayout;
    const {domain,controls}=v.caps;
    const primaryControl={climate:'temperature',water_heater:'temperature',media_player:'volume',fan:'percentage',light:'brightness',cover:'position',number:'number',input_number:'number'}[domain];
    const customPrimary=c.primary_entity||c.primary_attribute;
    const featured=customPrimary?null:controls.find(control=>control.id===primaryControl);
    const hasReading=v.primary.number!==null||customPrimary&&!['—','ON','OFF'].includes(v.primary.text);
    const showPrimary=hasReading&&!featured;
    const title=domain==='media_player'&&v.online?this._hass.states[c.entity]?.attributes?.media_title:'';
    const action=v.online&&!c.read_only&&v.summary!==v.status?v.summary:'';
    const hasPrimary=featured||showPrimary||title;
    const modeShowsStatus=domain==='climate'&&controls.some(control=>control.id==='mode'&&control.options.includes(control.value));
    const headerStatus=!detail&&hasPrimary&&(modeShowsStatus?action:v.status);
    const bodyStatus=detail&&hasPrimary?[modeShowsStatus?'':v.status,action].filter(Boolean).join(' · '):headerStatus===action?'':action;
    const controlMarkup=controls.filter(control=>control!==featured).map(control=>this._control(control)).join('');
    const showSecondary=v.secondary?.valid&&v.online;
    const metrics=v.metrics.filter(metric=>c.metrics||(
      !(['设备状态','运行状态'].includes(metric.name)&&(metric.text===v.status||metric.text===action))&&
      !(showPrimary&&metric.name===v.primary.label&&metric.text===v.primary.text&&metric.unit===v.primary.unit)&&
      !(title&&metric.name==='正在播放')&&
      !(showSecondary&&metric.name==='辅助读数')&&
      !(v.power&&metric.name==='当前功率')&&
      !controls.some(control=>control.label===metric.name)
    ));
    const primary=showPrimary?`<span class="generic-kicker">${E(v.primary.label)}</span><strong class="generic-value ${v.primary.number===null?'textual':''}">${E(v.primary.text)}<small>${E(v.primary.unit)}</small></strong>`:'';
    const artwork=detail?`<div class="hero ${!v.online?'offline':v.off?'inactive':''}" aria-hidden="true">${art}</div>`:
      `<button class="hero ${!v.online?'offline':v.off?'inactive':''}" data-info aria-label="查看${E(v.name)}详情">${art}</button>`;
    const ratio=v.primary.ratio===null?null:Math.round(v.primary.ratio*100);
    return `<ha-card class="generic-card ${E(c.device)}-card ${detail?'':'dashboard-card'}" style="--accent:var(--soft-${v.accent})" aria-label="${E(v.name)}">
      <header class="header"><div class="identity"><button class="name" data-info>${E(v.name)}</button><div class="room" title="${E(v.room)}">${E(v.room)}</div></div>
      ${headerStatus?`<span class="status ${!v.online||v.off?'neutral':''}" title="${E(headerStatus)}">${E(headerStatus)}</span>`:''}${v.caps.power?this._powerButton(v):''}${this._detailsButton()}</header>
      <section class="generic-overview"><div>
        ${title?`<strong class="generic-value textual">${E(title)}</strong>`:''}
        ${primary}
        ${featured?`<div class="card-main-control">${this._control(featured)}</div>`:''}
        ${!hasPrimary?`<strong class="generic-value textual">${E(v.status)}</strong>`:''}
        ${bodyStatus?`<span class="generic-state">${E(bodyStatus)}</span>`:''}
      </div>${artwork}</section>
      ${c.progress_entity&&ratio!==null?`<div class="generic-progress" role="progressbar" aria-label="运行进度" aria-valuenow="${ratio}" aria-valuemin="0" aria-valuemax="100"><div class="control-label"><span>运行进度</span><output>${ratio}%</output></div><div class="generic-progress-track"><span style="width:${ratio}%"></span></div></div>`:''}
      ${controlMarkup||extras?`<section class="panel">${controlMarkup?`<div class="controls">${controlMarkup}</div>`:''}${extras?`<div class="extra">${extras}</div>`:''}</section>`:''}
      ${showSecondary?`<p class="generic-reading"><span>${E(v.secondary.name)}</span><strong>${E(v.secondary.text+' '+v.secondary.unit)}</strong></p>`:''}
      ${v.power?`<p class="generic-reading"><span>当前功率</span><strong>${E(v.power.text+' '+v.power.unit)}</strong></p>`:''}
      ${c.show_stats&&metrics.length?`<section class="stats metric-summary" aria-label="设备读数"><div class="metric-grid" style="--metrics:${metrics.length}">${metrics.map(m=>`<div class="metric"><span class="metric-label" title="${E(m.name)}">${E(m.name)}</span><span class="metric-value">${E(m.text)} <span class="metric-unit">${E(m.unit)}</span></span></div>`).join('')}</div></section>`:''}
      ${this._busy.size?'<div class="busy" role="status">正在发送操作…</div>':''}
      ${this._error?`<div class="error" role="alert">${E(this._error)}</div>`:''}</ha-card>`;
  }
  _render(){if(!this._hass||!this._config||this._interaction||this._snapshotDialog?.open)return;const c=this._config,E=escapeHTML;
    this.toggleAttribute('compact',c.compact===true);
    if(!c.entity){
      this.toggleAttribute('dark',c.theme==='dark'||c.theme==='auto'&&!!this._hass.themes?.darkMode);
      this.shadowRoot.innerHTML=`<style>${CARD_CSS}</style><ha-card><p class="main-title">${E(c.name||DEVICES[c.device][0])}</p><div class="hero">${ART[c.device].replace(/(<text\b[^>]*data-readout="\d+"[^>]*>)[\s\S]*?(<\/text>)/g,'$1—$2')}</div><p role="status">请在编辑器中选择具体设备和主实体。</p></ha-card>`;
      this._lastRender='';return;
    }
    const v=buildView(this._hass,c);
    if(this._cameraSettings?.open){this._refreshCameraSettings(v);return;}
    if(c.device==='door_lock'&&c.features?.event&&v.online){
      const event=this._hass.states?.[c.features.event];
      if(doorEventLabel(event))this._lastDoorEvent=event;
      if(!this._history&&this._hass.callApi)this._loadHistory();
    }
    const dark=c.theme==='dark'||(c.theme==='auto'&&!!this._hass.themes?.darkMode);this.toggleAttribute('dark',dark);
    const w=c.device==='washing_machine'?washerView(this._hass,c,v):null;
    const orviboDeviceId=!c.read_only&&!c.features?.temporary_code&&!c.features?.authorizations?orviboLockDevice(this._hass,c,v,'list_temp_passwords'):'';
    this._syncSnapshotArchive(c,v);
    const archive=this._snapshotArchive;
    const onvif=onvifPtzTarget(this._hass,c),orviboPtz=orviboPtzTarget(this._hass,c),resolution=cameraStreamResolution(this._hass,c);
    const renderKey=JSON.stringify([v,w,c,Object.values(c.features||{}).map(id=>this._hass.states?.[id]),this._hass.states?.[c.entity],onvif,this._hass.states?.[onvif]?.state,orviboPtz,resolution,orviboDeviceId,archive?.key,archive?.loading,archive?.items,archive?.error,this._history,this._historyOpen,this._live,this._ptzLocked,[...this._busy],this._error,dark]);if(renderKey===this._lastRender)return;this._lastRender=renderKey;
    const focused=this.shadowRoot.activeElement;
    const focusKind=focused?.hasAttribute('data-control')?'control':'command',focusKey=focused?.dataset?.[focusKind];
    const focusIndex=focusKey?[...this.shadowRoot.querySelectorAll(`[data-${focusKind}]`)].filter(el=>el.dataset[focusKind]===focusKey).indexOf(focused):-1;
    const transientFocus=['data-live','data-history','data-history-refresh','data-device-info','data-snapshot','data-snapshot-refresh'].find(attribute=>focused?.hasAttribute(attribute));
    const washerFocus=transientFocus?null:focused?.hasAttribute('data-washer')?['data-washer',focused.dataset.washer]:focused?.hasAttribute('data-info')?['data-info',focused.dataset.info]:focused?.matches('summary')?['summary',null]:null;
    const art=ART[c.device].replace(/<text\b[^>]*data-readout="\d+"[^>]*>[\s\S]*?<\/text>/g,'');
    const actionButtons=(c.actions||[]).map((a,i)=>`<button data-action="${i}" ${this._busy.has('action-'+i)||a.action!=='more-info'&&(!v.online||c.read_only)?'disabled':''}>${E(a.label)}</button>`).join('');
    const auxButtons=v.auxiliary.map((a,i)=>`<button data-aux="${i}" class="${a.on?'active':''}" title="${E(a.state)}" ${a.disabled||this._busy.has('aux-'+i)?'disabled':''}>${E(a.name)}</button>`).join('');
    const deviceMarkup=!w?deviceLayout(this,v,art,auxButtons+actionButtons,orviboDeviceId):'';
    const openedSections=new Set([...this.shadowRoot.querySelectorAll('details[data-device-section][open]')].map(el=>el.dataset.deviceSection));
    const featureFocus=focused?.hasAttribute('data-feature')?focused.dataset.feature:null;
    const historyScrollTop=this.shadowRoot.querySelector('.history-list')?.scrollTop;
    const snapshotScrollLeft=this.shadowRoot.querySelector('.snapshot-strip')?.scrollLeft;
    const snapshotFocus=focused?.dataset.archiveSnapshot;
    this.shadowRoot.innerHTML=w?`<style>${CARD_CSS}${WASHER_CSS}</style>${this._washerMarkup(v,w,art,auxButtons+actionButtons)}`:
      deviceMarkup?`<style>${CARD_CSS}${DEVICE_CSS}</style>${deviceMarkup}`:
      `<style>${CARD_CSS}</style>${this._genericMarkup(v,art,auxButtons+actionButtons)}`;
    if(c.compact){const style=document.createElement('style');style.textContent=COMPACT_CSS;this.shadowRoot.append(style);}
    const motion=deviceMotion(this._hass,c,v,w);
    if(motion!==this._motion){this._motion=motion;this._motionSince=performance.now();}
    this.shadowRoot.querySelector('ha-card').dataset.motion=motion;
    // Restore the phase after readout updates; no timers or animation frame loop.
    if(motion)for(const animation of this.shadowRoot.getAnimations())animation.currentTime=performance.now()-this._motionSince;
    if(!v.online||c.read_only){
      const notice=document.createElement('div');notice.className='availability-note'+(!v.online?' unavailable':'');notice.setAttribute('role','status');
      notice.innerHTML=`<ha-icon icon="mdi:${!v.online?'cloud-off-outline':'eye-outline'}" aria-hidden="true"></ha-icon><span>${!v.online?'暂时无法读取设备状态':'只读模式 · 仅查看设备状态'}</span>`;
      this.shadowRoot.querySelector('ha-card .header')?.after(notice);
    }
    if(focusKey){const targets=[...this.shadowRoot.querySelectorAll(`[data-${focusKind}]`)].filter(el=>el.dataset[focusKind]===focusKey),target=targets[focusIndex];if(target&&!target.disabled)target.focus({preventScroll:true});}
    if(transientFocus)this.shadowRoot.querySelector(`[${transientFocus}]`)?.focus({preventScroll:true});
    if(w&&washerFocus){const [attribute,value]=washerFocus;const target=attribute==='summary'?this.shadowRoot.querySelector('summary'):[...this.shadowRoot.querySelectorAll(`[${attribute}]`)].find(el=>el.getAttribute(attribute)===value&&!el.disabled);target?.focus({preventScroll:true});}
    for(const el of this.shadowRoot.querySelectorAll('details[data-device-section]'))if(openedSections.has(el.dataset.deviceSection))el.open=true;
    if(deviceMarkup&&washerFocus){const [attribute,value]=washerFocus;const target=attribute==='summary'?this.shadowRoot.querySelector(`details[data-device-section="${focused?.parentElement?.dataset.deviceSection}"] summary`):[...this.shadowRoot.querySelectorAll('[data-info]')].find(el=>el.dataset.info===value);target?.focus({preventScroll:true});}
    if(featureFocus)[...this.shadowRoot.querySelectorAll('[data-feature]')].find(el=>el.dataset.feature===featureFocus&&!el.disabled)?.focus({preventScroll:true});
    const historyList=this.shadowRoot.querySelector('.history-list');
    if(historyScrollTop&&historyList)historyList.scrollTop=historyScrollTop;
    const snapshotStrip=this.shadowRoot.querySelector('.snapshot-strip');
    if(snapshotScrollLeft&&snapshotStrip)snapshotStrip.scrollLeft=snapshotScrollLeft;
    if(snapshotFocus)[...snapshotStrip?.querySelectorAll('[data-archive-snapshot]')||[]].find(el=>el.dataset.archiveSnapshot===snapshotFocus)?.focus({preventScroll:true});
    this._observeSnapshotThumbnails(snapshotStrip);
    this._syncCameraStream(this.shadowRoot.querySelector('slot[name="camera-stream"]')!==null);
    this._syncOrviboLockAccess();
  }
  _input(event){const input=event.target,id=input.dataset.control;if(!id||input.type!=='range')return;this._interaction=true;
    const control=buildView(this._hass,this._config).caps.controls.find(x=>x.id===id);const output=this.shadowRoot.querySelector(`[data-output="${id}"]`);
    if(output&&control)output.textContent=`${input.value} ${control.unit}`;
    if(control)input.style.setProperty('--range-progress',this._rangeProgress(control,input.valueAsNumber)+'%');
    input.setAttribute('aria-valuetext',`${input.value} ${control?.unit||''}`);
  }
  _change(event){const input=event.target,id=input.dataset.control;if(!id)return;this._interaction=false;
    this._execute(id,()=>id==='camera-resolution'?deviceCommand(this._hass,this._config,id,input.value):commandFor(this._hass,this._config,id,input.value));}
  _click(event){const button=event.target.closest('button');if(!button||button.disabled)return;
    if(button.hasAttribute('data-history')){this._historyOpen=!this._historyOpen;if(this._historyOpen&&!this._history)this._loadHistory();this._lastRender='';this._schedule();return;}
    if(button.hasAttribute('data-history-refresh')){this._historyOpen=true;this._loadHistory();return;}
    if(button.hasAttribute('data-live')){if(!customElements.get('ha-camera-stream'))return this._info();this._live=!this._live;this._lastRender='';this._schedule();return;}
    if(button.hasAttribute('data-snapshot')||button.hasAttribute('data-archive-snapshot'))return this._showSnapshot(button);
    if(button.hasAttribute('data-snapshot-refresh')){if(this._snapshotArchive&&!this._snapshotArchive.loading)this._loadSnapshotArchive(this._snapshotArchive);return;}
    if(button.hasAttribute('data-device-info')&&!this._detailLayout&&cameraStreamResolution(this._hass,this._config))return this._openCameraSettings();
    if(button.hasAttribute('data-info'))return this._info(button.dataset.info||undefined);
    if(button.dataset.washer)return this._execute('washer-'+button.dataset.washer,()=>washerCommand(this._hass,this._config,button.dataset.washer));
    if(button.dataset.feature){
      const key=button.dataset.feature;
      const busyKey=this._config.device==='camera'&&key.startsWith('ptz_')?'camera-ptz':'feature-'+key;
      return this._execute(busyKey,()=>deviceCommand(this._hass,this._config,key));
    }
    const {command,value,aux,action}=button.dataset;
    if(command)this._execute(command,()=>commandFor(this._hass,this._config,command,value));
    if(aux!==undefined)this._execute('aux-'+aux,()=>auxiliaryCommand(this._hass,this._config,Number(aux)));
    if(action!==undefined)this._execute('action-'+action,()=>actionCommand(this._hass,this._config,Number(action)));
  }
  async _loadHistory(){
    const entity=this._config.features?.event;if(!entity||this._history?.loading)return;
    const request={entity,loading:true,items:this._history?.items||[]};this._history=request;this._lastRender='';this._schedule();
    try{
      if(!this._hass.callApi)throw new Error('当前会话不支持历史查询，请在 HA 详情中查看。');
      const end=new Date(),start=new Date(end.getTime()-7*86400000);
      const response=await this._hass.callApi('GET',`history/period/${encodeURIComponent(start.toISOString())}?filter_entity_id=${encodeURIComponent(entity)}&end_time=${encodeURIComponent(end.toISOString())}`);
      request.items=(Array.isArray(response?.[0])?response[0]:[]).filter(item=>{
        const time=Date.parse(item?.last_changed||item?.last_updated);
        return time>=start&&doorEventLabel(item);
      }).slice(-20).reverse();
    }catch(error){request.error=error?.message||'暂时无法读取记录，请在 HA 详情中查看。';}
    finally{request.loading=false;if(this._history===request){this._lastRender='';this._schedule();}}
  }
  async _execute(key,makeCommand){
    const isPtz=key==='camera-ptz';
    if(isPtz?this._ptzLocked:this._busy.has(key))return;
    try{let command=makeCommand();if(command.moreInfo)return this._info(command.moreInfo);
      if(command.confirmation){if(!window.confirm(typeof command.confirmation==='string'?command.confirmation:'执行此操作？'))return;command=makeCommand();}
      if(isPtz){
        this._ptzCoolingDown=true;
        setTimeout(()=>{this._ptzCoolingDown=false;this._schedule();},CAMERA_PTZ_DEBOUNCE_MS);
      }
      this._error='';this._busy.add(key);this._schedule();
      await this._hass.callService(command.domain,command.service,command.data,command.target);
    }catch(error){this._error=error?.message||String(error)||'操作失败，请检查设备连接。';}
    finally{this._busy.delete(key);this._lastRender='';this._schedule();}
  }
}
