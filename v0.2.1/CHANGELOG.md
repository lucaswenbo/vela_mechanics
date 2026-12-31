# 腕上机械馆 v0.2.1 · 正式签名版

快应用，版本号 0.2.1，版本代码 3，包名 `com.lucaswenbo.mechanics`。支持离线使用。

## 本次变化

- 使用项目专用证书执行 aiot release。应用逻辑和图稿沿用 v0.2.0，保留行星齿轮组、陀飞轮、斯特林发动机和四冲程发动机。
- 依据 AstroBox 小米设备目录整理 16 个设备选项、25 个设备代码。新增独立的机型对照表和按机型命名的文件，包含小米手环 11、11 NFC、10 Pro、REDMI Watch 6 和 Xiaomi Watch S5 41mm。
- 所有型号共用一个 RPK。应用启动时读取屏幕尺寸和形状，按胶囊、Pro 矩形、方表和圆表四种布局自动显示。

## 安装与升级

1. 使用支持当前设备和固件的 AstroBox 版本连接设备。在本地安装中选择快应用，打开 .rpk 文件。解压分机型合集后只选本机对应文件，或直接使用通用版。两个版本内容相同，只装一次。
2. 保持连接，安装完成后在应用列表打开「腕上机械馆」。如果所在地区或固件没有安装入口，不要强制安装。
3. 从调试版升级时签名已变。如提示签名冲突，确认可放弃旧版的播放倍率和固定件偏好后，卸载旧版再安装。今后沿用相同正式证书。

## 验证边界

维护者反馈先前版本已验证。正式签名版通过本地 lint、15 项自动化测试、编译页测试、签名及包体检查。对 25 个型号代码分别传入对应的屏幕参数，模拟报告屏幕形状和仅报告尺寸两种情形，每种运行四个模型，共 200 次。该测试验证编译页逻辑，不模拟芯片、蓝牙、系统签名策略或真机性能。

v0.2.0 已有六种尺寸的模拟器运行记录。本次未逐台实测正式包。设备列表为布局测试目标，具体以设备、固件和地区为准。投稿时只选择已实际验证的型号。

## 校验与可复现构建

- 源码基线为 lucaswenbo/vela_mechanics 的 550ba6ba995fa8bf154f1cc69916517f16b0aefa。合并前的 f9be4e4 已获 Codex 审查，合并结果无文件差异。Copilot 当时因额度或账务问题未运行。
- 使用 Node 24.24.0、npm 11.21.3、Python 3 和仓库锁定的 aiot-toolkit 2.0.5。
- 在源码副本中执行 npm ci、npm run lint、npm test、npm run build。仅在打包副本的 src/manifest.json 将 versionName 改为 0.2.1、versionCode 改为 3。将自有证书和对应私钥置于本机 sign/release 目录，文件分别为 certificate.pem 和 private.pem。执行 node_modules/.bin/aiot release 和 node scripts/smoke.mjs。构建时间戳会使重新构建的哈希不同。
- 如需复跑机型检查，把发布目录的 matrix.json 和 matrix.mjs 放在源码根目录同级的 checks 目录，从源码根目录运行 node ../checks/matrix.mjs。
- 项目证书 SHA-256 为 14:B4:C2:C3:59:40:C9:54:14:F2:A0:2A:DA:4D:A1:6A:EB:9F:E3:66:12:B2:40:3A:C7:F3:35:E6:20:5F:15:BD。公开证书随包提供。请勿上传签名私钥。
- 设备目录 https://github.com/AstralSightStudios/AstroBox-Repo/blob/main/devices_v2.json
