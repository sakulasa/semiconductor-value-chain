// 所有文字内容：每个文本字段都是 [中文, English]
export const ZONES={
  up:{n:['上游','Upstream'],sub:['工具 · 材料 · 设备','Tools · materials · equipment'],c:0x3ee6c4,css:'#3ee6c4'},
  mid:{n:['中游','Midstream'],sub:['设计 · 制造 · 封测','Design · fabrication · packaging'],c:0x4da3ff,css:'#4da3ff'},
  down:{n:['下游','Downstream'],sub:['终端应用','End markets'],c:0xff6ad5,css:'#ff6ad5'}
};

export const UI={
  title:['半导体产业链全景','The Semiconductor Value Chain'],
  tagline:['从原材料到终端：8 个环节、17 类核心产品与 60 余个关键部件的结构化拆解','From raw materials to end devices: a structured view of 8 stages, 17 core products and 60+ critical components'],
  load:['正在加载三维场景…','Loading 3D scene…'],
  overview:['全景','Overview'],
  pos:['价值链位置','Position'],out:['核心产出','Output'],how:['业务流程','Process'],
  mkt:['竞争格局','Competitive landscape'],src:['来源','Source'],
  g:['主要参与者 · 全球','Key players · global'],c:['主要参与者 · 中国','Key players · China'],
  bar:['进入壁垒','Barriers to entry'],ai:['AI 驱动因素','AI as a demand driver'],
  items:['本环节核心产品','Core products in this stage'],
  acc:['按公开规格建模','Built to published dimensions'],tierMain:['主流','Mainstream'],tierEdge:['前沿','Leading edge'],ioT:['输入与输出','Inputs and outputs'],ioIn:['输入','In'],ioOut:['输出','Out'],ioFrom:['来自','from'],ioTo:['去向','to'],ioExt:['链外','outside the chain'],ioFb:['信息反馈','Information feedback'],lgGoods:['实物流','Goods'],lgInfo:['信息流','Information'],tierST:['主流与前沿','Mainstream vs leading edge'],flowIn:['输入','In'],flowOut:['输出','Out'],sch:['示意模型','Schematic model'],
  credits:['素材与数据来源','Sources and credits'],
  note:['数据来自公开研究机构，统计口径与时间以各条来源为准；所列公司仅为示例，不构成投资建议。','Figures are from public research providers; scope and dates follow each cited source. Companies listed are illustrative and do not constitute investment advice.'],
  role:['功能定位','Function'],spec:['关键参数','Key facts'],mk:['主要厂商','Key suppliers'],
  parts:['结构拆解（场景中已展开，可直接点击部件）','Component breakdown (exploded in the scene; click any part)'],
  partOf:['部件','Component'],supplier:['主要供应商','Main suppliers'],others:['同一产品的其他部件','Other components'],
  product:['核心产品','Core product'],
  station:['第 {i} / 8 环节','Stage {i} of 8'],
  watch:['查看制造流程','View the manufacturing process'],
  nSteps:['{n} 个步骤','{n} steps'],
  procTitle:['制造流程','Manufacturing process'],
  play:['播放','Play'],pause:['暂停','Pause'],back:['← 返回图谱','← Back to map'],
  kbHint:['← → 切换步骤 · 空格 暂停','← → change step · Space pause'],
  introH:['理解半导体产业链的三个要点','Three points to frame the value chain'],
  introSub:['悬停预览，单击或滚轮进入环节与单元，Esc 或向下滚轮返回上一层。','Hover to preview; click or scroll up to drill into a stage or unit; press Esc or scroll down to step back.'],
  introSubT:['轻点进入环节与单元，拖动环视，点顶部路径返回上一层。','Tap to drill into a stage or unit, drag to orbit, and tap the path at the top to step back.'],
  tTap:['轻点','Tap'],tTapD:['进入','drill in'],tDrag:['拖动','Drag'],tDragD:['环视','orbit'],tBack:['顶部路径','Top path'],tBackD:['返回','back'],
  start:['进入图谱','Enter the map'],
  tipStage:['单击进入该环节','Click to open this stage'],
  tipItem:['{n} 个关键部件 · 单击聚焦','{n} key components · click to focus'],
  tipPart:['单击查看部件说明','Click for component detail'],
  gHover:['悬停','Hover'],gHoverD:['预览','preview'],
  gClick:['单击','Click'],gClickD:['进入','drill in'],
  gWheel:['滚轮','Scroll'],gWheelD:['进入 / 返回','in / back'],
  gPinch:['双指捏合','Pinch'],mload:['正在加载 3D 模型','Loading 3D models'],gPinchD:['逐级返回','step back'],
  gDrag:['三指拖动','3-finger drag'],gDragD:['环视','orbit'],
  lang:['EN','中文'],
  noWebGL:['当前浏览器不支持 WebGL，无法显示三维场景。','This browser does not support WebGL, so the 3D scene cannot be displayed.']
};
export const INSIGHTS=[
 {h:['三段式分工','Three-tier structure'],d:['上游提供工具、材料与设备，中游完成设计、制造与封测，下游将芯片集成至手机、服务器与汽车。终端需求波动沿链条逐级传导至上游。','Upstream supplies software, materials and equipment; midstream designs, fabricates and packages chips; downstream integrates them into phones, servers and cars. End-demand swings propagate back upstream.']},
 {h:['关键瓶颈环节','Key chokepoints'],d:['EUV 光刻机由 ASML 独家供应；台积电占全球晶圆代工七成以上；EDA 三家厂商合计份额超八成。产业链高度全球化，单点中断即影响全链。','ASML is the sole EUV scanner supplier; TSMC holds over 70% of global foundry revenue; three firms control over 80% of EDA. The chain is so global that one failure point stalls it all.']},
 {h:['AI 重塑产业链','AI is reshaping the chain'],d:['AI 服务器拉动 GPU、HBM（高带宽内存）、CoWoS 先进封装与最先进制程需求；封装与存储由配套环节转为产能瓶颈。','AI servers drive demand for GPUs, HBM memory, CoWoS packaging and leading-edge nodes. Packaging and memory, once secondary, are now capacity bottlenecks.']}
];

