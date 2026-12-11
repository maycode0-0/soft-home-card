# Soft Home · 全局设备详情

启用扩展后，从仪表盘、实体列表或设置页面打开普通实体详情，都会进入同一个 Soft Home 弹窗。常用操作保留柔光布局，详情下方可展开「更多设备控制」和「状态属性」，并查看 HA 的历史与活动。点开关联实体后可用弹窗左上角返回。

![浅色空调详情](more-info-light-preview.png)

[深色预览](more-info-dark-preview.png) · [手机预览](more-info-mobile-preview.png) · [本地交互预览](http://127.0.0.1:8124/demo/more-info.html)

[音乐播放器预览](more-info-music-preview.png)：已补全播放／暂停、上一首／下一首。设备未上报音量值时也能显示支持的播放按钮。

[开锁历史与活动预览](more-info-history-preview.png)：当前值为“无”时，过去的开锁记录仍可查看。本地预览使用示例记录，安装后由 HA 自身的历史与活动组件读取真实数据。

[主灯大吊灯预览](more-info-main-light-preview.png) · [温度变化曲线](more-info-temperature-preview.png) · [湿度变化曲线](more-info-humidity-preview.png)

[童锁预览](more-info-child-lock-preview.png)：设备按键保护使用独立童锁面板，显示“童锁已开启／关闭”和对应操作；真实门锁保留门把手造型。

## 通过 HACS 更新（推荐）

在 HACS 安装 Soft Home v1.4.0 或更新版本。将 `configuration.yaml` 现有 `frontend.extra_module_url` 中 Soft Home 的旧链接替换为这一条，保留已有的其他模块和主题配置。

```yaml
frontend:
  extra_module_url:
    - /hacsfiles/soft-home-card/soft-home-more-info-loader.js
```

检查配置并重启 HA 一次。之后在 HACS 升级 Soft Home，再刷新浏览器或重新打开 Companion App。入口会读取 HACS 已安装文件的响应头并生成带版本标识的地址，YAML 里无需填写 `v` 或 `build`。

如果当前 HACS 版本还没有这个入口文件，可将 [入口文件](../dist/soft-home-more-info-loader.js) 放到 `/config/www/soft-home/`，并将上面的地址换成 `/local/soft-home/soft-home-more-info-loader.js`。它同样会读取 HACS 安装的详情扩展。需要先在 HACS 安装提供 `soft-home-more-info.js` 的 Soft Home 版本。

## 手动安装到 HA

1. 下载仓库中的 [`dist/soft-home-more-info.js`](../dist/soft-home-more-info.js)。这个文件已内置设备卡片的渲染逻辑，无需 card-mod、browser_mod 或额外图片文件。
2. 在 HA 配置目录的 `www` 下创建 `soft-home` 文件夹，将文件放到：

   ```text
   /config/www/soft-home/soft-home-more-info.js
   ```

   你的文件编辑器如果将配置目录显示为 `homeassistant/`，对应位置就是 `homeassistant/www/soft-home/soft-home-more-info.js`。JS 放在 `www` 下，主题 YAML 继续放在 `themes` 下。
3. 在 `configuration.yaml` 已有的 `frontend:` 中加入 `extra_module_url`。和柔光主题一起使用时，完整示例如下：

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
     extra_module_url:
       - /local/soft-home/soft-home-more-info.js?v=1.6.0
   ```

   只合并已有配置，不重复添加 `frontend:`。已有其他 `extra_module_url` 项目时，把新地址追加到列表。原主题目录和已有主题加载方式可以保留。
4. 检查 HA 配置后，**重启 HA 一次**，再刷新浏览器或 Companion App。新增全局模块需要重新加载前端配置，`frontend.reload_themes` 只重载主题颜色，不会加载此 JS。
5. 打开任意一个空调实体的普通详情，测试温度、模式和设备支持的风速／预设参数。向下展开「更多设备控制」可使用 HA 提供的空调控件。

`extra_module_url` 可让设置页直接加载扩展。已有的 HACS 设备卡片可以保留，手动安装的扩展独立更新。

更新时替换 JS，将 URL 的缓存版本参数改为 `v=1.6.0`，再重启 HA 并刷新前端。以后更新时使用对应的数字版本。文件可通过 HA 地址 `/local/soft-home/soft-home-more-info.js?v=1.6.0` 检查是否能访问。

## 替换范围

| 实体 | 柔光详情 |
| --- | --- |
| `climate` | 空调／地暖插画、设定温度、实际读数、运行模式、支持的风速与摆风；预设、目标湿度、温度上下限按实体能力显示 |
| `light` | 灯具插画、亮度、支持的色温与颜色；“主灯／吊灯”识别为六灯头大吊灯，壁灯、灯带、射灯等使用对应外观 |
| `cover` | 窗帘／幕布／升降支架；打开、停止、关闭与实际行程；车库门等使用通用面板 |
| `water_heater`、`vacuum` | 热水与清扫的现有 Soft Home 控件 |
| `lock` | 真实门锁提供上锁／解锁、最近开门和已绑定的门锁功能；欧瑞博可浏览本地抓拍及打开授权面板；童锁使用独立的按键保护面板；要求 PIN 时在弹窗内使用 HA 门锁控件 |
| `camera` | 点卡片右上角齿轮进入详情。支持切换设备提供的分辨率、操作可用的云台，以及打开绑定的回放日期与时间实体。欧瑞博原生云台在暂停预览时也可操作 |
| `media_player` | 播放／暂停、切歌、停止、音量、静音、输入源和播放进度按实体能力显示，其他媒体选项在「更多设备控制」中查看 |
| `fan`、`switch`、`input_boolean` | 开关与支持的风速／预设模式 |
| `number`、`input_number`、`select`、`input_select` | 实体上报的数值范围、步长与选项 |
| `button`、`input_button` | 已有可执行按钮 |
| `sensor`、`binary_sensor`、`event` | 读数／事件类型、折叠属性，以及 HA 原生历史图与活动记录 |
| 其他已有状态的实体 | 通用状态、属性及 HA 提供的对应设备控件，例如安防主机和日期时间 |

控件按实体能力和当前服务生成；离线、未知、断线或只读时限制操作。扩展不创建集成、实体或设备参数，也不会把尚未上报的服务结果当成真实读数。全局打开时按当前实体所属的物理设备匹配已有绑定；从 Soft Home 卡片打开时保留该卡片的绑定与只读配置。

灯具识别会读取实体名称、实体 ID 和设备注册表中的名称。已经在卡片中明确选了「壁灯」，或通过配置指定了外观时，保留该选择；已有主灯卡片需要在编辑器中把设备类型改成「吊灯」，对应 YAML 为 `device: pendant_light`。

童锁根据实体名称、实体 ID、实体注册表名称中的“童锁／儿童锁／child lock／control lock／panel lock／button lock”识别，或使用当前卡片明确绑定的 `washer.child_lock` 实体。设备名称本身不作为童锁依据，避免将同一设备上的真实门锁误判。`lock` 型童锁调用本实体的上锁／解锁服务，`switch` 和 `input_boolean` 型童锁调用本实体的开关服务；关闭时确认文案为“确认关闭童锁？”。`sensor` 和 `binary_sensor` 型童锁只显示状态和历史。离线、只读、服务缺失或状态切换中不提供童锁操作。

HA 设置页中的实体管理、完整历史和日志页面可从其各自入口打开。带专门上下文的详情请求仍使用 HA 对应的流程。第三方页面可通过标准 `hass-more-info` 事件打开柔光详情。

## 历史与活动

对于启用了历史或活动的实体，详情会嵌入 HA 已注册的 `ha-more-info-history-and-logbook` 组件，或兼容的独立历史／活动组件。扩展将当前登录会话和同一个实体 ID 传给它们，历史时间轴、活动列表、时间范围和数据读取沿用 HA 自身的实现与权限。

开锁事件当前回到“无”时，历史列表仍可查看。`event` 实体显示上报的事件类型，历史由 HA 组件处理。新版 HA 组件可通过「显示更多」打开完整的历史或活动页面，旧版组件发出的详情事件会定位到弹窗内的历史区域。组件尚在加载时显示等待提示，缺少兼容组件时显示不可用提示。

温度、湿度等数值传感器由同一原生历史组件显示变化曲线，保留对应实体、数值单位和 HA 的历史查询功能。分别打开温度或湿度实体即可查看各自曲线；需要在 Recorder 中保留这些实体的历史。预览中的温湿度曲线使用本地示例数据，实际安装后显示的内容以 HA 查询结果为准。

真实数据是否存在，仍取决于 HA 的 Recorder／活动日志配置、保留时间及当前账户权限。预览页的历史组件和记录是本地示例，只用于验证接入、状态更新和导航，不能替代目标 HA 版本的实机验证。

## 恢复原生面板

移除 `extra_module_url` 列表中的这一条地址，保留其他配置，重启 HA 并刷新客户端即可。主题 YAML 和已有卡片配置可以继续使用。

临时测试时，也可在当前浏览器控制台执行：

```js
window.softHomeMoreInfo.disable(); // 当前页面恢复原生入口
window.softHomeMoreInfo.enable();  // 当前页面重新启用
```

这些开关只作用于当前页面，刷新后按安装配置加载。需要排除个别实体或类型时，可以在当前页面设置：

```js
window.softHomeMoreInfoConfig = {
  exclude_domains: ["camera"],
  exclude_entities: ["climate.study"],
};
```

## 验证与兼容

使用 HA 标准的 `hass-more-info`／`show-dialog`／`dialog-closed` 接口，通过 HA 的 `provideHass` 获取状态更新；不修改 HA 核心文件或替换原生组件定义。浏览器返回键由 HA 弹窗管理器处理，Esc、点击背景和关闭按钮同样可关闭弹窗。

浏览器回归使用本地 HA 接口模拟，覆盖更多设备控件和历史组件的延迟加载、关联实体切换与返回、摄像头播放和回放日期、PIN 门锁组件接入、只读和离线状态以及手机布局。实际 HA 的设备读数、历史记录和控件可用性取决于安装版本与集成。

开发验证：`npm run build`、`npm run check`、`npm test`、`npm run test:more-info`。本地预览运行 `npm run demo` 后打开 `/demo/more-info.html`，可在「仪表盘入口」和「设置与实体列表入口」中分别打开设备。
