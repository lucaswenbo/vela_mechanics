# 设备、运动学与验证

## 目标和实现依据

维护者确认目标为 REDMI Watch 6。[小米规格](https://www.mi.com/global/product/redmi-watch-6/specs/)列出 2.07 英寸矩形 AMOLED、432×514、324 PPI。地区、固件、实际 API 等级、可用应用内存与安装权限未取得。圆屏参考[官方多屏表](https://iot.mi.com/vela/quickapp/zh/guide/multi-screens/)的 466×466 规格。

- 按[多屏适配规范](https://iot.mi.com/vela/quickapp/zh/guide/multi-screens/specs.html)设 designWidth 466，矩形媒体查询增加按钮和卡片尺寸。模型台宽 420，点击走透明层的[本地坐标](https://iot.mi.com/vela/quickapp/zh/components/general/events.html)，逆旋转后由前往后测试简化命中区。不绑定边缘滑动。
- 官方[组件目录](https://iot.mi.com/vela/quickapp/zh/components/)未列浏览器画布。逐齿组件会增加节点。改用本地 [PNG](https://iot.mi.com/vela/quickapp/zh/components/basic/image.html)、绝对定位和[旋转](https://iot.mi.com/vela/quickapp/zh/components/general/animation-style.html)。在 5.0 镜像上动态 transform 采用编译器对应的 JSON 字符串与 px 中心，普通内联 rotate 字符串和百分比中心曾分别导致不转和偏心。此次 manifest 声明 minAPILevel 2，只测了下述镜像。
- 单模型最多 11 个零件图层。仅在页面及应用可见、播放且没有说明时调度一个 80 ms 定时器，单次最多追赶 150 ms。复用图层和运动状态，更新变化字段。[生命周期](https://iot.mi.com/vela/quickapp/zh/guide/framework/script/lifecycle.html)切换时停表，恢复时重建时间基准。未申请常亮、后台、网络或传感器能力。
- 只声明 [system.storage](https://iot.mi.com/vela/quickapp/zh/features/data/storage.html)，按用户操作串行保存版本、倍率索引和固定方式。非法值或未知版本回退，存储失败仍可在本次使用。没有每帧写入。

## 教学边界

- 行星组模数 4，分度半径 36、30、96，中心距 66。等距装配条件为 (18+48)/3=22。内齿圈初相移半齿，15 齿行星轮的两端分别对齿与齿槽。按每次输入角增量计算行星架，满足 `18Δs + 48Δr = 66Δc`，行星轮相对行星架的增量为 `-18(Δs-Δc)/15`。切换只影响后续增量。齿廓为示意梯形，未计算接触应力。
- 固定齿圈时太阳轮输入，架输出为输入的 3/11。固定太阳轮时齿圈输入，架输出为 8/11。固定架时太阳轮输入，齿圈反转为 -3/8。
- 陀飞轮每圈显示八次往复，摆角为相对框架的 ±105°，过中点示意擒纵轮走半齿。省略擒纵叉与游丝形变。
- α 型斯特林用同步带连接平行双轴，热缸领先 90°。等缸径下按热端容积占比变化指示流向，不计算温压、效率或回热器损耗。
- 两种发动机均使用精确曲柄滑块几何。曲柄销为 `(r sin θ, -r cos θ)`，活塞销纵坐标为 `-r cos θ - √(L² - r² sin² θ)`。L=91，斯特林 r=27，四冲程 r=32。四冲程每 180° 切换一次，进排气门按正弦升程开闭，360° 点火，不含提前角与重叠。

## 调试包验证

2026-12-30，代码提交 `55ccab6`，0.1.0，469458 字节。此批 RPK 的 SHA-256 为 `a32b410ff36ebdb8c06ce1595adbb103dc60367a06f294d096bc58602185ee36`。Node 24.22.3、npm 11.19.1、aiot-toolkit 2.0.5。安装锁定依赖、lint、12 项测试、构建、编译后页面冒烟及归档校验通过。每模型模拟一小时是注入时间的逻辑测试。编译后脚本用存储和定时器替身跑 80 次切页、隐藏、单步、拆装、返回和重启恢复。

使用 @aiot-toolkit/emulator 2.0.5、Linux x86_64 模拟器 0.1.0、vela-watch-5.0 20250716，320 dpi。使用 SDK 配套 adb 对已启动的模拟器执行以下步骤，观察安装结果、启动日志，再用 SDK 的 sendMouse 和 getScreenshot 检查交互。

```sh
adb push dist/com.lucaswenbo.mechanics.debug.0.1.0.rpk /data/museum.rpk
adb shell pm install /data/museum.rpk
adb shell am start com.lucaswenbo.mechanics
```

432×514 矩形模拟器安装成功。核对[首页](screens/home.png)、[齿轮组](screens/gear.png)、[拆解](screens/split.png)、[命中太阳轮](screens/sun.png)、[陀飞轮](screens/watch.png)、[斯特林](screens/hot.png)，以及[进气](screens/intake.png)、[压缩](screens/compress.png)、[做功](screens/power.png)、[排气](screens/exhaust.png)。两张间隔 500 ms 以上的暂停截图哈希一致，单步后不同。连续切换固定件和倍率有对应存储记录，模拟器重启并覆盖安装后恢复到此前选择的 2 倍与固定太阳轮。初版四冲程运行中一次 adb free 采样，模拟器全系统 Umem 使用 7043392 字节。该值包括系统，不能推算真机应用内存或帧率。

首轮审查后复测了行星组的配色。依次切换[固定太阳轮](screens/fixed-sun.png)与[固定行星架](screens/fixed-carrier.png)，在暂停、拆解、重新组装和说明页中核对固定件、输入和输出的颜色。

466×466 圆形配置也已安装并运行。SDK 返回完整方形帧，检查[展厅](screens/round-home.png)、[行星组](screens/round-gear.png)、[拆解](screens/round-split.png)、[陀飞轮](screens/round-watch.png)、[分层](screens/round-watchSplit.png)、[斯特林](screens/round-hot.png)、[说明](screens/round-info.png)和[四冲程](screens/round-cycle.png)。以像素中心到屏幕中心距离核查裁切，任一 RGB 通道 ≥84 的可见亮部最远约 226.2 px，均在半径 233 px 内。此检查只覆盖采样帧，卡片暗色背景可延伸至边沿。

圆屏复测有一次自动化短按未进入陀飞轮拆解，后续脚本坐标随之错位。延长按压及点击间隔后重测成功。仍需真机确认连续触控表现。

早期验证时，在运行中直接覆盖安装并紧接着 stop/start，模拟器调试器发生原生崩溃（InspectorServer、uv_loop_init）。改用冷启动后完成安装验证。未连接 IDE 的调试通道与未启用的 .jsc 文件探测有日志，实际包加载 JS。真机升级及快速重启仍需单测。

## 资源与许可

零件、应用图标和缩略图为本项目 AI 辅助编写的几何图稿，由 scripts/art.cjs 在构建期生成。表端使用系统字体，无外部品牌素材。截图来自本项目的模拟器运行。npm 构建工具为 aiot-toolkit 2.0.5（ISC）、@resvg/resvg-js 2.6.2（MPL-2.0）和 ESLint 9.39.2（MIT）。传递依赖和来源见 package-lock.json。未将模拟器、开发工具、私钥或独立字体文件打入 RPK。

## 真机待验

按日期、版本、commit、SHA-256、设备地区、固件、安装工具及版本记录以下结果。

1. 本地安装与调试签名、冷启动、覆盖安装、应用列表图标、快速重启。
2. 四模型完整交互，尤其是小气门、行星架与游丝的点击，拆装后名称和角色一致性，圆角、字体、返回手势和连续操作。
3. 各倍率下长期运行的帧率、峰值内存、耗电及温度。反复切页、熄屏和唤醒后确认生命周期是否触发、无后台刷新和时间跳变。
4. 退出与重启后倍率和固定方式恢复，验证存储异常时的降级。圆屏真机另验屏幕遮挡与系统手势。