export const STAGES=[
{id:'eda',zone:'up',n:['EDA / IP','EDA / IP'],x:-21,z:-14,
 io:{in:[[['芯片设计团队的设计需求','Design teams’ requirements'],'design','fb'],[['晶圆厂工艺设计套件（PDK）','Foundry process design kits (PDK)'],'fab','fb']],out:[[['EDA 软件与 IP 授权','EDA software and IP licences'],'design']]},
 tierS:{m:['单芯片数字设计全流程工具：综合、布局布线、仿真验证。','Full flow for single-die digital design: synthesis, place-and-route, verification.'],e:['2.5D / 3D 多芯片协同设计与 AI 自动优化，如 Synopsys 3DIC Compiler、3DSO.ai。','2.5D/3D multi-die co-design and AI-driven optimisation, e.g. Synopsys 3DIC Compiler and 3DSO.ai.']},
 s:['芯片设计的软件工具（EDA）与预验证模块（IP），是数十亿晶体管级设计的前提。','Design software (EDA) and pre-verified blocks (IP), without which billion-transistor chips cannot be designed.'],
 kpi:['三巨头合计份额超 85%','Top three hold over 85% combined'],
 pos:['上游工具层，直接服务芯片设计企业。','Upstream tool layer serving chip design firms directly.'],
 out:['EDA：软件授权，以年度订阅为主；IP：前期授权费（license）+ 按出货量计提的版税（royalty）。','EDA: annual software subscriptions. IP: upfront license fee plus per-unit royalties.'],
 how:['RTL（寄存器传输级）编码 → 逻辑综合为门级电路 → 布局布线（Place & Route）→ 仿真与签核（Sign-off）→ 输出 GDSII 版图文件。','RTL coding → logic synthesis into gates → place-and-route → simulation and sign-off → GDSII layout file.'],
 g:['Synopsys','Cadence','Siemens EDA','Arm (IP)'],c:[['华大九天','Empyrean'],['概伦电子','Primarius'],['广立微','Semitronix'],['芯原股份（IP）','VeriSilicon (IP)']],
 mkt:['高度集中，三巨头合计份额超过 85%。2025 财年收入：Synopsys 约 70.5 亿美元（下半年起并表 Ansys），Cadence 约 53 亿美元。','Highly concentrated: the top three hold over 85% combined. FY2025 revenue: Synopsys about US$7.05bn (Ansys consolidated from Q3), Cadence about US$5.3bn.'],src:['SemiAnalysis，2026 年 5 月；两家公司财报','SemiAnalysis, May 2026; company filings'],
 bar:['工具需与晶圆厂工艺设计套件（PDK）深度适配，用户习惯形成高转换成本；亦为出口管制重点领域。','Tools must be tuned to each fab’s process design kit (PDK); engineer workflows create switching costs. Also an export-control priority.'],
 ai:['AI 芯片规模持续扩大，验证与仿真工作量显著上升；EDA 厂商亦将 AI 用于自动布局与参数优化。','Larger AI chips sharply raise verification workloads; EDA vendors also apply AI to automated layout and tuning.'],
 proc:{t:['芯片版图的生成流程','From RTL to GDSII layout'],steps:[
  {h:['以代码描述电路','Describe the circuit in code'],d:['工程师以 Verilog 等硬件描述语言编写 RTL，描述数据流动与运算逻辑，而非绘制图形。','Engineers write RTL in a hardware language such as Verilog, specifying data flow and logic rather than geometry.']},
  {h:['逻辑综合：代码转为逻辑门','Synthesis: code to gates'],d:['综合工具将代码自动转换为大量与、或、非逻辑门及触发器，即门级网表（netlist）。','The synthesis tool converts code into thousands of AND/OR/NOT gates and flip-flops: the gate-level netlist.']},
  {h:['布局：放置标准单元','Placement: position the cells'],d:['每个逻辑门对应一个标准单元。布局工具确定数十亿单元的位置，关联单元就近放置。','Each gate maps to a “standard cell”. The placer positions billions of cells, keeping related ones close.']},
  {h:['布线：金属互连','Routing: interconnect'],d:['在单元上方十余层金属中规划走线，确保每条信号满足时序要求。','Wires are routed through a dozen-plus metal layers above the cells so every signal meets timing.']},
  {h:['签核：消除全部违规','Sign-off: zero violations'],d:['检查时序、功耗及设计规则（DRC/LVS）。红色标记为违规项，须全部修复方可流片。','Timing, power and design rules (DRC/LVS) are checked. Red marks are violations; all must be fixed before tape-out.']},
  {h:['输出 GDSII 版图','Export the GDSII layout'],d:['最终输出 GDSII 文件，即芯片各层几何图形，交付晶圆厂制作掩膜。','The output is a GDSII file defining every layer’s geometry, sent to the fab for photomask production.']}
 ]},
 items:[
  {n:['EDA 工具链','EDA tool suite'],b:'eda',tier:{k:'main',t:['所有芯片设计的必备工具','Required for every chip design']},w:3.4,acc:{k:'sch',t:['界面内容为示意。','Screen content is illustrative.']},d:['覆盖芯片设计全流程的软件套件；三块屏幕对应设计流程的三个主要阶段。','A software suite spanning the full design flow; the three screens represent its three main phases.'],k:['设计环节的核心生产工具，三巨头主导，转换成本高','Core design infrastructure, dominated by three vendors with high switching costs.'],role:['将芯片功能需求转化为晶圆厂可制造的版图。','Translates functional requirements into a layout a fab can manufacture.'],spec:['先进芯片设计周期通常为 1–3 年，验证通常占工作量最大比重。','Advanced chip design typically takes 1–3 years; verification is usually the largest workload.'],mk:['Synopsys、Cadence、Siemens EDA；国内华大九天','Synopsys, Cadence, Siemens EDA; in China, Empyrean'],
   parts:[
    {n:['前端设计与仿真','RTL design & simulation'],d:['以 Verilog / SystemVerilog 编写电路逻辑（RTL），并通过仿真器验证功能正确性。','Circuit logic (RTL) is coded in Verilog/SystemVerilog and functionally verified in a simulator.'],mk:['Synopsys VCS、Cadence Xcelium','Synopsys VCS, Cadence Xcelium']},
    {n:['综合与布局布线','Synthesis & place-and-route'],d:['将 RTL 自动转换为门级电路，并确定数十亿单元的位置与互连路径。','Converts RTL into gates, then sets placement and wiring for billions of cells.'],mk:['Synopsys Fusion Compiler、Cadence Innovus','Synopsys Fusion Compiler, Cadence Innovus']},
    {n:['签核验证','Sign-off'],d:['流片前最后一道关口：检查时序、功耗及物理设计规则（DRC / LVS）。任何遗漏都将使掩膜与流片投入作废。','The final gate before tape-out: timing, power and physical rules (DRC/LVS). One missed error writes off mask and wafer costs.'],mk:['Siemens Calibre、Synopsys PrimeTime','Siemens Calibre, Synopsys PrimeTime']}]},
  {n:['IP 核','Semiconductor IP'],b:'ip',tier:{k:'main',t:['复用成熟模块，缩短设计周期','Proven blocks shorten design cycles']},w:3.0,acc:{k:'sch',t:['模块外观为示意，纹理为程序生成的裸片图样。','Block appearance is illustrative; die textures are procedurally generated.']},d:['经预先验证、可直接集成至芯片的功能模块。','Pre-verified function blocks licensed for direct integration in a chip.'],k:['复用成熟模块降低研发风险；授权费 + 版税模式','Reusable blocks cut design risk; monetized via license fees plus royalties.'],role:['设计企业无需自研全部模块，缩短开发周期并降低风险。','Design teams avoid building every block in-house, reducing time and risk.'],spec:['商业模式：前期授权费 + 按芯片出货量计提版税。','Business model: upfront license fee plus a royalty per chip shipped.'],mk:['Arm、Synopsys、Cadence；国内芯原股份','Arm, Synopsys, Cadence; in China, VeriSilicon'],
   parts:[
    {n:['处理器 IP','CPU core IP'],d:['CPU 内核设计。手机芯片几乎均基于 Arm 架构；开源指令集 RISC-V 正快速渗透。','CPU core designs. Nearly all phone chips use Arm; open-source RISC-V is gaining share fast.'],mk:['Arm、SiFive、平头哥','Arm, SiFive, T-Head']},
    {n:['接口 IP','Interface IP'],d:['负责芯片对外数据传输的模块，如 PCIe、DDR / HBM 内存接口、USB、SerDes 高速串口。','Blocks for off-chip communication: PCIe, DDR/HBM memory interfaces, USB, SerDes.'],mk:['Synopsys、Cadence、Alphawave','Synopsys, Cadence, Alphawave']},
    {n:['基础 IP','Foundation IP'],d:['标准单元库、SRAM 编译器等底层模块，通常与特定晶圆厂的特定工艺绑定。','Standard-cell libraries and SRAM compilers, the lowest-level blocks, usually tied to one fab’s process.'],mk:['Synopsys、Arm、晶圆厂自有','Synopsys, Arm, foundries in-house']}]}
 ]},
{id:'design',zone:'mid',n:['芯片设计','Chip design'],x:-5,z:-14,
 io:{in:[[['EDA 工具与 IP 授权','EDA tools and IP licences'],'eda'],[['终端厂商的产品规格','Product specs from device makers'],'end','fb']],out:[[['GDSII 版图（流片）；晶圆厂据此制作掩膜','GDSII layout (tape-out); the fab writes masks from it'],'fab']]},
 tierS:{m:['单颗 SoC：在一块裸片上集成 CPU、GPU、NPU 与接口。','Single-die SoC: CPU, GPU, NPU and I/O on one die.'],e:['单颗裸片已达光罩极限，改为多颗芯粒拼接，如 NVIDIA Rubin 的两颗计算裸片。','Dies have hit the reticle limit, so designs join several chiplets, e.g. NVIDIA Rubin’s two compute dies.']},
 s:['定义芯片的架构与功能。设计企业仅输出版图，不自建产线。','Defines a chip’s architecture and function. Design firms deliver layouts, not factories.'],
 kpi:['品类分化，NVIDIA 领跑 AI 加速器','Segmented by product; NVIDIA leads AI accelerators'],
 pos:['中游首环：上承 EDA / IP，下接晶圆制造。','First midstream step: fed by EDA/IP, feeding the fabs.'],
 out:['GDSII 版图；交付晶圆厂投产称为流片（Tape-out，设计定稿交付制造）。','A GDSII layout; its release to the fab is the tape-out.'],
 how:['规格 → 架构 → 逻辑设计 → 物理设计 → 验证 → 流片。Fabless 仅做设计（如 NVIDIA）；IDM（垂直整合）兼营制造与封测（如 Intel、三星、德州仪器）。','Spec → architecture → logic design → physical design → verification → tape-out. Fabless firms only design (e.g. NVIDIA); IDMs also make and package (e.g. Intel, Samsung, TI).'],
 g:['NVIDIA','Broadcom','Qualcomm','AMD','MediaTek','Apple'],c:[['海思','HiSilicon'],['寒武纪','Cambricon'],['豪威','OmniVision'],['兆易创新','GigaDevice'],['澜起科技','Montage']],
 mkt:['按品类分化：NVIDIA 主导 GPU / AI 加速器；手机 SoC 由高通、联发科、苹果主导；云厂商定制 ASIC 主要由博通、Marvell 承接。','Split by product: NVIDIA leads GPUs/AI accelerators; Qualcomm, MediaTek and Apple lead phone SoCs; Broadcom and Marvell build custom ASICs for hyperscalers.'],src:['行业公开信息','Public industry information'],
 bar:['顶尖人才、IP 积累与软件生态（如 NVIDIA CUDA）；先进制程单次流片的掩膜与工程费用可达数千万美元。','Talent, accumulated IP and software ecosystems (e.g. NVIDIA’s CUDA). One leading-edge tape-out can cost tens of millions of dollars in masks and engineering.'],
 ai:['AI 算力以 GPU 与定制 ASIC 为核心；谷歌 TPU、亚马逊 Trainium 等云厂商自研芯片持续扩大设计环节参与者。','AI compute runs on GPUs and custom ASICs; hyperscaler in-house chips (Google TPU, Amazon Trainium) widen the design field.'],
 proc:{t:['芯片从立项到流片','From concept to tape-out'],steps:[
  {h:['定义规格','Define the spec'],d:['明确性能、功耗、面积与成本目标，合称 PPA+C。','Set targets for performance, power, area and cost, together PPA+C.']},
  {h:['架构：划分功能区块','Architecture: block partition'],d:['确定 CPU、GPU、NPU、缓存及接口的面积分配与布局位置。','Allocate area and position to the CPU, GPU, NPU, cache and I/O.']},
  {h:['逻辑与物理设计','Logic & physical design'],d:['各区块逐级细化至数十亿晶体管与互连（详见 EDA 环节流程）。','Each block is refined down to billions of transistors and wires (see the EDA stage).']},
  {h:['验证：虚拟运行芯片','Verification: run the chip virtually'],d:['在仿真器与硬件加速器上运行真实软件以发现缺陷；验证团队规模常大于设计团队。','Real software runs on simulators and emulators to expose bugs; verification teams often outnumber design teams.']},
  {h:['流片：交付版图','Tape-out: release the design'],d:['设计冻结，GDSII 文件发往晶圆厂；此后任何修改均产生实际成本。','The design is frozen and the GDSII sent to the fab; any later change incurs real cost.']},
  {h:['制版并投片','Masks made, wafers start'],d:['晶圆厂将每层图形制成掩膜（先进芯片需数十张），随后投入晶圆生产。','The fab makes a photomask per layer (dozens for an advanced chip) and starts wafers.']}
 ]},
 items:[
  {n:['SoC 芯片版图','SoC floorplan'],b:'soc',tier:{k:'main',t:['手机、PC 芯片的标准集成方式','Standard integration for phone and PC chips']},w:3.8,acc:{k:'sch',t:['功能区划分为示意，不对应某一具体芯片。','Block layout is illustrative and does not depict a specific chip.']},d:['系统级芯片（SoC）的布局图，显示各功能区块的面积与位置分配。','Floorplan of a system-on-chip (SoC), showing the area allocated to each block.'],k:['设计环节最终产物，锁定性能、功耗与面积（PPA）','Design’s end product; it locks in performance, power and area (PPA).'],role:['设计环节的最终产出，决定芯片的性能、功耗与面积（PPA）。','The end product of design; it determines performance, power and area (PPA).'],spec:['旗舰手机 SoC 集成逾百亿个晶体管。','A flagship phone SoC has over ten billion transistors.'],mk:['苹果、高通、联发科、海思','Apple, Qualcomm, MediaTek, HiSilicon'],
   parts:[
    {n:['CPU 集群','CPU cluster'],d:['承担通用计算，通常采用大小核组合以平衡性能与能效。','General-purpose compute, usually big + little cores balancing speed and power.'],mk:['基于 Arm 架构，或自研核心','Arm-based or custom cores']},
    {n:['GPU / NPU','GPU / NPU'],d:['GPU 负责图形与并行计算，NPU 专用于 AI；AI 加速芯片中此类单元占据绝大部分面积。','The GPU handles graphics and parallel math; the NPU runs AI. In AI accelerators these units fill nearly the whole die.'],mk:['NVIDIA、Apple、高通 Adreno','NVIDIA, Apple, Qualcomm Adreno']},
    {n:['片上缓存 SRAM','On-chip SRAM cache'],d:['距计算单元最近的高速存储。先进制程下 SRAM 微缩放缓，面积成本持续上升。','The fastest memory, adjacent to compute. SRAM scales poorly at new nodes, so its area cost keeps rising.'],mk:['由晶圆厂基础 IP 生成','Generated from foundry foundation IP']},
    {n:['I/O 接口环','I/O ring'],d:['芯片边缘的对外通信电路，涵盖内存接口、PCIe、显示及摄像头接口等。','Edge circuitry for external links: memory, PCIe, display, camera and more.'],mk:['Synopsys、Cadence 接口 IP','Synopsys, Cadence interface IP']}]}
 ]},
{id:'wafer',zone:'up',n:['硅片','Silicon wafers'],x:-21,z:-6.4,
 io:{in:[[['多晶硅（由石英砂提纯）','Polysilicon (refined from quartz sand)'],null]],out:[[['300mm 抛光片与外延片','300 mm polished and epitaxial wafers'],'fab']]},
 tierS:{m:['300mm 硅抛光片与外延片；200mm 仍用于功率、模拟等成熟芯片。','300 mm silicon polished and epi wafers; 200 mm still serves mature power and analog chips.'],e:['功率器件用碳化硅（SiC）衬底从 150mm 转向 200mm：Wolfspeed 2025 年 9 月商用，Infineon 2026 年 10 月签约转向 200mm 供货。','SiC substrates for power devices are moving from 150 mm to 200 mm: Wolfspeed launched commercially in Sep 2025; Infineon signed to switch supply to 200 mm in Oct 2026.']},
 s:['所有芯片的基础材料：高纯度、高平整度的单晶硅圆片。','The base material of every chip: an ultra-pure, ultra-flat single-crystal silicon disc.'],
 kpi:['前六大约占 92% · 寡头格局','Top six hold about 92% of the market'],
 pos:['上游材料端最基础环节，直接供应晶圆厂。','The most basic upstream material, supplied directly to fabs.'],
 out:['300mm（12 英寸）抛光片与外延片；200mm 主要用于功率、模拟等成熟制程。','300mm (12-inch) polished and epitaxial wafers; 200mm serves mature-node power and analog chips.'],
 how:['电子级多晶硅（纯度约 11 个 9）→ 直拉法（CZ）生长单晶硅棒 → 金刚线切片 → 研磨 → 化学机械抛光（CMP），表面起伏小于 1 纳米。','Electronic-grade polysilicon (about 11 nines pure) → Czochralski (CZ) ingot growth → diamond-wire slicing → lapping → chemical-mechanical polishing (CMP) to under 1 nm roughness.'],
 g:['Shin-Etsu','SUMCO','GlobalWafers','Siltronic','SK Siltron'],c:[['沪硅产业','NSIG'],['TCL 中环','TCL Zhonghuan'],['立昂微','LionTech'],['西安奕斯伟','ESWIN']],
 mkt:['前六大厂商合计约占全球市场 92%。2025 年全球出货面积增长 5.8%，收入则下降 1.2% 至约 114 亿美元。','The top six suppliers hold about 92% of the market. In 2025 shipped area rose 5.8% while revenue fell 1.2% to about US$11.4bn.'],src:['SEMI，2026 年 2 月；SIA，2025 年 8 月','SEMI, Feb 2026; SIA, Aug 2025'],
 bar:['纯度、平整度与缺陷密度要求极高；进入晶圆厂供应链需经长周期认证。','Stringent purity, flatness and defect specs; qualifying into a fab’s supply chain takes years.'],
 ai:['AI 芯片采用先进制程，更依赖高规格外延片；HBM 堆叠多层 DRAM，显著增加存储晶圆消耗。','Leading-node AI chips rely on premium epi wafers, and HBM’s stacked DRAM dies raise memory-wafer consumption.'],
 proc:{t:['从硅砂到硅片','From sand to wafer'],steps:[
  {h:['石英砂提纯为多晶硅','Quartz sand → polysilicon'],d:['石英砂先还原为冶金级硅，再经化学提纯至 99.999999999%（11 个 9），得到电子级多晶硅。','Quartz is reduced to metallurgical silicon, then chemically refined to 99.999999999% (eleven nines) electronic-grade polysilicon.']},
  {h:['坩埚熔融','Melt in a crucible'],d:['多晶硅装入石英坩埚，在氩气保护下加热至约 1420°C 熔为液态。','Polysilicon melts in a quartz crucible at about 1420°C under argon.']},
  {h:['籽晶浸入，旋转提拉','Dip the seed, rotate and pull'],d:['将一小段完美单晶（籽晶）浸入熔硅，边旋转边以每小时数厘米的速度提拉。','A small perfect crystal (the seed) contacts the melt and is raised a few centimeters per hour while rotating.']},
  {h:['生长单晶硅棒','Grow the ingot'],d:['硅原子沿籽晶晶格有序排列，生长为直径 300mm、长约 2 米的单晶硅棒，拉速仅每小时数厘米。','Atoms align with the seed’s lattice, forming a 300mm-wide ingot up to about 2 m long at a few centimeters an hour.']},
  {h:['金刚线切片','Slice with diamond wire'],d:['硅棒滚圆后，以金刚石线一次切出数百片，单片厚约 0.8mm。','The ground ingot is cut by diamond-coated wire into hundreds of slices about 0.8 mm thick.']},
  {h:['研磨与抛光','Lap and polish'],d:['双面研磨、化学腐蚀，再以 CMP 抛光至镜面，整片起伏小于 1 纳米。','Double-side lapping and etching, then CMP polishing to a mirror finish; variation under 1 nm.']},
  {h:['清洗、检测、装盒','Clean, inspect, pack'],d:['激光逐片扫描颗粒与缺陷，合格品每 25 片装入密封 FOUP 晶圆盒，发往晶圆厂。','Lasers scan each wafer for particles and defects; good wafers ship to the fab in sealed FOUPs of 25.']}
 ]},
 items:[
  {n:['单晶硅棒','Single-crystal ingot'],b:'ingot',tier:{k:'main',t:['所有硅基芯片的起点','Starting point for every silicon chip']},w:3.2,acc:{k:'sch',t:['晶棒长径比参照 300mm 晶棒（长度可达约 2 米）；坩埚与原料为示意。','Ingot aspect ratio follows a 300 mm ingot (up to ~2 m long); crucible and feedstock are illustrative.']},d:['从熔融硅中缓慢提拉而成的圆柱形单晶，原子排列高度有序。','A cylindrical single crystal slowly pulled from molten silicon, with a fully ordered lattice.'],k:['硅片的直接前体；核心工艺集中于信越、SUMCO','Direct precursor of wafers; core know-how concentrated at Shin-Etsu and SUMCO.'],role:['经切片加工即为硅片。','Sliced, it becomes wafers.'],spec:['熔硅温度约 1420°C，拉速仅每小时数厘米。','Melt at about 1420°C; growth of only a few centimeters an hour.'],mk:['信越、SUMCO','Shin-Etsu, SUMCO'],
   parts:[
    {n:['多晶硅原料','Polysilicon feedstock'],d:['纯度达“11 个 9”的电子级多晶硅块，于石英坩埚中加热熔化。','Eleven-nines electronic-grade chunks, melted in a quartz crucible.'],mk:['Wacker、Hemlock、OCI；国内黄河水电、鑫华半导体','Wacker, Hemlock, OCI; in China, Huanghe Hydropower, Xinhua']},
    {n:['籽晶','Seed crystal'],d:['一小段完美单晶。浸入熔硅后旋转提拉，硅原子沿其晶格生长为单晶。','A small perfect crystal; dipped and slowly raised while rotating, it templates the ingot.'],mk:['硅片厂自制','Made in-house by wafer makers']},
    {n:['晶棒主体','Ingot body'],d:['仅等径部分可切制合格硅片，头尾锥段切除后回收。','Only the constant-diameter body yields wafers; the cone ends are cut off and recycled.'],mk:['信越、SUMCO、环球晶','Shin-Etsu, SUMCO, GlobalWafers']}]},
  {n:['300mm 硅片与晶圆盒','300mm wafers & FOUP'],b:'foup',tier:{k:'main',t:['300mm 为先进与主流产线标准','300 mm is standard in leading and mainstream fabs']},w:3.4,acc:{k:'spec',t:['外形按 Entegris Spectra FOUP 数据表：416×333×335 mm、空重 4.2 kg、槽距 10 mm；盒内按 25 片绘制。','Built to the Entegris Spectra FOUP datasheet: 416×333×335 mm, 4.2 kg empty, 10 mm slot pitch; drawn with 25 wafers.']},d:['厚约 0.775mm 的镜面硅片，装于密封晶圆盒运抵晶圆厂。','Mirror-polished discs 0.775 mm thick, sent to the fab in sealed pods.'],k:['晶圆制造起点；300mm 为先进制程标准规格','Starting point of fabrication; 300mm is the leading-edge standard.'],role:['晶圆制造的起点，后续上千道工序均在其上完成。','Fabrication’s starting substrate; the next thousand-plus steps run on it.'],spec:['晶圆直径 300 mm、厚 775 µm；FOUP 外形 416×333×335 mm、空重 4.2 kg（Entegris Spectra）。','Wafer: 300 mm diameter, 775 µm thick. FOUP: 416×333×335 mm, 4.2 kg empty (Entegris Spectra).'],mk:['信越、SUMCO、环球晶','Shin-Etsu, SUMCO, GlobalWafers'],
   parts:[
    {n:['晶圆传送盒 FOUP','FOUP pod'],d:['标准配置每盒 25 片（Entegris Spectra 为 26 槽），在洁净室内由天车自动搬运，隔绝空气微粒。','Typically holds 25 wafers (the Entegris Spectra has 26 slots); moved by overhead transport, sealing out airborne particles.'],mk:['Entegris、信越聚合物','Entegris, Shin-Etsu Polymer']},
    {n:['抛光片','Polished wafers'],d:['经 CMP 抛光至镜面的标准硅片，出货量最大的品类。','Standard wafers CMP-polished to a mirror; the highest-volume category.'],mk:['信越、SUMCO、环球晶、沪硅产业','Shin-Etsu, SUMCO, GlobalWafers, NSIG']},
    {n:['外延片','Epitaxial wafer'],d:['在抛光片上外延生长一层极薄的高质量单晶硅，用于先进逻辑与功率芯片。','A thin high-quality silicon layer grown on top, for advanced logic and power chips.'],mk:['信越、SUMCO 合计占 300mm 外延片七成以上','Shin-Etsu and SUMCO hold over 70% of 300mm epi']}]}
 ]},
{id:'mat',zone:'up',n:['半导体材料','Materials'],x:-21,z:0.8,
 io:{in:[[['高纯化学品与石英玻璃基板','High-purity chemicals and quartz blanks'],null]],out:[[['光刻胶、掩膜基板与外购掩膜、电子特气等','Resist, mask blanks and merchant masks, gases'],'fab'],[['封装基板、塑封料、焊料','Substrates, mold compound, solder'],'pkg']]},
 tierS:{m:['化学放大型光刻胶（CAR）：用于 KrF、ArF，也是目前 EUV 的主流胶。','Chemically amplified resist (CAR): used for KrF and ArF, and still the main EUV resist.'],e:['金属氧化物光刻胶（MOR）与干法光刻胶，更能吸收 EUV 光，目前处于认证与早期导入阶段。','Metal-oxide (MOR) and dry resists absorb EUV light better; they are in qualification and early adoption.']},
 s:['晶圆制造的消耗性投入：每道工序均消耗特定化学品与气体。','The consumable inputs of chipmaking: each process step uses specific chemicals and gases.'],
 kpi:['品类分散 · 高端光刻胶日企主导','Fragmented; Japan dominates high-end photoresist'],
 pos:['上游材料端，持续供应晶圆厂，部分供应封测厂。','Upstream materials, supplied continuously to fabs and packaging plants.'],
 out:['光刻胶、掩膜版、电子特气、靶材、湿化学品、CMP 抛光液等。','Photoresist, photomasks, specialty gases, sputter targets, wet chemicals, CMP slurries and more.'],
 how:['光刻胶实现感光成像；掩膜版承载电路图形；电子特气用于刻蚀、沉积与掺杂；靶材用于溅射金属薄膜。','Resist records the image; masks carry the pattern; gases etch, deposit and dope; targets sputter metal films.'],
 g:['JSR','TOK','Shin-Etsu','Photronics','Linde','Air Liquide'],c:[['南大光电','Nata Opto'],['彤程新材','Red Avenue'],['华特气体','Huate Gas'],['江丰电子','KFMI'],['清溢光电','Newway']],
 mkt:['品类繁多、单一市场规模有限，但高端品类集中度高，高端光刻胶（ArF、EUV）主要由日企供应。','Many small markets, but the high end is concentrated: advanced ArF and EUV resists come mostly from Japan.'],src:['行业公开信息','Public industry information'],
 bar:['配方与工艺 know-how、批次一致性；晶圆厂导入新材料验证周期以年计，供应商粘性强。','Formulation know-how, batch consistency; fabs take years to qualify a material and rarely switch.'],
 ai:['先进制程工序与层数增加，单片晶圆材料消耗随之提升。','Leading nodes add steps and layers, raising material use per wafer.'],
 proc:{t:['掩膜与光刻胶的图形转移','Pattern transfer via mask and resist'],steps:[
  {h:['电子束写入掩膜','E-beam writes the mask'],d:['电子束将版图逐笔写入镀铬石英板，一张先进掩膜需写入十余小时。','An electron beam writes the layout onto chrome-coated quartz; one advanced mask takes many hours.']},
  {h:['安装保护膜','Mount the pellicle'],d:['在掩膜上方数毫米处张紧透明薄膜，使落尘处于焦平面之外。','A transparent film is mounted a few millimeters above the mask, keeping dust out of focus.']},
  {h:['滴胶','Dispense resist'],d:['晶圆置于涂胶机，数毫升光刻胶滴于中心。','In the coater, a few milliliters of resist land on the wafer center.']},
  {h:['高速旋涂','Spin coat'],d:['晶圆以每分钟数千转旋转，光刻胶形成数十纳米至一微米的均匀薄膜。','The wafer spins at thousands of rpm, casting resist into an even film from tens of nanometers to a micron.']},
  {h:['透过掩膜曝光','Expose through the mask'],d:['光线透过（或经反射于）掩膜，缩小 4 倍投射至光刻胶，受照区域发生化学变化。','Light passes through (or reflects off) the mask, reduced 4×, onto the resist; exposed areas change chemically.']},
  {h:['显影成像','Develop: the pattern appears'],d:['显影液溶除已变化的光刻胶，晶圆上留下与掩膜一致的电路图形。','Developer removes the altered resist, leaving the mask’s circuit pattern on the wafer.']}
 ]},
 items:[
  {n:['光刻胶','Photoresist'],b:'resist',tier:{k:'main',t:['每层图形必需；EUV 光刻胶属高端品类','Needed for every patterned layer; EUV resist is the high end']},w:3.0,acc:{k:'sch',t:['容器为通用实验室包装，示意。','Generic laboratory packaging; illustrative.']},d:['涂覆于晶圆表面的感光材料，避光储存于琥珀色瓶中。曝光后受照（或未受照）部分被溶除。','A light-sensitive coating stored in amber bottles. After exposure, the lit (or unlit) areas dissolve.'],k:['决定光刻分辨率；ArF、EUV 高端品类日企主导','Sets lithography resolution; high-end ArF and EUV grades come mainly from Japan.'],role:['光刻成像介质，决定可实现的最小线宽。','The imaging medium of lithography; sets the minimum line width.'],spec:['按光源分为 g/i 线、KrF、ArF、EUV，难度依次提升。','Graded by light source: g/i-line, KrF, ArF, EUV, in rising difficulty.'],mk:['JSR、TOK、信越；国内南大光电、彤程新材','JSR, TOK, Shin-Etsu; in China, Nata, Red Avenue'],
   parts:[
    {n:['成膜树脂','Polymer resin'],d:['光刻胶主体，决定分辨率与抗刻蚀性能。','The backbone; sets resolution and etch resistance.'],mk:['光刻胶厂自研合成','Synthesised in-house']},
    {n:['光致产酸剂 PAG','Photoacid generator'],d:['受光照后产酸，酸再催化树脂结构变化（化学放大）。用量极小，作用关键。','Releases acid on exposure, which catalyzes changes in the resin (chemical amplification). Small dose, critical role.'],mk:['日本绿化学、三和化学等','Midori Kagaku, Sanwa Chemical, etc.']},
    {n:['溶剂','Solvent'],d:['维持光刻胶液态，旋涂成膜后挥发。','Keeps resist liquid; evaporates after spin coating.'],mk:['大宗电子化学品厂','Bulk electronic chemical makers']}]},
  {n:['掩膜版','Photomask'],b:'mask',tier:{k:'main',t:['每层图形各需一张','One mask per patterned layer']},w:3.0,acc:{k:'spec',t:['按 6025 规格建模：152×152×6.35 mm 石英基板（Entegris SMP625 规格书、Lasertec）；图形为示意。','Built to the 6025 format: 152×152×6.35 mm quartz (Entegris SMP625 spec sheet, Lasertec); pattern is illustrative.']},d:['承载电路图形的石英板，相当于照相底片。','A quartz plate bearing the circuit pattern; functionally a photo negative.'],k:['图形转移的母版；先进掩膜多由晶圆厂自制','Master pattern for lithography; leading-edge masks are mostly made in-house by fabs.'],role:['将设计图形转移至晶圆的载体；一颗先进芯片需数十张掩膜。','Carries the design onto wafers; an advanced chip needs dozens of masks.'],spec:['主流 6025 规格：152×152 mm，厚 6.35 mm。先进制程掩膜多由晶圆厂自建掩膜厂生产。','Mainstream 6025 format: 152×152 mm, 6.35 mm thick. Leading-edge masks are mostly made in fabs’ own mask shops.'],mk:['台积电自有、Photronics、Toppan、DNP；国内清溢光电','TSMC in-house, Photronics, Toppan, DNP; in China, Newway'],
   parts:[
    {n:['石英基板','Quartz blank'],d:['超高纯、高平整度合成石英玻璃（EUV 掩膜改用多层膜反射结构）。','Ultra-pure, ultra-flat synthetic quartz (EUV masks use a reflective multilayer instead).'],mk:['信越、AGC','Shin-Etsu, AGC']},
    {n:['铬遮光图形','Chrome pattern'],d:['石英上的铬膜刻蚀成电路图形，遮光区对应晶圆上的未曝光区域。','Chrome etched into the circuit pattern; opaque areas leave the wafer unexposed.'],mk:['掩膜厂加工','Mask shops']},
    {n:['保护膜 Pellicle','Pellicle'],d:['架设于掩膜上方数毫米的透明薄膜，使落尘位于焦平面之外。','A clear film a few millimeters above the mask that keeps dust out of focus.'],mk:['三井化学、ASML（EUV）','Mitsui Chemicals, ASML (EUV)']}]},
  {n:['电子特气','Specialty gases'],b:'gas',tier:{k:'main',t:['刻蚀、沉积、掺杂的通用耗材','Common consumable for etch, deposition and doping']},w:3.4,acc:{k:'sch',t:['钢瓶与气柜为通用示意，标签气体为常见品类。','Generic cylinders and cabinet; labelled gases are common examples.']},d:['超高纯工业气体，以专用钢瓶经管路接入设备。','Ultra-high-purity gases in dedicated cylinders piped into tools.'],k:['刻蚀、沉积、掺杂的必需投入；纯度 5N 以上','Essential for etch, deposition and doping; purity typically 5N or higher.'],role:['刻蚀、沉积、掺杂及清洗的必需投入。','Required for etch, deposition, doping and cleaning.'],spec:['纯度通常 5N（99.999%）以上，部分品类剧毒或易燃。','Usually 5N (99.999%) or purer; some are toxic or flammable.'],mk:['Linde、Air Liquide、大阳日酸；国内华特气体、金宏气体','Linde, Air Liquide, Taiyo Nippon Sanso; in China, Huate, Jinhong'],
   parts:[
    {n:['刻蚀气体','Etch gases'],d:['如 CF₄、NF₃、Cl₂，在等离子体中去除不需要的材料。','CF₄, NF₃, Cl₂ and others remove unwanted material in a plasma.'],mk:['Linde、昭和电工；国内华特气体','Linde, Resonac; in China, Huate']},
    {n:['沉积前驱体','Deposition precursors'],d:['如硅烷 SiH₄、WF₆，在晶圆表面反应生成薄膜。','SiH₄, WF₆ and others react on the wafer to form thin films.'],mk:['Air Liquide、Merck；国内雅克科技','Air Liquide, Merck; in China, Yoke']},
    {n:['掺杂气体','Dopant gases'],d:['如 PH₃、B₂H₆，向硅中引入磷或硼，形成 N 型或 P 型区，多数剧毒。','PH₃, B₂H₆ and others add phosphorus or boron to form N- and P-type regions. Most are highly toxic.'],mk:['Linde、大阳日酸','Linde, Taiyo Nippon Sanso']}]}
 ]},
{id:'equip',zone:'up',n:['半导体设备','Equipment'],x:-21,z:8.6,
 io:{in:[[['精密光学、激光光源与运动部件（如 EUV 的 ZEISS 光学、TRUMPF 激光）','Precision optics, lasers and stages (e.g. ZEISS optics, TRUMPF lasers in EUV)'],null]],out:[[['光刻、刻蚀、沉积、量测等制造设备','Litho, etch, deposition, metrology tools'],'fab'],[['切割、键合、测试等封测设备','Dicing, bonding and test tools'],'pkg']]},
 tierS:{m:['DUV 光刻（含浸没式）与刻蚀、沉积设备，覆盖绝大多数工序。','DUV lithography (incl. immersion) plus etch and deposition, covering most steps.'],e:['EUV（0.33 NA）用于 7/5/3nm 关键层；High-NA EUV（0.55 NA）2026 年 7 月起在 Intel 18A 部分层量产。','EUV (0.33 NA) prints critical 7/5/3 nm layers; High-NA EUV (0.55 NA) entered volume use on some Intel 18A layers in Jul 2026.']},
 s:['芯片制造的核心生产设备，技术密集度最高、最难替代的环节之一。','The production tools of chipmaking: among the most technology-intensive, least substitutable links.'],
 kpi:['2025 年约 1362 亿美元，前五稳固','US$136bn in 2025 (+13%); stable top five'],
 pos:['上游设备端，客户为晶圆厂与封测厂。','Upstream equipment, sold to fabs and packaging plants.'],
 out:['光刻、刻蚀、薄膜沉积、量测检测、CMP、离子注入及清洗设备等。','Lithography, etch, deposition, metrology/inspection, CMP, implant and cleaning tools.'],
 how:['晶圆厂循环执行“沉积 → 光刻 → 刻蚀 → 掺杂 → 清洗”，各步骤由专用设备完成；光刻、刻蚀、沉积三类设备价值量最高。','Fabs cycle through deposit → print → etch → dope → clean on dedicated tools; lithography, etch and deposition carry the most value.'],
 g:['ASML','Applied Materials','Lam Research','Tokyo Electron','KLA'],c:[['北方华创','NAURA'],['中微公司','AMEC'],['拓荆科技','Piotech'],['上海微电子','SMEE'],['中科飞测','Skyverse']],
 mkt:['2025 年全球 IC 制造设备市场约 1362 亿美元，同比增长 13%；ASML、应用材料、泛林、东京电子、KLA 前五格局多年稳定，EUV 光刻机由 ASML 独家供应。SEMI 预计 2026 年全球设备销售约 1820 亿美元（口径不同）。','The 2025 IC equipment market was about US$136bn, up 13%. The top five (ASML, Applied, Lam, TEL, KLA) have held for years; ASML is the sole EUV supplier. SEMI forecasts about US$182bn of equipment sales in 2026 (different scope).'],src:['TechInsights，2026 年 7 月；SEMI，2026 年 12 月','TechInsights, Jul 2026; SEMI, Dec 2026'],
 bar:['涉及精密光学、等离子体物理、超精密运动控制，并依赖顶级零部件供应链（如蔡司光学）；亦为出口管制焦点。','Precision optics, plasma physics, nanometer motion control and elite suppliers such as Zeiss; also a focus of export controls.'],
 ai:['AI 芯片推动制程升级：晶体管由 FinFET 转向 GAA，存储转向 3D 堆叠，刻蚀与沉积步骤显著增加。','AI requires leading nodes: transistors move from FinFET to GAA and memory goes 3D, adding etch and deposition steps.'],
 proc:{t:['EUV 光刻机的光路','The light path inside an EUV scanner'],steps:[
  {h:['喷射锡滴','Tin droplet feed'],d:['液滴发生器每秒喷出约 5 万颗直径约 30 微米的熔融锡滴。','A generator fires about 50,000 molten tin droplets a second, each ~30 μm wide.']},
  {h:['激光两次轰击','Two laser hits'],d:['预脉冲先将锡滴压扁，大功率 CO₂ 激光主脉冲随即击中。','A pre-pulse flattens each droplet; a high-power CO₂ laser main pulse then strikes it.']},
  {h:['等离子体发射 EUV 光','Plasma emits EUV'],d:['锡被加热至数十万度形成等离子体，发出 13.5nm 极紫外光；该光会被空气吸收，整机光路处于真空。','Tin becomes a plasma of hundreds of thousands of degrees, emitting 13.5 nm EUV light. Air absorbs it, so the path is in vacuum.']},
  {h:['收集镜汇聚光线','Collector mirror gathers it'],d:['大型椭球多层膜反射镜将散射光汇聚于一点；EUV 无法透过透镜，只能依靠反射镜。','A large elliptical multilayer mirror focuses the scattered light. EUV cannot pass through lenses; only mirrors work.']},
  {h:['照明系统整形','Illuminator shapes the beam'],d:['多面反射镜将光整形为均匀光带，照射至掩膜。','Mirrors shape the light into a uniform slit and direct it to the mask.']},
  {h:['掩膜反射电路图形','Mask reflects the pattern'],d:['EUV 掩膜为反射式：图形区吸收光线，其余区域反射，光束由此携带电路图形。','EUV masks are reflective: the pattern absorbs, the rest reflects, so the beam carries the circuit.']},
  {h:['投影物镜缩小 4 倍','Projection optics shrink it 4×'],d:['六面原子级精度的反射镜将图形缩小后投射至晶圆。','Six mirrors polished to atomic precision reduce the image onto the wafer.']},
  {h:['晶圆台步进扫描','Wafer stage steps and scans'],d:['晶圆台以纳米级精度高速移动，逐场曝光整片晶圆，产能约每小时 200 片。','The wafer stage moves at high speed with nanometer accuracy, exposing field by field at about 200 wafers an hour.']}
 ]},
 items:[
  {n:['EUV 光刻机','EUV scanner'],b:'euv',tier:{k:'edge',t:['5nm 及以下关键层依赖；ASML 独家供应','Critical layers at 5 nm and below rely on it; ASML is the sole supplier']},w:5.6,acc:{k:'sch',t:['ASML 未公布整机外形尺寸，外形为示意。公开数据：EXE:5000 约 150 吨（Data Center Knowledge，2024-02）。','ASML does not publish exterior dimensions, so the form is illustrative. Public data: EXE:5000 weighs about 150 t (Data Center Knowledge, Feb 2024).']},d:['以 13.5nm 极紫外光将掩膜图形缩小投影至晶圆，是 7nm 以下制程的必需设备。','Projects mask patterns onto wafers with 13.5 nm extreme-ultraviolet light; essential below 7 nm.'],k:['ASML 独家供应，7nm 以下制程不可或缺','ASML is the sole supplier; indispensable for nodes below 7 nm.'],role:['决定最小可印刷线宽，是进入先进制程的前提。','Sets the finest printable feature; a prerequisite for leading-edge nodes.'],spec:['媒体估算：NXE:3800E 约 1.8 亿美元，High-NA 机型约 3.8 亿美元（ASML 不公布价格）；整机体积接近一辆公交车，需多架货机运输。','Press estimates: about US$180m for an NXE:3800E and about US$380m for High-NA (ASML publishes no list price). Bus-sized; shipped in several cargo jets.'],mk:['ASML（全球独家）','ASML (sole supplier)'],
   parts:[
    {n:['EUV 光源','Laser-produced plasma source'],d:['激光每秒约 5 万次轰击锡滴，产生等离子体并发出 13.5nm 极紫外光。','Lasers hit ~50,000 tin droplets a second, making plasma that emits 13.5 nm light.'],mk:['Cymer（ASML 子公司）、Trumpf 激光器','Cymer (ASML), Trumpf lasers']},
    {n:['反射式光学系统','Reflective optics'],d:['EUV 几乎被所有材料吸收，只能以多层膜反射镜导光，镜面精度达原子级。','Nearly all materials absorb EUV, so light is guided by multilayer mirrors of atomic precision.'],mk:['蔡司 Carl Zeiss SMT','Carl Zeiss SMT']},
    {n:['掩膜台','Reticle stage'],d:['承载掩膜版，曝光时与晶圆台同步高速扫描。','Holds the mask and scans in sync with the wafer stage.'],mk:['ASML','ASML']},
    {n:['晶圆工作台','Wafer stage'],d:['承载晶圆并以纳米级精度定位；双工件台可同时测量与曝光。','Positions the wafer to the nanometer; dual stages measure one wafer while exposing another.'],mk:['ASML','ASML']}]},
  {n:['刻蚀 / 沉积设备','Etch & deposition tool'],b:'etch',tier:{k:'main',t:['工序数量最多的设备品类之一','Among the most-used process tools']},w:3.6,acc:{k:'sch',t:['群集设备布局为通用示意；射频电源比例参考 Advanced Energy Paramount（133×216×442 mm）。','Generic cluster-tool layout; RF generator proportions follow Advanced Energy Paramount (133×216×442 mm).']},d:['集群式设备：中央为真空传送腔与机械手，周边配置多个工艺腔，完成刻蚀或镀膜。','A cluster tool: a central vacuum transfer hub with a robot, ringed by chambers that etch or deposit.'],k:['与光刻并列价值量最高的设备类别','Alongside lithography, the highest-value equipment categories.'],role:['刻蚀将图形转移至材料（减材）；沉积生长绝缘层与金属层（增材）。','Etch transfers the pattern (subtractive); deposition grows insulating and metal films (additive).'],spec:['3D NAND 需刻蚀极高深宽比的深孔；GAA 晶体管依赖原子层沉积（ALD）。','3D NAND needs ultra-high-aspect-ratio holes; GAA needs atomic-layer deposition (ALD).'],mk:['Lam、东京电子、应用材料；国内北方华创、中微公司、拓荆科技','Lam, TEL, Applied; in China, NAURA, AMEC, Piotech'],
   parts:[
    {n:['反应腔','Process chamber'],d:['真空腔体，晶圆在此经等离子体或反应气体加工；单台设备通常多腔并行。','Vacuum chambers where plasma or gases process the wafer; several run in parallel.'],mk:['设备厂自制','Built by tool makers']},
    {n:['射频电源','RF generator'],d:['提供射频能量，将气体激发为等离子体。','Supplies RF power to ignite gas into plasma.'],mk:['MKS、Advanced Energy；国内英杰电气','MKS, Advanced Energy; in China, Injet']},
    {n:['传送机械手','Transfer robot'],d:['在真空中于各腔体间传送晶圆，须实现零颗粒污染。','Moves wafers between chambers in vacuum without generating particles.'],mk:['Brooks、Kawasaki、设备厂自制','Brooks, Kawasaki, in-house']},
    {n:['真空泵','Vacuum pump'],d:['将腔体抽至近真空，并排出反应副产物。','Evacuates chambers to near-vacuum and removes by-products.'],mk:['Edwards（Atlas Copco）、Ebara','Edwards (Atlas Copco), Ebara']}]}
 ]},
{id:'fab',zone:'mid',n:['晶圆制造','Wafer fabrication'],x:-5,z:4,
 io:{in:[[['GDSII 版图','GDSII layout'],'design'],[['硅片','Wafers'],'wafer'],[['光刻胶、掩膜、特气','Resist, masks, gases'],'mat'],[['制造设备','Fab tools'],'equip']],out:[[['加工完成的晶圆（逻辑芯片及 HBM 等存储芯片）','Processed wafers (logic and memory such as HBM)'],'pkg'],[['工艺设计套件（PDK）','Process design kits (PDK)'],'eda','fb']]},
 tierS:{m:['FinFET 晶体管（含台积电 N3 系列）及大量成熟制程。','FinFET transistors (incl. TSMC’s N3 family) and many mature nodes.'],e:['GAA 纳米片晶体管（台积电 N2、Intel 18A）；背面供电：Intel 18A 的 PowerVia 已量产，台积电 A16 定于 2026 年第四季度投产，客户产品预计 2027 年面市。','GAA nanosheets (TSMC N2, Intel 18A); backside power: Intel 18A PowerVia is shipping, and TSMC’s A16 is slated to start production in Q4 2026, with customer products expected in 2027.']},
 s:['将设计版图转移至硅片，产业链中资本最密集、技术最核心的环节。','Transfers the design onto silicon: the most capital-intensive, technically central link.'],
 kpi:['台积电份额约 74% · 高度集中','TSMC holds about 74% of foundry revenue (3Q26)'],
 pos:['中游核心：承接设计版图及上游硅片、材料与设备。','The core of midstream: takes in layouts, wafers, materials and tools.'],
 out:['加工完成的晶圆：单片 12 英寸晶圆包含数十至上千颗裸片（die）。','Processed wafers, each holding dozens to thousands of dies.'],
 how:['在硅片上循环执行“沉积 → 光刻 → 刻蚀 → 掺杂 → 清洗”：先制作晶体管（前道 FEOL），再叠加十余层金属互连（后道 BEOL）。先进芯片需经数百至上千道主要工序（口径不同差异很大）、约 90 层掩膜，投片至出厂约 3–4 个月。','Hundreds to over a thousand major steps (counts vary by definition) of deposit → print → etch → dope → clean: transistors first (front end, FEOL), then a dozen-plus metal layers (back end, BEOL). A 3 nm chip uses around 90 mask layers and takes 3–4 months.'],
 g:['TSMC','Samsung Foundry','Intel Foundry','GlobalFoundries','UMC'],c:[['中芯国际','SMIC'],['华虹集团','Hua Hong'],['晶合集成','Nexchip']],
 mkt:['台积电一家独大：2026 年第三季度全球代工份额约 74%，三星约 5.4%，中芯国际约 5.1%。','TSMC dominates with about 74% of foundry revenue in 3Q26, versus ~5.4% for Samsung and 5.1% for SMIC.'],src:['TrendForce，2026 年 12 月','TrendForce, Dec 2026'],
 bar:['先进晶圆厂单座投资达数百亿美元；良率爬坡依赖长期积累的工艺 know-how。','A leading-edge fab costs tens of billions of dollars; yield ramp depends on years of process know-how.'],
 ai:['NVIDIA、AMD、谷歌 TPU 等主流 AI 芯片主要由台积电先进制程代工。NVIDIA Rubin 采用 N3P（仍为 FinFET）；台积电自 N2 起改用 GAA。','Most AI chips (NVIDIA, AMD, Google TPU) are built on TSMC’s leading nodes. NVIDIA Rubin uses N3P (still FinFET); TSMC moves to GAA from N2.'],
 proc:{t:['晶圆制造工艺循环（截面视图）','The fab loop, in cross-section'],steps:[
  {h:['氧化：生长绝缘层','Oxidize: grow an insulating film'],d:['硅片于高温炉中氧化，表面生成二氧化硅（灰白色）。','In a furnace, the silicon surface grows a silicon dioxide layer (gray-white).']},
  {h:['涂光刻胶','Coat with photoresist'],d:['旋涂一层感光光刻胶薄膜（橙色）。','A thin light-sensitive resist film (orange) is spun on.']},
  {h:['曝光','Expose'],d:['光线透过掩膜照射，受照光刻胶发生化学变化（变色部分）。','Light passes through the mask; exposed resist changes chemically (recolored areas).']},
  {h:['显影','Develop'],d:['显影液溶除受照光刻胶，暴露下方氧化层。','Developer dissolves the exposed resist, revealing the oxide below.']},
  {h:['刻蚀','Etch'],d:['等离子体去除无光刻胶保护的氧化层，图形转移至材料中。','Plasma removes the unprotected oxide, transferring the pattern into the material.']},
  {h:['去胶','Strip resist'],d:['剩余光刻胶全部清除。','The remaining resist is stripped.']},
  {h:['离子注入：掺杂','Implant: dope the silicon'],d:['将磷或硼离子高速注入裸露硅区，形成导电的源极与漏极（蓝色区域）。','Phosphorus or boron ions are implanted into exposed silicon, forming conductive source and drain regions (blue).']},
  {h:['沉积：形成栅极与触点','Deposit: build gate and contacts'],d:['沉积栅极材料与金属钨，形成晶体管的三个电极。','Gate material and tungsten are deposited, forming the transistor’s three terminals.']},
  {h:['CMP 抛平','CMP: planarize'],d:['化学机械抛光使表面平坦，保证下一层加工精度。','Chemical-mechanical polishing planarizes the surface so the next layer is built precisely.']},
  {h:['循环：叠加十余层金属互连','Repeat: stack a dozen metal layers'],d:['上述循环重复数十次，在晶体管上方叠加多层铜互连（后道 BEOL）。','The loop repeats dozens of times, stacking copper wiring above the transistors (back end, BEOL).']},
  {h:['完成：整片晶圆','Done: a finished wafer'],d:['视角拉远：上述截面仅为晶圆上单颗裸片中数十亿晶体管之一。','Zoomed out: that section is one of billions of transistors in one die on the wafer.']}
 ]},
 items:[
  {n:['加工完成的晶圆','Processed wafer'],b:'pwafer',tier:{k:'main',t:['各代制程共用的加工循环','Process loop shared by every node']},w:3.8,acc:{k:'sch',t:['直径 300 mm、厚 775 µm（SEMI M1 规格的公开转述）；为展示分层，厚度已放大。','300 mm diameter, 775 µm thick (public restatement of SEMI M1); thickness exaggerated to show the layers.']},d:['表面布满裸片阵列的晶圆；剖面为多层堆叠结构。','A wafer tiled with dies; in cross-section, a multilayer stack.'],k:['晶圆厂最终产出，下一步进入封测切割与封装','The fab’s final output; next diced and packaged.'],role:['晶圆厂最终产品，随后送至封测厂切割与封装。','The fab’s output, next sent for dicing and packaging.'],spec:['先进逻辑芯片金属互连可达十余层。','Advanced logic uses over a dozen metal layers.'],mk:['台积电、三星、中芯国际','TSMC, Samsung, SMIC'],
   parts:[
    {n:['硅衬底','Silicon substrate'],d:['最底层的单晶硅，即上游供应的硅片本体。','The base layer: the wafer supplied from upstream.'],mk:['信越、SUMCO 等硅片厂','Shin-Etsu, SUMCO and other wafer makers']},
    {n:['晶体管层 FEOL','Transistor layer (FEOL)'],d:['在硅表面制作数十亿晶体管；“3nm”“5nm”主要指该层的工艺代际。','Billions of transistors formed at the surface; “3 nm” and “5 nm” denote this layer’s generation.'],mk:['台积电、三星、Intel','TSMC, Samsung, Intel']},
    {n:['金属互连层 BEOL','Wiring layers (BEOL)'],d:['十余层铜导线与绝缘层交替堆叠，将晶体管互连为完整电路。','A dozen-plus alternating copper and dielectric layers interconnecting the transistors.'],mk:['台积电、三星、Intel','TSMC, Samsung, Intel']}]},
  {n:['GAA 晶体管','GAA transistor'],b:'gaa',tier:{k:'edge',t:['2nm 级起替代 FinFET','Replaces FinFET from the 2 nm class']},w:3.4,acc:{k:'sch',t:['放大数百万倍的结构示意；台积电 N2 的具体尺寸未公开。','Structural schematic magnified millions of times; TSMC N2 dimensions are not published.']},d:['当前最先进的晶体管结构（放大数百万倍），栅极四面环绕沟道，控制能力更强。','Today’s leading-edge transistor, magnified millions of times. The gate wraps the channel on all sides.'],k:['FinFET 之后的新一代结构，已用于 N2、18A','Successor to FinFET, adopted at TSMC N2, Samsung 3 nm and Intel 18A.'],role:['晶体管是芯片的基本开关单元，单颗芯片含数百亿个。','Transistors are a chip’s switches; one chip holds tens of billions.'],spec:['台积电 N2、三星 3nm、Intel 18A 等节点采用 GAA（纳米片、RibbonFET）。','Used at TSMC N2, Samsung 3 nm and Intel 18A (nanosheet, RibbonFET).'],mk:['台积电、三星、Intel','TSMC, Samsung, Intel'],
   parts:[
    {n:['栅极','Gate'],d:['晶体管的控制端：施加电压导通，撤除电压关断；GAA 结构中四面环绕沟道。','Control terminal: voltage on, current flows; off, it stops. In GAA it surrounds the channel.'],mk:['—','—']},
    {n:['纳米片沟道','Nanosheet channels'],d:['多层超薄硅片水平堆叠作为电流通道，较 FinFET 单鳍结构控制更精确、漏电更低。','Stacked ultra-thin silicon sheets carry current with finer control and lower leakage than a FinFET fin.'],mk:['—','—']},
    {n:['源极','Source'],d:['电流流入端。','Where current enters.'],mk:['—','—']},
    {n:['漏极','Drain'],d:['电流流出端。','Where current exits.'],mk:['—','—']}]}
 ]},
{id:'pkg',zone:'mid',n:['封装测试','Packaging & test'],x:8.6,z:4,
 io:{in:[[['加工完成的晶圆','Processed wafers'],'fab'],[['封装基板与材料','Substrates and materials'],'mat'],[['封测设备','Assembly and test tools'],'equip']],out:[[['测试合格的成品芯片','Tested, finished chips'],'end']]},
 tierS:{m:['倒装 BGA 等单芯片封装。','Single-die packages such as flip-chip BGA.'],e:['CoWoS 等 2.5D 先进封装，把 GPU 与 HBM 集成在一起；台积电 CoWoS-L 自 2024 年量产。','2.5D packaging such as CoWoS joins GPU and HBM; TSMC’s CoWoS-L has been in volume since 2024.']},
 s:['将裸片封装为经测试、可焊接至电路板的成品芯片。','Converts bare dies into tested chips ready to mount on boards.'],
 kpi:['日月光约占前十大营收 45%','ASE holds about 45% of top-ten OSAT revenue'],
 pos:['中游末端：承接晶圆，向终端厂商交付成品芯片。','The last midstream step: wafers in, finished chips out to device makers.'],
 out:['封装并测试合格的成品芯片；先进封装可将多颗裸片集成为单一系统。','Packaged, tested chips; advanced packaging integrates several dies into one system.'],
 how:['晶圆测试（CP）→ 切割为裸片 → 贴片与键合 → 塑封或加盖 → 成品测试（FT）。先进封装含 2.5D / 3D、Chiplet（芯粒）、CoWoS 和 HBM 堆叠。','Wafer probe → dicing → die attach and bonding → mold or lid → final test. Advanced packaging spans 2.5D/3D, chiplets, CoWoS and HBM stacking.'],
 g:['ASE','Amkor','PTI','TSMC (advanced packaging)'],c:[['长电科技','JCET'],['通富微电','TFME'],['华天科技','Huatian']],
 mkt:['2024 年前十大封测厂合计营收约 416 亿美元，其中日月光约占 45%，Amkor 约 15%，长电科技约 12%（占前十合计，非全市场）。','The 2024 top-ten OSATs earned about US$41.6bn combined; ASE took about 45%, Amkor about 15% and JCET about 12% (shares of the top ten, not the whole market).'],src:['TrendForce，2025 年 5 月','TrendForce, May 2025'],
 bar:['传统封装资本与人力密集、利润率偏低；先进封装技术门槛高，已成为新的竞争焦点。','Traditional packaging is capital- and labor-intensive with thin margins; advanced packaging is the new competitive front.'],
 ai:['AI GPU 依赖 CoWoS 等先进封装实现与 HBM 的近距离集成；该类产能曾是 AI 芯片出货瓶颈。','AI GPUs require CoWoS-type packaging to sit beside HBM; this capacity has constrained shipments.'],
 proc:{t:['从晶圆到单颗芯片','From wafer to finished chips'],steps:[
  {h:['晶圆测试 CP','Wafer probe (CP)'],d:['探针卡上千根探针接触每颗裸片进行电性测试，不良品打上标记（红点）。','A probe card with thousands of needles tests every die; failures are marked (red).']},
  {h:['切割','Dicing'],d:['高速金刚石刀片（或激光）沿裸片间的切割道将晶圆分离。','A spinning diamond blade (or laser) cuts along the scribe lines.']},
  {h:['拾取良品','Pick the good dies'],d:['机械手仅拾取合格裸片，翻转后准备倒装贴合至基板。','A robot picks only good dies and flips them for mounting (flip chip).']},
  {h:['倒装焊接','Flip-chip bonding'],d:['裸片底部微凸点对准基板焊盘，经回流加热完成焊接。','Micro-bumps on the die align with substrate pads and are reflowed to bond.']},
  {h:['填充加盖','Underfill and lid'],d:['注入底部填充胶加固焊点，再加装金属散热盖。','Underfill reinforces the joints, then a metal heat-spreader lid is attached.']},
  {h:['植球','Ball attach'],d:['基板底部植入锡球阵列，用于后续焊接至主板。','A solder-ball array is attached underneath for board mounting.']},
  {h:['成品测试 FT','Final test'],d:['芯片逐颗置于测试座，在多个温度下完成测试并按性能分档。','Each chip is tested in a socket at several temperatures and binned by performance.']}
 ]},
 items:[
  {n:['倒装封装芯片','Flip-chip BGA package'],b:'bga',tier:{k:'main',t:['CPU、网络芯片等的常规封装','Standard package for CPUs, network chips and more']},w:3.2,acc:{k:'sch',t:['通用倒装 BGA 结构示意，焊球数量已简化。','Generic flip-chip BGA structure; ball count simplified.']},d:['CPU、GPU 的主流封装形式：裸片倒扣于基板，底部为焊球阵列。','The standard package for CPUs and GPUs: the die sits face-down on a substrate over solder balls.'],k:['高性能芯片主流封装；高端 ABF 载板供给偏紧','Mainstream high-performance package; high-end ABF substrates are often scarce.'],role:['保护裸片、引出电信号并辅助散热。','Protects the die, routes signals out and aids cooling.'],spec:['高端芯片焊球数可达数千个。','High-end chips have thousands of balls.'],mk:['日月光、Amkor、长电科技','ASE, Amkor, JCET'],
   parts:[
    {n:['散热盖 IHS','Heat spreader (IHS)'],d:['裸片上方的金属盖，将热量均匀传导至散热器。','A metal lid that spreads heat to the cooler.'],mk:['封测厂采购或自制','Bought or made by OSATs']},
    {n:['裸片','Die'],d:['从晶圆切下的单颗芯片，承担全部运算功能。','The silicon cut from the wafer: the functional part.'],mk:['来自晶圆厂','From the fab']},
    {n:['封装基板','Package substrate'],d:['多层精密电路板，将裸片高密度触点扇出至焊球间距；高端 ABF 载板长期供给偏紧。','A multilayer board that fans dense die contacts out to ball pitch. High-end ABF substrates are often scarce.'],mk:['Ibiden、欣兴、新光电气；国内深南电路、兴森科技','Ibiden, Unimicron, Shinko; in China, SCC, Fastprint']},
    {n:['焊球阵列 BGA','Ball grid array'],d:['底部锡球阵列，将芯片焊接至主板。','Solder balls that bond the chip to the motherboard.'],mk:['千住金属等','Senju Metal and others']}]},
  {n:['AI GPU 先进封装（CoWoS-L）','AI GPU package (CoWoS-L)'],b:'cowos',tier:{k:'edge',t:['AI GPU 必需；产能曾制约出货','Required by AI GPUs; capacity has limited shipments']},w:3.8,acc:{k:'spec',t:['以 NVIDIA Rubin（2026 年 8 月起批量出货）为例：组成按 NVIDIA 公布信息绘制——2 颗计算裸片、8 颗 12 层 HBM4、CoWoS-L 封装；各部件尺寸与间距为示意。','Modelled on NVIDIA Rubin (volume shipments since Aug 2026): composition follows NVIDIA’s disclosures (2 compute dies, eight 12-high HBM4 stacks, CoWoS-L); sizes and spacing are illustrative.']},d:['台积电的 2.5D 封装：两颗 GPU 计算裸片与 8 颗 HBM 并排置于中介层上，构成一颗 AI 加速器。以 NVIDIA 当前旗舰 Rubin 为例。','TSMC’s 2.5D packaging: two GPU compute dies and eight HBM stacks sit side by side on an interposer to form one AI accelerator. Shown: NVIDIA’s current flagship, Rubin.'],k:['单颗裸片已到光罩极限，便把两颗拼起来：2 颗计算裸片 + 8 颗 HBM 封成一颗 GPU','One die can’t grow past the reticle limit, so two are joined: two compute dies plus eight HBM stacks make one GPU.'],role:['缩短处理器与高带宽内存间距，提升传输速率并降低功耗。','Puts processor and memory millimeters apart for faster, more efficient data flow.'],spec:['Rubin：台积电 N3P 工艺，3,360 亿晶体管，288 GB HBM4（8 颗 × 36 GB），带宽最高 22 TB/s。每颗计算裸片已达光刻机单次曝光面积上限（光罩极限），因此需两颗拼接、用 CoWoS-L 封装。','Rubin: TSMC N3P, 336 billion transistors, 288 GB HBM4 (8 × 36 GB), up to 22 TB/s. Each compute die already hits the reticle limit (the most a scanner can print at once), so two are joined in CoWoS-L.'],mk:['台积电；日月光、Amkor 承接部分工序','TSMC; ASE and Amkor handle some steps'],
   parts:[
    {n:['GPU 计算裸片 ×2','GPU compute dies ×2'],d:['Rubin 的两颗计算裸片由台积电 N3P（3nm 级 FinFET）制造，以 NVIDIA 自有的 NV-HBI 高速接口互连，系统将其视为一颗 GPU。','Rubin’s two compute dies are made on TSMC N3P (3nm-class FinFET) and linked by NVIDIA’s NV-HBI interface, so software sees one GPU.'],mk:['NVIDIA 设计，台积电制造','Designed by NVIDIA, made by TSMC']},
    {n:['HBM4 高带宽内存 ×8','HBM4 stacks ×8'],d:['每颗为 12 层 DRAM 叠在一颗逻辑底片上，以硅通孔（TSV）上下互连；Rubin 共 8 颗、每颗 36 GB。2026 年三季度份额：SK 海力士约 44%，三星约 35%，美光约 21%（Counterpoint）。','Each stack is 12 DRAM dies on a logic base die, linked vertically by through-silicon vias; Rubin carries eight, 36 GB each. 3Q26 share: SK hynix ~44%, Samsung ~35%, Micron ~21% (Counterpoint).'],mk:['SK 海力士、三星、美光','SK hynix, Samsung, Micron']},
    {n:['中介层（RDL + 硅桥）','Interposer (RDL + silicon bridges)'],d:['CoWoS-L 不用整片硅中介层，而是在有机重布线层（RDL）中嵌入小块局部硅桥（LSI），只在裸片之间需要超细线路的位置用硅，因此能做出超大尺寸封装。','CoWoS-L drops the full silicon interposer: small local silicon bridges (LSI) sit inside an organic redistribution layer (RDL), using silicon only where dies need ultra-fine wiring, which allows very large packages.'],mk:['台积电','TSMC']},
    {n:['封装基板','Package substrate'],d:['承载整个模组，并连接至加速卡电路板。','Carries the module and connects it to the accelerator board.'],mk:['Ibiden、欣兴','Ibiden, Unimicron']}]}
 ]},
{id:'end',zone:'down',n:['终端应用','End products'],x:24.2,z:4,
 io:{in:[[['成品芯片','Finished chips'],'pkg'],[['屏幕、电池等其他零部件','Displays, batteries and other parts'],null]],out:[[['手机、服务器、汽车等产品','Phones, servers, cars and more'],null],[['产品规格与需求','Product specs and demand'],'design','fb']]},
 tierS:{m:['手机、PC、汽车、工业等出货量大的终端。','High-volume devices: phones, PCs, cars, industrial.'],e:['AI 数据中心：单机柜集成数十颗 GPU（如 Vera Rubin NVL72 的 72 颗），是增长最快的需求来源。','AI data centres: dozens of GPUs per rack (72 in Vera Rubin NVL72), the fastest-growing demand.']},
 s:['需求源头：芯片最终进入手机、服务器与汽车。','Source of demand: chips end up in phones, servers and cars.'],
 kpi:['2025 年全球销售约 7917 亿美元','Global chip sales about US$792bn in 2025'],
 pos:['下游。终端需求波动沿链条传导至上游，决定行业景气周期。','Downstream. Its demand swings propagate upstream and set the industry cycle.'],
 out:['智能手机、PC、AI 服务器、汽车、工业及物联网设备。','Smartphones, PCs, AI servers, cars, industrial and IoT devices.'],
 how:['终端品牌（或代工组装厂）将成品芯片焊接至电路板并组装整机。','Brands or contract assemblers mount chips on boards and build the final device.'],
 g:['Apple','Samsung','Microsoft / Google / Amazon / Meta','Tesla'],c:[['华为','Huawei'],['小米','Xiaomi'],['比亚迪','BYD'],['浪潮信息','Inspur'],['工业富联','Foxconn Industrial Internet']],
 mkt:['2025 年全球半导体销售约 7917 亿美元（+25.6%）。Gartner 预计 2026 年 AI 数据中心芯片约占半导体营收 36.5%；手机与 PC 进入存量市场；传统新车约搭载 200–300 颗芯片，L3 级智驾车超过 1000 颗。','Global chip sales were about US$792bn in 2025 (+25.6%). Gartner expects AI data-center chips at about 36.5% of 2026 revenue. Phones and PCs are mature; a conventional new car has 200–300 chips, a Level-3 car over 1,000.'],src:['SIA/WSTS，2026 年 2 月；Gartner，2026 年 8 月；S&P Global Mobility，2026 年 4 月','SIA/WSTS, Feb 2026; Gartner, Aug 2026; S&P Global Mobility, Apr 2026'],
 bar:['核心壁垒为品牌、渠道与软件生态。上游客户集中度高，大客户订单往往决定产能分配。','Brand, channels, software. Customers are concentrated; a few large buyers set capacity allocation.'],
 ai:['云厂商的 AI 资本开支直接拉动 GPU、HBM、先进封装与先进制程需求，是本轮半导体上行周期的主要驱动力。','Hyperscaler AI capex directly drives GPUs, HBM, advanced packaging and leading nodes: the main engine of this upcycle.'],
 proc:{t:['芯片如何装入手机','How chips get into a phone'],steps:[
  {h:['裸电路板','Bare circuit board'],d:['主板（PCB）为多层电路板，表面仅有铜焊盘与走线。','The logic board (PCB) is a multilayer board with only copper pads and traces.']},
  {h:['印刷锡膏','Print solder paste'],d:['钢网覆于板上，刮刀将锡膏刮入各焊盘。','A stencil sits on the board and a squeegee deposits solder paste on every pad.']},
  {h:['贴片','Pick-and-place'],d:['贴片机每小时贴装数万颗元件：SoC、内存、闪存、电源管理及射频芯片依次就位。','Machines place tens of thousands of parts an hour: SoC, memory, flash, power and RF chips.']},
  {h:['回流焊','Reflow soldering'],d:['电路板通过回流炉，锡膏熔化后凝固，芯片焊接固定。','The board passes through a reflow oven; the paste melts and solidifies, fixing chips.']},
  {h:['整机组装','Final assembly'],d:['主板、电池、屏幕与摄像头装入机身；一部手机搭载数十颗芯片。','Board, battery, screen and cameras go into the frame; one phone holds dozens of chips.']},
  {h:['开机','Power on'],d:['自石英砂起的全链条至此完成；每一次触控都在调用上百亿个晶体管。','The chain that began with sand ends here; every touch now switches billions of transistors.']}
 ]},
 items:[
  {n:['智能手机','Smartphone'],b:'phone',tier:{k:'main',t:['出货量最大的芯片终端之一','One of the highest-volume chip end markets']},w:3.0,acc:{k:'spec',t:['外观为 iPhone 18 Pro Max 三维模型（作者 Ranguel，Sketchfab，CC BY 4.0）；内部主板与电池按实际位置示意，芯片信息据 2026 年 9 月发布会报道。','Exterior is an iPhone 18 Pro Max 3D model (by Ranguel, Sketchfab, CC BY 4.0); the internal board and battery are shown schematically in their real positions; chip details follow September 2026 launch coverage.']},d:['旗舰智能手机集成数十颗芯片：处理器、调制解调器、内存、闪存、电源管理与图像传感器等。','A flagship smartphone integrates dozens of chips: processor, modem, memory, storage, power management and image sensors.'],k:['旗舰手机 SoC 率先采用最新制程：图示机型的处理器由台积电 2nm 工艺制造','Flagship SoCs lead on new nodes: the pictured model’s processor is made on TSMC’s 2nm process.'],role:['旗舰手机长期是晶圆厂最新工艺节点的首发客户，直接连接本图谱的设计与晶圆制造环节。','Flagship phones are typically first onto a foundry’s newest node, linking directly to the design and fabrication stages of this map.'],spec:['以图示机型（2026 年 9 月发布）为例：A20 Pro 为 iPhone 首颗 2nm 芯片，由台积电制造（TrendForce，2026-09）；Apple 规格页为 iPhone 18 Pro 列出自研 C2 调制解调器，美版 Pro Max 未注明（TrendForce，2026-09）。','For the pictured model (launched September 2026): the A20 Pro is the first 2nm chip in an iPhone, made by TSMC (TrendForce, Sep 2026); Apple’s spec page lists its in-house C2 modem for the iPhone 18 Pro, with no modem specified for the US Pro Max (TrendForce, Sep 2026).'],mk:['设计：Apple；SoC 制造：台积电','Design: Apple; SoC manufacturing: TSMC'],
   parts:[
    {n:['显示屏','Display'],d:['OLED 显示面板与盖板玻璃；面板本身也需要显示驱动芯片（DDIC）。','OLED panel and cover glass; the panel needs its own display-driver IC (DDIC).'],mk:['OLED 面板与显示驱动芯片供应商','OLED panel and display-driver suppliers']},
    {n:['主板','Logic board'],d:['位于相机模组下方：A20 Pro SoC（台积电 2nm）、C2 调制解调器、内存、闪存与电源管理芯片均在此板上。','Sits beneath the camera plateau: the A20 Pro SoC (TSMC 2nm), C2 modem, memory, storage and power-management chips are mounted here.'],mk:['SoC：Apple 设计、台积电制造','SoC: designed by Apple, made by TSMC']},
    {n:['电池','Battery'],d:['锂离子电池占据机身中下部；电源管理芯片（PMIC）负责充放电与供电分配。','The lithium-ion battery fills the lower body; the PMIC manages charging and power distribution.'],mk:['电芯与电源管理芯片供应商','Cell and PMIC suppliers']},
    {n:['后盖与摄像头','Back & cameras'],d:['相机模组中的 CMOS 图像传感器同样是半导体产品。','The CMOS image sensors in the camera module are semiconductor products too.'],mk:['CMOS 图像传感器供应商','CMOS image-sensor suppliers']}]},
  {n:['AI 服务器','AI server'],b:'server',tier:{k:'edge',t:['当前芯片需求增长最快的来源','Fastest-growing source of chip demand']},w:2.8,acc:{k:'spec',t:['外形与布局按 Supermicro SYS-822GS-NB3RT 数据表：8U，449×356×950 mm，8 个前置 E1.S 盘位，后置 8 个 800G 网口；内部细节简化。','Built to the Supermicro SYS-822GS-NB3RT datasheet: 8U, 449×356×950 mm, 8 front E1.S bays, 8 rear 800G ports; internals simplified.']},d:['数据中心内训练与运行大模型的设备，单台通常搭载 8 颗 GPU。','Systems that train and run large models; one typically houses eight GPUs.'],k:['当前半导体需求增长的最大来源','The largest source of chip-demand growth today.'],role:['当前半导体需求增长的最大来源。','The largest source of chip-demand growth today.'],spec:['以 Supermicro SYS-822GS-NB3RT 为例：8U、净重 119 kg；8 颗 HGX B300 GPU 合计 2.3 TB HBM3e；6 个 6.6 kW 电源（3+3 冗余）；8 张 800G ConnectX-8 网卡。此为上一代（Blackwell Ultra）风冷整机，公开尺寸完整；新一代 Rubin 主要以液冷 NVL72 整机柜形式交付。','Example, Supermicro SYS-822GS-NB3RT: 8U, 119 kg; eight HGX B300 GPUs with 2.3 TB HBM3e in total; six 6.6 kW power supplies (3+3 redundant); eight 800G ConnectX-8 NICs. This is the previous generation (Blackwell Ultra), an air-cooled server with full published dimensions; the newer Rubin generation ships mostly as liquid-cooled NVL72 racks.'],mk:['NVIDIA、Dell、Supermicro、浪潮、工业富联','NVIDIA, Dell, Supermicro, Inspur, Foxconn'],
   parts:[
    {n:['GPU 模组','GPU modules'],d:['8 颗 AI 加速器（本机为 B300），均为 CoWoS-L 封装 + HBM，结构与封装测试环节的 AI GPU 单元同理。','Eight AI accelerators (B300 here), each a CoWoS-L package with HBM, built like the AI GPU unit in the packaging stage.'],mk:['NVIDIA、AMD','NVIDIA, AMD']},
    {n:['CPU 处理器','Host CPUs'],d:['负责调度与通用计算，如 Intel Xeon、AMD EPYC、NVIDIA Grace。','Handle scheduling and general compute: Xeon, EPYC, Grace.'],mk:['Intel、AMD、NVIDIA','Intel, AMD, NVIDIA']},
    {n:['网卡与光模块','NICs & optics'],d:['GPU 与服务器间依赖高速网络互联；光模块实现电光信号转换。','High-speed networks link GPUs and servers; optical modules turn electrical signals into light.'],mk:['NVIDIA、Broadcom；光模块：中际旭创、新易盛','NVIDIA, Broadcom; optics: Innolight, Eoptolink']},
    {n:['机箱与散热','Chassis & cooling'],d:['高功耗 GPU 对液冷依赖度持续提升，散热已形成独立产业链。','High-power GPUs depend more on liquid cooling, now a sector of its own.'],mk:['Vertiv、奇鋐、双鸿','Vertiv, AVC, Auras']}]},
  {n:['智能电动汽车','Smart EV'],b:'car',tier:{k:'main',t:['成熟制程芯片的主要需求来源','Major demand source for mature-node chips']},w:3.8,acc:{k:'spec',t:['外观为 2024 款 Model 3 三维模型（作者 tonielpro520，Sketchfab，CC BY 4.0）；芯片部件按 Tesla 官方维修手册所述位置示意放置。','Exterior is a 2024 Model 3 3D model (by tonielpro520, Sketchfab, CC BY 4.0); chip modules are placed schematically at the locations given in Tesla’s service manual.']},d:['纯电动车把整车控制交给几颗中央计算与控制模块，加上高压电驱系统中的功率半导体。','A battery-electric car concentrates control in a few central computing and controller modules, plus power semiconductors in the high-voltage drive.'],k:['成熟制程芯片（MCU、功率、模拟）的重要需求来源；Model 3 是全碳化硅逆变器的早期量产车型','A major market for mature-node chips (MCU, power, analog); Model 3 was an early volume car with a full-SiC inverter.'],role:['汽车电动化与智能化持续提升单车芯片用量，并带动碳化硅等功率半导体需求。','Electrification and autonomy keep raising chip content per car and drive demand for power devices such as SiC.'],spec:['传统新车约 200–300 颗芯片，L3 级智驾车超过 1000 颗（S&P Global Mobility，2026-04）。','A conventional new car has about 200–300 chips; a Level-3 car over 1,000 (S&P Global Mobility, Apr 2026).'],mk:['整车：Tesla','Vehicle: Tesla'],
   parts:[
    {n:['车载电脑（智驾芯片）','Car computer (ADAS SoC)'],d:['负责辅助驾驶与信息娱乐的中央计算模块。据 Tesla 维修手册，它安装在乘客侧手套箱后方的前围板上，拆卸需先取下手套箱。2023 年起的车型改用 HW4（AI4）电脑，为液冷设计；上一代 HW3 芯片由三星 14nm 工艺代工。图中为位置示意，非外形还原。','The central computer for driver assistance and infotainment. Per Tesla’s service manual it mounts to the bulkhead behind the passenger glove box, which must be removed first. Cars built from 2023 use the liquid-cooled HW4 (AI4) computer; the previous HW3 chip was made by Samsung on a 14nm process. Position is accurate; the box shape is schematic.'],mk:['Tesla 自研芯片（HW3 由三星代工）','Tesla-designed silicon (HW3 fabbed by Samsung)']},
    {n:['后驱逆变器（SiC 功率半导体）','Rear inverter (SiC power devices)'],d:['把电池直流电转换为驱动电机的交流电。据 2024 款维修手册，逆变器装在后驱动单元的齿轮箱上，需从副车架与驱动单元之间向下取出（图中安装面为示意）。System Plus 拆解显示，早期 Model 3 逆变器由意法半导体的 24 个碳化硅单管模块组成（2018）；Tesla 2023 年表示下一代平台将减少 75% 的碳化硅用量。','Converts battery DC into AC for the motor. Per the 2024 service manual, it mounts to the rear drive unit gearbox and is removed downward between the subframe and drive unit (mounting face shown is approximate). A System Plus teardown found the early Model 3 inverter used 24 STMicroelectronics SiC modules (2018); in 2023 Tesla said its next platform would cut SiC content by 75%.'],mk:['意法半导体（据 2018 年拆解）','STMicroelectronics (per 2018 teardown)']},
    {n:['车身控制器（MCU）','Body controllers (MCUs)'],d:['Model 3 设有前部、左侧、右侧车身控制器模块，分别控制灯光、车门、车窗与座椅等，内含多颗微控制器（据 Tesla 维修手册）。','Model 3 has front, left and right body-controller modules running lights, doors, windows and seats, each built around microcontrollers (per Tesla’s service manual).'],mk:['Tesla 设计','Tesla design']}]}
 ]}
];

