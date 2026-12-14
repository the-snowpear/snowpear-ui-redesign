# 07 · 全资料包独立结构与完整性最终验收

> 2026-11-30最终冻结验收；前轮初审保留在规定备份。独立审计，非原作者。本轮只改本报告与validation.json，所有其他资料按作者冻结SHA实核；随后固定快照并制作ZIP。**通过的是资料的离线结构、指定语义复验及交付一致性，不是全部业务逻辑/生产运行正确性。**

## 1. 最终结论与核验层级

- **离线资料终验通过，阻断0**。99个注册route=Home1+非Home98；00/05权威表逐行相同。派工18、目录CRM16、备件价格11、财务审批25、工作台其他28无重无漏。
- **程序全量结构检查**：98route各有独立标题及1–7节，686节正文非空；69篇route正文载体加5篇共享附录=04目录74Markdown。不是route字符串命中，不把文件数或组件算route；非空结构不代表每个业务字段已经人工独立重审。
- **本代理业务语义独立抽查仅4个复杂页**：DispatchDetail、CRMDetail、完整ReceiptDetail、ManagerDispatch；初审发现3项资料误标，最终均已定向复验修正。后续按统一指令复验382映射与04回填、19事实关键文句、合同/非维修scope澄清；这不扩写成98页全字段/全SQL/运行审定。
- **无源码盲读**由独立handoff-reader执行，仅覆盖00/01/01a/02与41份Home资产：在限定范围阻断0，可独立理解Home精确视觉、全局树、角色流程和返回协议。它不覆盖03/04，也不证明运行态。本代理保留此范围，不把源证路径当设计必经依赖。
- **运行验证未执行**：本轮DB/SQL、HTTP/API、业务构建、server、DevTools、旧站、真机全部0。03真实生产样本0、SQL执行0；此前既有SSH入口认证前拒绝不是查库成功。

机器结果、136文件目录计量与逐文件SHA见 [validation.json](validation.json)。其中manifest列**除validation自身外的135文件**，包含本报告；JSON不声称自包含自身SHA。validation自身字节计入总数；它的最终SHA及ZIP SHA在包外正式交付报告/校验文本提供，避免自指。

## 2. 冻结输入、结构与包内依赖

### 2.1 冻结版本实核

已按正式通知实核00/02/05、03主文最终D01、06/06a、财务25文和9份技术事实补丁原始字节SHA。财务25文有序清单SHA=`e162176cbd02e3a503007d474787f7a0c4039cf5b684a551d1959981e2fd306f`；06=`4a7c935e56e86e81ef16c1e794c8f6a846fa7b7c8226350b1afecc248acd6600`；06a=`1b87f7e117a73f0e8672c2ff5f80b6492100e8c6a6dd8bbcd7de45eeb6d8d83b`。不是沿用旧06/06a过渡指纹。全部正式冻结哈希和结果列在validation。

| 对象 | 实核值/结果 | 口径 |
| --- | --- | --- |
| app.json | 99唯一=主包16+18分包83 | 当前活动源解析；非文档旧数量 |
| 00/05覆盖表 | 99行逐字一致，唯一集合与注册全等 | 只取六列权威表，旧source-map12override另计 |
| 非Home | 98标题、686非空主业务节 | 每route标题层级独立分段，3.1子节不重复计 |
| route载体/共享附录 | 69 / 5 | 04实际74Markdown，不冒充74route |
| 页面四件套 | 396/396存在 | 不读取非Home样式 |
| 真组件 | 4 | WeatherSky页面与子组件分开；SDK/日志/验收7route仍归注册99 |
| 本地相对链接/图片/资源 | 1622条，缺文件/坏锚点0 | 解析标题slug与显式id；盘符/外部source:line证据不作为随包依赖 |

SDK空日志等明确“自定义操作0”与无生产字段，不误判缺业务。CRM字段表、目录共享契约和派工upload-source-contract锚点在包内展开；03a契约不替代04主文业务语义。Markdown语法级链接验证不等同所有阅读器渲染实测。

### 2.2 最终实际文件、字节与目录

