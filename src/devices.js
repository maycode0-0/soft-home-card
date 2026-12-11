import { DEVICE_FIELDS } from './device-fields.js';
import { readMetric, available, actionAvailable, hasService, DOMAIN, auxiliaryCommand, number } from './model.js';

export const LIGHT_DEVICES=['wall_light','spotlight','downlight','pendant_light','led_strip','bathroom_mirror'];
export const COVER_DEVICES=['curtain','screen','projector_lift'];
export const ORVIBO_PASSWORD_CARD='orvibo-smart-control-temp-password-card';
const ONVIF_PTZ_DIRECTIONS={ptz_up:{tilt:'UP'},ptz_down:{tilt:'DOWN'},ptz_left:{pan:'LEFT'},ptz_right:{pan:'RIGHT'}};
const CAMERA_PTZ_SERVICE='camera_ptz';
const CAMERA_RESOLUTION_SERVICE='set_camera_stream_resolution';
const DOOR_EVENT_PLACEHOLDERS=new Set(['','无','none','null','unknown','unavailable']);

export function doorEventLabel(item){
  const state=typeof item?.state==='string'?item.state.trim():'';
  if(DOOR_EVENT_PLACEHOLDERS.has(state.toLowerCase()))return '';
  const label=typeof item.attributes?.event_type==='string'?item.attributes.event_type.trim()||state:state;
  return DOOR_EVENT_PLACEHOLDERS.has(label.toLowerCase())?'':label;
}

export function doorLockBattery(hass,c,online){
  const refs=[
    c.features?.battery&&{entity:c.features.battery},
    hass.states?.[c.entity]?.attributes?.battery_level!=null&&{entity:c.entity,attribute:'battery_level',unit:'%'},
    c.features?.lithium_battery&&{entity:c.features.lithium_battery},
  ].filter(Boolean);
  const readings=refs.map(ref=>readMetric(hass,ref));
  const battery=readings.find(reading=>reading.valid)||readings[0];
  return battery&&(!online?{...battery,text:'—',unit:''}:battery);
}

export function orviboLockDevice(hass,c,v,service){
  if(c.device!=='door_lock'||!v.online||!hass.callWS||!hasService(hass,'orvibo_smart_control',service))return '';
  const entry=hass.entities?.[c.entity]||Object.values(hass.entities||{}).find(item=>item.entity_id===c.entity);
  if(entry?.platform&&entry.platform!=='orvibo_smart_control')return '';
  return entry?.device_id||c.device_id||'';
}

export async function orviboLockScope(hass,deviceId,entityId){
  const [entities,devices]=await Promise.all(['entity','device'].map(kind=>hass.callWS({type:`config/${kind}_registry/list`})));
  const device=devices.find(item=>item.id===deviceId);
  const identifier=device?.identifiers?.find(([domain,id])=>domain==='orvibo_smart_control'&&id)?.[1];
  const scopedEntities=entities.filter(item=>item.device_id===deviceId&&item.platform==='orvibo_smart_control');
  const entity=scopedEntities.find(item=>item.entity_id===entityId);
  if(!identifier||!entity)throw new Error('未找到当前门锁的欧瑞博设备绑定。');
  return {identifier:String(identifier),entryId:entity.config_entry_id,device,entities:scopedEntities};
}

export async function orviboSnapshotRecords(hass,scope,limit){
  const result=await hass.callWS({
    type:'call_service',domain:'orvibo_smart_control',service:'list_events',return_response:true,
    service_data:{device_id:scope.identifier,media_type:'image',limit,...(scope.entryId?{entry_id:scope.entryId}:{})},
  });
  if(result?.response?.error||!Array.isArray(result?.response?.events))throw new Error('无法读取本地抓拍列表。');
  const captures=new Map();
  for(const event of result.response.events){
    if(event?.type!=='image'||String(event.device_id)!==scope.identifier||
       typeof event.media_id!=='string'||!event.media_id.startsWith('media-source://orvibo_smart_control/archive/')||captures.has(event.media_id))continue;
    captures.set(event.media_id,{id:event.media_id,time:number(event.time)});
    if(captures.size===limit)break;
  }
  return [...captures.values()];
}

export async function resolveOrviboSnapshot(hass,mediaId){
  const result=await hass.callWS({type:'media_source/resolve_media',media_content_id:mediaId});
  const prefix='/api/orvibo_smart_control/media/',localPrefix=hass.hassUrl?.(prefix);
  if(typeof result?.url==='string'){
    if(result.url.startsWith(prefix))return hass.hassUrl?.(result.url)||result.url;
    if(localPrefix&&result.url.startsWith(localPrefix))return result.url;
  }
  throw new Error('抓拍图片地址无效。');
}

function cameraPlatform(hass,entity){
  const entry=Array.isArray(hass.entities)?hass.entities.find(item=>item.entity_id===entity):hass.entities?.[entity];
  return entry?.platform;
}

export function onvifPtzTarget(hass,c){
  if(c.device!=='camera'||DOMAIN(c.entity)!=='camera'||c.onvif_ptz==='off'||!hasService(hass,'onvif','ptz'))return '';
  const target=c.onvif_ptz_entity||c.entity;
  return DOMAIN(target)==='camera'&&cameraPlatform(hass,target)==='onvif'?target:'';
}

