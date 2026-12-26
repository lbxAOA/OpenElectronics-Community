<div align="center">

# OpenElectronics Community Projects

Public KiCad 10 power-electronics project catalog for [OpenElectronics](https://github.com/lbxAOA/OpenElectronics).

[简体中文](README.zh-CN.md) · [Catalog JSON](catalog.json) · [OpenElectronics App](https://github.com/lbxAOA/OpenElectronics)

</div>

---

## Published Projects

| Project | Topology | Controller Package | Native Files | License |
| --- | --- | --- | --- | --- |
| [`LM2596 Buck`](projects/lm2596-to220-5-buck) | Buck | TO-220-5 | 5 files | Apache-2.0 |
| [`TPS61046 Boost`](projects/tps61046-bga6-boost) | Boost | BGA-6 | 5 files | Apache-2.0 |
| [`LM2735 SEPIC`](projects/lm2735-msop8-sepic) | SEPIC | MSOP-8 | 5 files | Apache-2.0 |
| [`LM25017 Fly-Buck`](projects/lm25017-wson8-flybuck) | Fly-Buck | WSON-8 | 7 files | Apache-2.0 |
| [`LM5001 Boost`](projects/lm5001-soic8-boost) | Boost | SOIC-8 | 5 files | Apache-2.0 |
| [`LM27761 Charge Pump`](projects/lm27761-wson8-pump) | Charge pump | WSON-8 | 5 files | Apache-2.0 |
| [`LMR12010 Buck`](projects/lmr12010-sot236-buck) | Buck | SOT-23-6 | 5 files | Apache-2.0 |
| [`LMR70503 Buck-Boost`](projects/lmr70503-bga8-buckboost) | Buck-Boost | BGA-8 | 5 files | Apache-2.0 |
| [`LM2598 Buck`](projects/lm2598-to220-7-buck) | Buck | TO-220-7 | 5 files | Apache-2.0 |

## Using with OpenElectronics

1. Open **OpenElectronics** and switch to **Community** (or use **Community import** in the Home drawer).
2. Search by part number, topology, package, tag, or author.
3. Click any project card or select multiple projects and click **Download**, then choose a destination folder (development workspace defaults to `project/`).
4. OpenElectronics downloads files over HTTPS from `raw.githubusercontent.com`, checks every file's byte length and SHA-256 against `catalog.json`, validates native KiCad 10 compatibility, and opens the project immediately.

## Contributing a KiCad 10 Project

1. Add a self-contained KiCad 10 project directory under `projects/<project-id>/` containing `.kicad_pro`, `.kicad_sch`, `.kicad_pcb`, and any project-local `.kicad_sym` / `.kicad_mod` / `sym-lib-table` / `fp-lib-table` files.
2. Do **not** include proprietary vendor SPICE `.lib` files, third-party PDFs, `.kicad_prl`, or solver output directories.
3. Add or update the project's entry in `catalog.json` with accurate file sizes and lowercase SHA-256 digests.
4. Run `node scripts/validate-catalog.mjs` before opening a pull request.