**136文件=89Markdown+6JSON+41资产，总8326655原始字节。** JSON为5样本/定义文件加1机器核验结果；根15Markdown、04目录74Markdown。Markdown 5183649字节；JSON 1377766字节；资产1,765,240字节。不沿用作者活动期的130/131/135文件或8,197,083字节快照。

| 目录 | 直属文件数 | 原始字节 |
| --- | ---: | ---: |
| `.` | 16 | 2661281 |
| `04-pages` | 74 | 2968842 |
| `assets/home/avatar` | 1 | 3790 |
| `assets/home/fonts` | 1 | 7732 |
| `assets/home/quick` | 8 | 57096 |
| `assets/home/weather` | 31 | 1696622 |
| `samples` | 5 | 931292 |

最终压缩包仅含design-context/下这136个文件，不含backup、源码、临时脚本、会话或外部路径；压缩后逐条内容SHA和大小与固定快照比较。ZIP自身的大小/哈希不写回包内，避免归档后又改活动文件；包外SHA256文本用于校验。

## 3. 编码、样本、枚举与Home原资产

### 3.1 编码与JSON

全部89Markdown+6JSON严格UTF-8解码，无BOM、U+FFFD、NUL、CR，尾LF；6JSON均可解析。异常字面换行和危险含糊措辞按上下文排除源码正则/JSON合法转义、禁止出现某词的规范、旧原文证据及本审计历史描述；不只依据命令exit0。非Home无引号class属性、CSS样式声明或rpx布局污染；schema/API的Class、休假class键不是样式。

### 3.2 样本与枚举实数

| 来源 | 实体/子实体组 | 顶层样本数 | 边界 |
| --- | ---: | ---: | --- |
| repository-testmode-adapted | 11 | 35 | 后端测试结构/已核分支派生，不是在线导出 |
| structural-synthetic | 73 | 219 | 结构合成，非真实业务字典/经营比例 |
| 真实生产脱敏 | **0** | **0** | SQL执行0，不能表述为已取得真实样本 |
| 总计 | **84** | **254** | 83组×3+库存1组×5；每组3–5 |

独立解析domain-samples中的samples数组、逐组来源/出处/去标识与route映射，03a-sample-catalog的84键/数量/来源一一闭合；4份definition JSON仅定义/构建输入，不重复计样本。敏感样本字段为空或带SAMPLE/测试/合成标记。枚举实核**E01–E82=82固定登记组、Q01–Q18=18动态来源组**，不是旧75，也不是数据库enum类型/字面量数。动态真实候选、列精度/视图/实时分布仍未DB核实。

### 3.3 资产原字节

41资产=31天气图+8当前快捷PNG+匿名默认头像+WOFF2，共1,765,240字节。重新按01资产表逐份核对SHA及原源字节；字体与HomeIcons.wxss原base64无损解码一致。未转码、重绘或附真实员工头像。Home更深视觉/状态纯函数核验参考 [07a](07a-home-validation.md)，不重复其真机未验边界。

## 4. 382输入、04回填与06最终账本

### 4.1 原始输入集合与分类

独立读取保留的原06冻结备份（SHA=`425533fdaa8c6e11248f47636713347a97b0065db04a377fee31b653d81d1672`）542–923行，与06a的B001–B382按**类型+原键+完整旧source:line**逐条有序比较，382唯一、顺序与集合全等；306字段+76动作。每条旧key在所指原行存在，只读静态摘取，不执行旧文件。

| 分类 | 输入数 | 含义 |
| --- | ---: | --- |
| A | 303=A1 209+A2 22+A3 72 | 直接对应/仅响应隐藏/经真实入口转独立源单 |
| B | 3 | 文件或通用查询包装，不另当领域缺失 |
| C | 73=C1 63+C2 4+C3 3+C4 3 | 无同等/旧未生效/平台替代/已暂停 |
| D | 3 | B217 FP_ID、B285 cbadult、B286 chengben静态供值读值链不明 |

**18份04的389条回填行**逐项核对原键、完整source、分类、目标、完整语义与06a回链；B029–B035七个共享源输入各出现两次，其余一次。389不是389独立业务输入，A动作对应不等字段/权限/SQL全等。B132在06a及finance-contract-detail.md:763均明确旧PaymentCo/Remarks与当前九键不等价：旧付款公司、备注写库≠当前无公司输入、Remarks空串、另有FKArea/ReceiptInfo，不作错误同名映射。

