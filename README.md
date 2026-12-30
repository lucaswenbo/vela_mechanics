# 腕上机械馆 · Vela Mechanics

面向小米 Vela 手表的原创离线交互机械模型应用。仓库命名沿用 `vela_uno`、`vela_onestroke` 的 `vela_英文名` 格式。

**0.1.0 调试版**面向 REDMI Watch 6（432×514），同时按 466×466 圆屏布局检查。四个模型均可交互，真机签名、流畅度和手势仍需实测。没有正式 Release。

![展厅](docs/screens/home.png) ![行星组](docs/screens/gear.png)

## 操作与原理

- 在展厅选择模型。点标题看原理，点零件查看名称和作用，再点说明返回。说明打开时运动停止。
- 点倍率循环切换 0.25、0.5、1、2 倍。1 倍每秒推进 60° 演示相位。单步自动暂停并前进 10°。拆解与组装保留当前相位。返回展厅后重新进入，从初始相位播放。
- 行星组点角色栏切换固定项。灰色为固定件，金色为输入，青色为输出。倍率和固定方式保存在本地。
- 陀飞轮用单独的框架坐标和相对摆角展示往复振荡。α 型斯特林显示冷热双缸、同步曲柄和气体转移。四冲程给出曲轴角度和两只气门状态。详见[计算与验证记录](docs/DEVICE.md)。

## 构建调试包

使用 Node 24.22.3、npm 11、Python 3 和锁文件中的 aiot-toolkit 2.0.5。在仓库根目录运行以下命令。

```sh
npm ci
npm run lint
npm test
npm run build
```

构建时先生成 PNG，再用工具包默认调试证书打包。脚本执行编译后页面测试、校验 ZIP 条目和 CRC，打印字节数及 SHA-256。产物在 `dist/com.lucaswenbo.mechanics.debug.0.1.0.rpk`。包名为 `com.lucaswenbo.mechanics`。时间戳等构建信息会使不同批次哈希不同。GitHub Actions 的 `mechanics-debug` 压缩包包含对应 RPK 和校验值，保留七天。

## 安装

1. **REDMI Watch 6**　确认当前地区、固件和所用安装工具支持本地快应用及调试签名。可在支持此设备的 [AstroBox](https://github.com/AstralSightStudios/AstroBox-NG) 版本中，按引导配对并核对手表，选择本地安装，打开解压后的 `.rpk`。保持连接，成功后从应用列表打开「腕上机械馆」。缺少入口或拒签时停止，记录工具版本、固件和错误。该通道未在本机型实测。[小米官方真机调试](https://iot.mi.com/vela/quickapp/zh/tools/devicedebug/start.html)仅列特定合作方的 Watch S4。
2. **模拟器**　在 [AIoT-IDE](https://iot.mi.com/vela/quickapp/zh/guide/start/use-ide.html) 的[设备管理](https://iot.mi.com/vela/quickapp/zh/tools/emulator/create-emulator.html)中安装可自定义尺寸的 vela-watch-5.0，创建 432×514 矩形或 466×466 圆形配置。启动后用「安装 Rpk」选择该文件，再启动应用。命令行实测步骤见设备记录。

[完整需求与验收](docs/REQUIREMENTS.md) · [开发路线](docs/ROADMAP.md) · [设备检查表](docs/DEVICE.md)

## 开发与协作

- [开发与 AI Agent 规范](AGENTS.md)
- [贡献流程](CONTRIBUTING.md)
- [Codex + Copilot Lite 独立审查流程](docs/REVIEW.md)
- [Copilot 审查标准](.github/copilot-instructions.md)
- [安全问题报告](SECURITY.md)
- [初始化与迁移记录](docs/BOOTSTRAP.md)

通过功能分支和 PR 协作。按当前 HEAD 核实两套审查的实际回执，正式发布仍需维护者批准。

## 许可与标识

项目自有代码与原创资源在 [PolyForm Noncommercial License 1.0.0](LICENSE) 下提供；允许符合许可条款的非商业使用、研究、修改和分发，商业使用需向权利人获取另行授权。保留 [版权声明](NOTICE)，第三方依赖与资源遵循各自许可。非商业限制不等同于 OSI 认可的开源许可。

本项目为独立项目，不隶属于或获小米及任何钟表、发动机品牌授权。只使用有权使用的原创或许可素材，并记录来源。
