# Semiconductor Value Chain · 3D Map（半导体产业链 3D 图谱）

An interactive, bilingual (中文 / English) 3D map of the semiconductor industry chain, from EDA tools and silicon wafers to AI servers and electric vehicles.

**Live demo:** https://sakulasa.github.io/semiconductor-value-chain/

## What it shows

- **8 stages, 17 core products, 60+ components** across upstream, midstream and downstream. Each component can be exploded and inspected in 3D.
- **Goods vs information:** solid lines carry physical goods (wafers, materials, tools, chips); dashed lines carry information (design files, process rules, product specs).
- **Inputs and outputs** for every stage, and a **mainstream vs leading-edge** contrast for each one (for example DUV vs EUV / High-NA, FinFET vs GAA, flip-chip BGA vs CoWoS-L).
- **"How it's made" animations** for 8 processes, from sand to wafer, through the fab loop and packaging, to the finished device.
- **Current examples:** NVIDIA Rubin (CoWoS-L, HBM4), TSMC N2 / A16, High-NA EUV. Facts were checked against company filings, official product pages and industry sources, listed in the in-page "Sources & credits".

## How to use

Hover to preview · click to drill in · scroll to go in or back · drag to orbit. Press **EN / 中文** to switch language.

## My role

I defined the brief and the accuracy standard (every fact must be sourced and current), directed the build, reviewed every iteration, and checked the industry facts and design choices. The code was written with Claude (Anthropic) as an AI coding assistant.

## Tech

Built with three.js (WebGL), vanilla JavaScript and HTML/CSS. It is a static site with no build step.

To run it locally, serve the folder over HTTP. Opening `index.html` directly will not load the 3D models. For example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

3D models, textures and data sources are credited in the page ("素材与数据来源 / Sources & credits"): Sketchfab models under CC BY 4.0, ambientCG and Poly Haven assets under CC0, and three.js under the MIT licence. Product and company names are trademarks of their owners.

## Licence

© 2026 Xueshan Peng. All rights reserved. See [LICENSE](LICENSE).
