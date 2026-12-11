import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('..',import.meta.url)),port=18125;
const server=spawn(process.execPath,['scripts/serve.mjs'],{cwd:root,env:{...process.env,SOFT_HOME_PORT:String(port)},stdio:'pipe',windowsHide:true});
let browser;
try{
  let ready=false;for(let i=0;i<80;i++){try{if((await fetch(`http://127.0.0.1:${port}/demo/more-info.html`)).ok){ready=true;break;}}catch{}await delay(100);}assert.ok(ready,'preview server starts');
  browser=await chromium.launch({headless:true,executablePath:process.env.SOFT_HOME_CHROMIUM||undefined,channel:process.env.SOFT_HOME_BROWSER_CHANNEL||undefined});
  const page=await browser.newPage({viewport:{width:1440,height:1040},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(`http://127.0.0.1:${port}/demo/more-info.html`);
  await page.waitForSelector('html[data-ready=true]');
  const dialog=page.locator('soft-home-more-info-dialog');
  const open=async(entity,scope='[data-content=dashboard]')=>{
    await page.locator(`${scope} [data-entity="${entity}"]`).click();
    await dialog.locator('dialog[open]').waitFor();
    await dialog.locator('soft-home-entity-panel ha-card').waitFor();
  };
  const close=async()=>{
    if(await dialog.locator('dialog[open]').count())await dialog.getByRole('button',{name:'关闭设备详情',exact:true}).click();
    await page.waitForFunction(()=>!history.state?.dialog);
  };
  const emit=detail=>page.evaluate(detail=>moreInfoDemo.root.dispatchEvent(new CustomEvent('hass-more-info',{detail,bubbles:true,composed:true})),detail);
  const checks=[];
  const check=async(name,fn)=>{
    try{await fn();checks.push(name);console.log('PASS '+name);}
    catch(error){fs.mkdirSync(path.join(root,'test-results'),{recursive:true});await page.screenshot({path:path.join(root,'test-results/more-info-failure.png')});console.error('Browser errors:',errors);throw error;}
  };

  await check('the fixed HACS module entry loads a new revision after an upgrade',async()=>{
    const loaderPage=await browser.newPage();
    const entry='/dist/soft-home-more-info-loader.js';
    const addon='/hacsfiles/soft-home-card/soft-home-more-info.js';
    let etag='"first"',heads=0;
    const loaded=[];
    try{
      await loaderPage.route('**/test-fixed-entry',route=>route.fulfill({
        contentType:'text/html',body:`<script type="module" src="${entry}"></script>`,
      }));
      await loaderPage.route(`**${addon}*`,route=>{
        const request=route.request();
        if(request.method()==='HEAD'){
          heads++;
          return route.fulfill(etag?{headers:{ETag:etag,'Cache-Control':'public, max-age=2678400'}}:{status:405});
        }
        loaded.push(new URL(request.url()).searchParams.get('revision'));
        return route.fulfill({path:path.join(root,'dist/soft-home-more-info.js'),contentType:'text/javascript'});
      });
      await loaderPage.goto(`http://127.0.0.1:${port}/test-fixed-entry`);
      await loaderPage.waitForFunction(()=>window.softHomeMoreInfo);
      etag='"second"';
      await loaderPage.reload();
      await loaderPage.waitForFunction(()=>window.softHomeMoreInfo);
      etag=null;
      await loaderPage.reload();
      await loaderPage.waitForFunction(()=>window.softHomeMoreInfo);
      assert.equal(heads,3);
      assert.deepEqual(loaded.slice(0,2),['"first"','"second"']);
      assert.match(loaded[2],/^\d+$/);
    }finally{await loaderPage.close();}
  });
  await check('global dashboard entry uses HA show-dialog contract and actual Soft Home climate controls',async()=>{
    await open('climate.ac');
    assert.equal(await dialog.locator('h2').innerText(),'主卧中央空调');
    assert.equal(await dialog.locator('.climate-overview').count(),1);
    assert.match(await dialog.locator('.climate-overview output').innerText(),/26 °C/);
    assert.equal(await dialog.locator('.air_conditioner-card [data-readout]').count(),0);
    assert.match(await dialog.locator('.environment-readings').innerText(),/20 °C/);
    assert.match(await dialog.locator('.environment-readings').innerText(),/63 %/);
    assert.equal(await dialog.getByText('设定温度',{exact:true}).count(),1);
    assert.equal(await page.evaluate(()=>history.state.dialog),'soft-home-more-info-dialog');
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),0);
    await dialog.getByRole('button',{name:'升高温度',exact:true}).click();
    await page.waitForFunction(()=>moreInfoDemo.mock.states['climate.ac'].attributes.temperature===26.5);
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'climate',service:'set_temperature',data:{temperature:26.5},target:{entity_id:'climate.ac'}});
    await dialog.locator('[data-extra=preset_mode]').selectOption('eco');
    await page.waitForFunction(()=>moreInfoDemo.mock.states['climate.ac'].attributes.preset_mode==='eco');
  });
  await check('HA-provided updates change readings and mode without recreating the panel',async()=>{
    await page.evaluate(()=>{const p=moreInfoDemo.root.shadowRoot.querySelector('soft-home-more-info-dialog').shadowRoot.querySelector('soft-home-entity-panel');window.originalPanel=p;moreInfoDemo.mock.themes={darkMode:true};moreInfoDemo.mock.states['climate.ac']={...moreInfoDemo.mock.states['climate.ac'],attributes:{...moreInfoDemo.mock.states['climate.ac'].attributes,current_temperature:21}};moreInfoDemo.mock.notify();});
    await dialog.locator('dialog.dark').waitFor();
    await dialog.locator('.environment-readings').getByText('21 °C',{exact:true}).waitFor();
    assert.equal(await dialog.locator('soft-home-entity-panel').evaluate(el=>el===window.originalPanel),true);
  });
  await check('backend failures stay visible and do not fabricate an updated preset',async()=>{
    await page.evaluate(()=>{moreInfoDemo.mock.rejectNext=true;});
    await dialog.locator('[data-extra=preset_mode]').selectOption('sleep');
    await dialog.locator('.detail-error:not([hidden])').waitFor();
    assert.match(await dialog.locator('.detail-error').innerText(),/设备连接失败/);
    assert.equal(await page.evaluate(()=>moreInfoDemo.mock.states['climate.ac'].attributes.preset_mode),'eco');
  });
  await check('additional HA controls and state attributes stay inside the existing card dialog',async()=>{
    assert.equal(await dialog.getByRole('button',{name:'原生详情',exact:true}).count(),0);
    const controls=dialog.locator('.extra-entity-controls');
    await controls.locator('summary').click();
    await dialog.getByText('更多设备控制暂不可用。',{exact:true}).waitFor();
    await page.evaluate(()=>{
      const {mock}=moreInfoDemo;
      mock.callWS=async request=>request.type==='config/entity_registry/get'?{entity_id:request.entity_id}:null;
      mock.notify();
      customElements.define('more-info-content',class extends HTMLElement{
        connectedCallback(){
          if(this.stateObj.entity_id!=='date.camera_playback_date')return;
          const input=document.createElement('input');
          input.type='date';input.value=this.stateObj.state;input.setAttribute('aria-label','回放日期');
          input.onchange=()=>this.hass.callService('date','set_value',{date:input.value},{entity_id:this.stateObj.entity_id});
          this.append(input);
        }
      });
    });
    const native=controls.locator('more-info-content');
    await native.waitFor({state:'attached'});
    assert.equal(await native.evaluate(el=>el.hass===moreInfoDemo.root.hass&&el.stateObj.entity_id==='climate.ac'),true);
    assert.equal(await native.evaluate(el=>el.entry.entity_id),'climate.ac');
    await native.evaluate(el=>{window.originalNativeControls=el;});
    await dialog.locator('.entity-attributes summary').click();
    await dialog.locator('.entity-attributes dd').getByText('climate.ac',{exact:true}).waitFor();
    await page.evaluate(()=>{
      const state=moreInfoDemo.mock.states['climate.ac'];
      moreInfoDemo.mock.states['climate.ac']={...state,attributes:{...state.attributes,diagnostic_label:'更新后的属性',api_token:'敏感属性'}};
      moreInfoDemo.mock.notify();
    });
    await dialog.locator('.entity-attributes').getByText('更新后的属性',{exact:true}).waitFor();
    assert.equal(await dialog.getByText('敏感属性',{exact:true}).count(),0);
    assert.equal(await native.evaluate(el=>el===window.originalNativeControls&&el.stateObj===el.hass.states['climate.ac']),true);
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),0);
    await close();
    await page.evaluate(()=>{
      const {mock}=moreInfoDemo,id='text.lock_access_code';
      mock.states[id]={entity_id:id,state:'123456',attributes:{friendly_name:'访问密码',mode:'password'}};
      customElements.define('state-card-content',class extends HTMLElement{});
      mock.notify();
    });
    await emit({entityId:'text.lock_access_code'});
    assert.equal(await dialog.locator('state-card-content').evaluate(el=>el.inDialog&&el.stateObj.entity_id==='text.lock_access_code'),true);
    assert.equal(await dialog.locator('.generic-detail-value').innerText(),'••••••');
    await dialog.locator('.entity-attributes summary').click();
    assert.equal(await dialog.getByText('123456',{exact:true}).count(),0);
    await close();
  });
  await check('loading the add-on first leaves registration to the dashboard card',async()=>{
    const registrations=()=>page.evaluate(()=>['soft-home-card','soft-home-card-editor','soft-home-picker'].map(tag=>!!customElements.get(tag)));
    assert.deepEqual(await registrations(),[false,false,false]);
    await page.addScriptTag({url:'/dist/soft-home-card.js'});
    assert.deepEqual(await registrations(),[true,true,true]);
  });
  await check('the camera gear opens one preview, switches resolution, preserves playback during PTZ and opens related details',async()=>{
    const entityId='camera.balcony';
    await page.evaluate(id=>{
      const {mock,root}=moreInfoDemo;
      mock.states[id]={...mock.states[id],state:'idle',attributes:{...mock.states[id].attributes,
        video_mode:'live',ptz_supported:true,stream_resolution:'integration',
        stream_resolution_options:{integration:'跟随集成设置',100:'标清 · 640×360',101:'高清 · 1920×1080'}}};
      mock.services.orvibo_smart_control={...mock.services.orvibo_smart_control,camera_ptz:{},set_camera_stream_resolution:{}};
      window.softHomeMoreInfoConfig={entities:{[id]:{features:{playback_date:'date.camera_playback_date'}}}};
      mock.notify();
      const card=document.createElement('soft-home-card');
      card.id='camera-gear-test';
      card.setConfig({device:'camera',entity:id});
      card.hass=root.hass;
      root.append(card);
    },entityId);
    const camera=page.locator('#camera-gear-test');
    await camera.getByRole('button',{name:'查看录像与设备详情'}).click();
    assert.equal(await camera.getByLabel('分辨率').count(),0);
    await dialog.locator('.camera-preview').waitFor();
    assert.equal(await dialog.getByLabel('分辨率',{exact:true}).inputValue(),'integration');
    assert.equal(await dialog.locator('.extra-entity-controls').isVisible(),false);
    assert.equal(await dialog.locator('.camera-preview .status').innerText(),'待机');
    assert.equal(await dialog.getByText('待机',{exact:true}).filter({visible:true}).count(),1);
    assert.equal(await dialog.locator('.ptz-pad').count(),0);
    assert.equal(await dialog.getByRole('button',{name:'原生详情',exact:true}).count(),0);
    assert.equal(await dialog.getByRole('button',{name:'播放实时画面',exact:true}).count(),1);
    await dialog.getByRole('button',{name:'播放实时画面',exact:true}).click();
    const native=dialog.locator('more-info-content');
    await native.waitFor({state:'attached'});
    assert.equal(await native.evaluate(el=>el.stateObj.entity_id),entityId);
    assert.equal(await dialog.locator('.camera-preview').isVisible(),false);
    await page.evaluate(()=>customElements.define('ha-camera-stream',class extends HTMLElement{
      connectedCallback(){this.connections=(this.connections||0)+1;}
      disconnectedCallback(){this.disconnections=(this.disconnections||0)+1;}
    }));
    const stream=dialog.locator('ha-camera-stream');
    await stream.waitFor({state:'attached',timeout:3000});
    assert.equal(await native.count(),0);
    assert.equal(await dialog.locator('.extra-entity-controls').isVisible(),false);
    assert.equal(await dialog.locator('.camera-preview').isVisible(),true);
    assert.equal(await stream.evaluate(el=>el.stateObj.entity_id),entityId);
    assert.equal(await dialog.locator('.camera-preview .status').innerText(),'实时预览');
    assert.equal(await dialog.locator('.ptz-pad button').count(),5);
    await stream.evaluate(el=>{window.originalDialogPlayer=el;});
    const frame=dialog.locator('dialog[open]'),idleSize=await frame.boundingBox();
    const sending=dialog.getByRole('status').filter({hasText:'正在发送操作…'});
    await page.evaluate(()=>{
      const {mock}=moreInfoDemo,callService=mock.callService;
      mock.callService=async (...args)=>{
        await callService(...args);
        await new Promise(resolve=>{window.finishDialogPtz=resolve;});
        mock.callService=callService;
        mock.notify();
      };
      mock.notify();
    });
    await dialog.locator('[data-feature=ptz_left]').click();
    await sending.waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{
      domain:'orvibo_smart_control',service:'camera_ptz',data:{direction:'left'},target:{entity_id:entityId},
    });
    assert.deepEqual(await frame.boundingBox(),idleSize);
    await page.evaluate(id=>{
      const {mock}=moreInfoDemo;
      mock.states[id]={...mock.states[id],last_updated:new Date().toISOString()};
      mock.notify();
      window.finishDialogPtz();
    },entityId);
    await dialog.locator('[data-feature=ptz_left]:enabled').waitFor();
    assert.deepEqual(await frame.boundingBox(),idleSize);
    await dialog.getByRole('button',{name:'停止云台',exact:true}).click();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{
      domain:'orvibo_smart_control',service:'camera_ptz',data:{direction:'stop'},target:{entity_id:entityId},
    });
    assert.equal(await stream.evaluate(el=>el===originalDialogPlayer&&el.connections===1&&!el.disconnections),true);
    assert.equal(await dialog.locator('.camera-preview .status').innerText(),'实时预览');
    await page.evaluate(id=>{
      const {mock}=moreInfoDemo,callService=mock.callService;
      mock.callService=async (...args)=>{
        await callService(...args);
        mock.callService=callService;
        const state=mock.states[id];
        mock.states[id]={...state,attributes:{...state.attributes,stream_resolution:args[2].resolution}};
        mock.notify();
      };
      mock.notify();
    },entityId);
    await dialog.getByLabel('分辨率',{exact:true}).selectOption('101');
    await page.waitForFunction(()=>originalDialogPlayer.disconnections===1);
    assert.equal(await stream.count(),1);
    assert.equal(await stream.evaluate(el=>el.stateObj.attributes.stream_resolution),'101');
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{
      domain:'orvibo_smart_control',service:'set_camera_stream_resolution',data:{resolution:'101'},target:{entity_id:entityId},
    });
    await stream.evaluate(el=>{window.resizedDialogPlayer=el;});
    fs.mkdirSync(path.join(root,'test-results'),{recursive:true});
    await dialog.locator('dialog[open]').screenshot({path:path.join(root,'test-results/camera-resolution.png')});
    await page.evaluate(()=>{moreInfoDemo.mock.rejectNext=true;});
    await dialog.getByLabel('分辨率',{exact:true}).selectOption('100');
    await dialog.getByRole('alert').filter({hasText:'设备连接失败'}).waitFor();
    assert.equal(await dialog.getByLabel('分辨率',{exact:true}).inputValue(),'101');
    assert.equal(await stream.evaluate(el=>el===resizedDialogPlayer&&el.connections===1&&!el.disconnections),true);
    await dialog.locator('.camera-preview').hover({position:{x:12,y:12}});
    await dialog.getByRole('button',{name:'暂停实时画面',exact:true}).click();
    await stream.waitFor({state:'detached'});
    assert.equal(await dialog.locator('.ptz-pad').count(),0);
    assert.equal(await dialog.locator('.camera-preview .status').innerText(),'待机');
    assert.equal(await page.evaluate(()=>originalDialogPlayer.disconnections),1);
    await dialog.locator('[data-device-section=playback] summary').click();
    await dialog.locator('[data-info="date.camera_playback_date"]').click();
    await dialog.locator('h2').getByText('回放日期',{exact:true}).waitFor();
    assert.equal(await native.evaluate(el=>el.stateObj.entity_id),'date.camera_playback_date');
    await native.getByLabel('回放日期',{exact:true}).fill('2026-10-28');
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'date',service:'set_value',data:{date:'2026-10-28'},target:{entity_id:'date.camera_playback_date'}});
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),0);
    assert.equal(await page.evaluate(()=>history.state.dialog),'soft-home-more-info-dialog');
    await dialog.getByRole('button',{name:'返回上一项详情',exact:true}).click();
    await dialog.locator('.camera-preview').waitFor();
    await dialog.getByRole('button',{name:'播放实时画面',exact:true}).click();
    await stream.waitFor({state:'attached'});
    assert.equal(await dialog.locator('.extra-entity-controls').isVisible(),false);
    assert.equal(await native.count(),0);
    await close();
    await page.evaluate(()=>{document.querySelector('#camera-gear-test').remove();window.softHomeMoreInfoConfig={};});
  });
  await check('the settings/entity-list entry is replaced by the same global handler',async()=>{
    await page.locator('[data-page=settings]').click();await open('climate.ac','[data-content=settings]');
    await close();
    await open('number.washer_rinse_count','[data-content=settings]');
    const range=dialog.locator('input[data-control=number]');await range.fill('4');await range.dispatchEvent('input');await range.dispatchEvent('change');
    await page.waitForFunction(()=>moreInfoDemo.mock.states['number.washer_rinse_count'].state==='4');
    await close();
  });
  await check('alarm and PIN lock controls use the same dialog and explicit settings still reach HA',async()=>{
    const count=await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length);
    await page.locator('[data-content=settings] [data-entity="alarm_control_panel.home"]').click();
    await dialog.locator('h2').getByText('安防主机',{exact:true}).waitFor();
    assert.equal(await dialog.locator('more-info-content').evaluate(el=>el.stateObj.entity_id),'alarm_control_panel.home');
    await close();
    await page.evaluate(()=>{moreInfoDemo.mock.states['lock.front_door'].attributes.code_format='number';moreInfoDemo.mock.notify();});
    await emit({entityId:'lock.front_door'});
    assert.equal(await dialog.locator('more-info-content').evaluate(el=>el.stateObj.attributes.code_format),'number');
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),count);
    await close();
    await emit({entityId:'climate.ac',view:'settings'});
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.at(-1)),{entityId:'climate.ac',view:'settings'});
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),count+1);
    assert.equal(await dialog.locator('dialog[open]').count(),0);
  });
  await check('light, cover and generic sensor details render and retain native history access',async()=>{
    await page.locator('[data-page=dashboard]').click();
    for(const [entity,selector] of [['light.wall','.light-overview'],['cover.curtain','.cover-overview'],['sensor.temperature','.generic-detail']]){
      await open(entity);assert.equal(await dialog.locator(selector).count(),1);await close();
    }
  });
  await check('simple switches expose one action and numeric settings use their control as the readout',async()=>{
    await open('switch.vent');
    assert.equal(await dialog.locator('.power').isVisible(),false);
    await dialog.getByRole('button',{name:'开启设备',exact:true}).click();
    await dialog.getByRole('button',{name:'关闭设备',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'switch',service:'turn_on',data:{},target:{entity_id:'switch.vent'}});
    await close();
    await page.locator('[data-page=settings]').click();
    await open('number.washer_rinse_count','[data-content=settings]');
    assert.equal(await dialog.locator('.generic-detail-value').count(),0);
    assert.equal(await dialog.getByRole('slider',{name:'设定值'}).isVisible(),true);
    await close();
    await page.locator('[data-page=dashboard]').click();
  });
  await check('child locks show key-protection controls and only call their own lock entity',async()=>{
    await open('lock.washer_child_lock');
    assert.equal(await dialog.locator('[data-lock-kind=child]').count(),1);
    assert.equal(await dialog.locator('.lock-summary,.lock-art').count(),0);
    assert.equal(await dialog.getByText('童锁已关闭',{exact:true}).filter({visible:true}).count(),1);
    await dialog.getByRole('button',{name:'开启童锁',exact:true}).click();
    await dialog.getByRole('button',{name:'关闭童锁',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'lock',service:'lock',data:{},target:{entity_id:'lock.washer_child_lock'}});
    assert.equal(await dialog.locator('.generic-detail-value').innerText(),'童锁已开启');
    const promptPromise=page.waitForEvent('dialog'),click=dialog.getByRole('button',{name:'关闭童锁',exact:true}).click();
    const prompt=await promptPromise;assert.equal(prompt.message(),'确认关闭童锁？');await prompt.accept();await click;
    await dialog.getByRole('button',{name:'开启童锁',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'lock',service:'unlock',data:{},target:{entity_id:'lock.washer_child_lock'}});
    await close();
    await page.evaluate(()=>{window.softHomeMoreInfoConfig={entities:{'lock.washer_child_lock':{read_only:true}}};});
    await open('lock.washer_child_lock');
    assert.equal(await dialog.getByRole('button',{name:'开启童锁',exact:true}).count(),0);await close();
    await page.evaluate(()=>{window.softHomeMoreInfoConfig={};});
  });
  await check('switch child locks use switch services while real door locks keep their appearance and confirmation',async()=>{
    await emit({entityId:'switch.oven_child_lock'});
    await dialog.getByRole('button',{name:'开启童锁',exact:true}).waitFor();
    assert.equal(await dialog.locator('.power').isVisible(),false);
    await dialog.getByRole('button',{name:'开启童锁',exact:true}).click();
    await dialog.getByRole('button',{name:'关闭童锁',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'switch',service:'turn_on',data:{},target:{entity_id:'switch.oven_child_lock'}});
    await close();
    await page.evaluate(()=>{delete moreInfoDemo.mock.states['lock.front_door'].attributes.code_format;moreInfoDemo.mock.states['lock.front_door'].state='locked';moreInfoDemo.mock.notify();});
    await open('lock.front_door');
    assert.equal(await dialog.locator('.lock-art svg').count(),1);
    assert.equal(await dialog.getByText('已上锁',{exact:true}).filter({visible:true}).count(),1);
    assert.equal(await dialog.locator('[data-lock-kind=child]').count(),0);
    const promptPromise=page.waitForEvent('dialog'),click=dialog.getByRole('button',{name:'解锁',exact:true}).click();
    const prompt=await promptPromise;assert.equal(prompt.message(),'确认解锁门锁？');await prompt.accept();await click;
    await dialog.getByRole('button',{name:'上锁',exact:true}).waitFor();
    assert.equal(await dialog.locator('.lock-summary.warning').count(),1);
    assert.equal(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1).target.entity_id),'lock.front_door');await close();
  });
  await check('door lock details load the latest opening before expansion and stay anchored',async()=>{
    await page.evaluate(()=>{
      const h=moreInfoDemo.mock,entity='sensor.front_door_lithium_battery';
      h.states[entity]={entity_id:entity,state:'44',attributes:{friendly_name:'锂电池电量',unit_of_measurement:'%'}};
      h.entities[entity]={entity_id:entity,device_id:h.entities['lock.front_door'].device_id};
      h.notify();
    });
    await open('lock.front_door');
    const recent=dialog.locator('.recent-event'),history=dialog.locator('[data-history]');
    assert.equal(await dialog.locator('.dialog-battery strong').innerText(),'60%');
    assert.equal(await dialog.locator('.feature-tile[data-info="sensor.front_door_lithium_battery"]').count(),0);
    await dialog.locator('.snapshot-button').click();
    const imageDialog=dialog.getByRole('dialog',{name:'猫眼抓拍'});
    await imageDialog.getByRole('img',{name:'猫眼最新抓拍'}).waitFor({state:'visible'});
    await imageDialog.getByRole('button',{name:'关闭抓拍'}).click();
    await imageDialog.waitFor({state:'detached'});
    await recent.getByText('内开',{exact:true}).waitFor({timeout:2500});
    assert.equal(await history.getAttribute('aria-expanded'),'false');
    assert.equal(await recent.locator('.event-date').isVisible(),true);
    assert.equal(await recent.evaluate(el=>getComputedStyle(el).paddingInlineStart),'12px');
    assert.equal(await history.evaluate(el=>getComputedStyle(el.parentElement).paddingBlockStart),'8px');
    const before=await history.boundingBox();
    await history.click();
    await dialog.locator('.history-item').first().waitFor();
    assert.equal(await recent.locator('strong').innerText(),'内开');
    assert.equal((await history.boundingBox()).y,before.y);
    await history.click();
    await dialog.locator('.history-item').first().waitFor({state:'detached'});
    assert.equal((await history.boundingBox()).y,before.y);
    await close();
  });
  await check('a door-lock status sensor uses the confirmed unlock action of its own device',async()=>{
    const entity='sensor.front_door_status',button='button.front_door_remote_unlock';
    await page.evaluate(({entity,button})=>{
      const h=moreInfoDemo.mock,device_id='sensor_backed_door_lock';
      h.states[entity]={entity_id:entity,state:'已上锁',attributes:{friendly_name:'门锁 锁状态'}};
      h.states[button]={entity_id:button,state:'unknown',attributes:{friendly_name:'门锁 远程解锁'}};
      h.entities[entity]={entity_id:entity,device_id};
      h.entities[button]={entity_id:button,device_id};
      window.softHomeMoreInfoConfig={entities:{[entity]:{device:'door_lock'}}};
      h.notify();
    },{entity,button});
    await emit({entityId:entity});
    const unlock=dialog.getByRole('button',{name:'解锁',exact:true});
    const promptPromise=page.waitForEvent('dialog'),click=unlock.click();
    const prompt=await promptPromise;
    assert.equal(prompt.message(),'确认解锁门锁？');await prompt.accept();await click;
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'button',service:'press',data:{},target:{entity_id:button}});
    await close();
    await page.evaluate(()=>{window.softHomeMoreInfoConfig={};});
  });
  await check('main lights render a six-lamp chandelier and their brightness still targets the main light',async()=>{
    await open('light.main');
    assert.equal(await dialog.locator('soft-home-entity-panel').evaluate(el=>el._config.device),'pendant_light');
    assert.equal(await dialog.locator('[data-art=chandelier]').count(),1);
    assert.equal(await dialog.locator('[data-lamp]').count(),6);
    assert.equal(await dialog.getByText('亮度',{exact:true}).filter({visible:true}).count(),1);
    assert.equal(await dialog.getByText('已开启',{exact:true}).filter({visible:true}).count(),1);
    const brightness=dialog.locator('input[data-control=brightness]');await brightness.fill('55');await brightness.dispatchEvent('input');await brightness.dispatchEvent('change');
    await page.waitForFunction(()=>moreInfoDemo.mock.calls.at(-1).target.entity_id==='light.main');
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1).data),{brightness_pct:55});
    await close();await open('light.wall');
    assert.equal(await dialog.locator('soft-home-entity-panel').evaluate(el=>el._config.device),'wall_light');
    assert.equal(await dialog.locator('[data-art=chandelier]').count(),0);await close();
  });
  await check('temperature and humidity preserve numeric units and bind separate HA history charts to the correct sensors',async()=>{
    for(const [entity,kind,unit] of [['sensor.temperature','temperature','°C'],['sensor.humidity','humidity','%']]){
      await open(entity);
      const component=dialog.locator('ha-more-info-history-and-logbook');await component.locator(`[data-trend=${kind}]`).waitFor();
      assert.equal(await component.evaluate(el=>el.entityId),entity);
      assert.equal(await component.evaluate(el=>el.hass===moreInfoDemo.root.hass),true);
      assert.match(await dialog.locator('.generic-detail-value').innerText(),new RegExp(unit));
      assert.equal(await component.locator(`[data-trend=${kind}] path[stroke="currentColor"]`).count(),1);
      const attributes=await dialog.locator('.entity-attributes').boundingBox();
      const chart=await component.boundingBox();
      assert.ok(attributes.y>=chart.y+chart.height);
      await close();
    }
  });
  await check('cleared unlock values retain the HA history/logbook element and history requests stay in the card',async()=>{
    const before=await page.evaluate(()=>moreInfoDemo.mock.calls.length);
    const nativeCount=await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length);
    await open('sensor.door_lock_unlock_event');
    assert.equal(await dialog.locator('.generic-detail-value').innerText(),'无');
    const historyElement=dialog.locator('ha-more-info-history-and-logbook');
    await historyElement.locator('.row').first().waitFor();
    assert.equal(await historyElement.locator('.row').count(),5);
    assert.equal(await historyElement.evaluate(el=>el.entityId),'sensor.door_lock_unlock_event');
    assert.equal(await historyElement.evaluate(el=>el.hass===moreInfoDemo.root.hass),true);
    await historyElement.evaluate(el=>{window.originalHistoryComponent=el;});
    await page.evaluate(()=>{moreInfoDemo.mock.states['sensor.door_lock_unlock_event']={...moreInfoDemo.mock.states['sensor.door_lock_unlock_event'],state:'无'};moreInfoDemo.mock.notify();});
    assert.equal(await historyElement.evaluate(el=>el===window.originalHistoryComponent&&el.hass===moreInfoDemo.root.hass),true);
    await historyElement.getByRole('button',{name:'显示更多',exact:true}).first().click();
    assert.equal(await dialog.locator('.native-history').evaluate(el=>el.getRootNode().activeElement===el),true);
    assert.equal(await page.evaluate(()=>history.state.dialog),'soft-home-more-info-dialog');
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),nativeCount);
    assert.equal(await page.evaluate(()=>moreInfoDemo.mock.calls.length),before);
    await close();
    await open('event.door_lock_unlock');
    assert.equal(await dialog.getByText('指纹开锁',{exact:true}).filter({visible:true}).count(),1);
    assert.equal(await dialog.locator('.generic-detail-value').innerText(),'指纹开锁');
    assert.equal(await dialog.locator('ha-more-info-history-and-logbook').evaluate(el=>el.entityId),'event.door_lock_unlock');
    await close();
  });
  await check('late HA history registration attaches only to the currently open entity',async()=>{
    const late=await browser.newPage();
    try{
      await late.addInitScript(()=>{window.softHomeDemoSkipHistory=true;});
      await late.goto(`http://127.0.0.1:${port}/demo/more-info.html?entity=sensor.door_lock_unlock_event`);
      const lateDialog=late.locator('soft-home-more-info-dialog');
      await lateDialog.getByText('正在加载历史与活动…',{exact:true}).waitFor();
      await lateDialog.getByRole('button',{name:'关闭设备详情',exact:true}).click();
      await late.waitForFunction(()=>!history.state?.dialog);
      await late.locator('[data-entity="sensor.temperature"]').click();
      await late.evaluate(async()=>{(await import('/demo/more-info-history.js')).installHistoryPreview();});
      const component=lateDialog.locator('ha-more-info-history-and-logbook');await component.waitFor();
      assert.equal(await component.evaluate(el=>el.entityId),'sensor.temperature');
      assert.equal(await component.locator('.row').count(),0);
    }finally{await late.close();}
  });
  await check('older separate history and logbook can attach after an in-card loading failure',async()=>{
    const missing=await browser.newPage();
    try{
      await missing.addInitScript(()=>{window.softHomeDemoSkipHistory=true;});
      await missing.goto(`http://127.0.0.1:${port}/demo/more-info.html?entity=sensor.door_lock_unlock_event`);
      const missingDialog=missing.locator('soft-home-more-info-dialog');
      await missingDialog.getByText('历史与活动暂不可用。',{exact:true}).waitFor();
      await missing.evaluate(()=>{
        customElements.define('ha-more-info-history',class extends HTMLElement{});
        customElements.define('ha-more-info-logbook',class extends HTMLElement{});
      });
      await missingDialog.locator('ha-more-info-history').waitFor({state:'attached'});
      for(const tag of ['ha-more-info-history','ha-more-info-logbook'])assert.equal(await missingDialog.locator(tag).evaluate(el=>el.entityId==='sensor.door_lock_unlock_event'&&el.hass===moreInfoDemo.root.hass),true);
    }finally{await missing.close();}
  });
  await check('read-only and offline entities show state without service controls',async()=>{
    await page.evaluate(()=>{window.softHomeMoreInfoConfig={entities:{'climate.ac':{device:'air_conditioner',read_only:true}}};});
    await open('climate.ac');
    assert.equal(await dialog.locator('[data-extra]').count(),0);
    assert.equal(await dialog.locator('.power').isVisible(),false);
    assert.equal(await dialog.getByRole('button',{name:'升高温度',exact:true}).count(),0);
    await close();
    await page.evaluate(()=>{window.softHomeMoreInfoConfig={};moreInfoDemo.mock.states['climate.ac']={...moreInfoDemo.mock.states['climate.ac'],state:'unavailable'};moreInfoDemo.mock.notify();});
    await open('climate.ac');assert.equal(await dialog.locator('.power').isVisible(),false);assert.equal(await dialog.locator('[data-extra]').count(),0);await close();
    await page.evaluate(()=>{moreInfoDemo.mock.states['climate.ac']={...moreInfoDemo.mock.states['climate.ac'],state:'off'};moreInfoDemo.mock.notify();});
  });
  await check('reported music player without volume readings can play, pause and skip with exact entity targets',async()=>{
    await open('media_player.music');
    for(const name of ['上一首','播放','下一首'])assert.equal(await dialog.getByRole('button',{name,exact:true}).isVisible(),true);
    assert.equal(await dialog.locator('input[type=range]').count(),0);
    assert.equal(await dialog.locator('.power').isVisible(),false);
    await dialog.getByRole('button',{name:'播放',exact:true}).click();
    await dialog.getByRole('button',{name:'暂停',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1)),{domain:'media_player',service:'media_play',data:{},target:{entity_id:'media_player.music'}});
    await dialog.getByRole('button',{name:'暂停',exact:true}).click();
    await dialog.getByRole('button',{name:'播放',exact:true}).waitFor();
    for(const [name,service] of [['上一首','media_previous_track'],['下一首','media_next_track']]){
      await dialog.getByRole('button',{name,exact:true}).click();
      await page.waitForFunction(service=>moreInfoDemo.mock.calls.at(-1).service===service,service);
      assert.equal(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1).target.entity_id),'media_player.music');
    }
    await page.evaluate(()=>{moreInfoDemo.mock.rejectNext=true;});
    await dialog.getByRole('button',{name:'播放',exact:true}).click();
    await dialog.locator('soft-home-entity-panel [role=alert]').waitFor();
    assert.equal(await page.evaluate(()=>moreInfoDemo.mock.states['media_player.music'].state),'paused');
    await close();
  });
  await check('reported media mute, volume, source and progress controls submit real supported service fields',async()=>{
    await page.evaluate(()=>{
      const state=moreInfoDemo.mock.states['media_player.music'];window.musicOriginal=state;
      moreInfoDemo.mock.states['media_player.music']={...state,attributes:{...state.attributes,supported_features:16447|1024|2048|4096,volume_level:.35,is_volume_muted:false,media_duration:240,media_position:30,source:'音乐',source_list:['音乐','蓝牙']}};
      moreInfoDemo.mock.notify();
    });
    await open('media_player.music');
    await dialog.getByRole('button',{name:'静音',exact:true}).click();
    await dialog.getByRole('button',{name:'取消静音',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>moreInfoDemo.mock.calls.at(-1).data),{is_volume_muted:true});
    await dialog.locator('select[data-control=media_source]').selectOption('蓝牙');
    await page.waitForFunction(()=>moreInfoDemo.mock.states['media_player.music'].attributes.source==='蓝牙');
    for(const [id,value,key,expected] of [['volume','60','volume_level',.6],['media_seek','80','seek_position',80]]){
      const slider=dialog.locator(`input[data-control=${id}]`);await slider.fill(value);await slider.dispatchEvent('input');await slider.dispatchEvent('change');
      await page.waitForFunction(({key,expected})=>moreInfoDemo.mock.calls.at(-1).data[key]===expected,{key,expected});
    }
    await close();
    await page.evaluate(()=>{moreInfoDemo.mock.states['media_player.music']=window.musicOriginal;moreInfoDemo.mock.notify();});
  });
  await check('Escape, browser back and HA close requests all release the modal',async()=>{
    await open('climate.ac');await page.keyboard.press('Escape');await page.waitForFunction(()=>!history.state?.dialog);
    assert.equal(await dialog.locator('dialog[open]').count(),0);
    await open('climate.ac');await page.goBack();await dialog.locator('dialog[open]').waitFor({state:'hidden'});
    await open('climate.ac');await emit({entityId:null});await page.waitForFunction(()=>!history.state?.dialog);
    assert.equal(await dialog.locator('dialog[open]').count(),0);
  });
  await check('loading the add-on twice is idempotent and disabling restores native routing',async()=>{
    await page.addScriptTag({url:`http://127.0.0.1:${port}/dist/soft-home-more-info.js?again=1`});
    await open('climate.ac');await close();
    const count=await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length);
    await page.evaluate(()=>softHomeMoreInfo.disable());await emit({entityId:'climate.ac'});
    assert.equal(await page.evaluate(()=>moreInfoDemo.root.nativeEvents.length),count+1);
    assert.equal(await dialog.locator('dialog[open]').count(),0);
    await page.evaluate(()=>softHomeMoreInfo.enable());
  });
  await check('mobile dialogs respect asymmetric safe areas and keep their controls reachable',async()=>{
    const edges=['top','right','bottom','left'];
    const setSafeArea=(insets={})=>page.evaluate(({edges,insets})=>{
      for(const edge of edges){
        const style=document.documentElement.style,key=`--safe-area-inset-${edge}`;
        if(edge in insets)style.setProperty(key,`${insets[edge]}px`);
        else style.removeProperty(key);
      }
    },{edges,insets});
    const assertSafe=async locator=>{
      const bounds=await locator.evaluate((el,edges)=>{
        const {top,right,bottom,left}=el.getBoundingClientRect();
        const distances={top,right:innerWidth-right,bottom:innerHeight-bottom,left};
        const style=getComputedStyle(document.documentElement);
        return edges.map(edge=>({edge,distance:distances[edge],inset:parseFloat(style.getPropertyValue(`--safe-area-inset-${edge}`))||0}));
      },edges);
      for(const {edge,distance,inset} of bounds)assert.ok(distance>=inset,`${edge}: ${distance}px overlaps the ${inset}px safe-area inset`);
    };

    await page.setViewportSize({width:390,height:460});
    await setSafeArea({top:59,bottom:34});
    await open('climate.ac');
    const detail=dialog.locator('dialog').first();
    await assertSafe(detail);
    await detail.locator('.content').evaluate(el=>el.scrollTop=el.scrollHeight);
    assert.ok(await detail.locator('.content').evaluate(el=>el.scrollTop>0),'long details scroll inside the dialog');
    await assertSafe(detail.locator('.close'));
    await close();

    await open('lock.front_door');
    await assertSafe(detail);
    await page.setViewportSize({width:844,height:390});
    await setSafeArea({top:28,right:24,bottom:21,left:59});
    await assertSafe(detail);
    await dialog.locator('.snapshot-button').click();
    const snapshot=dialog.getByRole('dialog',{name:'猫眼抓拍'});
    await assertSafe(snapshot);
    await assertSafe(snapshot.getByRole('img'));
    await snapshot.getByRole('button',{name:'关闭抓拍'}).click();
    await close();
    await setSafeArea();
  });
  await check('small screens contain the dialog and reduced motion is respected',async()=>{
    for(const width of [320,390,768]){
      await page.setViewportSize({width,height:844});await open('climate.ac');
      const bounds=await dialog.locator('dialog').evaluate(el=>({width:el.getBoundingClientRect().width,scroll:el.scrollWidth,client:el.clientWidth,left:el.getBoundingClientRect().left,right:el.getBoundingClientRect().right}));
      assert.ok(bounds.left>=0&&bounds.right<=width,JSON.stringify(bounds));assert.ok(bounds.scroll<=bounds.client,JSON.stringify(bounds));
      const closeBounds=await dialog.locator('.dialog-header .close').boundingBox();assert.ok(closeBounds.y>=0&&closeBounds.y+closeBounds.height<=844,'close button stays visible');await close();
    }
    await page.setViewportSize({width:320,height:844});
    for(const entity of ['light.main','cover.curtain','sensor.humidity','lock.front_door','media_player.music']){
      await open(entity);
      const fits=await dialog.locator('soft-home-entity-panel').evaluate(panel=>{
        const card=panel.shadowRoot.querySelector('ha-card');
        return card.scrollWidth<=card.clientWidth+1;
      });
      assert.ok(fits,`controls fit at 320 px for ${entity}`);
      await close();
    }
    await page.emulateMedia({reducedMotion:'reduce'});await open('climate.ac');
    assert.equal(await dialog.locator('.close').evaluate(el=>getComputedStyle(el).transitionDuration),'0s');await close();
  });

  fs.mkdirSync(path.join(root,'test-results'),{recursive:true});
  await page.setViewportSize({width:1440,height:1040});
  await page.evaluate(()=>{moreInfoDemo.mock.themes={darkMode:false};document.body.classList.remove('dark');moreInfoDemo.mock.notify();});
  await open('lock.washer_child_lock');await page.screenshot({path:path.join(root,'docs/more-info-child-lock-preview.png')});await close();
  await page.setViewportSize({width:320,height:844});await open('lock.washer_child_lock');
  const childBox=await dialog.locator('dialog').evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));assert.ok(childBox.scroll<=childBox.client);
  await page.screenshot({path:path.join(root,'test-results/child-lock-mobile.png')});await close();
  await page.setViewportSize({width:1440,height:1040});
  await open('light.main');await page.screenshot({path:path.join(root,'docs/more-info-main-light-preview.png')});await close();
  await open('sensor.temperature');await dialog.locator('[data-trend=temperature]').waitFor();
  await page.screenshot({path:path.join(root,'docs/more-info-temperature-preview.png')});await close();
  await open('sensor.humidity');await dialog.locator('[data-trend=humidity]').waitFor();
  await page.screenshot({path:path.join(root,'docs/more-info-humidity-preview.png')});await close();
  await page.setViewportSize({width:390,height:844});
  for(const entity of ['light.main','sensor.temperature','sensor.humidity']){
    await open(entity);const box=await dialog.locator('dialog').evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));assert.ok(box.scroll<=box.client);
    await page.screenshot({path:path.join(root,'test-results/'+entity.replace('.','-')+'-mobile.png')});await close();
  }
  await page.setViewportSize({width:1440,height:1040});
  await open('sensor.door_lock_unlock_event');await dialog.locator('ha-more-info-history-and-logbook .row').first().waitFor();
  await page.screenshot({path:path.join(root,'docs/more-info-history-preview.png')});await close();
  await page.setViewportSize({width:390,height:844});await open('sensor.door_lock_unlock_event');
  const historyBounds=await dialog.locator('dialog').evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));assert.ok(historyBounds.scroll<=historyBounds.client);
  await page.screenshot({path:path.join(root,'test-results/more-info-history-mobile.png')});await close();
  await page.setViewportSize({width:1440,height:1040});
  await open('media_player.music');await page.screenshot({path:path.join(root,'docs/more-info-music-preview.png')});await close();
  await page.setViewportSize({width:390,height:844});await open('media_player.music');
  const musicBounds=await dialog.locator('dialog').evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));assert.ok(musicBounds.scroll<=musicBounds.client);
  await page.screenshot({path:path.join(root,'test-results/more-info-music-mobile.png')});await close();
  await page.setViewportSize({width:1440,height:1040});
  await open('climate.ac');await page.screenshot({path:path.join(root,'docs/more-info-light-preview.png')});
  await page.evaluate(()=>{moreInfoDemo.mock.themes={darkMode:true};document.body.classList.add('dark');moreInfoDemo.mock.notify();});
  await page.screenshot({path:path.join(root,'docs/more-info-dark-preview.png')});
  await close();
  await page.setViewportSize({width:390,height:844});await open('climate.ac');
  await page.screenshot({path:path.join(root,'docs/more-info-mobile-preview.png')});
  assert.deepEqual(errors,[]);
  fs.writeFileSync(path.join(root,'test-results/more-info.json'),JSON.stringify({checks,errors},null,2));
  console.log('Global more-info browser checks passed; screenshots saved.');
}finally{await browser?.close();server.kill();}