### 4.2 06计数与旧问题处置

06独立解析得**108事实簇D、30现存Q、13活跃V（V01–12+V14）**，V13已闭，不按最大编号14计量；原153问全部唯一处置：保留30、合并27、技术事实/资料收口20、先补证据22、未来可选/源一致17、已证差异说明37。98非Home route全纳入；不沿旧153待问或382未知。C1的63输入按15业务簇记，不作63缺陷；3项D1留V14，不让用户猜代码事实。业务Q与资料验收通过并存，不等产品问题已全部决策/修复。

PC完整绝对路径去重**16=15业务+index证据**；DispatchScoreBrowse只是新增头部定位差集，DispatchDetail/DispatchScoreDetail有动作片段深读，其余按补证深度表述。10移动模块、87/76移动库存、74PC库存、9业务HTML的source-map子集及12override不混加，也不声称87+74全站逐页深审。

## 5. 有限语义抽查与指定更正复验

### 5.1 四复杂页独立抽查（初审范围保留）

| 页面 | 已独立抽查的必要binding/event、JS表单/API片段 | 结论/边界 |
| --- | --- | --- |
| [DispatchDetail](04-pages/dispatch-workflow.md) | WXML:47–156,373–615；JS:2634–2745、API常量；旅途/到达/工作/曝光、部品3动作/附件、技术关闭和收费必填 | 抽样字段/条件已有包内展开；不宣称149字段、全部SQL/并发/旧Web分支独立全审 |
| [CRMDetail](04-pages/crm-detail.md) / [字段表](04-pages/crm-detail-fields.md) | WXML:240–322,648–712,908–983；JS:617–620,3595–3624,3961–4030；医院/设备子表、记录必填/payload、工作站条件 | 包内共享表可覆盖；未新增明显遗漏，不是每写接口/旧SQL重审 |
| [ReceiptDetail](04-pages/finance-receipt-detail.md) | WXML:39–68；JS:11–155；receipt-fields:4–21；ChargesReceiptContracts:38–47；9Tab、明细、动作、revision、childId、附件 | 初审SV01尾款原因、SV02明细数量误标已修，最终文本/冻结SHA实核 |
| [ManagerDispatch](04-pages/review-manager-dispatch.md) | WXML:168–247,273–360；JS:456–474,1629–1705；结果/区域/人员联动、payload/确认/工单数再验 | SV03标准/专家建议工时只读已修，经理建议工时才可编辑；未作并发实测 |

Home单独07a；备件11route/77节见 [07b](07b-parts-validation.md)，其PV01/02/03三项资料更正已独立修后复验。后续stock-browse的Owner/BelongTo等定向文句补丁属19事实收口，不把07b初审后“其他9文不变”误解为之后永不允许授权澄清。本代理未重复备件全语义。

### 5.2 指定静态文句复验

| 项目 | 文档 | 最终结果 |
| --- | --- | --- |
| SV-01 | `04-pages/finance-receipt-detail.md` | 文句/条件定向复验通过 |
| SV-02 | `04-pages/finance-receipt-detail.md` | 文句/条件定向复验通过 |
| SV-03 | `04-pages/review-manager-dispatch.md` | 文句/条件定向复验通过 |
| TC-memo-read-write | `04-pages/dispatch-maintenance.md` | 文句/条件定向复验通过 |
| TC-online-remarks | `04-pages/dispatch-online.md` | 文句/条件定向复验通过 |
| TC-customer-id | `04-pages/workbench-visitplan.md` | 文句/条件定向复验通过 |
| TC-calendar-boundaries | `04-pages/statistics-calendar.md` | 文句/条件定向复验通过 |
| TC-calendar-undefined | `04-pages/statistics-calendar.md` | 文句/条件定向复验通过 |
| TC-swap-ui-api | `04-pages/hr-leave.md` | 文句/条件定向复验通过 |
| TC-leave-fraction | `04-pages/hr-leave.md` | 文句/条件定向复验通过 |
| D01-contract-disabled | `03-domain-data-and-enums.md` | 文句/条件定向复验通过 |
| V13-nonservice | `04-pages/review-no-service-audit.md` | 文句/条件定向复验通过 |