export const TOUR=['eda','design','wafer','mat','equip','fab','pkg','end'];
// 第 5 项：g = 实物流（实线 + 移动的货物），i = 信息流（虚线，向前），fb = 信息反馈（虚线，仅在相关环节悬停/打开时显示）
export const FLOWS=[
 ['eda','design',['EDA 工具 · IP 授权','EDA tools · IP licences'],'disk',null,'i'],
 ['design','fab',['GDSII 版图','GDSII layout'],'disk',null,'i'],
 ['wafer','fab',['硅片','Wafers'],'foup'],
 ['mat','fab',['光刻胶 · 掩膜 · 特气','Resist · masks · gases'],'bottle'],
 ['mat','pkg',['封装基板 · 塑封料 · 焊料','Substrates · mold · solder'],'sub',[[-11,-.2],[0,-.4]]],
 ['equip','fab',['晶圆制造设备','Fab tools'],'crate'],
 ['equip','pkg',['切割 · 键合 · 测试设备','Dicing · bonding · test tools'],'crate',[[-8,9.6],[1.6,8.6]]],
 ['fab','pkg',['加工完成的晶圆（含 HBM 等存储）','Processed wafers (incl. HBM memory)'],'foup'],
 ['pkg','end',['成品芯片','Finished chips'],'chip'],
 ['fab','eda',['工艺设计套件（PDK）','Process design kit (PDK)'],null,[[-9.5,-2.5],[-14.5,-9.5]],'fb'],
 ['end','design',['产品规格与需求','Product specs and demand'],null,[[18,-5],[4,-12.5]],'fb']
];

