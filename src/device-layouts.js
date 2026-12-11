import { escapeHTML, readMetric, number, DOMAIN } from './model.js';
import { cameraStreamResolution, deviceView, devicePicture, doorEventLabel, doorLockBattery, LIGHT_DEVICES, COVER_DEVICES } from './devices.js';

export function deviceLayout(card,v,art,extras,orviboDeviceId){
  const c=card._config,hass=card._hass,E=escapeHTML,d=deviceView(hass,c,v),f=d.fields;
  if(!['air_conditioner','refrigerator','temperature_humidity','door_lock','vacuum','camera',...LIGHT_DEVICES,...COVER_DEVICES].includes(c.device))return '';
  const detail=card._detailLayout;
  const icon=name=>`<ha-icon icon="mdi:${name}" aria-hidden="true"></ha-icon>`;
  const chevron=icon('chevron-down');
  const main=hass.states?.[c.entity],attrs=main?.attributes||{};
  const statusText=v.online&&['refrigerator','temperature_humidity'].includes(c.device)?'在线':v.status;
  const status=`<span class="status ${!v.online||v.off?'neutral':''}">${E(statusText)}</span>`;
  const hero=(className='')=>{
    const classes=`hero device-art ${className} ${!v.online?'offline':v.off?'inactive':''}`;
    const picture=['refrigerator','door_lock'].includes(c.device)?art.replace('viewBox="0 0 320 210"','viewBox="75 0 170 210"'):art;
    return detail?`<div class="${classes}" aria-hidden="true">${picture}</div>`:`<button class="${classes}" data-info aria-label="查看${E(v.name)}详情">${picture}</button>`;
  };
  const value=(metric,cls='')=>{const toggle=['ON','OFF'].includes(metric?.text);return `<strong class="device-value ${cls} ${toggle?'textual':''}">${E(toggle?v.status:metric?.text||'—')}<small>${E(metric?.unit||'')}</small></strong>`;};
  const controls=list=>list.map(control=>card._control(control)).join('');
  const tile=field=>{
    const direct=['switch','input_boolean','button','input_button','script'].includes(DOMAIN(field.entity));
    const inspect=!direct||c.read_only,toggle=['switch','input_boolean'].includes(DOMAIN(field.entity));
    return `<button class="feature-tile ${field.on?'active':''} ${field.warning?'warning':''}" ${inspect?`data-info="${E(field.entity)}"`:`data-feature="${field.key}"`} ${!inspect&&(field.disabled||card._busy.has('feature-'+field.key))?'disabled':''} aria-label="${E(field.name+'：'+field.text+' '+field.unit)}">${icon(field.icon.replace('mdi:',''))}<span><span class="feature-name">${E(field.name)}</span><strong>${E(field.text)} <small>${E(field.unit)}</small></strong></span><span class="tile-trailing" aria-hidden="true">${toggle?icon(field.on?'toggle-switch':'toggle-switch-off-outline'):'›'}</span></button>`;
  };
  const tiles=fields=>fields.length?`<div class="feature-grid">${fields.map(tile).join('')}</div>`:'';
  const section=(key,label,fields)=>fields.length?`<details class="device-details" data-device-section="${key}"><summary><span>${icon(key==='rooms'?'home-outline':'tune-variant')}${E(label)}</span>${chevron}</summary>${tiles(fields)}</details>`:'';
  const more=(key,label,content)=>content?`<details class="device-details compact-details" data-device-section="${key}"><summary><span>${icon('tune-variant')}${E(label)}</span>${chevron}</summary><div class="detail-content">${content}</div></details>`:'';
  const metric=(entity,attribute,name,unit)=>{
    const m=readMetric(hass,{entity,attribute,name,unit});return v.online?m:{...m,text:'—',unit:'',valid:false};
  };
  const reading=(m,label,ico)=>{
    const content=`${icon(ico)}<span>${E(label)}<strong>${E(m.text)} <small>${E(m.unit)}</small></strong></span>`;
    return detail&&m.entity===c.entity?`<div class="mini-reading">${content}</div>`:`<button class="mini-reading" data-info="${E(m.entity)}">${content}</button>`;
  };
  const tempUnit=hass.config?.unit_system?.temperature||'°C';
  const isLock=c.device==='door_lock',isCamera=c.device==='camera';
  const battery=isLock?doorLockBattery(hass,c,v.online):f.battery||(attrs.battery_level!=null?metric(c.entity,'battery_level','电池电量','%'):null);
  const customReadout=attribute=>v.primary.number!==null&&(
    c.primary_entity&&c.primary_entity!==c.entity||c.primary_attribute&&c.primary_attribute!==attribute
  )?`<span class="device-note">${E(v.primary.label)} <strong>${E(v.primary.text+' '+v.primary.unit)}</strong></span>`:'';
  let body='';
  if(c.device==='air_conditioner'){
    const mode=v.caps.controls.find(x=>x.id==='mode');
    const temperature=v.caps.controls.find(x=>x.id==='temperature');
    const indoor=f.indoor_temperature||(attrs.current_temperature!=null?metric(c.entity,'current_temperature','室内温度',tempUnit):null);
    const humidity=f.humidity||(attrs.current_humidity!=null?metric(c.entity,'current_humidity','相对湿度','%'):null);
    const modes=mode?`<div class="mode-chips" role="group" aria-label="运行模式">${mode.options.map(option=>`<button data-command="mode" data-value="${E(option)}" aria-pressed="${option===mode.value}" ${card._busy.has('mode')?'disabled':''}>${icon(({cool:'snowflake',heat:'white-balance-sunny',auto:'autorenew',heat_cool:'autorenew',dry:'water-outline',fan_only:'weather-windy',off:'power'})[option]||'tune-variant')}<span>${E(({cool:'制冷',heat:'制热',auto:'自动',heat_cool:'自动',dry:'除湿',fan_only:'送风',off:'关闭'})[option]||option)}</span></button>`).join('')}</div>`:'';
    const otherControls=controls(v.caps.controls.filter(x=>!['temperature','mode'].includes(x.id)));
    const settings=tiles(d.groups('actions'))+section('settings','舒适与清洁',d.groups('settings'))+section('timers','定时设置',d.groups('timers'));
    const readings=[[indoor,'thermometer'],[humidity,'water-outline'],[f.outdoor_temperature,'thermometer']]
      .filter(([metric])=>metric).map(([metric,icon])=>reading(metric,metric.name,icon)).join('');
    const environment=readings?`<div class="environment-readings">${readings}</div>`:'';
    const overview=`<section class="device-overview climate-overview"><div class="climate-target">
      ${temperature?card._control(temperature)+customReadout('temperature'):`<span class="device-kicker">${E(v.primary.label)}</span>${value(v.primary)}`}
      ${v.online&&!c.read_only&&v.summary!==v.status?`<span class="device-note">${E(v.summary)}</span>`:''}</div>${hero()}</section>`;
    body=detail?`${overview}${environment}
      <section class="climate-options">${modes}${otherControls}<slot name="more-info-extras"></slot></section>
      ${more('climate-advanced','更多设备功能',settings)}`:
      `${overview}${environment}
      ${c.compact?'':`<section class="control-surface climate-controls">${modes}${otherControls}</section>`}
      ${c.compact?more('climate-settings','模式与更多设置',modes+otherControls+settings):settings}`;
  }else if(c.device==='refrigerator'){
    const zones=[f.fridge_temperature||{...v.primary,entity:c.primary_entity||c.entity,name:'冷藏室'},f.freezer_temperature||(v.secondary?{...v.secondary,name:'冷冻室'}:null),f.variable_temperature].filter(Boolean);
    body=`<section class="fridge-overview">${hero()}<div class="temperature-zones">${zones.map((m,i)=>`<button class="temperature-zone" data-info="${E(m.entity)}"><span>${icon(i===1?'snowflake':'thermometer')}${E(m.name)}</span>${value(v.online?m:{text:'—'})}</button>`).join('')}</div></section>
      ${d.groups('settings').length?(c.compact?section('fridge-settings','温区与保鲜设置',d.groups('settings')):`<div class="section-caption">温区与保鲜设置</div>${tiles(d.groups('settings'))}`):''}`;
  }else if(c.device==='temperature_humidity'){
    const temperature={...v.primary,entity:c.primary_entity||c.entity};
    body=`<section class="sensor-overview">
      <div class="sensor-readings"><button class="sensor-reading" data-info="${E(temperature.entity)}"><span class="device-kicker">${icon('thermometer')}温度</span>${value(temperature)}</button>${v.secondary?`<button class="sensor-reading" data-info="${E(v.secondary.entity)}"><span class="device-kicker">${icon('water-outline')}相对湿度</span>${value(v.online?v.secondary:{text:'—'})}</button>`:''}</div>
      ${hero('sensor-art')}</section>
      ${battery||!detail?`<div class="sensor-footer">${battery?`<span>${icon('battery-outline')}${E(battery.text+' '+battery.unit)}</span>`:''}${detail?'':`<button data-info>查看历史 ${icon('chart-line')}</button>`}</div>`:''}`;
  }else if(LIGHT_DEVICES.includes(c.device)){
    const kelvin=v.caps.controls.find(x=>x.id==='color_temperature'),brightness=v.caps.controls.find(x=>x.id==='brightness');
    const brightnessPresets=brightness?`<div class="preset-row brightness-presets" aria-label="快捷亮度">${[25,50,75,100].map(n=>`<button data-command="brightness" data-value="${n}" aria-pressed="${brightness.value===n}" ${card._busy.has('brightness')?'disabled':''}>${n}%</button>`).join('')}</div>`:'';
    const temperaturePresets=kelvin?`<div class="temperature-presets" aria-label="快捷色温">${[kelvin.min,Math.max(kelvin.min,Math.min(kelvin.max,4000)),kelvin.max].filter((n,i,a)=>a.indexOf(n)===i).map((n,i)=>`<button data-command="color_temperature" data-value="${n}" aria-pressed="${Math.abs(kelvin.value-n)<50}" ${card._busy.has('color_temperature')?'disabled':''}><i style="--swatch:${['#f4be85','#efe6ce','#c6dff4'][i]}"></i><span>${['暖光','自然光','冷光'][i]}</span><small>${n} K</small></button>`).join('')}</div>`:'';
    const colors=controls(v.caps.controls.filter(x=>x.id!=='brightness'));
    const overview=`<section class="device-overview light-overview">${hero()}
      <div class="light-level">${brightness?card._control(brightness)+(!c.compact?brightnessPresets:'')+customReadout('brightness'):v.primary.number!==null?`<span class="device-kicker">${E(v.primary.label)}</span>${value(v.primary)}`:''}</div></section>`;
    body=overview+(c.compact?more('light-settings','快捷亮度与灯光设置',brightnessPresets+colors+temperaturePresets):
      `<section class="control-surface light-controls">${colors}${temperaturePresets}</section>`);
  }else if(COVER_DEVICES.includes(c.device)){
    const position=v.caps.controls.find(x=>x.id==='position');
    const openPresets=position&&!c.compact?`<div class="preset-row" aria-label="快捷位置">${[0,25,75,100].map(n=>`<button data-command="position" data-value="${n}" aria-pressed="${position.value===n}" ${card._busy.has('position')?'disabled':''}>${n}%</button>`).join('')}</div>`:'';
    body=`<section class="cover-overview">${hero()}
      <div class="position-control">${position?card._control(position)+openPresets+customReadout('current_position'):v.primary.number!==null?`<span class="device-kicker">${E(v.primary.label)}</span>${value(v.primary)}`:''}</div></section>
      <section class="control-surface cover-controls">${controls(v.caps.controls.filter(x=>x.kind==='buttons'))}</section>`;
  }else if(c.device==='vacuum'){
    const progress=f.progress||(c.progress_entity?metric(c.progress_entity,undefined,'清洁进度','%'):null),ratio=progress?.valid?number(progress.text):null;
    const readings=[f.cleaning_time,f.cleaned_area,f.current_room].filter(Boolean);
    const primaryControls=v.caps.controls.filter(x=>x.kind==='buttons').map(x=>({...x,buttons:x.buttons.filter(b=>['start','pause','return_home'].includes(b.id))})).filter(x=>x.buttons.length);
    const advancedControls=v.caps.controls.map(x=>x.kind==='buttons'?{...x,buttons:x.buttons.filter(b=>!['start','pause','return_home'].includes(b.id))}:x).filter(x=>x.kind!=='buttons'||x.buttons.length);
    const settings=tiles(d.groups('actions'))+section('station','基站与任务状态',d.groups('station'))+section('settings','更多清洁设置',d.groups('settings').filter(x=>!['cleaning_mode','suction','wetness'].includes(x.key)))+section('rooms','分房间清洁',d.groups('rooms'));
    const quickSettings=tiles(d.groups('settings').filter(x=>['cleaning_mode','suction','wetness'].includes(x.key)));
    const progressMarkup=ratio!==null?`<div class="cleaning-progress"><div class="control-label"><span>清洁进度</span><output>${E(progress.text)}%</output></div><div class="device-progress" role="progressbar" aria-label="清洁进度" aria-valuenow="${Math.max(0,Math.min(100,ratio))}" aria-valuemin="0" aria-valuemax="100"><span style="width:${Math.max(0,Math.min(100,ratio))}%"></span></div></div>`:'';
    body=`<section class="device-overview vacuum-overview"><div><strong class="device-state">${E(v.status)}</strong>${battery?`<span class="device-note">${icon('battery-outline')}${E(battery.text+' '+battery.unit)}</span>`:''}${progressMarkup}</div>${hero()}</section>
      ${readings.length?`<div class="environment-readings">${readings.map(m=>reading(m,m.name,m.key==='current_room'?'home-outline':m.key==='cleaned_area'?'ruler-square':'timer-outline')).join('')}</div>`:''}
      <section class="control-surface vacuum-controls">${controls(c.compact?primaryControls:v.caps.controls)}${c.compact?'':quickSettings}</section>
      ${c.compact?more('vacuum-settings','清洁与基站设置',controls(advancedControls)+quickSettings+settings):settings}`;
  }else if(c.device==='door_lock'){
    const locked=v.online&&['locked','已上锁'].includes(main?.state);
    const unsafe=v.online&&(['unlocked','jammed','未上锁'].includes(main?.state)||f.tamper?.warning||f.door?.warning);
    const tone=unsafe?'warning':locked?'secure':'';
    const event=f.event,picture=v.online&&f.snapshot?devicePicture(hass,f.snapshot.entity):'';
    const archive=card._snapshotArchive,snapshots=archive?.items||[];
    const snapshotStrip=snapshots.length?`<div class="snapshot-strip" aria-label="本地抓拍记录">${snapshots.map((item,index)=>{
      const time=item.time===null?'':formatDeviceTime(item.time*1000);
      const label=`查看第 ${index+1} 张抓拍${time?' · '+time:''}`;
      return `<button class="snapshot-thumb" data-archive-snapshot="${E(item.id)}" aria-label="${E(label)}"><span class="snapshot-thumb-image">${icon('camera-outline')}<img data-archive-image="${E(item.id)}" alt="" loading="lazy"></span><time>${E(time||'时间未知')}</time></button>`;
    }).join('')}</div>`:'';
    const history=card._history,items=history?.items||[];
    const currentEvent=event?.valid?hass.states[event.entity]:null;
    const currentLabel=doorEventLabel(currentEvent);
    const lastEvent=card._lastDoorEvent,historyEvent=items[0];
    const timeOf=item=>Date.parse(item?.last_changed||item?.last_updated);
    const fallbackEvent=!historyEvent||timeOf(lastEvent)>=timeOf(historyEvent)?lastEvent:historyEvent;
    const recent=v.online?(currentLabel?currentEvent:fallbackEvent):null;
    const recentLabel=currentLabel&&DOMAIN(event.entity)==='sensor'?event.text:doorEventLabel(recent);
    const recentTime=recent?formatDeviceTime(recent.last_changed||recent.last_updated):'';
    const safety=[f.door,f.tamper].filter(Boolean);
    const lockControls=v.caps.lockInfo?`<div class="button-row"><button data-info="${E(v.caps.lockInfo)}">解锁</button></div>`:controls(v.caps.controls)||
      `<div class="button-row"><button class="lock-unavailable" aria-label="解锁" aria-describedby="lock-unavailable-note" disabled>解锁<small id="lock-unavailable-note">${c.read_only?'只读模式':!v.online?'设备离线':'无可用的远程解锁入口'}</small></button></div>`;
    const accessTiles=tiles([f.temporary_code,f.authorizations].filter(Boolean));
    const accessMessage=card._orviboAccess?.deviceId===orviboDeviceId&&card._orviboAccess?.error||'正在加载欧瑞博授权面板…';
    const accessContent=accessTiles||(orviboDeviceId?
      `<slot name="orvibo-lock-access" data-device-id="${E(orviboDeviceId)}"><p class="lock-access-note">${E(accessMessage)}</p></slot>`:
      `<p class="lock-access-note">${c.read_only?'只读模式':!v.online?'设备离线':'未绑定临时密码或授权列表实体'}</p>`);
    const doorbell=f.doorbell;
    const doorbellControl=doorbell?`<button class="lock-doorbell" data-info="${E(doorbell.entity)}">${icon('bell-outline')}<span>${E(doorbell.name)}<small>${E(doorbell.text+(doorbell.unit?' '+doorbell.unit:''))}</small></span></button>`:'';
    body=`<div class="lock-overview ${tone}"><section class="lock-summary ${tone}">${icon(locked||!v.online?'lock-outline':'lock-open-outline')}<div><strong class="device-state">${E(v.status)}</strong>${safety.length?`<div class="lock-safety">${safety.map(m=>`<button data-info="${E(m.entity)}" aria-label="${E(m.name+'：'+m.text)}">${icon(m.icon.replace('mdi:',''))}${E(m.text)}</button>`).join('')}</div>`:''}</div>${detail||!c.compact?hero('lock-art'):''}</section>
      <div class="lock-controls"><div class="lock-actions">${lockControls}</div>${doorbellControl}</div></div>
      ${event?`<button class="recent-event" data-info="${E(event.entity)}"><span class="recent-event-icon">${icon('door-closed')}</span><span class="feature-name">最近开门<strong>${E(recentLabel||'—')}</strong><span class="event-date">${E(recentTime)}</span></span></button>
      <div class="history-heading"><button data-history aria-expanded="${!!card._historyOpen}">${icon('history')}<span>开门记录</span>${history&&!history.loading&&!history.error?`<span class="history-count">${items.length}</span>`:''}${chevron}</button><button data-history-refresh aria-label="刷新开门记录" title="刷新开门记录">${icon('refresh')}</button></div>
      ${card._historyOpen?`<div class="history-list" aria-live="polite" aria-busy="${!!history?.loading}">${history?.error?`<p>${E(history.error)}</p><button data-info="${E(event.entity)}">查看 HA 历史 ›</button>`:items.length?items.map(item=>`<div class="history-item">${icon('key-outline')}<span><strong>${E(doorEventLabel(item))}</strong><time>${E(formatDeviceTime(item.last_changed||item.last_updated))}</time></span></div>`).join(''):history?.loading?'<p>正在读取记录…</p>':'<p>近 7 天没有可用记录</p>'}</div>`:''}`:''}
      ${f.snapshot||archive?`<section class="lock-snapshot"><div class="snapshot-heading"><div class="section-caption">${icon('camera-outline')}猫眼抓拍${snapshots.length?`<span class="history-count">${snapshots.length}</span>`:''}</div>${archive?`<button class="snapshot-refresh" data-snapshot-refresh aria-label="刷新抓拍" title="刷新抓拍" aria-busy="${archive.loading}">${icon('refresh')}</button>`:''}</div><button class="snapshot-button" data-snapshot ${picture?'':'disabled'}>${picture?`<img data-device-picture src="${E(picture)}" alt="猫眼最新抓拍" loading="lazy">`:`<span class="media-unavailable">${icon('camera-outline')}${v.online?'暂无抓拍':'设备离线'}</span>`}</button>
        ${snapshotStrip}${archive?.error||archive&&!snapshots.length?`<p class="snapshot-status" role="status">${E(archive.error||(archive.loading?'正在读取本地抓拍…':'暂无本地抓拍记录'))}</p>`:''}</section>`:''}
      <details class="device-details" data-device-section="access"><summary><span>${icon('tune-variant')}高级功能</span>${chevron}</summary>${accessContent}</details>`;
  }else if(c.device==='camera'){
    const live=card._live&&v.online,liveLabel=live?'暂停实时画面':'播放实时画面';
    const picture=!live&&v.online?devicePicture(hass,c.entity):'';
    const ptzButtons=v.online&&(live||d.orviboPtz)?['ptz_up','ptz_left','ptz_stop','ptz_home','ptz_right','ptz_down'].filter(key=>f[key]).map(key=>{
      const area=key==='ptz_stop'?'home':key==='ptz_home'&&f.ptz_stop?'3 / 3':key.slice(4);
      const field=f[key];
      return `<button style="grid-area:${area}" data-feature="${key}" aria-label="${E(field.name)}" ${field.disabled||card._ptzLocked?'disabled':''}>${icon(field.icon.replace('mdi:',''))}</button>`;
    }).join(''):'';
    const cameraSettings=tiles(d.groups('settings'));
    const resolution=detail?cameraStreamResolution(hass,c):null;
    const preview=live?'<div data-stream-host><slot name="camera-stream"></slot></div>':picture?
      `<img data-device-picture src="${E(picture)}" alt="${E(v.name)}预览">`:
      '<span class="media-unavailable">画面暂不可用</span>';
    body=`<section class="camera-preview" ${live?'data-playing':''}>
      <div class="camera-frame">${preview}</div>
      <div class="camera-feedback">
        ${card._busy.size?'<span class="busy" role="status">正在发送操作…</span>':''}
        ${live?'<span class="status">实时预览</span>':status}
      </div>
      ${v.online?`<button class="camera-live" data-live aria-label="${liveLabel}" title="${liveLabel}">${icon(live?'pause':'play')}</button>`:''}
    </section>
      ${resolution?`<label class="camera-resolution">分辨率<select aria-label="分辨率" data-control="camera-resolution" ${!v.online||c.read_only||card._busy.has('camera-resolution')?'disabled':''}>${resolution.choices.map(([id,label])=>`<option value="${E(id)}" ${id===resolution.value?'selected':''}>${E(label)}</option>`).join('')}</select></label>`:''}
      ${ptzButtons?`<section class="ptz-section"><div><span class="section-caption">云台控制</span><p class="device-note">点按调整镜头方向</p></div><div class="ptz-pad">${ptzButtons}</div></section>`:''}
      ${cameraSettings?`<div class="camera-controls">${cameraSettings}</div>`:''}${section('playback','录像回放',d.groups('playback'))}`;
  }
  const customMetrics=c.metrics&&c.show_stats?v.metrics:[];
  const alerts=Object.values(f).filter(field=>field.warning);
  return `<ha-card class="device-card ${detail?'':'dashboard-card'} ${E(c.device)}-card" style="--accent:var(--soft-${v.accent});--device-action:${v.accent==='warm'?'#925d22':'#286fc4'}" aria-label="${E(v.name)}">
    <header class="header device-header"><div class="identity"><div class="room">${E(v.room)}</div>${isCamera?`<div class="name">${E(v.name)}</div>`:`<button class="name" data-info>${E(v.name)}</button>`}</div>
      ${isLock&&battery?`<button class="battery-badge" data-info="${E(battery.entity)}">${icon('battery-outline')}<span><small>电池电量</small><strong>${E(battery.text+battery.unit)}</strong></span></button>`:''}
      ${!isLock&&!isCamera&&c.device!=='vacuum'?status:''}
      ${v.caps.power?card._powerButton(v):''}
      ${card._detailsButton(isCamera?'查看录像与设备详情':undefined)}</header>
    ${alerts.length?`<div class="device-alert" role="alert">${icon('alert-circle-outline')}${E(alerts.map(x=>x.name+' · '+x.text).join('，'))}</div>`:''}
    ${body}${extras?`<div class="extra device-extras">${extras}</div>`:''}
    ${v.power?`<div class="power-reading"><span>当前功率</span><strong>${E(v.online?v.power.text:'—')} ${E(v.online?v.power.unit:'')}</strong></div>`:''}
    ${customMetrics.length?`<div class="stats device-stats"><div class="stats-title">设备概览</div><div class="metric-grid" style="--metrics:${customMetrics.length}">${customMetrics.map(m=>`<div class="metric"><span class="metric-label">${E(m.name)}</span><span class="metric-value">${E(v.online?m.text:'—')} <small>${E(v.online?m.unit:'')}</small></span></div>`).join('')}</div></div>`:''}
    ${!isCamera&&card._busy.size?'<div class="busy" role="status">正在发送操作…</div>':''}${card._error?`<div class="error" role="alert">${E(card._error)}</div>`:''}
  </ha-card>`;
}

export function formatDeviceTime(value){
  const date=new Date(value);if(!Number.isFinite(date.getTime()))return '';
  return new Intl.DateTimeFormat('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(date);
}