19技术事实作者矩阵中4项原准确、15项补9文；本轮实核9文冻结SHA，并抽看memo写/读分离、online备注不写SQL、customerId可选、calendar时间轴13/14与新增保存12/14、旧undefined/NaN、swap UI/API分离及1.01/1.51校验边界。以上是**静态文句与指定源证/早前片段对照**，不声称重新全量查源或运行复现19项。非维修view查询不附加三档scope、写资格另算；合同编辑态候选不授权恢复当前停用的主保存/改号或产生状态转换。

## 6. 隐私、备份与工作区保护

- 初审确证4文5行固定身份披露，已在完整备份后按总控窄授权最小脱敏：dispatch-report2行、dispatch-workflow/parts-apply/stock-delivery各1行。原备份在`backup/2026-11-30_001658_context-privacy-fix/files/`，不脱敏重写备份。身份账号/姓名、顺序与条件保持；同账号复用SPECIAL_ACCOUNT_HR，申请独立首姓名/login不混Home A/B或PartsAudit范围姓名，另一姓名复用SPECIAL_FINANCE_NAME。别名不是正式角色。
- 终验扩大到02全部身份别名对应源字面值并集后，另发现dispatch-blackboard.md:11两个固定login、review-leave-audit.md:246两个固定技术负责人姓名、review-parts-audit.md:264两个固定审核范围姓名仍有原值，三行曾构成真实阻断；已由总控分别授权原负责方完整备份后各修1行，保留GM/大小写/区域、技术部和TP/总部scope全部条件。财务25清单和06嵌入指纹随之最小同步，最终按新冻结SHA复验，不把修前值当当前值。
- 本轮使用**39个去重已知敏感值的同一并集**（既有34条PRIVATE清单加02已定义全部身份别名所对应的窄源字面值，合并去重后39；不混用旧36口径）扫描**全部95文本=89Markdown+6JSON**，含Unicode转义的内存解码精确复扫。已知固定账号/姓名原值**0残留**；连接串/长字面secret/key/token/session值、电话/邮箱等静态扫描无待处理命中；样本敏感字段无真实值。只报位置/类别，不复述原值。技术字段、Home公共接口/字体/图标不当凭据；启发式扫描不等任意自然语言隐私绝对无泄露证明。
- 本轮改07/validation前完整备份到`backup/2026-11-30_014200_completeness-final-audit/files/`，原相对路径保留，复制后原始字节一致；其余作者冻结文件无改动。唯一新检查脚本用python -I和标准库，完成后清理，不改环境。
- HEAD=`0e6f96e42ff3dadb015ac77d1d9bd65775c2325b`；index staged0；原7tracked未暂存差异stdout原始**18,947字节**，SHA=`9fce677b20ef8849d52b4302d61a08b4e5fa73612dc9d3a72483fe20adff906b`，四原untracked测试SHA逐份相同。未运行测试、reset/add/commit或改.gitignore。压缩后再核保护基线，资料被忽略按原状保留。

## 7. 最终交付与未验证边界

初审待验的03a目录、06/06a、财务三勘误与回填、最终索引已冻结并完成本轮指定静态复验；财务唯一生成器实际不存在。最终机器manifest覆盖除validation外135文件；validation自身字节、计量、格式纳入验证但不递归含自身hash。ZIP仅包含design-context/最终136文件，逐条解压流内容SHA与固定快照比较、漏项/额外/重复/路径越界0；独立SHA文本在包外。最终ZIP/JSON指纹由总控统一交付，不再改包内以追加自身指纹。

仍未验证：DB真实schema/视图/动态候选/列精度、生产历史分布与真实业务样本、旧站运行、真实业务API/附件下载/消息送达、全角色授权组合、并发锁/回滚/网络未知结果、微信真机像素/动画/宿主行为。产品30Q及13V不是资料结构阻断0就自动关闭；真实生产样本0和SQL0必须保留。没有业务源码、规则、数据库、Git索引或环境修改，不读取旧design-previews、不采非Home样式、不新增设计或UI。