export function orviboPtzTarget(hass,c){
  if(c.device!=='camera'||DOMAIN(c.entity)!=='camera'||!hasService(hass,'orvibo_smart_control',CAMERA_PTZ_SERVICE))return '';
  const attrs=hass.states?.[c.entity]?.attributes;
  if(attrs?.ptz_supported!==true||(attrs.video_mode!=null&&attrs.video_mode!=='live'))return '';
  const platform=cameraPlatform(hass,c.entity);
  if(platform&&platform!=='orvibo_smart_control')return '';
  if(c.onvif_ptz_entity&&onvifPtzTarget(hass,c))return '';
  return c.entity;
}

export function cameraStreamResolution(hass,c){
  if(c.device!=='camera'||!hasService(hass,'orvibo_smart_control',CAMERA_RESOLUTION_SERVICE))return null;
  const attrs=hass.states?.[c.entity]?.attributes,options=attrs?.stream_resolution_options;
  if(!options||typeof options!=='object'||Array.isArray(options))return null;
  const choices=Object.entries(options).filter(([,label])=>typeof label==='string'&&label);
  const value=attrs.stream_resolution;
  return choices.length>1&&choices.some(([id])=>id===value)?{choices,value}:null;
}

export function deviceView(hass,c,v){
  const fields={},orviboPtz=orviboPtzTarget(hass,c),ptzTarget=orviboPtz||onvifPtzTarget(hass,c);
  for(const [key,definition] of Object.entries(DEVICE_FIELDS[c.device]||{})){
    const entity=c.features?.[key];
    if(!entity){
      if(ptzTarget&&Object.hasOwn(ONVIF_PTZ_DIRECTIONS,key)){
        fields[key]={...definition,key,entity:ptzTarget,disabled:!v.online||c.read_only||!available(hass.states?.[ptzTarget])};
      }
      continue;
    }
    const metric=readMetric(hass,{entity,name:definition.name}),state=hass.states?.[entity];
    if(v.online&&['button','input_button'].includes(DOMAIN(entity))&&actionAvailable(state))metric.valid=true;
    if(!v.online)Object.assign(metric,{text:'—',unit:'',number:null,valid:false});
    let text=metric.text,warning=false;
    if(metric.valid){
      if(['button','input_button','script'].includes(DOMAIN(entity))){text='点按执行';metric.unit='';metric.number=null;}
      if(key==='door'){text=({on:'已打开',off:'已关闭',open:'已打开',closed:'已关闭'})[state.state]||text;warning=['on','open'].includes(state.state);}
      if(key==='tamper'){warning=['on','detected','problem'].includes(state.state);text=warning?'防撬报警':['off','clear','normal'].includes(state.state)?'正常':text;}
      if(key==='error'){warning=metric.number!==0&&!['none','no_error','ok','off','无','正常','无错误'].includes(state.state);text=warning?text:'无故障';}
    }
    fields[key]={...definition,...metric,text,key,warning,on:state?.state==='on',disabled:!v.online||c.read_only||!actionAvailable(state)};
  }
  if(orviboPtz)fields.ptz_stop={key:'ptz_stop',name:'停止云台',group:'ptz',icon:'mdi:stop',entity:orviboPtz,disabled:!v.online||c.read_only};
  return {fields,orviboPtz,groups:group=>Object.values(fields).filter(field=>field.group===group)};
}

// Settings open the HA entity dialog, preserving each integration's real options.
export function deviceCommand(hass,c,key,input){
  const entity=c.features?.[key],definition=DEVICE_FIELDS[c.device]?.[key];
  if(c.read_only||hass.connected===false||!available(hass.states?.[c.entity]))throw new Error('当前功能不可操作。');
  if(key==='camera-resolution'){
    if(!cameraStreamResolution(hass,c)?.choices.some(([id])=>id===input))throw new Error('当前摄像头不支持此分辨率。');
    return {domain:'orvibo_smart_control',service:CAMERA_RESOLUTION_SERVICE,data:{resolution:input},target:{entity_id:c.entity}};
  }
  const directionalPtz=Object.hasOwn(ONVIF_PTZ_DIRECTIONS,key);
  const orvibo=!entity&&(directionalPtz||key==='ptz_stop')&&orviboPtzTarget(hass,c);
  if(orvibo)return {domain:'orvibo_smart_control',service:CAMERA_PTZ_SERVICE,data:{direction:key.slice(4)},target:{entity_id:orvibo}};
  const onvif=!entity&&directionalPtz&&onvifPtzTarget(hass,c);
  if(onvif){
    if(!available(hass.states?.[onvif]))throw new Error('云台实体暂不可用。');
    const movement=c.onvif_ptz==='RelativeMove'
      ?{move_mode:'RelativeMove',distance:0.1}
      :{move_mode:'ContinuousMove',distance:0.5,continuous_duration:0.4};
    return {domain:'onvif',service:'ptz',data:{...ONVIF_PTZ_DIRECTIONS[key],...movement},target:{entity_id:onvif}};
  }
  if(!entity||!definition)throw new Error('未绑定该设备功能。');
  if(!actionAvailable(hass.states?.[entity]))throw new Error('当前功能不可操作。');
  if(['switch','input_boolean','button','input_button','script'].includes(DOMAIN(entity)))return auxiliaryCommand(hass,{...c,auxiliary:[{entity}]},0);
  return {moreInfo:entity};
}

export function devicePicture(hass,entity){
  const picture=hass.states?.[entity]?.attributes?.entity_picture;
  if(typeof picture!=='string')return '';
  // HA supplies authenticated proxy paths; never accept executable/data URLs.
  if(picture.startsWith('/')&&!picture.startsWith('//'))return hass.hassUrl?.(picture)||picture;
  return /^https?:\/\//i.test(picture)?picture:'';
}