// 来源与致谢：模型尺寸、素材与开源库
export const CREDITS=[
 {h:['模型尺寸依据','Model dimension sources'],items:[
  ['Entegris, Spectra FOUP datasheet（416×333×335 mm，4.2 kg，槽距 10 mm）','https://www.entegris.com/content/dam/product-assets/spectrafoups/datasheet-spectrafoups.pdf'],
  ['Entegris, SMP625 reticle pod spec sheet（掩膜 152×152×6.35 mm）','https://www.entegris.com/content/dam/product-assets/singlemaskpack625/specsheet-smp625-reticle-pod-5715.pdf'],
  ['Lasertec, Mask substrate glossary（152 mm 方形，6.3 mm 厚）','https://www.lasertec.co.jp/en/products/glossary/3550.html'],
  ['Supermicro, SYS-822GS-NB3RT datasheet（8U，449×356×950 mm，119 kg）','https://www.supermicro.com/en/products/system/datasheet/sys-822gs-nb3rt'],
  ['Advanced Energy, Paramount series datasheet（133×216×442 mm）','https://www.advancedenergy.com/globalassets/resources-root/data-sheets/en-ppg-paramount-series-data-sheet.pdf'],
  ['Silicon Valley Microelectronics, 300 mm wafer specification（300 mm，775 µm）','https://svmi.com/wp-content/uploads/2021/01/SV029.pdf'],
  ['NVIDIA Q3 FY2027 results: Vera Rubin NVL72 has shipped (2026-11-17)','https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000088/q3fy27pr.htm'],
  ['TechPowerUp: NVIDIA Rubin architecture, CoWoS-L, 12-high HBM4 (2026-07-21)','https://www.techpowerup.com/350947/nvidia-details-the-rubin-architecture-die-annotation-vera-cpu-hbm4-and-disaggregated-inference'],
  ['Guru3D: Rubin specs (336B transistors, 288 GB HBM4, 22 TB/s)','https://www.guru3d.com/story/nvidia-details-rubin-gpu-architecture-with-hbm4-nvlink-6-and-336-billion-transistors/'],
  ['TSMC 3DFabric, CoWoS（3.3× / 3.5× reticle）','https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm'],
  ['Data Center Knowledge, ASML EXE:5000（约 150 吨），2024-02','https://www.datacenterknowledge.com/ai-data-centers/asml-shows-off-380m-165-ton-machine-behind-ai-shift']]},
 {h:['三维模型（CC BY 4.0）','3D models (CC BY 4.0)'],items:[
  ['iPhone 18 Pro Max — Ranguel（Sketchfab，CC BY 4.0）','https://sketchfab.com/3d-models/iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03'],
  ['Tesla Model 3（2024）— tonielpro520（Sketchfab，CC BY 4.0）','https://sketchfab.com/3d-models/2024-tesla-model-3-interior-61ddcbdbd3854c239e0c95bf60b00022'],
  ['Tesla Model 3 维修手册（车载电脑、车身控制器、后驱逆变器位置）','https://service.tesla.com/docs/Model3/ServiceManual/2024/en-us/GUID-A3826634-BB91-4A15-A34A-403D523A4D29.html'],
  ['System Plus Consulting：Tesla Model 3 逆变器中的意法半导体 SiC 模块（2018）','https://www.slideshare.net/system_plus/tesla-model-3-inverter-with-sic-power-module-from-stmicroelectronics-102988042'],
  ['TrendForce：iPhone 18 Pro 与 A20 Pro（2026-09）','https://www.trendforce.com/news/2026/09/10/news-inside-the-iphone-18-pro-and-duo-a20-pro-debuts-as-apples-first-2nm-chip-in-an-iphone-duo-trades-ram-for-storage/'],
  ['Apple、iPhone 为 Apple Inc. 的商标；Tesla、Model 3 为 Tesla, Inc. 的商标；此处仅用于识别产品。','']]},
 {h:['材质与光照（CC0 公共领域）','Materials and lighting (CC0 public domain)'],items:[
  ['ambientCG：Metal009、Metal027、Metal032、Plastic006、Plastic010、Rubber004、SheetMetal004','https://ambientcg.com'],
  ['Poly Haven：photo_studio_01 HDRI','https://polyhaven.com/a/photo_studio_01']]},
 {h:['开源软件与字体','Open-source software and fonts'],items:[
  ['three.js（MIT License）','https://threejs.org'],
  ['Inter typeface（SIL Open Font License）','https://rsms.me/inter/']]},
 {h:['说明','Notes'],items:[
  ['公司与产品名称仅用于识别，相关商标归各自所有者；所有模型均为本页自建，未使用任何厂商的 CAD 或图片。',''],
  ['标注“示意模型”的单元，其外形与比例为示意；标注“按公开规格建模”的单元，其主要尺寸按所列来源绘制。','']]}
];
