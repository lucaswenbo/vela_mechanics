腕上机械馆首次发布。一个离线 RPK 可按屏幕形状和比例自动布局，适用于支持 Vela JS 快应用和调试签名的设备。

**安装包使用 aiot-toolkit 默认调试签名。已完成六种尺寸的模拟器验证，尚未进行真机测试。** 请从本仓库的发布页下载并核对 SHA-256。默认调试证书无法独立证明发布者身份。

## 本版功能

- 在展厅选择行星齿轮组、陀飞轮、α 型斯特林发动机或四冲程发动机。支持调速、暂停、单步、分层拆装及零件说明。
- 点行星组角色栏切换固定件。灰色表示固定，金色表示输入，青色表示输出。倍率与固定方式保存在本地。
- 胶囊屏采用单列展厅和两排控制键。手环支持放大组装视图和逐个浏览零件。离开模型、进入后台或打开说明时停止动画。

## 安装

1. 下载下方的 `com.lucaswenbo.mechanics.debug.0.2.0.rpk`。也可下载 `Vela-Mechanics-v0.2.0.zip` 并解压，打开 `guide.html` 查看安装步骤与 24 张模拟器截图。
2. 确认具体设备、地区和固件允许安装第三方快应用并接受调试签名。使用支持该机型的 AstroBox 版本配对，核对设备后从本地安装入口选择 RPK。
3. 保持连接。安装成功后，从应用列表打开「腕上机械馆」。如果缺少本地安装入口或设备拒签，请停止安装并记录型号、固件与错误信息。

## 屏幕适配范围

| 屏幕 | 代表机型 |
| --- | --- |
| 192×490 | 小米手环 9 |
| 212×520 | 小米手环 10、11 |
| 336×480 | 小米手环 8 Pro、9 Pro、10 Pro |
| 432×514 | REDMI Watch 5、6 |
| 466×466 | Xiaomi Watch S3、S4、S4 Sport、S4 41mm、H1 |
| 480×480 | Xiaomi Watch S5、S1 Pro |

以上按屏幕规格适配，无法保证各地区固件均能安装。真机仍需验证签名、覆盖升级、连续触控、返回手势、熄屏恢复、流畅度、内存和功耗。详见[设备记录与教学简化](https://github.com/lucaswenbo/vela_mechanics/blob/v0.2.0/docs/DEVICE.md)。

## 构建与校验

- 源码提交为 `550ba6ba995fa8bf154f1cc69916517f16b0aefa`。使用 Node 24.22.3、npm 11、Python 3 和锁文件中的 aiot-toolkit 2.0.5。检出标签后依次执行 `npm ci`、`npm run lint`、`npm test`、`npm run build`。输出目录为 `dist/`，构建时间戳会影响哈希。
- 本地 15 项测试、编译后交互检查和归档校验通过。同一份 RPK 在六种尺寸的 Vela 5.0 模拟器上安装运行成功。官方 Codex 复审无新增问题。Copilot Lite 和 GitHub Actions 受账户账务限制，未启动。详见 [PR #2](https://github.com/lucaswenbo/vela_mechanics/pull/2)。
- RPK 大小为 471581 字节，SHA-256 为 `f4e4e0dcfd07dff8615b7f5345cecb300798c99a935d48eca3930ffb2257c1f9`。

项目采用 [PolyForm Noncommercial 1.0.0](https://github.com/lucaswenbo/vela_mechanics/blob/v0.2.0/LICENSE) 许可。

Required Notice: Copyright 2026 lucaswenbo and Vela Mechanics contributors.
