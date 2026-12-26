<div align="center">

# OpenElectronics 社区公共工程库

面向 [OpenElectronics](https://github.com/lbxAOA/OpenElectronics) 的公开 KiCad 10 电力电子工程目录。

[English](README.md) · [目录索引 catalog.json](catalog.json) · [OpenElectronics 主仓库](https://github.com/lbxAOA/OpenElectronics)

</div>

---

## 已收录工程

| 工程名称 | 拓扑 | 控制器封装 | 原生文件数 | 许可证 |
| --- | --- | --- | --- | --- |
| [`LM2596 Buck`](projects/lm2596-to220-5-buck) | Buck | TO-220-5 | 5 个文件 | Apache-2.0 |
| [`TPS61046 Boost`](projects/tps61046-bga6-boost) | Boost | BGA-6 | 5 个文件 | Apache-2.0 |
| [`LM2735 SEPIC`](projects/lm2735-msop8-sepic) | SEPIC | MSOP-8 | 5 个文件 | Apache-2.0 |
| [`LM25017 Fly-Buck`](projects/lm25017-wson8-flybuck) | Fly-Buck | WSON-8 | 7 个文件 | Apache-2.0 |
| [`LM5001 Boost`](projects/lm5001-soic8-boost) | Boost | SOIC-8 | 5 个文件 | Apache-2.0 |
| [`LM27761 Charge Pump`](projects/lm27761-wson8-pump) | Charge pump | WSON-8 | 5 个文件 | Apache-2.0 |
| [`LMR12010 Buck`](projects/lmr12010-sot236-buck) | Buck | SOT-23-6 | 5 个文件 | Apache-2.0 |
| [`LMR70503 Buck-Boost`](projects/lmr70503-bga8-buckboost) | Buck-Boost | BGA-8 | 5 个文件 | Apache-2.0 |
| [`LM2598 Buck`](projects/lm2598-to220-7-buck) | Buck | TO-220-7 | 5 个文件 | Apache-2.0 |

## 在 OpenElectronics 中搜索与下载

1. 打开 **OpenElectronics**，进入 **社区** 页面（或使用主页左侧栏的 **社区导入**）。
2. 按器件型号、电路拓扑、封装、标签或作者进行搜索。
3. 点击任意工程卡片，或勾选多个工程后点击 **下载**，选择本地保存目录（开发环境默认定位至 `project/`）。
4. OpenElectronics 会从 GitHub 校验每个文件的字节数与 SHA-256 摘要及 KiCad 10 原生格式，通过后直接打开并记入最近项目。

## 贡献社区工程

1. 在 `projects/<project-id>/` 下添加自包含的 KiCad 10 工程文件（`.kicad_pro`、`.kicad_sch`、`.kicad_pcb` 及项目本地符号/封装库）。
2. 请**勿**提交受厂商版权限制的 SPICE `.lib`、厂商 PDF 数据手册、`.kicad_prl` 或仿真输出缓存目录。
3. 在 `catalog.json` 中登记或更新工程元数据、文件大小与小写 SHA-256 校验值。
4. 提交 Pull Request 前请运行 `node scripts/validate-catalog.mjs` 确保校验通过。
