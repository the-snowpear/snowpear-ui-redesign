# 06 · 现有差异、待定规则与验证边界账本

> 整合基线：2026-11-30；取材为本轮资料包记录的 2026-11-29 当前工作树，包含用户原有未提交修复。本文是语义收口后的采集账本，不是修复清单、全仓重审结论或上线验收。旧153问已逐条重分类，旧382输入已由06a逐条确认，不能沿用草稿问题数。未重新扫描旧 Web、未读取非 Home 样式、未取样/查库、未运行应用、未改业务源码、项目规则、Git、数据库或环境。

## 1. 先读事实、判断来源与尚缺证据

| 已知事实 | 判断来源 | 尚缺证据与使用限制 |
| --- | --- | --- |
| 全包注册 99 route，非 Home 98；辅助、示例、验收及暂未开放页也在此数内 | [02 信息架构](02-ia-and-flows.md) §2/6；[05 来源与覆盖](05-source-map-and-coverage.md) §2/4 | 这不是 99 个生产闭环，也不是旧站全量迁移通过数；没有使用频次统计 |
| 本轮唯一数据库通道尝试在认证前被拒绝；SQL 执行数 0 | [03 领域数据](03-domain-data-and-enums.md) §1.3：既有 SSH 映射连接被拒绝 | 不是 SQL 查询失败或查无数据；真实 schema、版本、兼容级别、字典、计数、样本均未核验。某组“禁止 DB”指该组未查，不覆盖全任务唯一尝试这一事实 |
| 旧 PC、仓库移动 Web、外部移动 Web不是同一个运行版本 | [05](05-source-map-and-coverage.md) §5：两套移动根、12 个同名不同 handler、PC override | 引用旧动作必须保留根与 action；源码存在不证明旧生产成功运行，缺定义不能偷偷用另一根补齐 |
| 本轮 04 的工作计划、工作日历文件已存在且第 7 节和待确认正文足够定向纳入 | [工作计划](04-pages/workbench-visitplan.md) §6/7/问题；[工作日历](04-pages/statistics-calendar.md) §4–7/待确认 | 初始提示中的两个可能缺稿文件本轮均已纳入；没有因等待而轮询。缺失文件/route 为 0，不表示正文所有映射疑点均已消除 |
| 公司新建/编辑必填、产品自由文字 All、数坤自由文字 All、客户/设备部品 NameID 库存深链已按当前修复采集 | [目录差异](04-pages/directory-findings.md) §源码事实；[公司详情](04-pages/company-detail.md) §7；[产品](04-pages/product-pages.md) §7；[数坤](04-pages/shukun-swo.md) §7 | 这些不再计作缺失，不复活历史审查条目；目录组集中 16 项仅作为去重线索，最终以逐项事实为准 |
| 本文不把“已有目标页面/API”当成“原工作流入口及上下文已承接” | 派工、出库、DOA、部品申请的 04 §7 | 工单内申请部品、出库内执行/DOA/返修、工单财务历史的上下文分别记录，不能相互抵扣 |
| 原资料scope、生成器误映与19项技术悬问已按作者源证收口；旧382输入有完整06a | §5资料更正记录、[06a分类](06a-legacy-field-action-map.md)与附录B | 303已对应、3程序token、73确定差异、仅3旧值链静态不明；不能仍称382未确认，也不把语义对应冒充逐字段/运行全等 |

### 1.1 编号和计数口径

- `D-*`：以一个独立事实簇计数，记录源码作者已确认的当前差异、入口/字段缺口或前后端契约脱节；同一差异在 03、多个 04 重复出现只计一次。表内精确列出同簇各页面条件，保留版本区别。已批准保留的差异明确标记，不当新问题复议。
- `Q-*`：以一个可单独回答的产品/规则问题计数，只问预期，不问用户猜 SQL、列是否存在或缺函数的原因。问题引用 D 或既有契约，不再重复计算为另一个缺陷。D 数、Q 数、V 数是不同维度，**不相加为“问题总数”**。确定行为与解析收口不再问用户；原153问的全部处置见附录C。
- `V-*`：以一种独立证据/验证边界计数；旧附录B的382条已转06a四类结果；仅D1三条仍属V-14，C1按业务簇进入D，不按63条计63缺陷。数据未知先补证据，不自动升级为产品取舍。
- 本文不默认修复、不确定优先级、不提出视觉改造。没有用户已确认新决定的事项仍保持开放；已有保留决定不重复问。

### 1.2 可展开的准确源路径与身份别名

所有下列前缀均展开为绝对路径；`path:line` 是证据，不是把说明工作交还给读者。

- `R/` = `D:/Project/Senparc.Weixin.Sample.WxOpen/`；`F/` = `R/Senparc.Weixin.WxOpen.AppDemo/`；`B/` = `R/Senparc.Weixin.Sample.WxOpen/`。
- `M/` = `R/待移植/`：移动页 `M/TQM/`，对应处理器 `M/tools/`。
- `P/` = `D:/Project/webdatabase/TQ/`：PC 页面；`H/` = `D:/Project/webdatabase/tools/`：这些 PC 页面实际对应的外部处理器。
- 绝不将 `M/tools/HandlerU.ashx` 和 `H/HandlerU.ashx` 互换。未给完整行号的包内事实保留包内定位并列入 V-14，不新造行号。
- 身份采用 [02](02-ia-and-flows.md) §1/5 的既有别名：`SPECIAL_ACCOUNT_A/B`、`SPECIAL_ACCOUNT_HR`、`SPECIAL_ACTOR_NAME_A/B`、`SPECIAL_FINANCE_NAME`、`SPECIAL_TECH_NAME_A/B`。账号、姓名、部门、Authority 不互换，不披露真实身份。

## 2. D · 已证实的现有差异与逻辑缺口

### 2.1 客户、供应商、设备、产品与员工资料

| 编号 | 旧行为与当前事实 | 影响的页面设计输入 | 包内细节和源码定位 |
| --- | --- | --- | --- |
| D-DIR01 | 旧客户新增“提取”按 `地址：/电话：/坐标：` 解析并回填地址、电话、经纬度；当前无提取文本框、按钮或事件，仍可手填 | UserDetail 新建输入方式，不能画成已有解析能力 | [客户列表 §7](04-pages/customer-browse.md)；`P/CustomerBrowse.html:240-245,1033-1058`；当前 `F/pages/Other/customer-page.js` 与 `customer-detail.wxml` 的缺入口事实见该节 |
| D-DIR02 | 旧客户选区县和经纬度失焦检查区县 geo 的 ±1 度容差并警告；当前 `chooseGeo` 只填地名/DistrictId/Area，`FieldValue` 只做非空、有限数字及长度，不做此偏差检查 | 客户新建/修改的坐标验证，不把“数字合法”写成“位置已核对” | [客户详情 §7](04-pages/customer-detail.md)、[目录差异 DIR-02](04-pages/directory-findings.md)；`P/CustomerBrowse.html:920-1011`、`P/CustomerDetail.html:1313-1414`；`F/pages/Other/customer-page.js:208-216`、`B/Services/LegacyCustomer/LegacyCustomerService.Write.cs:12-24` |
| D-DIR03 | 旧客户资质 `Name!='其它'` 必须开始/结束有效期；当前客户前后端日期都可空，只在有值时校验格式及 from≤to | 客户附件表单的条件必填 | [客户详情 §7](04-pages/customer-detail.md)；`P/CustomerDetail.html:2177-2203`；`F/pages/Other/customer-page.js:267`、`B/Services/LegacyCustomer/LegacyCustomerFiles.cs:56-68`；`H/HandlerBasic.ashx:1178-1224` 旧空日期写 NULL，DB 兜底未知 |
| D-DIR04 | 旧公司资质名称含“许可证”才强制双有效期；当前无此类别分支，沿用同一可空日期流程。与 D-DIR03 的客户“非其它”条件不是同一规则 | 公司资质类别与日期要求 | [公司详情 §7](04-pages/company-detail.md)；`P/CompanyDetail.html:2459-2479`；同上当前文件流程 |
| D-DIR05 | 旧客户 TQCode 失焦 COUNT 查询以 `data.tatol!=0` 警告并回退，实际 `tatol` 是结果行数，正常 COUNT 查询也为 1；当前无失焦/编码去重，权限、长度和 CustomerName 同名检查不等价编码唯一性 | 天勤编码输入/错误语义；不能机械恢复旧恒误报，也不能承诺当前有编码唯一性 | [客户详情 §7](04-pages/customer-detail.md)、[目录差异 DIR-05](04-pages/directory-findings.md)；`P/CustomerDetail.html:268,1112-1137`；`H/HandlerU.ashx:4995-5005`；当前 `B/Services/LegacyCustomer/LegacyCustomerService.Write.cs:64-67` |
| D-DIR06 | 旧公司新增可只选省/市，未选 District 时用 `GenerateCustomerIDofCity` 分配城市编码；当前客户与公司新建均要求真实 6 位 DistrictId，没有城市 fallback | 公司新建行政区与编号条件，不与已修好的公司必填集合混为一谈 | [公司详情 §7](04-pages/company-detail.md)；`P/CompanyBrowse.html:920-948,1058-1061,1093-1097`；`B/Services/LegacyCustomer/LegacyCustomerService.Write.cs:46-50` |
| D-DIR07 | 旧评价列表 SELECT Price、新增写 Price；当前列表不取 Price，卡片不显示价格评分，表单仍可填，保存先探列，不存在则拒绝。前端 Price 为 1/3/5/8/10，后台 Tec/Price 可 0–10 | 公司评价输入、只读回显和阻塞态；列是否存在单列 V-02 | [公司详情 §7](04-pages/company-detail.md)、[关联集合](04-pages/customer-relations.md)；`P/CompanyDetail.html:2833-2836`、`H/HandlerBasic.ashx:2977-3045`；`B/Services/LegacyCustomer/LegacyCustomerService.Read.cs:17`、`.Write.cs:108-117`；`F/pages/Other/customer-page.js:32-35,239-240` |
| D-DIR08 | 旧 Product 第四 Tab“生产厂家信息”含 Tax_name/Tax_registration/Receipt_add/Receipt_phone/Bank_deposit/Bank_account 及保存入口；当前只有基础/资格/履历三 Tab，六字段和厂家税务保存契约缺失。旧保存使用未定义的 CustomerID/Tax_Name_old 等，**旧入口存在与旧保存可运行是两件事** | 产品厂家信息表面不得承诺已迁移；产品→厂商关联须先补证据 | [产品 §7](04-pages/product-pages.md)；`P/ProductBrowse.html:392-418,912-916,1223-1287`；当前 `F/pages/Other/ProductBrowse/ProductBrowse.wxml:7`、LegacyDirectoryContracts，旧运行链见 V-05 |
| D-DIR09 | 旧 CRM 型号 editableSelect 可选或输入，当前只 picker，后台 LIKE 仍能接受文字；旧 F/P 也可输入但其结构提交未把型号拼入 where，当前 picker 反而实际过滤型号。顶部多字段 OR 关键词不等价独立型号条件 | CRM/F/P 型号输入与过滤说明，两页旧查询不能强行等同 | [CRM 列表 §7](04-pages/crm-browse.md)、[F/P 列表 §7](04-pages/crm-funnel.md)；`M/TQM/crm/CRMBrowse.html:510-535,799-859`；`FunnelBrowse.html:505-530,737-801`；当前两页 WXML 型号 picker，`B/Controllers/CRMController.Funnel.cs:288` |
| D-DIR10 | 旧计划列表读取型号但未拼条件，当前结构查询追加型号 LIKE；当前关键词新增 ScheduleResult，而旧关键词未列结果 | 计划搜索可见集扩大，不声称新旧完全同条件 | [CRM 计划 §7](04-pages/crm-visit-plans.md)；`M/TQM/crm/VisitPlanBrowse.html:621-653`、`M/tools/HandlerU.ashx:1981`；`B/Controllers/CRMController.cs:1472,1511-1530` |
| D-DIR11 | F/P 旧初始 TOP50，当前 default 在全部权限范围分页、没有 50 上限，标题仍“最近新增”；旧关键词无 ID 列，新加两个 ID，方案/需求不再裁 200 | 默认范围、搜索解释和全文，不虚构只展示最近 50 | [F/P 列表 §7](04-pages/crm-funnel.md)；`M/TQM/crm/FunnelBrowse.html:293-301`、`M/tools/HandlerU.ashx:2502-2507`；当前 `B/Controllers/CRMController.Funnel.cs:271-274` 与 AddFunnelKeywordFilter |
| D-DIR12 | 旧通讯录 OR 搜携带电话、性别、出生日期、身份证、婚姻、民族，固定 login asc 全量；当前未取/未搜这些列，新增拼音/首字母、邮箱和四种排序 | 员工搜索能力与敏感字段范围；新增搜索不能抵扣六类旧检索 | [员工 §7](04-pages/directory-employees.md)；`M/TQM/home/Directories.html:163-168`；`B/Controllers/QuickApplyController.cs:1682-1697,1937-2036` |
| D-DIR13 | 员工旧 `状态<>离职 AND 状态<>挂` 排 NULL；当前 ISNULL 后 NOT IN 纳入 NULL。双方都不主动排退休 | 员工列表空状态边界，实际行数未知 | [员工 §7](04-pages/directory-employees.md)；`M/TQM/home/Directories.html:163`；`B/Controllers/QuickApplyController.cs:1882-1890` |
| D-DIR14 | 旧详情“区域”实际显示 department，工作电话取 phone；当前区域取 area、部门另显、工作电话优先携带电话 | 员工详情字段口径，不以相同中文标签掩盖换列 | [员工 §7](04-pages/directory-employees.md)；`M/TQM/home/PersonalInfo.html:390-396`；`B/Controllers/QuickApplyController.cs:1707,1712` |
| D-DIR15 | 旧 PersonalInfo 可 `?login=` 查他人并按目标记录 ID 保存头像；当前 DirectoryProfile 必需 login 且头像只读，独立 PersonalInfo 仅本人会话可改头像。本人头像能力没有全系统丢失，但他人修改范围确实变了 | 通讯录查看与本人维护不能合成一个任意员工可写页 | [员工 §7](04-pages/directory-employees.md)、[个人资料 §7](04-pages/identity-login-profile.md)；`M/TQM/home/PersonalInfo.html:69-74,258-277,331-337,436-505`；当前 DirectoryProfile WXML、本人 ResolveSession/WHERE login |
| D-DIR16 | 公司SCRegion沿用我司对接人姓名字段，详情姓名候选且新建/编辑必填，不是Area/Region。旧列表“对接人”，当前列表“责任区域”、详情“我司对接人”，是同值标签不一致 | 公司对接人与负责区域不能混字段，不再要求用户猜语义 | [公司列表](04-pages/company-browse.md):34,79-82、[公司详情](04-pages/company-detail.md):42、[03](03-domain-data-and-enums.md):99；`P/CompanyBrowse.html:593-598`；`B/Services/LegacyDirectory/LegacyDirectoryService.cs:35`、`LegacyCustomerService.cs:57` |
| D-DIR17 | 公司卡沿用客户经纬度字段，但 CompanySelect 不取两列，当前必为空位；不是已取得公司业务坐标 | 公司列表数据可用性与占位 | [公司列表](04-pages/company-browse.md) §3/7；`B/Services/LegacyDirectory/LegacyDirectoryService.cs:31-45,73-75,117-121`；`F/pages/Other/directory-list.wxml:12` |
| D-DIR18 | 旧设备配置部品 Unit 从 DISTINCT Unit 下拉，当前 API 仍返 units 而表单是自由 text；设备收费/发票集合旧 footer 有合计，当前只卡片+count，没有金额合计 | DeviceDetail 配置单位与关联金额汇总；客户“已加载合计”不等于设备全量合计 | [设备详情 §7](04-pages/equipment-detail.md)；`P/SaledApparatusDetail.html:4669-4687` 及 ChargesHistoryDisplay/ReceiptHistoryDisplay；当前设备 childFields:18、Service.Options:114、WXML:14-18 |
| D-DIR19 | 供应商首营旧入口在 CompanyBrowse，旧 CompanyDetail 本身没有按钮/FirstSale；当前合并到详情可审、显示是否首营。旧供应产品详情/删除仅“完善中”，当前产品详情跳转是新增，仍无删除供应关联 | 公司详情动作来源与可达性，不把新增合并说成旧详情原样恢复 | [公司详情 §7](04-pages/company-detail.md)；`P/CompanyBrowse.html:1019-1049`、`P/CompanyDetail.html:2571-2577`；`H/HandlerBasic.ashx:1404-1412`；当前 customer-detail.wxml:25/CanAudit/openCard |
| D-DIR20 | CRM WarrantyEndDate 对 SIMENS 读 Start_up、PHILIPS 读 Expired_Warranty_Start，字段名像结束却来自起始列；客户通用医院“年收入/影像年收入”无单位且 integer，CRM 明写千万元 | 保修日期标签与跨页金额单位，不改数值、不推成真实到保日或元 | [03 §5 D05/D08](03-domain-data-and-enums.md)；`B/Services/CRM/CRMDetailService.Device.cs:62-67`；`F/pages/CRM/CRMDetail/CRMDetail.js:189-192`、`B/Services/LegacyCustomer/LegacyCustomerService.cs:43` |
| D-DIR21 | F/P 浏览状态不含“延迟”而详情可存；计划浏览候选进行中/结束/取消而详情可存“未来”；休假卡派生态比筛选多。状态候选不是统一状态机 | 浏览筛选无法直接选部分现存写入态 | [03 §5 D09](03-domain-data-and-enums.md)、[枚举](03a-enums-and-transitions.md)；`F/pages/CRM/FunnelBrowse/FunnelBrowse.js:372`、`B/Services/CRM/FunnelDetailService.cs:16`、`B/Controllers/CRMController.cs:340`、`B/Services/HomeDashboard/HomeDashboardVisitPlanRepository.Policy.cs:44-50`、`LeaveApplyBrowseService.cs:37-42,985-1035` |

### 2.2 派工、在线受理、点检、报告与数坤

| 编号 | 旧行为与当前事实 | 影响的页面设计输入 | 包内细节和源码定位 |
| --- | --- | --- | --- |
| D-DSP01 | 培训地址在非维修申请前端必填，但后台仅 UserType=FT 才写 TargetAddress→Customer；当前培训不传 userType，地址不落业务字段 | 培训表单不能承诺地址已保存；不是要求用户猜代码 | [受理 §7](04-pages/dispatch-acceptance.md)；`F/pages/Apply/NoServiceApply/NoServiceApply.js:1126-1128`；`B/Controllers/ApplicationAcceptanceController.cs:618-625,674` |
| D-DSP02 | 小黑板查询组合差异统一计入D-X01，不在本项重复计。旧新增/编辑都 confirm，当前 Edit 直接写、RefNo 仍确认；旧 >100 alert，当前无该提醒 | 小黑板查询集合、编辑提交确认与大结果状态 | [小黑板 §7](04-pages/dispatch-blackboard.md)；`M/TQM/home/BlackBoardBrowse.html:653,739-748,1051,1137`；当前 JS:2011-2036,2374-2383、Controller BuildWhere |
| D-DSP03 | 非 TQD 小黑板已派记录仍可切 RefNo 再生成，当前保存代码未见按原 RefNo 幂等锁定；不可套 TQD 更严门槛认定已防二次派工 | 已派状态和再次派工能力边界 | [小黑板 §7](04-pages/dispatch-blackboard.md)；`B/Controllers/HomeDashboardController.cs:2949-3158`；无并发实测 |
| D-DSP04 | 历史工程师未命中HR候选时，Home点检详情显示“请选择”；独立MaintainDetail在原姓名非空时回退原姓名，历史空仍占位，均不扩充可新选名单。Home履历徽标原总数、独立页筛后数也不同 | 两注册详情回显与徽标不能互替 | [点检双详情](04-pages/dispatch-maintenance.md):74,103,121,136；候选字段见[03字段](03a-field-contracts.md):5843-5852；旧`M/TQM/dispatch/MaintainDetail.html:598-714,781-945` |
| D-DSP05 | 点检派工memo写ServiceTable.Remarks，Attention是旧请求别名；当前固定详情SELECT不含Memo/Remarks/Attention，DTO默认空，正常真实详情明确不回显历史派工备注。trackRemark、报告memo属于别的对象 | 不再写“历史备注能否回显待确认”；只有实际列存在性归V-02 | [点检双详情](04-pages/dispatch-maintenance.md):39,77,122；`B/Services/HomeDashboard/HomeDashboardMaintainDetailService.cs:8-26`；`B/Controllers/HomeDashboardController.cs:4044-4051`；旧`M/tools/HandlerH.ashx:1376-1382` |
| D-DSP06 | 在线remarks从详情view.备注读取并可编辑/传参，但BuildSaveCommands任何分支均不写，成功保存其它内容不保存本次备注。ProducerCategory映射account_fzarea/ProducerCategory，当前SQL两者均未取，正常详情空行被过滤；旧移动取值链也未填分类，不能冒充旧曾有效展示 | 备注读写脱节是确定事实；分类实际列语义/值域才属V-02/03，Producer或ModelSeries不能替分类 | [在线](04-pages/dispatch-online.md):76,91,112,131,144-145；`B/Services/HomeDashboard/HomeDashboardOnlineSupportDetailService.Sql.cs:6`；同目录Service.cs:84-116,176-178,202-219；旧`M/TQM/dispatch/OnlineSupportDetail.html:277-278,579-672`、`M/tools/HandlerU.ashx:751-756` |
| D-DSP07 | 在线已派工隐藏保存，输入仍能改；API 没二次状态拒绝，与旧仅前端隐藏类似。查询“新增”当前只占位；旧链接 MaintenanceApply.html 在仓库移动源找不到，不能当已证明有效旧新增能力 | 在线详情状态门控；新增入口事实和旧目标缺失分开 | [在线 §7](04-pages/dispatch-online.md)；旧页:103；当前 OnlineSupportBrowse.js:934-963、Detail/Service；旧缺目标属 V-05 |
| D-DSP08 | MaintainBrowse筛选WorkerOptions是姓名string数组，出站按姓名匹配，没有部门或login，重名不可区分。详情派工picker另有login/name/department，不能借此声称列表筛选可区分 | 点检查询筛选与点检派工人员是两个契约 | [查询](04-pages/dispatch-query.md):106-107,120；[详情](04-pages/dispatch-maintenance.md):74；[03字段](03a-field-contracts.md):1276,5849-5852 |
| D-DSP09 | 独立ReportDetail编辑不恢复既有标准工时，workHours初始化0，未重选小类即以0更新service_report标准工时并覆盖原非零值；重选才采用字典工时。切大类不清faultSubType文本是另一既有联动边界 | 工时0覆盖不是待用户确认的代码事实，也不等已授权修复；只读工时资料勘误不算业务新缺陷 | [报告](04-pages/dispatch-report.md):29,48,56,64,75；`F/pages/Home/BlackboardPending/ReportDetail/ReportDetail.js:122-132`；`B/Services/HomeDashboard/MaintainReportService.cs:243-259` |
| D-DSP10 | 移动评分三点击整段注释，当前三个按钮 toast 占位与移动源相符；PC 三点击未注释，当前缺 PC 完整输入：报告主项 40/30/20/10/0、附件 50/40/30/20/10/0、48 小时 checkbox10、ReportScoreRemark；维修难度3/2/1.5/1、质量10/8/4/1、建议工时 checkbox10、机型系数；经理 MangerScores/MangerNote。当前 rating DTO 缺两种备注及报告意见通知 | 评分表单、备注和通知不是“有后端 rating API 就已交付”；必须先选承接版本 | [评分 §7](04-pages/dispatch-score.md)；`M/TQM/dispatch/DispatchScoreDetail.html:1747-1879`；`P/DispatchScoreDetail.html:711-826,1914-2101`；`H/HTemp.ashx:1143-1198`；当前 `B/Services/Dispatch/DispatchScoreService.cs:791-821` |
| D-DSP11 | PC 评分实际 `indexOf(M/TP)>0` 排首字符，当前后台 >=0；PC 旅途人工维护也用 >0。不能自动把旧异常权限改读成 Contains，也不能认定它是产品意图 | 评分与人工行程各动作的资格，不统一升级为 RBAC | [评分 §7](04-pages/dispatch-score.md)、[工单 PC-W8](04-pages/dispatch-workflow.md)；`P/DispatchScoreDetail.html:1915,1986,2054`、`P/DispatchDetail.html:3699-3873`；当前 Controller.HasScoreRole |
| D-DSP12 | 部品返回发货日 returnDate 前端必填，但 SQL 以 now 写“分站返回_接收日期”，输入日不成为该落库值 | 工程师返回日期字段语义，不承诺用户填的发货日被保存 | [工单 §7](04-pages/dispatch-workflow.md)；`F/pages/Home/DispatchDetail/DispatchDetail.js:2817-2821`；`B/Services/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:590-622`；旧 `M/TQM/dispatch/DispatchDetail.html:3143-3180` |
| D-DSP13 | 普通操作 UI 多按本人 LoginName 且未关；部品/费用后台另锁本人未关。普通流程写、财务项目写没有同等本人/关闭复验；selectedCode 接任意值、OriginalCode 只入日志；技术关单 Service 未核本人，不能写“全部写操作本人未关”。报告本人/固定账号关闭后仍可填又是独立契约 | DispatchDetail 读、普通写、部品费写、技术关单、报告五种能力必须分开 | [工单 §5–7](04-pages/dispatch-workflow.md)、[02 §5.3](02-ia-and-flows.md)；`B/Controllers/HomeDashboardController.cs:1262-1334,1339-1758,8178-8236,8330-8412`；WorkflowActionService:494-502,649-662；报告 Controller:5950-5983 |
| D-DSP14 | PC 工单 7 Tab：派工信息/报修信息/派工履历/部品履历/费用履历/发票履历/球管计数；当前 3 Tab：派工流程/派工履历/部品履历。具体缺口完整列于下表 W1–W14，不以“缺四 Tab”截断动作 | 工单信息架构和上下文能力 | [工单 §7 PC 对照](04-pages/dispatch-workflow.md)；`P/DispatchDetail.html` 对照位置逐行见下表；W1–W14 是本 D 的 14 个子事实，不重复计 14 次 |
| D-DSP15 | 数坤旧 SWOBlur 命中仅警告“该工单重复，请确认后再输入”；当前无 blur 请求，虽有 CheckShuKunSwoDuplicate API 但不调用，SaveSwo 也无重复校验 | 新建数坤警告，不把旧警告升级成禁止 | [数坤 §7](04-pages/shukun-swo.md)；`M/TQM/dispatch/ShuKunSWOBrowse.html:1268-1285`；当前 JS:1403-1439、`B/Services/Dispatch/DispatchShuKunService.cs:449-615` |
| D-DSP16 | 数坤旧 Worker/Mobile 历史候选、输入“姓名,电话”失焦拆分联动；当前两个自由输入。正式出差人旧在职分组选择，当前自由姓名+后台精确查 HR | 数坤两种人员输入，不把姓名自由输入当已实现历史候选 | [数坤 §7](04-pages/shukun-swo.md)；旧 HTML:1292-1326,1014；当前 WXML:397-415,534-540 |
| D-DSP17 | 数坤旧基础无变化不出站、成功关详情；当前无 diff 检测可重复保存且基础保存后不关。旧 >100 alert，当前没有 MANY_RESULT_THRESHOLD/showManyResultTip | 数坤确认、保存回执和大结果提醒 | [数坤 §7](04-pages/shukun-swo.md)；旧 HTML:738-740,1378-1443；当前 JS:1436-1439,1529-1533/pagination |
| D-DSP18 | 数坤旧日志 id/Action/Items/Detail/RecodeDate/Recoder、Sid LIKE %ID%、id DESC；当前仅 Detail→content/人/时，Sid或RefNo等值、日期倒序 TOP50。基础修改由逐字段前后差异变通用保存描述 | 审计日志字段、范围、历史可达性，不声称完整历史审计已还原 | [数坤 §7](04-pages/shukun-swo.md)；旧 HTML:1576-1605、`M/tools/HandlerR.ashx:644-647`；`B/Services/Dispatch/DispatchShuKunService.cs:216-276,593-601` |
| D-DSP19 | 数坤已 RefNo 仍能基础修改与接/拒重写，SaveSwoStatus 未禁止正式派工后再接拒；旧参数 Area5/Creator10/Worker20/Mobile50/Region50/Remarks255、CallCenter150、拒因50/详情255，当前除 Creator10 外未同样限制、后台读取500 | 状态可撤回性与输入容量事实；实际列和报错不可推定 | [数坤 §6/7](04-pages/shukun-swo.md)；`M/tools/HandlerR.ashx:536-598,688-705,785`；当前 Service.BuildTrimmedTextExpression:1929-1934、SaveSwoStatus；列回退另见 V-02 |
| D-DSP20 | 计划保存只重载本页；CRMDetail打开前置_refreshAfterReturn，返回依其自有协议全详情重查。CRM列表/计划列表及已核Home点检、独立点检、在线详情、工单详情onShow仅同步导航，不自动重查，没有统一跨页回刷。source缺省dispatch仍影响审核/上海例外 | 入口参数与刷新现码已明确，不再问用户是否存在刷新；真实栈体验另V-06 | [计划详情](04-pages/dispatch-visit-plan.md):22,229；[CRM](04-pages/crm-detail.md):13-14；`F/pages/Home/BlackboardPending/Detail/Detail.js:537-539`、`F/pages/Dispatch/MaintainDetail/MaintainDetail.js:516-518`、`F/pages/Home/OnlineSupportList/Detail/Detail.js:404-406`、`F/pages/Home/DispatchDetail/DispatchDetail.js:1570-1572`；计划JS:onLoad882/request934、Policy:13-50 |
| D-DSP21 | 未到达/未完成列表成功空态显示“重试刷新”，但handler调用pagination.retry()，没有errorPhase时不发请求；实际须下拉。TravelList普通首次失败清列表toast后显示正常空态，且无独立列表error按钮 | 空态按钮不能承诺已请求刷新；接口错误不等于确实无任务 | [实时列表 §6](04-pages/dispatch-realtime.md):43,86,127；`F/utils/pagination.js:retry`及`F/pages/Home/DispatchTaskList/shared.js:52-88,219-378`；helper语义见[报告公共分页](04-pages/dispatch-report.md) §shared-auth-pagination |
| D-DSP22 | 评分附件串行逐个即写附件表，后一个失败不会回滚前面成功；整条chain失败时前端可能没追加已成功卡片，重开详情才见。独立ReportDetail则逐项Stage保留先前token，失败可重试或取消勾选，保存才事务关联 | 上传整体失败可能已部分成功，不能盲目重传或把Stage当已入业务附件 | [评分 §5](04-pages/dispatch-score.md):71与[报告 §5/6](04-pages/dispatch-report.md):52-65；当前`UploadDispatchScoreReportAttachment`与`UploadBlackboardMaintainReportAttachment`为不同提交窗口 |
| D-DSP23 | 维修受理、评分页、F/P独立request将业务失败转普通Error或不保留resultType，中途失败不必立即走统一失效处理；页面withPageAuth仍完整。SIMENS同类事实归D-PART14，此处不重复计 | 进页守卫不等于每次业务请求即时转登录；不能一概清身份 | [受理 §6](04-pages/dispatch-acceptance.md):65；[评分 §6](04-pages/dispatch-score.md):79；[F/P §6](04-pages/crm-funnel.md):71；包装函数精确源行不足列V-14 |
| D-DSP24 | 未完成卡片“出发日期”固定DispatchDate，排序优先视图出发日期，再按出发日期1/TravelDate/LeaveDate/DepartureDate/FailureDate/CreateDate等候选回退。旧noFinish以ApparatusName别名ApparatusModel，新优先视图ApparatusModel再回退ApparatusName | 源键不同是确定事实；生产两列是否同值、派生含义与实际型号差异留V-02，不替换字段 | [实时列表](04-pages/dispatch-realtime.md):113,119,131；`B/Controllers/HomeDashboardController.cs:837-902,7991-8014`；旧`M/tools/HandlerU.ashx:noFinish` |

#### D-DSP14 子事实 W1–W14：PC 工单差异全量

这些是同一个 PC 工单能力簇的细目，不是新 route；另页已有能力不抵消此处入口与上下文缺失。

| 子项 | 旧 PC 的精确能力/条件与当前差异 | 源定位与设计输入 |
| --- | --- | --- |
| W1 改派 | 任一去程/到达/工作/技术关闭/曝光/回程已开始则拒；未开始可改 DispatchResult（请选择/正常派工/延迟派工/收购设备/部品销售不派工/订购暂不派工/保修赠送不派工/不派工）、WorkerEdit、WorkTimeEdit，三项必填、未变拒。ServiceDispatchEdit 同步在线工程师/STD/Service、区域派工履历并通知新旧人；当前无按钮/表单/API | `P/DispatchDetail.html:4263-4327`；`H/HandlerU.ashx:2841-2891`；财务项目编辑不是改派 |
| W2 经理强关 | 旧未关且 M 可强关，forcecloseMemo 必填，DispatchForceClose 置 ForcedClosed=1/DsipatchStatus=1/原因/CloseDate，TQV 唯一未关计划同结；当前无此手动入口或强关原因返回。TQW 工作结束自动 ForcedClosed=库房不等价 | `P/DispatchDetail.html:1512-1527,4235-4262`；`H/HandlerU.ashx:2820-2838`；危险动作不能借普通关闭替代 |
| W3 本单申请部品 | 旧未关闭且技术关闭时间空可开 PartsOrderApply?RefNo=本号；当前有独立 PartsApply，但工单无带本号跳转，PartsApply.onLoad 也不消费 RefNo | `P/DispatchDetail.html:1361-1369,1602-1609`；申请页存在≠本单上下文承接 |
| W4 服务确认书 | 旧 print 开 dispatch_report_prn.html?RefNo，无该按钮角色分支；当前报告上传/总结查看不生成或查看这份电子服务确认书 | `P/DispatchDetail.html:1528-1531`；该目标文件已定位，未扩查其全部独立业务 |
| W5 总结/汇报去向 | 旧非 TQV 去 DispatchScoreDetail?RefNo，TQV 去 DailyReport_detail?SApparatusID；当前分别去六字段 ReportDetail、按 RefNo 解析的 VisitPlanDetail，目标能力和定位粒度不同 | `P/DispatchDetail.html:1371-1381`；不能以同叫“汇报”当等价 |
| W6 报修信息 | 旧按 RefNo（协同取/前段）显示 CCNo、受付人/时间/来源工程师、联系人名/职务/电话、故障日/级别A/B/C/大类/小类/描述、专家建议、处理结果、在线专家/时间、标准/建议工时、案件/故障性质、SWO/厂家派单日 22 字段；当前本工单无该 Tab/评分跳转，评分页同模型不抵扣 | `P/DispatchDetail.html:1738-1786`；旧 action GetOnlineSupportDetailforRefNo |
| W7 派工摘要/工作内容 | 旧有 Areae/Producer/SystemStatus/BUe/ApprovedBy__RequestDate/区域派工类别/到达确认/技术关闭/report/CloseDate/ForceClosedReason；当前摘要仅财务项目/派工时间/出差人/责任人/ServiceType/SWO/关闭时间，部分区域品牌BU只返回控制、ApprovedBy/RequestDate/强关原因未返回。旧工作记录含内容/ID/原定位码，新无已填安装工作内容正文回显 | `P/DispatchDetail.html:1533-1618,3875-3961`；摘要缺项和提交后内容回看分别保留 |
| W8 人工交通行程 | 旧角色 `indexOf(M)>0 或 S>0` 可新增/改/删 ID/去回类别/双日期地点/交通工具/票张/金额，双日双地点必填、未改拒、确认后 SaveLTData/删除并写日志；当前只有本人实时 now 出发/到达，不能补录改删 | `P/DispatchDetail.html:3699-3873`；旧异常角色边界见 D-DSP11 |
| W9 报告附件删除 | 旧 Report_AttachFileTable 原名/人/时及 M/S 确认删除；当前上传节点只新增、不列该节点全部附件、无删除。独立总结报告附件是另一张表 | `P/DispatchDetail.html:3154-3270`；不混附件对象 |
| W10 曝光历史改写 | 旧本 RefNo 显 SliceID/slicecount/Remark/recoder/recoderdate，可改原次数备注，角色判断注释、数字非空验证；当前只插入并显示本单最新一条，不编辑历史 | `P/DispatchDetail.html:3414-3574`；现有最新计数不能代表历史维护 |
| W11 设备费用履历 | 旧同设备精确查 ShoufeidanDetailView，录入日倒序，字段 RefNo/提交人日/区域确认日/SFstatus/财务确认日/Note1/FeeSUM1/fpsum1/daokuan1，三金额元两位，行详情去 ChargesDetail；当前费用提交不是同设备全部历史，独立财务列表不保留此上下文 | `P/DispatchDetail.html:4794-4954`；原客户端 10/15/20/50、可排序 |
| W12 设备发票履历 | 旧同设备 ReceiptApplyBrowView，申请日倒序，票号/RefNo/申请人日/单位/内容/开票日/备注/SUMMARY1/IncomeAmount1（元两位），行详情 FinanceReceiptDetail；当前无此集合/入口 | `P/DispatchDetail.html:4956-5083`；不得以 Receipt 独立页存在抵扣 |
| W13 球管计数 | 旧同设备 TubeSliceCountTable，recoderdate DESC，全列 SliceID/RefNo/slicecount/Remark→Note/recoder/recoderdate、10/15/20/50分页；当前仅本单最新曝光，不是跨工单同设备历史 | `P/DispatchDetail.html:5092-5161` |
| W14 同页费用确认 | 旧区域 AM/财务 FD、SF/DD/JS/WS 及四费/责任人/备注/售部品价/区域确认日随 ChargesAdultSave 提交。待定/金额空/部品未消账/FD前未区域确认可确认“只能保存更改不能完成审核”，不是强制取消；当前工单仅提交/重提，无 AM/FD 确认入口 | `P/DispatchDetail.html:2882-2994`；状态正式标签仍须财务证据，不把独立 ChargesAudit 算本页入口恢复 |


### 2.3 库存、流转、维修、DOA 与三厂家价格

| 编号 | 旧行为与当前事实 | 影响的页面设计输入 | 包内细节和源码定位 |
| --- | --- | --- | --- |
| D-PART01 | 旧出库详情申请人本人、PD 或固定账号才显示流程按钮；当前正式/试用员工均可物流/返库/消账，无申请人/PD检查 | 三种库房动作授权实际放宽，不画成仅库管 | [出库 §7](04-pages/stock-delivery.md)；`M/TQM/part/PartsDeliverDetail.html:1210`；当前 Actor/操作接口；固定账号仅用 `SPECIAL_ACCOUNT_HR` |
| D-PART02 | 旧返库候选提货标签<>不返且非NULL；当前 CanReceive 仅看消账日空，可含未返回/不返件 | 返库选择范围和禁用说明 | [出库 §7](04-pages/stock-delivery.md)；`M/tools/HandlerPart.ashx:1808-1813`；当前 CanReceive |
| D-PART03 | “售租”旧工程师使用确认可新选，当前仅原返/良返/售返/售未/DOA，后台可保留历史售租。旧库房摘要可选售租且 rentDate/组合类型有分支，当前可写八摘要排除售租、无租赁后续；列表仍可查售租 | 工程师使用状态与库房消账摘要是两个输入面，不因历史可读就写成可新办 | [03 D02](03-domain-data-and-enums.md)、[出库 §7](04-pages/stock-delivery.md)；`M/TQM/dispatch/DispatchDetail.html:2861`、`M/TQM/part/PartsDeliverDetail.html:692`、`M/tools/HandlerPart.ashx:1949,1971`；`F/pages/Home/DispatchDetail/DispatchDetail.js:70`；WorkflowActionService:465-520 |
| D-PART04 | 旧消账 handler 库存 memos 赋值注释，备注只写出库明细/日志；当前三分支直接 `库存.memos=request.memo`，可能覆盖原库存备注 | 备注归属对象，不能将库存/本次办理备注合并 | [出库 §7](04-pages/stock-delivery.md)；`M/tools/HandlerPart.ashx:1946-1957`；当前三分支事实见 §5/7 |
| D-PART05 | 旧物流 Deliver、返库 Resign、消账 Writeoff 各有上传/附件关联；当前库房办理无这三类附件。工单 Sign/Comeback 附件不是同类型替代 | 库房动作附件能力、误选处理不能凭空补 | [出库 §7](04-pages/stock-delivery.md)；旧三流程附件模态/保存 action 见该文；当前 warehouse-actions 无附件 |
| D-PART06 | 签收/使用确认/分站返回在 DispatchDetail 的 partsSign/partsUsageConfirm/partsReturn 有功能，但 PartsDeliverBrowse 无到该 route 的跳转；旧出库详情可同页发起 | 从出库单到执行的真实入口缺口 | [出库 §7](04-pages/stock-delivery.md)、[02 §8.9](02-ia-and-flows.md)；目标 `/pages/Home/DispatchDetail/DispatchDetail?refNo=`；不同于 D-DSP14 W3 |
| D-PART07 | PC 使用确认有 DOA→PartsDoaBrowse?name_id、维修→PartsDetail?name_id&repair=次数+1；当前独立 DOA/维修页存在，但工单部品卡无两深链。旧维修库存ID+次数不等同当前 nameId+pddId | DOA 与返修原流程上下文未承接，不能称整个 DOA/维修不存在 | [出库 §7](04-pages/stock-delivery.md)、[DOA 索引 §7](04-pages/parts-doa-browse.md)；`P/PartsDeliverDetail.html:1835-1901`；`F/pages/Home/DispatchDetail/DispatchDetail.wxml:288-295` 无 bindtap/JS 无深链 |
| D-PART08 | 旧 financeOffAddSumbit/GetPartsUsedList/verify_price 是**金额财务核销**，当前出库无入口/API，财务25 route也未承接 UpdateStockForFinanceOff/UpdateStockForFinanceComfire。库存 SaveWriteoff 和合同 Verify=1 复核都不是它 | 出库财务核销独立缺口，不被库存消账、收费售价确认、合同复核抵扣 | [出库 §7](04-pages/stock-delivery.md)、[财务门禁](04-pages/finance-contract-detail.md)；`M/TQM/part/PartsDeliverDetail.html:2574,2581`；25 route核对结论见财务各 §7.4 |
| D-PART09 | 六流转旧每组 Y/N 复选能同时勾，拼两个 AND；当前每组不限/是/否互斥，不能表达旧两者同时勾的集合 | 出库筛选组合能力，不猜“全选”与无限制等价 | [出库 §7](04-pages/stock-delivery.md)；旧 Browse:587-748；当前六状态枚举/筛选 |
| D-PART10 | 库存筛选标签“归属”实际查 Owner 来源；详情归属查 BelongTo（北京/上海），旧筛选也 Owner。旧盘点 picker 可交 PKResult，但 handler 盘库 UPDATE 注释；当前只读盘点结果，不可据此认定旧有效写功能已证实 | 库存两概念与盘点只读界限 | [库存 §7](04-pages/stock-browse.md)；`M/tools/HandlerPart.ashx:PartsEdit` 注释；当前来源/BelongTo字段契约见该文 |
| D-PART11 | DOA 列表 LIKE `%DOA%`，详情新初始化要求 `消账类型='DOA'`；组合标签可列出却不能初填。现列表无已填写/未填写或报告号筛选，但旧也未发现独立列表这能力，不计旧缺失 | DOA 索引→首次报告的条件不闭合；新建精确匹配和旧动作缺定义分属 D/V | [DOA 索引 §7](04-pages/parts-doa-browse.md)、[DOA 报告 §7](04-pages/parts-doa-detail.md)；当前列表/初始化SQL，精确行定位不足见 V-14 |
| D-PART12 | 旧 DOA 标签“东芝免费更换OR TMC承担”，JS/列为“佳能…CMC”；当前按实际列显示佳能/CMC。旧报告附件先传→勾→保存，当前即传即关联、无撤回/删除；旧 window.print 改可含未保存草稿的 docx 导出 | 厂家承担语义与报告附件/输出替代，导出不是原页直接打印 | [DOA 报告 §7](04-pages/parts-doa-detail.md)；`P/PartsDOABrowse.html:438-633,756-788,978,1227-1400`；附件与保存次序见该文 |
| D-PART13 | 联影2022服务类型旧候选 `ID>'0'`，当前 classWhere 从1=1开始；2024旧 CT 对Year=2/3专门拼表，新逐行展示所有返回year，异常/缺失year处理扩大 | 联影候选与矩阵行，不能假定生产存在ID≤0或异常年限 | [联影 §7](04-pages/parts-price-ui.md)；旧 HTML:533-550,750后；当前 classWhere/矩阵；金额单位另 V-03/Q |
| D-PART14 | Philips/SIMENS 旧两个 Tab DOM常驻，新切分类清条件与结果，回切须重查；联影仍独立缓存恢复，不是三厂家统一清空。SIMENS 独立 request 丢 resultType、只 toast，Philips 显式处理失效 | 三厂家的分类状态、会话失败分支分别设计 | [Philips §7](04-pages/parts-price-philips.md)、[SIMENS §7](04-pages/parts-price-simens.md)、[联影 §7](04-pages/parts-price-ui.md)；SIMENS 当前 request/§7，精确行不足见 V-14 |

### 2.4 工作计划、日历、休假、公告、定位与辅助页

| 编号 | 旧行为与当前事实 | 影响的页面设计输入 | 包内细节和源码定位 |
| --- | --- | --- | --- |
| D-WB01 | customerId是可选择客户上下文，用于取设备；generalTarget只读背景。两键虽随9键payload出站却均不入SaveSQL。modelId就是SApparatusID，计划依该设备号与独立阶段目标关联保存，不新增/更新总目标外键，保存不复核客户/设备归属 | 不能把客户控件说成只读，也不能承诺总目标/客户独立外键被本次保存 | [工作计划](04-pages/workbench-visitplan.md):26-31,42-44,62,67,92；[03字段](03a-field-contracts.md):208-221；SaveSQL对象CustomerVisitTable/TargetPeriodicalTable/设备履历 |
| D-WB02 | 同人同设备同日预检查CustomerVisitTable+当前姓名+DATEDIFF同日，含结束记录；进行中预检查view同设备+本人+PlanStatus=进行中，命中改新计划为未来。两者独立请求，Save事务不重跑、无对应唯一锁，doSubmit无二次互斥，选择响应无序列保护 | 没有代码级原子唯一保证；生产唯一约束与实际并发结果仅V-02/10，不再问用户猜是否有锁 | [工作计划](04-pages/workbench-visitplan.md):50-52,61-62,68-69,72；旧`M/tools/HandlerT.ashx:2100-2143` |
| D-WB03 | 旧计划成功 history.go(-2)，当前 navigateBack delta2，无短栈 fallback/统一刷新 tag；从 Home/CRM 可越过直接父页 | 新计划返回目标不能写“一定回当前CRM设备详情” | [工作计划 §7/VP-Q2](04-pages/workbench-visitplan.md)、[02 §8.5](02-ia-and-flows.md) |
| D-WB04 | 日历旧仅 Dates 文本1.0当全天、日期 >start/<end；新1/1.0/1.00均全天、窗口更宽且含两端 | 月周日的全天和边界事件集合，不把文本1/1.00等价当旧事实 | [日历 §4/7](04-pages/statistics-calendar.md)；`M/tools/CalendarFormatnew.ashx:26-63`；当前 QuickApply Events/窗口详见该文 |
| D-WB05 | 半日时间轴旅行五值以14点、其余13点绘制；新增默认与后台Add仅字面“出差”14点，其余含四具体出差12点判PM。编辑改状态重算表单days/timeLabel并发CalendarDates，但Edit不写原日期/Dates/AMorPM，回读仍原持久时段。病假多日文案有提及，实际仅休假/培训 | 显示、表单默认、持久时段各自现状已经可证，不让用户选SQL行为；不是样式问题 | [日历](04-pages/statistics-calendar.md):40,63-64,120,130,134-135,151,178；`F/pages/Apply/quickapply/Calendar/Calendar.js:425-457,518-525,1590-1609`；`B/Controllers/QuickApplyController.cs:1447-1451` |
| D-WB06 | 日历旧 GPS 入 LocationTable、类别 myCalendargaode；当前 helper 按 Calendar route写 myLocationTable。日历新增另写 dz_location 请求，不证明 GPS已回传；不与 MyLocation 的 LocationTable 混表 | 日历定位下游依赖与状态说明 | [日历 §5/7](04-pages/statistics-calendar.md)；旧 calander.html:422-445；当前 SaveLocation:815-872；下游实际读链未知见 V-09 |
| D-WB07 | 当前API14数值指标，通用出差+市技/外技/市商/外商合一显示，合计为坐班/合并出差/库房/外出/居家/待命/培训/休假八类，不含bingjia/qita。Dates只列举1/0.5文本计天，其余0。旧CalendarCount缺chuchai/daimin/peixun，旧JS读取为undefined、Number(undefined)使合计NaN，而不是旧已算相同0或空 | 当前是明确统计修正而非逐SQL等价，不造应出勤/余额/绩效口径；真实数据仍未知 | [日历](04-pages/statistics-calendar.md):98-114,169-170,176；`M/tools/HandlerU.ashx:1802-1815`、`M/TQM/home/calander.html:1108-1121`；`F/pages/Apply/quickapply/Calendar/Calendar.js:640-662`；`B/Controllers/QuickApplyController.cs:714-759,1437-1444` |
| D-WB08 | 旧休假余额年度按申请 physical annual 分组，新 YEAR(starDate)。旧注释“annual均NULL”非本次查库事实 | 年度余额与跨年申请归集 | [休假 §7/HR-Q1](04-pages/hr-leave.md)；旧 LeaveBrowse.html:612-620；新 LeaveBrowseService:86-109 |
| D-WB09 | 旧休假/换休全All其余空不查，当前可全表分页；换休旧 `status<>'cancel'` 排NULL，新 ISNULL 后纳入。休假申请旧Status/auditStatus/日期控件及keyword未实际生效，新11键/六列关键词生效 | 三HR页搜索可达集，不把新增有效筛选写成旧已生效 | [休假各 §7/HR-Q5](04-pages/hr-leave.md)；旧 LeaveBrowse:556-590、LeaveApplyBrowse:593-596、SwapLeaveBrowse:501-633；当前 BuildWhere |
| D-WB10 | 旧休假状态以结束日零点判断，新末日23:59:59；旧待休假/审批中编辑误写HRLeaveTable和status键，新写HRLeaveApplyTable、重审并清理日历。提前结束两端均只改申请、不改日历 | 申请/日历/余额的不同副作用，不能笼统“审核会同步全部数据” | [休假申请 §7/HR-Q3](04-pages/hr-leave.md)；旧:707-729,1206；新 LeaveApplyBrowseService:495-619,985-1025 |
| D-WB11 | 换休编辑页姓名/日期/天数只读，页面可改reason/refNo/status，memo却称可改日期。Update无swapDate请求键、不更新日期；但仍接收原swapDays且Service可比较并更新天数，页面天数只读不等API锁定。旧空RefNo写select，新规范空 | 页面、DTO和保存能力分别说明，不请求用户指定应映射哪些键 | [换休](04-pages/hr-leave.md):220,253,261,276,285；`F/pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse.wxml:222-248`、JS:937-954,1283-1289；`B/Services/HumanResources/SwapLeaveBrowseService.cs:373-415,418-451` |
| D-WB12 | 休假“2天病假条”只是提示，无缺附件阻止；天数校验看小数首位0/5可放过1.01/1.51，不是严格0.5粒度。Update/End 非本人可写，旧前端也无本人限制 | 病假材料、天数和代改能力不能凭行业规则收紧或承诺已拦截 | [休假 §6/HR-Q2/HR-Q6](04-pages/hr-leave.md)；`B/Services/HumanResources/LeaveApplyBrowseService.cs:1436-1449`；代改资格详见该文 |
| D-WB13 | 公告旧keyword按钮不查询、新三列有效；旧组合 Worker 不进SQL且用notificationView中不确定Area/Detail/Recodedate列，新收信人EXISTS有效但始终当前本人收件。旧区域查询能否执行未知 | 公告搜索与收件箱范围，控件存在不当已运行事实 | [公告列表 §7/ANN-Q1](04-pages/workbench-announcements.md)；旧 Announcement.html:442-478,935-986；当前 HomeAnnouncementService 固定列 |
| D-WB14 | 公告旧先暂存附件随主请求保存，新先建公告再逐上传，失败可已发布无附件且无续传；新Mail队列少旧SendType=定时，提醒表缺失可跳过 | 公告发布成功、附件完整、通知入队/送达是三种结果 | [公告发布 §7/ANN-Q2/3](04-pages/workbench-announcements.md)；`M/tools/Temp.ashx:3481-3553`；旧 HTML:743-932,989-1056；消费者未知见 V-08 |
| D-WB15 | MyLocation 旧先插no position、逆地理再insert可能两条，未传login/RefNo；新一条后UPDATE地址、session归属。UI有员工守卫，但 `/api/WeChatLogin/SaveLocation` 的requireEmployee=false，有效未绑定微信会话可回退OpenId写login | 定位记录归属与API准入不能等同页面员工守卫；收紧需另定 | [位置 §1/3/7/LOC-Q1](04-pages/workbench-location-quickaccess.md)；`M/TQM/home/getlocation.html:127-220`、`M/tools/Handler.ashx:1628-1648`；`B/Controllers/WeChatLoginController.cs:773-896,904-1018` |
| D-WB16 | HelpCenter business success=false 的 return不触发triggerContentEnter，和catch路径不同，可能首屏空且未进入可见状态；固定9组8文件仅生产静态元数据，TestMode在首类前置测试资源、增itemCount/resourceCount，全空则建测试类 | 帮助错误/测试数据形状，不把8份固定当所有环境总数 | [帮助 §6](04-pages/workbench-location-quickaccess.md)；`F/pages/QuickAccess/HelpCenter/HelpCenter.js:329-337`；`B/Services/TestMode/BusinessTestModeDataFactory.cs:352-355,717-761` |
| D-WB17 | LivePusher占位URL，5按钮bindStart/Pause/Stop/Resume/SwitchCamera与statechange均无JS实现；QrCode点击读取dataset.src但image缺data-src | SDK占位不画成可用推流/已验证二维码预览；非旧业务缺失 | [SDK §5/6/SDK-Q2](04-pages/workbench-sdk-resources.md)；`F/pages/QrCode/QrCode.wxml:10`、`.js:17`；LivePusher绑定/空生命周期见该文 |
| D-WB18 | 原生WebSocket与SignalR都绑定三个未实现滚动事件，没有加载更多；SignalR onStart即显示连接成功、发送立即清输入，不等业务确认，连接/解绑和重连边界未完成 | SDK连接/送达/历史不能当业务评论或任务消息闭环 | [SDK通信各 §5/6/SDK-Q2](04-pages/workbench-sdk-resources.md)；当前两个route源码位置见该文，未找到对应Hub见V-09 |

### 2.5 财务、审批与已批准保留的差异

| 编号 | 旧行为与当前事实 | 影响的页面设计输入 | 包内细节和源码定位 |
| --- | --- | --- | --- |
| D-FIN01 | 合同主编辑/改号前端只提示未提交、后端SaveDetailAsync明确拒绝，为已批准保留。当前付款申请、既有节点审核、Verify=1复核、关系添加/解除另有独立可写动作；paymentPlans和maintainItems仅已还原读取、只读展示，绝非计划编辑或点检写能力已还原 | 字段可编辑、DTO存在、集合可读均不能抵扣真实提交；不重问恢复已批准停用 | [合同](04-pages/finance-contract-detail.md):16,547；`F/pages/FinanceManagement/ContractDetail/ContractDetail.js:226-235,274-284,905-950`；`B/Services/FinanceManagement/FinanceContractService.cs:213-218`；Controller.ContractDetail.cs:8-44五独立动作；缺写细分见D-FIN14/16 |
| D-FIN02 | 合同列表“终止”，当前详情编辑候选“未执行”；PC ContractDetail用终止、旧移动用未执行。当前主编辑停用不消除候选口径差异，两词不可自动互译 | 合同筛选/详情状态意义；不借此开放停用保存 | [03 D01](03-domain-data-and-enums.md)、[合同](04-pages/finance-contract-detail.md)；`F/pages/FinanceManagement/ContractBrowse/ContractBrowse.js:101`、`F/pages/FinanceManagement/ContractDetail/ContractDetail.js:70`；`M/TQM/finance/ContractDetail.html:172`、`P/ContractDetail.html:234`、`P/ContractDetail20260103.html:149` |
| D-FIN03 | 电子发票申请在界面可选，后端ResolveReceiptStoredType明确拒“旧系统存储规则尚未确认”；纸普/专沿旧6%/13%。不是“支持电子开票” | ChargesReceiptApply电子分支阻塞；个人Invoice票据模块不抵扣 | [开票申请 §1/6/7](04-pages/finance-charges-receipt-apply.md)；`B/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:100` |
| D-FIN04 | 完整Receipt旧内嵌合同/收费信息的一批字段现在经实际来源入口到独立源单（06a A3），不是原页原样可编辑；尾款读子表，不把主表冗余weikuan当另一个可写金额。九主动作已对应不代表旧每个字段全等；FP_ID/cbadult/chengben三条旧值链才留V-14 | 不再把自动原键匹配失败称字段缺失；打印/导出统一D-X06/Q-X20，确定写能力缺口另D-FIN21/22/24 | [完整发票](04-pages/finance-receipt-detail.md):578,683,790-791与[06a](06a-legacy-field-action-map.md) A2/A3/D1；转包值当前源合同也缺，单列D-FIN11，不拿跳转抵扣 |
| D-FIN05 | LeaveAudit reason可输入但submitAudit不含，endDate只读；审核改类别/天数/开始参与日历，不回写申请内容/事由。与旧提交约束相同，不是“审核能改完整申请” | 休假审批可输入/可提交/副作用区分；与HR申请编辑不是同接口 | [休假审批 §1/7.1](04-pages/review-leave-audit.md)、[休假 §5](04-pages/hr-leave.md)；`F/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:252-261`、`.js:1397-1416`；`B/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1146-1174` |
| D-FIN06 | 报销YR的当前API Label仍“已保修”，旧移动同误字、PC为“已报销”。实际YR条件是`报销人 <> N'' OR 报销人 IS NOT NULL`，因此非NULL空串也命中，不能概述成仅已填写报销人。旧打印页当前toast；预借输入/抵扣及审核换休按已批准决定暂停 | 标签、业务释义、代码OR条件分开保留；不是Invoice的YR→BX兼容，不再以问用户方式代替技术事实 | [报销列表](04-pages/reimburse-reimburse-browse.md):12,246,262；`B/Services/Dispatch/DispatchReimburseService.cs:19-28,177-178`；旧`M/TQM/dispatch/ReimburseBrowse.html:155`、`P/ReimburseBrowse.html:112`；[报销详情](04-pages/reimburse-reimburse-detail.md) §1/7 |
| D-FIN08 | 发票浏览scope叠加/稳定分页/零金额不双计、报销JTe/实际日期列/小数Days、费用确认日期>=2026-01-01而旧>及SFD价格/只读项目、部品审核拒绝意见必填MIG-013、采购付款禁止完成后重审/不恢复冗余第一审核人更新，成稿都记用户保留 | 这些是当前保留差异，不默认回滚旧实现、不泛化到别的审核 | [发票浏览 §7](04-pages/finance-receipt-browse.md)、[报销列表 §7](04-pages/reimburse-reimburse-browse.md)、[费用确认 §7](04-pages/review-charges-audit.md)、[部品审核 §7](04-pages/review-parts-audit.md)、[采购审批 §7](04-pages/review-purchase-audit.md)、[付款审批 §7](04-pages/review-payment-audit.md)；逐条原旧/新定位随这些表保留 |

| D-FIN09 | 旧合同ContractContactTable留存签定方联系人/电话、最终用户联系人/电话，并有GetContractContact集合；当前合同Header/字段/集合不取这些值，无等价API | 合同留存联系人不能拿客户通用电话、付款收款人替代 | [合同](04-pages/finance-contract-detail.md):598-599；[06a](06a-legacy-field-action-map.md) B065,B066,B068,B069,B071；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:104`；`D:/Project/webdatabase/TQ/ContractDetail.html:110`；`D:/Project/webdatabase/TQ/ContractDetail.html:116`；`D:/Project/webdatabase/TQ/ContractDetail.html:122`；`D:/Project/webdatabase/TQ/ContractDetail.html:1462`；当前/补证 H/HandlerH.ashx:756–759；B/Services/FinanceManagement/FinanceContractService.cs:385–425；B/Controllers/Contracts/FinanceManagementContracts.cs:1033–1050；H/HandlerH.ashx:756–767；B/Services/FinanceManagement/FinanceContractService.cs:385–425；B/Controllers/Contracts/FinanceManagementContracts.cs:1033–1050 |
| D-FIN10 | 旧GetFPforSApparatusID按设备选F/P；当前header.fpid仅保留已有ID，无设备机会候选或重选提交 | F/P ID可读不等可更换机会；不与发票父ID同名混淆 | [06a](06a-legacy-field-action-map.md) B072；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:1495`；当前/补证 H/HandlerH.ashx:906–918；B/Services/FinanceManagement/FinanceContractService.cs:402；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:194–220；F/pages/FinanceManagement/ContractDetail/contract-actions.js:206–223 |
| D-FIN11 | 旧qianzhuan非购入读转包标记、购入同控件读Limited；QZCompany转包代理商、QZAmount元金额。Receipt内嵌源合同也显示这三项；当前ContractDetail未取转包/限定标记或公司金额，跳源合同仍无这些值 | 不能用关系关联、Verify、付款acceptName/amount抵扣转包字段 | [06a](06a-legacy-field-action-map.md) B088,B090,B093,B231,B232,B233；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:287`；`D:/Project/webdatabase/TQ/ContractDetail.html:293`；`D:/Project/webdatabase/TQ/ContractDetail.html:299`；`D:/Project/webdatabase/TQ/FinanceReceiptDetail.html:360`；`D:/Project/webdatabase/TQ/FinanceReceiptDetail.html:362`；`D:/Project/webdatabase/TQ/FinanceReceiptDetail.html:364`；当前/补证 P/ContractDetail.html:1341–1386；B/Services/FinanceManagement/FinanceContractService.cs:385–425；P/ContractDetail.html:1382–1386；B/Services/FinanceManagement/FinanceContractService.cs:385–425；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–54；P/FinanceReceiptDetail.html:2181–2186；F/pages/FinanceManagement/ReceiptDetail/ReceiptDetail.js:154；B/Services/FinanceManagement/FinanceContractService.cs:385–425 |
| D-FIN12 | 旧总TatolNum与单条ContractLimitTable.Num不同：可按Area或IB设备分支保存区域/省/市、客户关键词→客户→安装设备、起止日期、备注并查限定集合；当前无总次数字段/保存或整套限定候选/集合/保存 | 总限定次数不是PMS每年点检次数；限定地域不是FKArea、限定设备不是relationTargetId | [06a](06a-legacy-field-action-map.md) B086,B087,B089,B091,B092,B094,B095,B098,B171,B172,B173,B174,B175,B176,B177,B178,B179,B180,B181,B182；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:2802`；`D:/Project/webdatabase/TQ/ContractDetail.html:2855`；`D:/Project/webdatabase/TQ/ContractDetail.html:2897`；`D:/Project/webdatabase/TQ/ContractDetail.html:2935`；`D:/Project/webdatabase/TQ/ContractDetail.html:2968`；`D:/Project/webdatabase/TQ/ContractDetail.html:2999`；`D:/Project/webdatabase/TQ/ContractDetail.html:3122`；`D:/Project/webdatabase/TQ/ContractDetail.html:3317`；`D:/Project/webdatabase/TQ/ContractDetail.html:832`；`D:/Project/webdatabase/TQ/ContractDetail.html:847`；`D:/Project/webdatabase/TQ/ContractDetail.html:853`；`D:/Project/webdatabase/TQ/ContractDetail.html:864`；`D:/Project/webdatabase/TQ/ContractDetail.html:872`；`D:/Project/webdatabase/TQ/ContractDetail.html:880`；`D:/Project/webdatabase/TQ/ContractDetail.html:893`；`D:/Project/webdatabase/TQ/ContractDetail.html:899`；`D:/Project/webdatabase/TQ/ContractDetail.html:907`；`D:/Project/webdatabase/TQ/ContractDetail.html:917`；`D:/Project/webdatabase/TQ/ContractDetail.html:923`；`D:/Project/webdatabase/TQ/ContractDetail.html:929`；当前/补证 H/HTemp.ashx:1131–1139；B/Services/FinanceManagement/FinanceContractService.cs:385–425；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；P/ContractDetail.html:2822–2855；H/HTemp.ashx:1089–1128；F/pages/FinanceManagement/ContractDetail/contract-actions.js:28,206–223；P/ContractDetail.html:2897；H/HTemp.ashx:1089–1128；F/pages/FinanceManagement/ContractDetail/contract-actions.js:146–175；P/ContractDetail.html:2935；H/HTemp.ashx:1089–1128；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；P/ContractDetail.html:2964–2984；H/HTemp.ashx:1089–1128；F/pages/FinanceManagement/ContractDetail/contract-actions.js:146–175；P/ContractDetail.html:2997–3014；H/HTemp.ashx:1089–1128；F/pages/FinanceManagement/ContractDetail/contract-actions.js:165–175；P/ContractDetail.html:3118–3126；B/Controllers/Contracts/FinanceManagementContracts.cs:1013–1030；H/HTemp.ashx:1089–1128；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；P/ContractDetail.html:2796–2809；H/HTemp.ashx:1131–1139；B/Services/FinanceManagement/FinanceContractService.cs:385–425；P/ContractDetail.html:2822–2839；H/HTemp.ashx:1089–1128；B/Controllers/Contracts/ContractDetailActionContracts.cs:56–60；H/HTemp.ashx:1089–1128；B/Controllers/Contracts/FinanceManagementContracts.cs:1013–1050；H/HTemp.ashx:1089–1128；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–54；H/HTemp.ashx:1089–1128；B/Services/FinanceManagement/FinanceContractService.cs:423；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–60；H/HTemp.ashx:1089–1128；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–60；P/ContractDetail.html:2964–3014；F/pages/FinanceManagement/ContractDetail/contract-actions.js:146–175；P/ContractDetail.html:2964–3014；H/HTemp.ashx:1089–1128；F/pages/FinanceManagement/ContractDetail/contract-actions.js:146–175；H/HTemp.ashx:1099–1124；B/Services/FinanceManagement/FinanceContractService.cs:410；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–60；H/HTemp.ashx:1100–1124；B/Services/FinanceManagement/FinanceContractService.cs:411；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–60；H/HTemp.ashx:1101–1124；B/Controllers/Contracts/ContractDetailActionContracts.cs:43–60 |
| D-FIN13 | 旧FinanceComfire展示财务审核人及日期，当前只有Verify复核标志，不返回该人员/日期合成字段 | Verify=1既不是财务核销，也不等价已读到旧财务确认人时 | [06a](06a-legacy-field-action-map.md) B096；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:323`；当前/补证 P/ContractDetail.html:1424–1428；B/Services/FinanceManagement/FinanceContractService.cs:420；B/Services/FinanceManagement/FinanceContractService.Actions.cs:10–20 |
| D-FIN14 | 旧ContractfukuanInfoEditSave删除重建ContractPayPlanTable并写日志；当前paymentPlans按集合只读，没有收付款计划编辑保存API | 付款申请SaveContractPaymentApply不是计划保存；不能因同有date/amount抵扣 | [06a](06a-legacy-field-action-map.md) B077；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:1966`；当前/补证 H/HandlerH.ashx:1146–1184；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:226–235；F/pages/FinanceManagement/ContractDetail/contract-actions.js:206–223；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44 |
| D-FIN15 | 旧addContractAdult按AreaManager结果建立初始第一/第二审核节点；当前SaveContractDetailAudit只能处理唯一已存在节点，不初始化首批审核人 | 旧两个选人控件未被旧动作读取另属C2；不能以审核现有节点冒充初始化 | [06a](06a-legacy-field-action-map.md) B079；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:2141`；当前/补证 P/ContractDetail.html:2115–2149；H/HandlerH.ashx:2140；B/Services/FinanceManagement/FinanceContractService.Actions.cs:23–43 |
| D-FIN16 | 旧合同内GetDJAddRefNo取下一点检号；SaveDJAddRefNo新增Servicetable计划时间/可选工程师；SaveDJEditRefNo改ReceiveDate/Engineer1；DeleteDJRefNo删未派计划；SaveDJRefNo写Service+STD、日期/工程师账号/建议工时/Remarks并通知。当前maintainItems只读，无这些入口/API | 独立MaintainDetail可派工不等本合同计划新增/修改/删除/派工上下文已承接 | [06a](06a-legacy-field-action-map.md) B081,B082,B083,B084,B085,B150,B151,B152,B163,B164,B165,B166；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:2392`；`D:/Project/webdatabase/TQ/ContractDetail.html:2425`；`D:/Project/webdatabase/TQ/ContractDetail.html:2449`；`D:/Project/webdatabase/TQ/ContractDetail.html:2496`；`D:/Project/webdatabase/TQ/ContractDetail.html:2536`；`D:/Project/webdatabase/TQ/ContractDetail.html:596`；`D:/Project/webdatabase/TQ/ContractDetail.html:602`；`D:/Project/webdatabase/TQ/ContractDetail.html:608`；`D:/Project/webdatabase/TQ/ContractDetail.html:706`；`D:/Project/webdatabase/TQ/ContractDetail.html:712`；`D:/Project/webdatabase/TQ/ContractDetail.html:720`；`D:/Project/webdatabase/TQ/ContractDetail.html:726`；当前/补证 H/HandlerH.ashx:1266–1278；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1187–1213；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1216–1238；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1241–1263；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1281–1324；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1187–1238；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1216–1303；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:274–284；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44 |
| D-FIN17 | 旧GetPaymentSearch按合同主ID读PaymentDetailView付款申请历史；当前合同页能新申请但不返这个历史集合，也无携合同过滤的PaymentBrowse入口 | 独立付款台账可查不抵扣本合同付款历史入口 | [06a](06a-legacy-field-action-map.md) B100；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:3532`；当前/补证 H/HandlerH.ashx:936–941；B/Controllers/Contracts/FinanceManagementContracts.cs:1013–1030；F/pages/FinanceManagement/ContractDetail/contract-actions.js:124–130 |
| D-FIN18 | 旧GetRefNoSearchforSApparatusID查同设备全部Service派工履历；当前maintainItems仅本合同点检计划，不含维修/其它全部派工历史 | 点检计划只读集合不是同设备全量派工集合 | [06a](06a-legacy-field-action-map.md) B112；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:3725`；当前/补证 H/HandlerH.ashx:956–961；B/Controllers/Contracts/FinanceManagementContracts.cs:1013–1030；B/Services/FinanceManagement/FinanceContractService.cs:468–476 |
| D-FIN19 | 旧GetUpdateforContract_ID按refID读FinanceMessageUpdateTable；当前合同返回结果不含更新日志集合 | Receipt的FP日志是另一对象，不能当合同审计日志替代 | [06a](06a-legacy-field-action-map.md) B134；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:4238`；当前/补证 H/HandlerH.ashx:964–969；B/Controllers/Contracts/FinanceManagementContracts.cs:1013–1030；B/Services/FinanceManagement/ReceiptDetailService.Cards.cs:19 |
| D-FIN20 | 旧合同DeleteAttachFile可删附件，fpDetailUploadSave可上传并以lastcontract Y/N声明双方最终盖章合同、签定中转正常；当前合同附件只读，无上传/删除/盖章标记写动作 | lastcontract不是0%进度，Receipt附件写不同对象；不据附件可打开承诺合同维护 | [合同](04-pages/finance-contract-detail.md):689；[06a](06a-legacy-field-action-map.md) B140,B141,B167；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:4405`；`D:/Project/webdatabase/TQ/ContractDetail.html:4594`；`D:/Project/webdatabase/TQ/ContractDetail.html:765`；当前/补证 H/HandlerH.ashx:1436；F/pages/FinanceManagement/ContractDetail/contract-actions.js:246–263；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；H/HandlerH.ashx:1327–1367；F/pages/FinanceManagement/ContractDetail/contract-actions.js:246–263；B/Controllers/FinanceManagementController.ContractDetail.cs:8–44；P/ContractDetail.html:764–765,4589–4594；H/HandlerH.ashx:1334–1365；F/pages/FinanceManagement/ContractDetail/contract-actions.js:246–263 |
| D-FIN21 | 旧合同内ReceiptApplyDelete删除关联发票主申请；当前合同发票集合只读，完整Receipt的deleteTail/deleteVoid/deleteFile仅删子记录，不能删主申请 | 主申请删除与作废/子记录删除必须分开 | [06a](06a-legacy-field-action-map.md) B109；旧 `D:/Project/webdatabase/TQ/ContractDetail.html:3696`；当前/补证 P/ContractDetail.html:3696；F/pages/FinanceManagement/ContractDetail/ContractDetail.js:255–270；F/pages/FinanceManagement/ReceiptDetail/ReceiptDetail.js:121–128 |
| D-FIN22 | 旧Receipt的DRAccountAddSave按年/月/金额及来源合同/收费信息新增AccountTable业绩台账；当前FinanceReceipt/Save九主动作未承接 | 计入业绩不是到款认领、合同复核或收费确认 | [完整发票](04-pages/finance-receipt-detail.md):874；[06a](06a-legacy-field-action-map.md) B229；旧 `D:/Project/webdatabase/TQ/FinanceReceiptDetail.html:3569`；当前/补证 P/FinanceReceiptDetail.html:3569；H/HandlerT.ashx:582–679（写表674）；B/Services/FinanceManagement/ReceiptDetailService.Actions.cs:59–166 |
| D-FIN23 | 旧报销单内按票据日期起止/金额上下限筛eInvoice，ReimburseInvoiceSave/Delete关联或解除BXID/XC_ID/R_Class/BX；CheckboxName决定加费用/张数、CheckboxSave决定解除时减费用/张数。当前仅保存交通/补助/费用，无该筛选/勾选/API | 个人InvoiceBrowse不带本报销关系，不抵扣本单票据关联与金额联动 | [报销详情](04-pages/reimburse-reimburse-detail.md):16,375,485-486；[06a](06a-legacy-field-action-map.md) B324,B326,B334,B336,B379,B380,B381,B382；旧 `D:/Project/webdatabase/TQ/ReimburseDetail.html:1581`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:1612`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:1757`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:1808`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:326`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:330`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:336`；`D:/Project/webdatabase/TQ/ReimburseDetail.html:340`；当前/补证 P/ReimburseDetail.html:1565–1612,1737–1808；H/tqaj.ashx:574–647；F/pages/Dispatch/ReimburseDetail/ReimburseDetail.js:1381–1437；H/tqaj.ashx:574–647；P/ReimburseDetail.html:1598–1612,1787–1808；F/pages/Dispatch/ReimburseDetail/ReimburseDetail.js:1381–1437；P/ReimburseDetail.html:306–343,1787–1808；F/pages/Dispatch/ReimburseDetail/ReimburseDetail.js:1381–1437 |
| D-FIN24 | 旧Receipt分组人员lookup/提醒人多选改void.fp_worker及values.remind逗号姓名文本；后端按姓名查login入队，姓名载荷仍有但分组在职候选和多选界面未保留 | 属输入能力替代，不虚构当前存在人员多选API；通知入队不证明送达 | [06a](06a-legacy-field-action-map.md) B199/B200:357-358；旧`P/FinanceReceiptDetail.html:1376,1412`；`F/pages/FinanceManagement/ReceiptDetail/receipt-fields.js:6,10-12,14-15`、ReceiptDetail.js:84-102；`B/Services/FinanceManagement/ReceiptDetailService.Actions.cs:175-202` |
| D-FIN25 | 购入合同付款申请动作可用，但PC旧PaymentCo付款公司、Remarks付款备注实际随SaveHTPayment写库；当前actionForm九键无付款公司，Remarks固定空串，另有FKArea/ReceiptInfo，不是同字段等价 | A1动作对应不抵扣原字段缺口；不能将PaymentCo映area，或Remarks映审核意见/receiptInfo；也不是付款计划编辑 | [06a B132](06a-legacy-field-action-map.md):285、[合同](04-pages/finance-contract-detail.md):706,708,714,763；旧`P/ContractDetail.html:955-961,4177,4185,4211`、`H/HandlerH.ashx:2288,2296,2301,2354-2363`；当前`F/pages/FinanceManagement/ContractDetail/contract-actions.js:124-130,213-223`、`B/Controllers/Contracts/ContractDetailActionContracts.cs:43-54`、`B/Services/FinanceManagement/FinanceContractService.Actions.cs:91-131` |

### 2.6 跨页查询、文本、附件与平台替代的确定差异

| 编号 | 已证实的新旧行为（不统一抹平） | 影响的页面设计输入与证据 |
| --- | --- | --- |
| D-X01 搜索组合 | CRM旧keyword独立、结构清keyword，当前AND；小黑板旧覆盖strDispatch，新AND；DispatchBrowse/OnlineSupportBrowse/维修报告资料库旧keyword与结构分开，新AND；联影2022旧分开，新AND，2024新加BU/Model关键词。F/P/CRM计划和MaintainBrowse保留互斥，不属于同一变化 | [CRM](04-pages/crm-browse.md) §7；[小黑板](04-pages/dispatch-blackboard.md) §7；[查询](04-pages/dispatch-query.md) §7；[在线](04-pages/dispatch-online.md) §7；[资料库](04-pages/files-library.md) §7；[联影](04-pages/parts-price-ui.md) §7。旧定位依次CRM:462-561,799-859；小黑板:739-748；资料库Report:334-337,495-739；联影:576-608,723-739。当前确切组合见各页请求/Controller，不推断统一契约 |
| D-X02 日期边界 | CRM旧datetime严格>起/<止，新date>=/<=全天；CRM计划四日期旧> / <且计划截止误看ApplyDateF，新四项独立含全天；F/P申请旧严格、新>=/<=00:00，预计月旧=月初、新整月；派工/点检/在线查询旧严格、新闭日；公司文献旧<=结束零点、新CONVERT日期含全天。FSM与维修报告仍严格、数坤仍严格，不能全站改闭区间 | [CRM](04-pages/crm-browse.md)、[计划](04-pages/crm-visit-plans.md)、[F/P](04-pages/crm-funnel.md)、[派工/点检](04-pages/dispatch-query.md)、[在线](04-pages/dispatch-online.md)、[文献](04-pages/files-library.md)、[03 §2.3](03-domain-data-and-enums.md)；`B/Controllers/CRMController.cs:1316-1332,1663-1679`、`CRMController.Funnel.cs:510-561`；旧VisitPlanBrowse:584-607，CompanyDocument旧DocumentBrowse:245,257-395 |
| D-X03 默认量/门槛 | CRM/F/P旧≥100不绘卡、新>100提示且分页（100无提示）；CRM计划旧>100警告仍绘卡，新仍可出结果但空词不提交，旧空词查scope；F/P旧空词回最近50，新需默认查询。三厂家价格旧<100才展示，新>100提醒仍分页；FSM旧默认TOP20且搜索>50阻断、新全表50分页/>100软提示；报告资料库旧默认TOP10、新全表50分页。数坤/小黑板的旧提醒当前缺失见D-DSP02/17。部品申请搜索≥50仍阻断，库存/出库大结果不据此变成100硬限 | [CRM](04-pages/crm-browse.md)、[F/P](04-pages/crm-funnel.md)、[计划](04-pages/crm-visit-plans.md)、三[价格](04-pages/parts-price-ui.md)/[Philips](04-pages/parts-price-philips.md)/[SIMENS](04-pages/parts-price-simens.md)、[资料库](04-pages/files-library.md)、[部品申请](04-pages/parts-apply.md) §7。FSM旧:244-245,336-460；报告旧:334-337；Philips旧:641-679；SIMENS旧:449-497 |
| D-X04 文本规范 | CRM医院/F-P旧保存去全部空白，新保留可读多行/未改原HTML；新计划旧阶段去全部空白、阻碍措施去实体标签和全部空白，新阶段trim、内容去标签压单空格且实体处理不同；维修报告资料库旧.html有图片/链接/结构，新纯文本会丢功能性内嵌内容。独立ReportDetail与VisitPlan医院资料改rich-text查看+纯文本编辑，未改保留HTML、改后转br，不提供旧富文本插图工具；部品维修wx.editor只显式加粗/斜体/图片，完整往返未知 | [CRM](04-pages/crm-detail.md)、[F/P](04-pages/crm-funnel.md)、[工作计划](04-pages/workbench-visitplan.md)、[资料库](04-pages/files-library.md)、[报告](04-pages/dispatch-report.md)、[计划详情](04-pages/dispatch-visit-plan.md)、[维修详情](04-pages/parts-repair-detail.md) §7。旧CRM:1312-1327,2666后；F/P:831-842；VisitPlanApply:427,485-491；新:259-261,580-591；`B/Services/HomeDashboard/MaintainReportService.cs:65-139,277-328`；richtext.js:9-35 |
| D-X05 附件提交窗口 | 评分页旧上传→勾选→另保存，新上传即入库；休假申请旧暂存勾选确认、新选择即关联；DOA事实仅交叉引用D-PART12，不在本项另计；个人头像旧多路径预览复选保存、新chooseAvatar单张立即上传、webp+5MB；完整Receipt旧两段上传/ReceiptUploadSave，新一次落盘关联。部品申请和独立ReportDetail仍保留暂存+选择保存，不能统一写所有上传即保存 | [评分](04-pages/dispatch-score.md) §7，当前JS:1384-1454；[HR](04-pages/hr-leave.md) §7；[DOA](04-pages/parts-doa-detail.md) §7；[身份](04-pages/identity-login-profile.md) §7，旧:483-500、新:171-255；[Receipt](04-pages/finance-receipt-detail.md) §7.5；文件可开仍受V-07 |
| D-X06 表格/导出/返回替代 | 客户/公司/设备旧列排序/页码（客户公司设备15/25/50）、产品10/25/50→当前固定20上拉和稳定排序；公司旧列显隐/全屏/Refresh/全量Export无同等替代，客户关联旧打印/导出按实际表配置存在但新无，设备无金额footer见D-DIR18。维修受理旧history.go返回新navigateBack无显式缓存刷新；在线返回最多2层/短栈列表；报告保存回调上一页，不能统一写退一层 | [目录公共](04-pages/directory-shared.md) §20；[客户](04-pages/customer-browse.md)/[公司](04-pages/company-browse.md)/[设备](04-pages/equipment-browse.md)/[产品](04-pages/product-pages.md) §7；[关联集合](04-pages/customer-relations.md)；[受理](04-pages/dispatch-acceptance.md)/[在线](04-pages/dispatch-online.md)/[报告](04-pages/dispatch-report.md) §7。旧公司:509-520；当前 BrowseAsync:103-115；报告JS:447-477 |
| D-X07 身份/会话 | 旧240分钟浏览器checkLogin→当前服务器14天无活动、成功检测60秒复用；退出只清客户端身份，未发现正常退出调用服务器撤销/解绑。本人资料候选列优先顺序是否造成实际换值归V-02，不作为本D的确定差异 | [身份 §7](04-pages/identity-login-profile.md)、[02 §3](02-ia-and-flows.md)；`M/tools/checkLogin.js:19`；`B/Services/Auth/BusinessSessionService.cs:10-39`；`F/pages/Home/Home.js:1728-1745`；不是遗失一张用户输入表 |

## 3. Q · 尚不能由源码替用户决定的口径与验收目标

本节只保留真实业务意图或验收基准冲突，不要求用户猜列名、handler、映射、锁或当前提交键。现码事实已归D/说明，动态数据与旧值链归V；泛化未来改造和已批准停用不列当前阻断题。原153问全部有附录C处置对照；共同平台项合并，未新增原编号以外问题。

| 编号 | 一句话问题 | 确认方法与边界 |
| --- | --- | --- |
| Q-DIR03 | 客户/公司资质有效期是否以旧类别条件作为验收口径？ | 分别签认客户Name≠其它、公司Name含许可证时双日期必填的预期；代码可空是D事实，真实列约束V-02，不请用户猜列。 |
| Q-DIR05 | 天勤编码是否有业务上的唯一性要求？ | 业务责任人明确重复定义及适用对象；先V-02核已存约束，不能把旧COUNT/tatol恒误报恢复为规则。 |
| Q-DIR06 | 公司新建是否必须支持省市级编号fallback？ | 以没有区县但有省市的公司档案确认验收能否创建；不重开当前已修的公司必填集合。 |
| Q-DIR11 | 默认查询范围是否接受当前扩展？ | 以F/P旧最近50、FSM旧TOP20、报告资料库旧TOP10与当前全scope分页的明确差集签认；不是每页例行问要不要新功能。 |
| Q-DIR12 | 员工检索是否应覆盖旧敏感个人字段？ | 由隐私/业务责任人对携带电话、性别、生日、身份证、婚姻、民族给出同一检索范围；不取真实身份样本。 |
| Q-DIR16 | 跨员工头像维护是否属于本轮验收范围？ | 明确谁能改谁；本人头像已实现，DirectoryProfile只读，不能拿本人能力代替他人写范围或默认开放。 |
| Q-DIR24 | 筛选是否必须直接覆盖已有可保存状态？ | 只确认F/P延迟、计划未来的直接筛选可达性，不扩大写入状态，也不问用户猜当前候选。 |
| Q-DSP02 | 培训地址应作为哪种业务信息留存？ | 业务确认培训地点还是沿旧TM空客户；当前培训地址不落库是D-DSP01已证事实，不让用户选SQL列。 |
| Q-DSP04 | 非TQD小黑板已派记录是否允许再次派工？ | 指定已有RefNo记录的业务预期及二次派工身份，不从TQD更严条件反推。 |
| Q-DSP19 | 评分验收应以PC完整能力还是旧移动停用面为准？ | 签认D-DSP10列出的PC三评分输入/备注/通知整体基准；移动注释和当前toast都是代码事实，不等同PC停用。 |
| Q-DSP21 | 返回表单日期的业务含义是发货日还是实时接收日？ | 对D-DSP12输入returnDate与now写接收日期的冲突签认一个业务含义；不要求用户判断SQL当前写法。 |
| Q-DSP24 | 工单验收应采用PC完整上下文还是现有移动能力面？ | 以D-DSP14 W1–W14为完整差异矩阵签认验收边界，危险写动作另需明确授权；不逐按钮泛问是否新增，独立目标存在不抵扣入口。 |
| Q-DSP45 | 正式数坤派工后接拒结果是否允许重写？ | 只定Dispose=RefNo后的业务可撤回性；当前仍可接拒是D-DSP19事实，不混Status正常/延迟/取消。 |
| Q-FIN01 | 合同状态文案以哪个既有版本口径验收？ | 在列表终止/详情编辑态未执行以及PC/移动版本间签认展示术语；主保存/改号已批准停用，不由此授权恢复或状态转换。 |
| Q-FIN02 | 本轮验收是否要求电子开票申请可以提交？ | 财务先提供权威旧存储字段/值契约，缺此仍按当前明确阻塞验收；不能让用户猜代码、套个人Invoice票种或自创税率。 |
| Q-PART01 | 库房办理应采用哪套业务授权范围？ | 对当前正式/试用员工与旧本人/PD/固定账号条件签认物流/返库/消账授权；不默认仅库管、不公开固定身份。 |
| Q-PART02 | 返库办理是否允许未返回或标不返的件？ | 按提货标签与消账日期组合签认预期，旧新候选差异D-PART02已说明。 |
| Q-PART03 | 工程师使用确认是否必须可新选售租？ | 只确认这一使用状态输入面；历史售租可读不代表当前可新选，不联动制定其它消账类型。 |
| Q-PART05 | 消账备注应属于本次办理还是覆盖库存总备注？ | 业务责任人明确备注对象，当前直接覆盖memos是D-PART04事实，不以同叫备注默认合并。 |
| Q-PART15 | 部品申请数量是否继续允许零和负整数？ | 对当前smallint -32768..32767、空转0及至少1提示张力签认真实范围；不把库存正整数规则套过来。 |
| Q-PART19 | DOA承担方案采用哪套正式业务术语？ | 由责任人提供东芝/TMC与佳能/CMC对应的正式承担含义；不根据品牌背景改列值，真实字典另V-03。 |
| Q-WB14 | 休假末日是否按全天算休假中？ | 对当天/跨天及整天/半天签认边界，不将旧零点与新23:59:59混同；实际列精度另V。 |
| Q-WB21 | 附件已部分关联时整体失败应如何作为验收结果？ | 对评分/HR/DOA/头像的即时关联及公告先主单后附件确认业务回执和取消语义；已保存/暂存的技术事实分别保留，不盲重传。 |
| Q-X01 | 已列查询页的关键词与结构AND是否作为验收口径？ | 按CRM/派工/在线/小黑板/报告资料库/联影2022的旧独立与当前交集逐行签认；不改仍互斥的F/P/计划/点检，不恢复可能丢scope的旧拼接。 |
| Q-X07 | 日期查询的含首尾日变化是否作为验收口径？ | 对CRM更新日、计划四日期、公司文献结束日指定有时分边界预期；已有决定先查证，其它仍严格的模块不被统一。 |
| Q-X12 | 旧结果数量硬限是否可由提醒加分页替代？ | 用CRM/F-P及三价格页恰100/101、FSM旧>50阻断与当前>100提示逐项签认；保留部品申请≥50仍阻断，不笼统超100。 |
| Q-X17 | 历史富文本的功能性图片和链接必须保留到何种程度？ | 以授权内容样例明确报告资料库纯文本、独立报告/医院资料改后转br的验收；不是视觉风格选择，也不假定编辑器往返保真。 |
| Q-X20 | 打印和导出采用什么统一交付验收目标？ | 以旧公司全量Export/目录排序导出、工单服务确认书、DOA当前docx可含草稿、报销打印toast的能力矩阵明确需要的文件内容/范围；不逐页重复问恢复，真机打开打印另V-06/07。 |
| Q-X21 | 会话是否接受14天无活动失效口径？ | 对旧240分钟与当前活跃续期明确业务/安全验收目标；60秒检查复用不是延长本身时限，不擅改。 |
| Q-X22 | 退出的验收语义是否仅为客户端清身份？ | 明确退出/解绑/服务器撤销的目标之一；当前未调用服务端注销已证实，旧token运行检查另授权，不因按钮名推断。 |

## 4. V · 证据与验证边界

| 编号 | 已到达/未到达的准确边界 | 缺什么证据、可如何确认（不是本轮执行指令） |
| --- | --- | --- |
| V-01 数据库通道 | 字典组唯一尝试既有 SSH 映射返回认证前Connection refused；**SQL=0**。没有换端口、重建隧道、安装组件或远程写文件；不是SQL错误、空表或无权限查询的结果 | 既有授权通道恢复后才可先只读核DB_NAME/服务器版本/兼容级别，再最小元数据/有限去标识聚合。[03 §1.3](03-domain-data-and-enums.md)，本代理无连接动作 |
| V-02 schema/视图/约束 | 未核对象存在、真实列类型/长度/可空/default/主外键/触发器/唯一性；SELECT*、兼容列候选和fallback不证明生产命中哪列。重点包括Price、CompanyRegiste.Term“长期”、PHILIPS US额外列、HR annual与NULL状态、数坤DispatchDate/DispatchMemo回退、TimeSpan/未到达/未完成/旅途聚合、notificationView | 需真实schema/视图定义与最小边界样例，先证数据再谈取舍。源码注释“已查库/annual均NULL/历史空串数量”不是本轮实测；不把未知列交用户猜。[03 §2/7](03-domain-data-and-enums.md)、[05 §9](05-source-map-and-coverage.md) |
| V-03 动态字典/单位 | 真实设备型号、CT厂家全码、故障大小类、产品Category/Classify/Sort、数坤CODE/NAME、供货修理状态、厂家保修/订单状态、合同Type/Class、采购类型方式、BU/客户授权、Price候选实际分布均未取。联影2024裸数单位、CutOff语义、Invoice51定义、客户医院收入单位、预算自由文本币种不可猜 | 动态distinct/字段责任人的权威契约；联影2022元不外推2024乘10000，10万/年是扫描条件；SIMENS三文本价不加折扣/税率/次数；Canon菜单不证明库值就是CANON。[枚举 §5](03a-enums-and-transitions.md)、[价格](04-pages/parts-price-ui.md)/[Philips](04-pages/parts-price-philips.md)/[SIMENS](04-pages/parts-price-simens.md) |
| V-04 旧运行权限/版本 | 未运行旧站/IIS/session附加层；静态无价分权不证明旧生产全员可读，前端权限也不证明服务端拒绝。PC与移动16个HTML/12个handler不同，不统一当已运行事实；PC TQ根74个HTML只是源库存，非本次全量深审；实际引用16路径=15业务+index，其中DispatchScoreBrowse仅头部定位，不升级为新增深审页 | 需要对应部署版本及实际处理器/会话契约，不用另一根同名handler补证。[05 §5](05-source-map-and-coverage.md)。本轮PC DispatchScoreBrowse仅头部定位，不当全页深审，评分详情实际已读条件另列 |
| V-05 旧动作缺定义/传参断链 | DOA PC真请求H/HandlerU未找到GetDoafjImages、PartsDOAdetailSave、PartsDOAdetailsaveArrival/Reason/Replace、PartsDOAgzDataSave、PartsDeliverAttachFileUploadDoaSave；H/HandlerPart:134-153仅switch引用无方法体。PC调用页写localStorage而报告页读sessionStorage。仓库Funnel保存planFPsave缺M/tools/HandlerTemp实现；产品税务保存变量未定义；在线新增MaintenanceApply目标未找到；公告DeleteSumbit/attachClick未定义；盘点旧写SQL注释 | 需旧实际运行版本脚本/handler/路由证据，才可评估旧写副作用与额外权限。这些**不是当前DOA LIKE/精确初始化差异的替代解释**，也不因新接口存在就变已等价。[DOA](04-pages/parts-doa-detail.md) §7；`P/PartsDeliverDetail.html:1848-1857`、`P/PartsDOABrowse.html:756-785`；[F/P](04-pages/crm-funnel.md) §7；[产品](04-pages/product-pages.md) §7 |
| V-06 宿主/真机/视觉 | 未启动server/DevTools/旧站，未真机像素、帧、rpx实际渲染、editor HTML往返、权限拒绝后定位、文件分享、docx打印、相册/SVG/webp/5MB行为实测。Home纯函数/资源离线验证不是物理设备视觉验收 | 后续获准应用/真机验证，先指定设备、微信版本、失败分支和只读范围；位置、摄像头、上传/打印不能在采集任务自动触发。[05 §7/9](05-source-map-and-coverage.md)及各04 §6 |
| V-07 文件存在/交付 | 元数据/路径不证明真实文件存在、可下载或微信可打开；Manual330路径匹配0遗漏不是330文件HTTP成功，Help生产9组8资源也未请求。历史报告基址/临时文件清理/HTTP大小限制未验；Receipt只接受受控历史Receipt目录，不承诺任意AttachFile可读 | 需明确授权文件检查与宿主支持清单，不靠模拟路径。DOA docx含草稿不等于已保存报告；删除附件关联不证明物理文件删除。[资料库](04-pages/files-library.md)、[位置/帮助](04-pages/workbench-location-quickaccess.md)、[Receipt](04-pages/finance-receipt-detail.md) |
| V-08 通知消费者/外部能力 | 申请/审批/派工/公告只证明写消息或邮件队列；公告Mail缺SendType、提醒表缺失跳过是否影响发送未知。Receipt作废重开仅Receipt_ZuoFeiTable和主票字符串/金额更新，**无税务平台红冲** | 只读检查实际消费者条件/默认值/日志与外部回执；不得试发、调用税局或把发布成功标送达。[公告 §7/ANN-Q3](04-pages/workbench-announcements.md)、[Receipt §7.5](04-pages/finance-receipt-detail.md) |
| V-09 未定位下游/服务实现 | 日历定位表变化的旧myCalendargaode读取下游未追证；SDK对应Hub未找到、推流是占位URL。没有可证独立任务列表/评论/业务日志route，logs只是静态占位，不代表其它页内履历不存在 | 总控若有下游/Hub/任务真实归属应提供准确源契约，不编新模块，不把SDK消息当业务评论。[日历](04-pages/statistics-calendar.md)、[SDK](04-pages/workbench-sdk-resources.md) |
| V-10 并发/结果未知 | 静态事务/锁不等端到端幂等；库存无持久回执、维修过程无版本冲突提示、新计划预检不原子、报告保存与上传未互锁、评分候选快速换详情/位置/旅途/关闭多客户端未运行验证。前端四舍五入后>0.1与后台原decimal>0.1在0.101边界可能不同 | 只能报告当前代码条件；运行竞态、失败恢复和写入测试须另授权，不能本轮复现写DB。报告readTimes乐观+1也非权威阅读成功。[工单](04-pages/dispatch-workflow.md) §6/7、[评分](04-pages/dispatch-score.md) §6、[计划](04-pages/workbench-visitplan.md) §6 |
| V-11 样本/使用数据 | 无生产记录，无“真实数据已脱敏”样本；TestMode-adapted/structural-synthetic均结构填稿，不能证明实时机型、状态比例、金额分布、经营状况、访问频次或优先级。Help TestMode会改资源计数，不能将生产固定8外推 | 使用样本先保留sourceClass/去标识说明；未知金额留null、单位不补造。没有频次统计就只说复杂度。[03 §6](03-domain-data-and-enums.md)、[05 §3/9](05-source-map-and-coverage.md) |
| V-12 测试规范/生产部署 | 后端BusinessTestMode规范要求TEST/test-card-debug拒写，但不是本轮逐写API实测；数坤组尚不能确认全局TEST写保护。源码/本地哈希不证明生产发布版本；无构建/HTTP/同库黄金复跑/部署 | 后续按具体模块与授权环境验；不据AGENTS规范替接口声称已测，也不跑用户已有4个测试作为本轮取证。[02 §9](02-ia-and-flows.md)、[05 §8/9](05-source-map-and-coverage.md) |
| V-14 | 06a逐382输入已完成：A303、B3、C73、D3。只有B217 FP_ID（旧源合同F/P栏，非发票父ID）、B285 cbadult成本核定只读checkbox、B286 chengben成本输入，仅查到声明，未找到赋值响应或读值提交链 | 缺实际旧控件供值/读取动作或对应完整运行版本；不让用户猜映射，不承诺旧可运行。旧准确`P/FinanceReceiptDetail.html:321,574,575`；[06a](06a-legacy-field-action-map.md):547-561。动态字典/view/运行未核另归V-02/03/04/06，不再算382语义未知 |

## 5. 已有契约、内部矛盾与不复活条目

### 5.1 不能被缺口账本误改的已知契约

1. **合同付款/开票**：审核结果非空串拼接必须恰好 `YY`，不是任意“全部同意”；1个Y/3个YYY均不符。付款仅购入且签订者本人或M/S/FD；关联仅M/AS；非购入+YY+编辑资格才能HT开票。`B/Services/FinanceManagement/FinanceContractService.Detail.cs:26-28`、`FinanceContractService.cs:201-202`；[合同 §1](04-pages/finance-contract-detail.md)。Verify=1复核可再次确认，不是财务核销。
2. **计划审核**：仅M动作，公司意见companyOpinion必填，auditResult固定“通过”，没有通用驳回选择；planStatus虽在DTO，当前payload不发。旧也仅M保存公司意见。`F/pages/ReviewConfirmation/VisitPlanAudit/VisitPlanAudit.js:43,600,1235,1367-1430`、旧`M/TQM/audit/VisitPlantobeAudit.html:767-804`；[计划审核 §1/7](04-pages/review-visit-plan-audit.md)。不把它列成缺“不同意”按钮。
3. **休假审批**：reason可输不提交/endDate只读已列D-FIN05；固定技术负责人分支仅技术部，HR账号和当前审核人资格不等GM一律可审。`SPECIAL_TECH_NAME_A/B`、`SPECIAL_ACCOUNT_HR`沿[02 §5](02-ia-and-flows.md)；不公开身份。
4. **Invoice≠Receipt**：Invoice是本人报销票据，InvoiceOwner LIKE姓名；Receipt是对外开票申请/完整发票。Invoice的NV/NA/YV是搜索条件，持久R_Status非这些值；旧搜索YR兼容BX已实现，不再报缺失。类别51只显示原值不猜；select按旧char2成se，BX→select清R_ID/XC_ID/R_Class/R_Remarks。`B/Services/FinanceManagement/EInvoiceBrowseService.cs:163-166,192-200,298-320`；[个人票据 §1](04-pages/finance-invoice-browse.md)。
5. **完整Receipt**：九主动作和deleteTail/deleteVoid/deleteFile均存在，不因附录自动表不匹配就写全缺。SF/SFD两种来源跳ChargesDetail，但旧开票回写收费fapiao仅认SFD的限制保留；尾差原因不是金额。作废/重开是业务表，没调用税务平台。允许再次确认并保留原确认人时；删除申请不自动撤销主票变化。[完整发票 §1/7](04-pages/finance-receipt-detail.md)，旧`H/HandlerF.ashx:699,784,799,841,857,906,946,1129,1159`。
6. **数量/金额精度**：ChargesReceiptLine.amount是数量，不是金额；申请空或字面0按1，`0.00`按0；Receipt详情空量1、明确0为0、历史Amount0哨兵保留。单位/税率/六行限制不能强行跨模块统一；申请单价最多4小数。[开票申请 §1](04-pages/finance-charges-receipt-apply.md)、[Receipt §1](04-pages/finance-receipt-detail.md)。资料生成误标不是业务新缺陷。
7. **报销**：审核M/S/FD、审批M、报销FD；未报销可重复审核审批、报销可再确认，已报销禁止改内容。不得把PaymentAudit一次性规则套到报销；预借/抵扣/换休暂停及打印toast按现决定保留。[报销详情 §1](04-pages/reimburse-reimburse-detail.md)。
8. **库存/出库**：库存出库GM/PD、附件删除GM/PM；物流办理当前正式/试用这一不同范围另列D-PART01。数量少于原数仍整行消账，不生剩余量；消账≠财务核销≠合同复核。部品申请独立允许smallint零负，不把库存正整数规则套过去。[库存](04-pages/stock-browse.md)、[出库](04-pages/stock-delivery.md)、[部品申请](04-pages/parts-apply.md)。
9. **三厂家报价不能合一**：联影2022/2024双源、2024CT/MR/DR矩阵和扫描/年限条件；Philips两表、CSA独有产品代码、FuWu精确、Price*CutOff（缺列才CutOff1）；SIMENS合同FY20_BP_Price与工时三文本价、选项等值/列表LIKE，不加折扣税率服务次数。联影2024裸数不能自乘10000；见三价格04 §3–7。
10. **权限原子语义**：Contains≠IndexOf>0；Ordinal≠OrdinalIgnoreCase；负责区域≠所在区域；department含GM≠Authority含GM；姓名≠login；GM/M/AS/FD各业务分支不推广。旧CRM/F-P select没有multiple，不因handler拆逗号造旧多选；旧设备Parts必填实际PartsName/PartsNo/Status，提示SeriesNo误字不等旧序列号必填；旧UploadTime也style23，不报丢时分秒。[目录差异](04-pages/directory-findings.md) §78及[02 §5](02-ia-and-flows.md)。
11. **保留页与辅助页**：WechatVerify/MessageBoard已由用户决定未开放，不重问也不补造认证/留言CRUD；logs空壳、通信/二维码/推流SDK及WeatherSky验收不是缺生产任务/评论闭环的证据。[保留入口](04-pages/directory-reserved.md)、[SDK](04-pages/workbench-sdk-resources.md)。


12. **其他已知口径不是新缺陷**：维修筛选“修复”用LIKE会命中“未修复”，不改等值；休假UsedOther含婚/产/陪产/丧等非事假非病假，与子组重叠，不能再次相加，RemainingDays只扣UsedPersonal而非UsedTotal。在线FaultClass为A停机/B影响部分/C小故障/D正常，报告ModelStatus为D正常/A主要功能正常/B部分功能正常/C停机，不能共用formatter。合同付款只拒amount==0，负金额未拒；保持边界不当推荐，不自行收紧。来源：[03 §3/5 D14/D15/D17](03-domain-data-and-enums.md)；`F/pages/PartManagement/repair-common.js:108`；`B/Services/HumanResources/LeaveBrowseService.cs:91-104,125-134`；`F/pages/Home/OnlineSupportList/Detail/Detail.js:26-27`、`F/pages/Home/BlackboardPending/ReportDetail/ReportDetail.js:24-30`；`B/Services/FinanceManagement/FinanceContractService.Actions.cs:91-117`。

### 5.2 已完成的资料更正（原V-13关闭，不计开放V）

| 原资料冲突 | 已收口事实 | 证据与边界 |
| --- | --- | --- |
| 非维修scope/历史MIG表述 | 当前有效已绑员工会话后，列表whereSql为空，count/list同查NonServiceTobeDispatchListView；详情仅RefNo及可选SApparatusID，没有GM/总部/M-AS/本人三档。写另为Trim姓名Ordinal相等或Authority.Contains(M,Ordinal)。旧/新UI三档代码均注释，历史MIG-NS-01不能覆盖当前源码 | [非维修确认](04-pages/review-no-service-audit.md):10-11,320,341-342；`B/Controllers/ReviewConfirmationController.cs:1504-1557,2096-2145`；`B/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1750-1782,1785-1814,2342-2347,4027-4048`；`F/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:823-851`；旧`M/TQM/audit/NoServicetobeAudit.html:394-416`；view定义未知，不称任意全库全国 |
| 合同“保存候选”措辞 | 03 D01已改“编辑态候选/旧移动映射”，合同主保存/改号前后端停用、不写库、不产生状态转换 | [03](03-domain-data-and-enums.md):185、[合同](04-pages/finance-contract-detail.md):11,16,547；合同JS:905-950、FinanceContractService.cs:213-218；不重问恢复 |
| PaymentType自动映claimAttribute | 当前合同actionForm.paymentType是银行转账/银行汇款/现金/其它，不是Income的票据/现金/预付款/保证金；A1 SaveHTPayment只表示动作对应，PaymentCo/Remarks旧字段缺口另D-FIN25 | [合同](04-pages/finance-contract-detail.md):706,708,714,763；旧`P/ContractDetail.html:968,4211`；[06a B132](06a-legacy-field-action-map.md):285 |
| Purchase只读DTO被写成可见详情 | 当前onCardTap只showModal“采购详情完善中”，旧PurchaseClick也占位；新增只showToast，DTO/Service有货物审批字段不等界面已有只读详情。旧新均占位不是新漏迁移 | [采购](04-pages/finance-purchase-browse.md):10-11,204,206,268；当前JS:621-624、旧PurchaseClick:420-428；不另列D产品缺陷 |
| 合同只读计划误当写入 | paymentPlans/maintainItems可读，不可用付款申请抵扣计划编辑；旧点检写动作、限定、附件等C1按D-FIN09–25具体保留 | 合同JS:226-235,274-284、Controller.ContractDetail.cs:8-44；06a逐项源证 |
| FIN04误字与业务语义 | 当前API仍“已保修”，YR OR条件包含非NULL空串；与PC正确标签和Invoice的YR→BX分开 | [报销列表](04-pages/reimburse-reimburse-browse.md):12,246,262；D-FIN06保留原条件，不从Q删除后丢失事实；无发布验证 |
| Receipt原因/数量、只读工时 | weikuan_yy为原因；ChargesReceiptLine.amount为数量；只读工时按控件说明。属于资料生成勘误，不是业务新缺陷 | [完整发票](04-pages/finance-receipt-detail.md):87,163,220；[开票申请](04-pages/finance-charges-receipt-apply.md)；[维修派工](04-pages/review-manager-dispatch.md):121-123的标准/专家工时只读、经理建议工时可改；业务工时0覆盖另D-DSP09 |
| 自动匹配失败批量未知 | 382条全部有06a逐项结果，不再保留“自动没匹配所以无法确认”；A2隐藏/响应、A3源单跳转、B程序token不画成已启用表单 | 附录B和06a四分类；C1按事实簇、D1仅三条 |
| 日历旧缺键/换休UI与API | 旧缺chuchai/daimin/peixun使undefined/NaN；当前姓名+8类别+合计为10展示列、15响应键。换休UI天数只读但Update仍可改所传swapDays | D-WB07/11已按19项矩阵收口，不让用户选择现码行为 |

### 5.3 原技术问的事实保留与明确非阻断项

以下补充原Q不应占产品决定名额的既有契约；其余技术问题已在相应D表补实，全部旧编号见附录C。

| 事实键 | 自包含当前事实 | 证据/归属 |
| --- | --- | --- |
| TC02 · 原Q-DSP03 | 本人全部STD未关闭数按RequesterBy LIKE本人、DsipatchStatus=0；前端>0提醒、>10锁表单并藏提交，恰10可用，计数失败仍锁；SaveNoServiceApply不复核>10。其它线上约束未验证 | [受理](04-pages/dispatch-acceptance.md):106,118,133-135,148；[03字段](03a-field-contracts.md):191-206；不是仅统计非维修单，生产约束V-02/04 |
| TC03 · 原Q-DSP10 | 非正常合同点检派工理由旧/新均主要为提示，当前memo可空；不能据“必须”提示自行增加校验 | [点检](04-pages/dispatch-maintenance.md) §7；无修复授权，不升级成当前阻断题 |
| TC04 · 原Q-DSP18 | 独立报告当前故障大/小类、描述、方案非空；维修50字标签非本入口校验，旧本入口也仅非空。评分TQC/TQX的100字节是另接口 | [报告](04-pages/dispatch-report.md) §7；旧DispatchDetail:4282-4306、MaintainReportService.Validate:146-156 |
| TC05 · 原Q-PART14 | 库存主图删除只删附件关联及审计，不清Picture/物理文件，旧新相同；不能机械恢复所谓旧差异或默认加清理 | [库存](04-pages/stock-browse.md) §7；文件存在/回收另V-07 |
| TC06 · 原Q-DSP01 | 维修受理PHILIPS字段隐藏后仍提交旧SWO/日期草稿，旧页SWO/日期也主要提示；不擅定厂家必填或清空规则 | [受理](04-pages/dispatch-acceptance.md) §7；当前JS:488-494,602-611，作为源事实不逐页问改UI |
| TC07 · 原Q-PART16 | 部品申请缺审核配置仍按旧行为保存空审核人，第一/后续节点按实际配置，补齐流程是独立受限动作，不自动修全部申请 | [部品申请](04-pages/parts-apply.md):100-102；配置真实值V-03，不默认新增拒绝 |
| TC08 · 原Q-PART17 | 带附件保存时上传人姓名超过5字容量会整事务拒绝；无附件不触发，当前不擅截真实姓名 | [部品申请](04-pages/parts-apply.md):112；真实列元数据本轮未验V-02 |
| 原Q-DIR26 | CRM长期目标只改状态不更新文本，旧/新一致；清空取消handler被双方前端非空挡住 | [CRM](04-pages/crm-detail.md) §7；旧:1501-1503/HandlerT:1718-1756；新Write:230-277；未来改规则另立需求 |
| 原Q-WB23 | SaveLocation的requireEmployee=false/OpenId回退是API现契约，UI员工守卫不等API限制；本轮不以安全改造提问收紧 | D-WB15；未授权时不触发定位或写记录 |

## 6. 本轮范围、排除项与后续更新方式

- 已定向纳入03领域主文、03a枚举/状态、全部04 route的第7节和其边界/待确认段，以及02/05证据边界；字段附录仅按差异需要，不重读数万行全文业务源。财务382映射细目归06a并在附录B收口（18份回填文389行含B029–035共享，25份财务文档均已冻结）；63个无同等输入按D-FIN09–23业务簇完整承接，不让“已还原读取”抵扣写能力缺口。
- `04-pages/workbench-visitplan.md` → `pages/Apply/VisitPlanApply/VisitPlanApply`、`04-pages/statistics-calendar.md` → `pages/Apply/quickapply/Calendar/Calendar` 均已纳入。**本轮遗漏的未成稿文件/route：无。**真实旧值链边界见V-14；原V-13资料冲突已收口，不能继续当产品未决。
- 已修复排除：公司新增/编辑各自必填、产品文本All、数坤文本All、客户/设备部品NameID库存跳转；另不复活设备Parts序列号“必填”、旧资质UploadTime丢时分秒、CRM/F-P旧多选、用户已决定保留的未开放页。
- 只有本文是本代理授权写入目标。初次检查06不存在，无原文件可备份；若后续更新，须先按根AGENTS备份本文件。临时解析脚本仅在.claude/tmp，交付前清理；未新增委派。本轮按总控分工接收作者定向事实及06a，不代改其它文档。
- 总控若收到新资料版本，应按D事实簇/Q独立问题/V边界补充并保留决策出处；当前报告不替后续终检、代码修复、数据库验证或用户产品决定。

### 6.1 本轮资料收口验收

- 19项非财务技术原Q已有作者事实矩阵，4项原准确、15项在9份04定向补句；7节结构、16route/112节保持。备份位于`backup/2026-11-30_010002_technical-fact-closure/files/`。只是资料闭合，不是业务修复或DB/真机验证。
- 财务25文最终回填382唯一三元组至18文389行，A303/B3/C73/D3与06a逐行一致；其余7份共享行对应另计文档行但不重复语义输入。25文SHA清单checksum=`e162176cbd02e3a503007d474787f7a0c4039cf5b684a551d1959981e2fd306f`，382三元组checksum=`1c78e46517897a7573438212840199a20ed3785ab816e197a0ac6e441cbe34e2`；这是作者静态核对，不是381/382或线上功能通过率。
- 06a最终SHA256=`1b87f7e117a73f0e8672c2ff5f80b6492100e8c6a6dd8bbcd7de45eeb6d8d83b`；B132付款申请动作可用与PaymentCo/Remarks缺字段同列，分类不变。Receipt开票备注旧未落库属于C2，不能报为丢失旧已保存能力。
- 本06最终交付以文件原始UTF-8字节SHA为准，由正式报告提供；发给总控/audit后不再写入。仅本文件与规定备份发生修改；临时脚本清理，未动业务源码/规则/Git/DB/环境，未启动server或DevTools。

## 附录 A · 定向采集覆盖与计数

本轮D **108**个独立事实簇、Q **30**个业务口径/验收目标、V **13**类真实验证边界。三类维度不同，不相加为缺陷总数；13为活跃V边界条数而非编号最大值（V-01–12、V-14）；D含确定缺口、源/平台差异、已批准暂停及当前契约脱节，**不是全部待修**。原V-13资料冲突已关闭；原D-FIN07是已纠正scope误述而撤销，编号不复用。

旧153问全覆盖处置：保留30、合并27、技术事实/资料收口20、先补证据22、仅未来可选/源一致17、已证差异说明37，合计153；原编号逐条见附录C。本轮未新增原编号以外Q，既有已批准停用不问恢复。

| 事实簇分组 | D数 | 范围说明 |
| --- | ---: | --- |
| 客户目录CRM | 21 | 对应§2子表，W1–W14仅D-DSP14细目；C1的63输入按业务簇计 |
| 派工 | 24 | 对应§2子表，W1–W14仅D-DSP14细目；C1的63输入按业务簇计 |
| 财务审批 | 24 | 对应§2子表，W1–W14仅D-DSP14细目；C1的63输入按业务簇计 |
| 部品价格 | 14 | 对应§2子表，W1–W14仅D-DSP14细目；C1的63输入按业务簇计 |
| 工作台HR辅助 | 18 | 对应§2子表，W1–W14仅D-DSP14细目；C1的63输入按业务簇计 |
| 跨页差异 | 7 | 对应§2子表，W1–W14仅D-DSP14细目；C1的63输入按业务簇计 |

覆盖：98个非Home route全部有04第7节及边界/待确认段纳入，对应69份route载体和5份公共/附录。两工作台稿已纳入，未成稿遗漏文件/route **0**。03/03a、02/05证据边界及06a完整映射均纳入；Home只取既有边界，不重新采样式。382输入分类为A303/B3/C73/D3，不再叫382未确认。

### 非Home全route纳入表

| 完整route | 本轮纳入文件 | 状态 |
| --- | --- | --- |
| `pages/Apply/DispatchApply/DispatchApply` | [dispatch-acceptance.md](04-pages/dispatch-acceptance.md) | 已纳入第7节及边界/待确认段 |
| `pages/Apply/NoServiceApply/NoServiceApply` | [dispatch-acceptance.md](04-pages/dispatch-acceptance.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/BlackboardPending/BlackboardPending` | [dispatch-blackboard.md](04-pages/dispatch-blackboard.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/BlackboardPending/Detail/Detail` | [dispatch-maintenance.md](04-pages/dispatch-maintenance.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | [dispatch-visit-plan.md](04-pages/dispatch-visit-plan.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/BlackboardPending/ReportDetail/ReportDetail` | [dispatch-report.md](04-pages/dispatch-report.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/OnlineSupportList/OnlineSupportList` | [dispatch-online.md](04-pages/dispatch-online.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/OnlineSupportList/Detail/Detail` | [dispatch-online.md](04-pages/dispatch-online.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/TravelList/TravelList` | [dispatch-realtime.md](04-pages/dispatch-realtime.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/NoArrivalDispatch/NoArrivalDispatch` | [dispatch-realtime.md](04-pages/dispatch-realtime.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/NoFinishDispatch/NoFinishDispatch` | [dispatch-realtime.md](04-pages/dispatch-realtime.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/DispatchDetail/DispatchDetail` | [dispatch-workflow.md](04-pages/dispatch-workflow.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/DispatchBrowse/DispatchBrowse` | [dispatch-query.md](04-pages/dispatch-query.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/MaintainBrowse/MaintainBrowse` | [dispatch-query.md](04-pages/dispatch-query.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/MaintainDetail/MaintainDetail` | [dispatch-maintenance.md](04-pages/dispatch-maintenance.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse` | [dispatch-online.md](04-pages/dispatch-online.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse` | [dispatch-score.md](04-pages/dispatch-score.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse` | [shukun-swo.md](04-pages/shukun-swo.md) | 已纳入第7节及边界/待确认段 |
| `pages/Apply/quickapply/Directories/Directories` | [directory-employees.md](04-pages/directory-employees.md) | 已纳入第7节及边界/待确认段 |
| `pages/Apply/quickapply/DirectoryProfile/DirectoryProfile` | [directory-employees.md](04-pages/directory-employees.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/CRMBrowse/CRMBrowse` | [crm-browse.md](04-pages/crm-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/CRMDetail/CRMDetail` | [crm-detail.md](04-pages/crm-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/VisitPlanBrowse/VisitPlanBrowse` | [crm-visit-plans.md](04-pages/crm-visit-plans.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/FunnelBrowse/FunnelBrowse` | [crm-funnel.md](04-pages/crm-funnel.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/FunnelDetail/FunnelDetail` | [crm-funnel.md](04-pages/crm-funnel.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/UserBrowse/UserBrowse` | [customer-browse.md](04-pages/customer-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/UserDetail/UserDetail` | [customer-detail.md](04-pages/customer-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/DeviceBrowse/DeviceBrowse` | [equipment-browse.md](04-pages/equipment-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/DeviceDetail/DeviceDetail` | [equipment-detail.md](04-pages/equipment-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/CompanyBrowse/CompanyBrowse` | [company-browse.md](04-pages/company-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/CompanyDetail/CompanyDetail` | [company-detail.md](04-pages/company-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/ProductBrowse/ProductBrowse` | [product-pages.md](04-pages/product-pages.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/WechatVerify/WechatVerify` | [directory-reserved.md](04-pages/directory-reserved.md) | 已纳入第7节及边界/待确认段 |
| `pages/Other/MessageBoard/MessageBoard` | [directory-reserved.md](04-pages/directory-reserved.md) | 已纳入第7节及边界/待确认段 |
| `pages/Apply/PartsApply/PartsApply` | [parts-apply.md](04-pages/parts-apply.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartsBrowse/PartsBrowse` | [parts-canon-price.md](04-pages/parts-canon-price.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartStockBrowse/PartStockBrowse` | [stock-browse.md](04-pages/stock-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse` | [stock-delivery.md](04-pages/stock-delivery.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse` | [parts-repair-browse.md](04-pages/parts-repair-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartsRepairDetail/PartsRepairDetail` | [parts-repair-detail.md](04-pages/parts-repair-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse` | [parts-doa-browse.md](04-pages/parts-doa-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/PartManagement/PartsDoaDetail/PartsDoaDetail` | [parts-doa-detail.md](04-pages/parts-doa-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/UIPriceBrowse/UIPriceBrowse` | [parts-price-ui.md](04-pages/parts-price-ui.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse` | [parts-price-philips.md](04-pages/parts-price-philips.md) | 已纳入第7节及边界/待确认段 |
| `pages/CRM/SimensPriceBrowse/SimensPriceBrowse` | [parts-price-simens.md](04-pages/parts-price-simens.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch` | [review-manager-dispatch.md](04-pages/review-manager-dispatch.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit` | [review-no-service-audit.md](04-pages/review-no-service-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit` | [review-no-charge-audit.md](04-pages/review-no-charge-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/ChargesAudit/ChargesAudit` | [review-charges-audit.md](04-pages/review-charges-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/VisitPlanAudit/VisitPlanAudit` | [review-visit-plan-audit.md](04-pages/review-visit-plan-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/PartsAudit/PartsAudit` | [review-parts-audit.md](04-pages/review-parts-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/ContractAudit/ContractAudit` | [review-contract-audit.md](04-pages/review-contract-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/PurchaseAudit/PurchaseAudit` | [review-purchase-audit.md](04-pages/review-purchase-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/PaymentAudit/PaymentAudit` | [review-payment-audit.md](04-pages/review-payment-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/ReviewConfirmation/LeaveAudit/LeaveAudit` | [review-leave-audit.md](04-pages/review-leave-audit.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ChargesBrowse/ChargesBrowse` | [finance-charges-browse.md](04-pages/finance-charges-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ChargesAdd/ChargesAdd` | [finance-charges-add.md](04-pages/finance-charges-add.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ChargesDetail/ChargesDetail` | [finance-charges-detail.md](04-pages/finance-charges-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply` | [finance-charges-receipt-apply.md](04-pages/finance-charges-receipt-apply.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse` | [finance-receipt-browse.md](04-pages/finance-receipt-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ReceiptDetail/ReceiptDetail` | [finance-receipt-detail.md](04-pages/finance-receipt-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/IncomeBrowse/IncomeBrowse` | [finance-income-browse.md](04-pages/finance-income-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ClaimBrowse/ClaimBrowse` | [finance-claim-browse.md](04-pages/finance-claim-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ContractBrowse/ContractBrowse` | [finance-contract-browse.md](04-pages/finance-contract-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/ContractDetail/ContractDetail` | [finance-contract-detail.md](04-pages/finance-contract-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse` | [finance-purchase-browse.md](04-pages/finance-purchase-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/PaymentBrowse/PaymentBrowse` | [finance-payment-browse.md](04-pages/finance-payment-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse` | [finance-invoice-browse.md](04-pages/finance-invoice-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/ReimburseBrowse/ReimburseBrowse` | [reimburse-reimburse-browse.md](04-pages/reimburse-reimburse-browse.md) | 已纳入第7节及边界/待确认段 |
| `pages/Dispatch/ReimburseDetail/ReimburseDetail` | [reimburse-reimburse-detail.md](04-pages/reimburse-reimburse-detail.md) | 已纳入第7节及边界/待确认段 |
| `pages/index/index` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/logs/logs` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/websocket/websocket` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/LivePusher/LivePusher` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/QrCode/QrCode` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/websocket_signalr/websocket_signalr` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/Login/EmployeeBind/EmployeeBind` | [identity-login-profile.md](04-pages/identity-login-profile.md) | 已纳入第7节及边界/待确认段 |
| `pages/Profile/PersonalInfo/PersonalInfo` | [identity-login-profile.md](04-pages/identity-login-profile.md) | 已纳入第7节及边界/待确认段 |
| `pages/Apply/VisitPlanApply/VisitPlanApply` | [workbench-visitplan.md](04-pages/workbench-visitplan.md) | 已纳入第7节及边界/待确认段 |
| `pages/Apply/quickapply/Calendar/Calendar` | [statistics-calendar.md](04-pages/statistics-calendar.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/MyLocation/MyLocation` | [workbench-location-quickaccess.md](04-pages/workbench-location-quickaccess.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/Announcement/List/List` | [workbench-announcements.md](04-pages/workbench-announcements.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/Announcement/Detail/Detail` | [workbench-announcements.md](04-pages/workbench-announcements.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/Announcement/Publish/Publish` | [workbench-announcements.md](04-pages/workbench-announcements.md) | 已纳入第7节及边界/待确认段 |
| `pages/Home/WeatherSky/WeatherSky` | [workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md) | 已纳入第7节及边界/待确认段 |
| `pages/QuickAccess/OfficeLocations/OfficeLocations` | [workbench-location-quickaccess.md](04-pages/workbench-location-quickaccess.md) | 已纳入第7节及边界/待确认段 |
| `pages/QuickAccess/HelpCenter/HelpCenter` | [workbench-location-quickaccess.md](04-pages/workbench-location-quickaccess.md) | 已纳入第7节及边界/待确认段 |
| `pages/HumanResources/LeaveBrowse/LeaveBrowse` | [hr-leave.md](04-pages/hr-leave.md) | 已纳入第7节及边界/待确认段 |
| `pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse` | [hr-leave.md](04-pages/hr-leave.md) | 已纳入第7节及边界/待确认段 |
| `pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse` | [hr-leave.md](04-pages/hr-leave.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/CANONXCBrowse/CANONXCBrowse` | [files-errorcodes.md](04-pages/files-errorcodes.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/ManualBrowse/ManualBrowse` | [files-library.md](04-pages/files-library.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/FSMBrowse/FSMBrowse` | [files-library.md](04-pages/files-library.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/ReportBrowse/ReportBrowse` | [files-library.md](04-pages/files-library.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/Mx16Browse/Mx16Browse` | [files-errorcodes.md](04-pages/files-errorcodes.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/AccessCTBrowse/AccessCTBrowse` | [files-errorcodes.md](04-pages/files-errorcodes.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/HologicErrorBrowse/HologicErrorBrowse` | [files-errorcodes.md](04-pages/files-errorcodes.md) | 已纳入第7节及边界/待确认段 |
| `pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse` | [files-library.md](04-pages/files-library.md) | 已纳入第7节及边界/待确认段 |

## 附录 B · 382条旧输入的正式语义收口

原表并非382项缺失。完整旧原键→业务语义→当前字段/动作→准确源证已保存在[06a逐输入映射](06a-legacy-field-action-map.md)（B001–B382，382/382），本账本不复制旧“未知”措辞，也不让下游再查业务源码才能理解。

| 四主类 | 子类及输入数 | 本06处置 |
| --- | --- | --- |
| A 303 | A1直接209、A2响应/隐藏22、A3实际转源单72 | 不再叫映射未知；A2不画可写输入，A3不承诺原页原样。A1动作对应不代表每个旧字段全等，例如SaveHTPayment的PaymentCo/Remarks缺口D-FIN25 |
| B 3 | 通用查询包装1、file输入token2 | 不另当领域动作/字段，承载附件对象已明确 |
| C 73 | C1当前无同等63；C2旧未生效4；C3平台替代3；C4已暂停3 | C1按15业务簇D-FIN09–23记，不当63缺陷；C3 Receipt人员输入见D-FIN24、Invoice定位属平台替代；C4合同主保存/重算和报销预借已批准暂停不重问 |
| D 3 | D1仅旧FP_ID/cbadult/chengben声明未找到供值或提交链 | 仅这三条留V-14，不要求用户猜旧代码事实 |

C2的四输入：旧合同ContractStatus checkbox的事件内SearchDRContact注释且handler不收状态；旧firstadultWorker/secondadultWorker选择器未被addContractAdult读取；旧kp_fp_memo前端加[开票]并传，但PC ReceiptKPSave SQL不写fp_memo。最后一项不是丢了旧已保存开票备注，也不能泛配快递/签收备注。详[06a B142/B168/B169/B297](06a-legacy-field-action-map.md)及`P/FinanceReceiptDetail.html:2520-2527`、`H/HandlerF.ashx:799-837`。

三条D1的具体边界：

| 06a输入 | 旧位置与已知语义 | 未取得的证据 |
| --- | --- | --- |
| B217 FP_ID | `P/FinanceReceiptDetail.html:321` 源合同F/P栏，非发票父ID；源合同有FPID响应不等此控件已供值 | 缺控件赋值响应或读值提交动作，不能从邻标签编造 |
| B285 cbadult | `P/FinanceReceiptDetail.html:574` 成本核定只读checkbox声明 | 缺赋值/读值链，不承诺旧已显示或保存成本审核 |
| B286 chengben | `P/FinanceReceiptDetail.html:575` 成本文本输入声明 | 缺赋值/读值链，不承诺旧有效可提交成本 |

原382输入五组分布为派工0/目录CRM0/部品价格0/财务审批382/工作台0，字段306/动作76。按首承载文档去重：ContractDetail123、ReceiptDetail132、ReimburseDetail84、ChargesAdd7、ChargesDetail4、ContractBrowse4、InvoiceBrowse8、ReceiptBrowse3、ClaimBrowse2、IncomeBrowse2、PaymentBrowse1、PurchaseBrowse1、ReimburseBrowse1、ChargesAudit1、LeaveAudit1、ManagerDispatch6、NoServiceAudit2；ChargesBrowse与ChargesAdd同旧来源行不双计。

原06冻结输入SHA256为`425533fdaa8c6e11248f47636713347a97b0065db04a377fee31b653d81d1672`，旧行542–923已由06a保存。修订后06行号不再是原输入行，追踪使用B编号＋类型/原键/完整旧source:line，不依赖现04物理行永远不变。06a最终577行/180930字节，SHA256=`1b87f7e117a73f0e8672c2ff5f80b6492100e8c6a6dd8bbcd7de45eeb6d8d83b`；只读语义表不等生产验证。

## 附录 C · 原153问的全覆盖处置对照

保留原编号用于追踪，不把移出题继续计为Q；“现码事实”不等已修复，“未来变更”不等本轮待批，“先补证据”不要求用户猜未知结构。表中所指D/V/说明均在本账本自包含解释。

| 原Q编号 | 原题（冻结快照） | 本轮处置 | 现在归属/确认边界 |
| --- | --- | --- | --- |
| `Q-DIR01` | 客户新建是否需要保留“地址/电话/坐标”提取入口？ | 移出Q：已证差异/能力说明 | D-DIR01 |
| `Q-DIR02` | 客户经纬度是否继续按旧区县±1度容差给偏差提示？ | 移出Q：已证差异/能力说明 | D-DIR02 |
| `Q-DIR03` | 客户非“其它”资质是否必须双有效期？ | 保留：业务口径/验收目标 | Q-DIR03（§3收敛题） |
| `Q-DIR04` | 公司名称含“许可证”的资质是否必须双有效期？ | 合并：不另计问题 | Q-DIR03 |
| `Q-DIR05` | 客户天勤编码是否要求有效唯一性检查？ | 保留：业务口径/验收目标 | Q-DIR05（§3收敛题） |
| `Q-DIR06` | 公司新建是否允许旧省市级编码fallback？ | 保留：业务口径/验收目标 | Q-DIR06（§3收敛题） |
| `Q-DIR07` | 公司评价是否保留Price价格评分这一项？ | 移出Q：已证差异/能力说明 | D-DIR07 / V-02 |
| `Q-DIR08` | 产品是否需要承接旧“生产厂家信息”六字段表面？ | 移出Q：先补外部或既有决定证据 | V-05 / D-DIR08 |
| `Q-DIR09` | CRM型号是否需要独立自由文字条件？ | 移出Q：已证差异/能力说明 | D-DIR09 |
| `Q-DIR10` | F/P型号是否需要自由文字输入？ | 移出Q：已证差异/能力说明 | D-DIR09 |
| `Q-DIR11` | F/P默认列表是否保留当前全scope分页？ | 保留：业务口径/验收目标 | Q-DIR11（§3收敛题） |
| `Q-DIR12` | 员工通讯录是否恢复六类旧敏感字段检索？ | 保留：业务口径/验收目标 | Q-DIR12（§3收敛题） |
| `Q-DIR13` | 员工列表是否保留NULL状态员工？ | 移出Q：先补外部或既有决定证据 | V-02 / D-DIR13 |
| `Q-DIR14` | 员工详情“区域”应表达area还是旧department？ | 移出Q：已证差异/能力说明 | D-DIR14 |
| `Q-DIR15` | 员工工作电话应优先phone还是携带电话？ | 移出Q：已证差异/能力说明 | D-DIR14 |
| `Q-DIR16` | 是否保留跨员工头像修改能力？ | 保留：业务口径/验收目标 | Q-DIR16（§3收敛题） |
| `Q-DIR17` | 公司SCRegion的正式业务含义是否为我司对接人？ | 移出Q：技术事实/资料已收口 | D-DIR16 |
| `Q-DIR18` | 公司列表是否需要经纬度字段？ | 移出Q：仅未来可选变更/源一致 | D-DIR17；无本轮自动恢复/收紧授权 |
| `Q-DIR19` | 设备配置部品单位是否恢复字典选择？ | 移出Q：已证差异/能力说明 | D-DIR18 |
| `Q-DIR20` | 设备费用/发票集合是否需要金额合计？ | 移出Q：已证差异/能力说明 | D-DIR18 |
| `Q-DIR21` | 供应商首营入口是否接受从旧列表合并到详情？ | 移出Q：已证差异/能力说明 | D-DIR19 |
| `Q-DIR22` | WarrantyEndDate是否暂称“原系统保修日期”？ | 移出Q：先补外部或既有决定证据 | V-02 / V-03 / D-DIR20 |
| `Q-DIR23` | 通用客户年收入标签是否采用CRM的千万元口径？ | 移出Q：已证差异/能力说明 | D-DIR20 / V-03 |
| `Q-DIR24` | F/P筛选是否增加当前已可保存的“延迟”？ | 保留：业务口径/验收目标 | Q-DIR24（§3收敛题） |
| `Q-DIR25` | 计划筛选是否增加当前已可保存的“未来”？ | 合并：不另计问题 | Q-DIR24 |
| `Q-DIR26` | CRM长期目标是否允许仅改状态而不改目标文本？ | 移出Q：仅未来可选变更/源一致 | §5.1 CRM目标现状；无本轮自动恢复/收紧授权 |
| `Q-DSP01` | 维修受理厂家字段隐藏后是否清除旧草稿？ | 移出Q：已证差异/能力说明 | §5.3/TC06 |
| `Q-DSP02` | 培训地址是否应成为真实保存字段？ | 保留：业务口径/验收目标 | Q-DSP02（§3收敛题） |
| `Q-DSP03` | 非维修本人未关单>10是否必须由保存端强制阻断？ | 移出Q：技术事实/资料已收口 | §5.3/TC02 |
| `Q-DSP04` | 非TQD小黑板已派记录是否允许再次生成派工？ | 保留：业务口径/验收目标 | Q-DSP04（§3收敛题） |
| `Q-DSP05` | 小黑板Edit保存是否需要旧确认步骤？ | 移出Q：已证差异/能力说明 | D-DSP02 |
| `Q-DSP06` | 小黑板是否保留旧>100提醒？ | 移出Q：已证差异/能力说明 | D-DSP02 |
| `Q-DSP07` | 点检历史工程师不在候选时是否显示原人？ | 移出Q：技术事实/资料已收口 | D-DSP04 |
| `Q-DSP08` | Home点检履历徽标应计原总数还是筛后数？ | 移出Q：已证差异/能力说明 | D-DSP04 |
| `Q-DSP09` | 点检派工是否需要回显历史memo？ | 移出Q：技术事实/资料已收口 | D-DSP05 |
| `Q-DSP10` | 非正常合同点检派工理由是否改为强制必填？ | 移出Q：仅未来可选变更/源一致 | §5.3/TC03；无本轮自动恢复/收紧授权 |
| `Q-DSP11` | 在线详情备注是否应保存？ | 移出Q：技术事实/资料已收口 | D-DSP06 |
| `Q-DSP12` | 在线详情厂家分类应展示哪个业务字段？ | 移出Q：技术事实/资料已收口 | D-DSP06 / V-02 / V-03 |
| `Q-DSP13` | 在线已派工案件是否禁止API再次修改受理内容？ | 移出Q：仅未来可选变更/源一致 | D-DSP07；无本轮自动恢复/收紧授权 |
| `Q-DSP14` | 在线查询“新增”是否映射现有维修受理页？ | 移出Q：先补外部或既有决定证据 | V-05 / D-DSP07 |
| `Q-DSP15` | 点检人员选择是否需要部门/账号区分重名？ | 移出Q：技术事实/资料已收口 | D-DSP08 |
| `Q-DSP16` | 独立报告是否保留未重选小类时的原标准工时？ | 移出Q：技术事实/资料已收口 | D-DSP09 |
| `Q-DSP17` | 报告换大类后是否允许原小类自由文本继续提交？ | 移出Q：仅未来可选变更/源一致 | D-DSP09；无本轮自动恢复/收紧授权 |
| `Q-DSP18` | 独立报告是否增加维修类正文长度校验？ | 移出Q：仅未来可选变更/源一致 | §5.3/TC04；无本轮自动恢复/收紧授权 |
| `Q-DSP19` | 本轮是否承接PC完整评分能力？ | 保留：业务口径/验收目标 | Q-DSP19（§3收敛题） |
| `Q-DSP20` | 评分资格是否沿用PC的IndexOf>0边界？ | 移出Q：已证差异/能力说明 | D-DSP11 |
| `Q-DSP21` | 工程师返回表单日期应表达发货日还是实时接收日？ | 保留：业务口径/验收目标 | Q-DSP21（§3收敛题） |
| `Q-DSP22` | 普通工单流程写API是否要求本人且未关闭？ | 移出Q：先补外部或既有决定证据 | V-04 / D-DSP13 |
| `Q-DSP23` | 技术关单是否要求派工本人？ | 移出Q：仅未来可选变更/源一致 | D-DSP13；无本轮自动恢复/收紧授权 |
| `Q-DSP24` | PC改派能力W1是否需要承接？ | 保留：业务口径/验收目标 | Q-DSP24（§3收敛题） |
| `Q-DSP25` | PC经理强关能力W2是否需要承接？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP26` | 工单本单部品申请入口W3是否需要承接？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP27` | 电子服务确认书W4是否需要承接？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP28` | 总结/汇报是否保留PC两种去向W5？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP29` | 本工单是否承接报修信息W6？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP30` | 本工单是否需要完整派工摘要及工作内容回看W7？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP31` | 本工单是否承接人工交通维护W8？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP32` | 本工单是否承接报告节点附件删除W9？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP33` | 本工单是否承接曝光历史编辑W10？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP34` | 本工单是否承接设备费用履历入口W11？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP35` | 本工单是否承接设备发票履历入口W12？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP36` | 本工单是否承接跨工单球管计数W13？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP37` | 本工单是否承接区域/财务收费确认W14？ | 合并：不另计问题 | Q-DSP24 |
| `Q-DSP38` | 数坤重复SWO是否恢复旧警告？ | 移出Q：已证差异/能力说明 | D-DSP15 |
| `Q-DSP39` | 数坤是否保留历史姓名电话候选联动？ | 移出Q：已证差异/能力说明 | D-DSP16 |
| `Q-DSP40` | 数坤正式出差人是否恢复在职分组选择？ | 移出Q：已证差异/能力说明 | D-DSP16 |
| `Q-DSP41` | 数坤无改动保存是否继续出站？ | 移出Q：已证差异/能力说明 | D-DSP17 |
| `Q-DSP42` | 数坤基础保存成功是否关闭详情？ | 移出Q：已证差异/能力说明 | D-DSP17 |
| `Q-DSP43` | 数坤是否恢复旧>100提醒？ | 移出Q：已证差异/能力说明 | D-DSP17 |
| `Q-DSP44` | 数坤日志是否要求保留Action/Items及完整历史范围？ | 移出Q：已证差异/能力说明 | D-DSP18 |
| `Q-DSP45` | 数坤正式派工后是否允许再次接/拒？ | 保留：业务口径/验收目标 | Q-DSP45（§3收敛题） |
| `Q-DSP46` | 计划详情保存后是否要求入口列表立即失效重查？ | 移出Q：技术事实/资料已收口 | D-DSP20 |
| `Q-DSP47` | 未完成卡片“出发日期”是否应显示排序所用出发日期？ | 移出Q：技术事实/资料已收口 | D-DSP24 / V-02 |
| `Q-DSP48` | 未完成设备型号是否保留当前ApparatusModel优先？ | 移出Q：先补外部或既有决定证据 | V-02 / D-DSP24 |
| `Q-PART01` | 库房物流/返库/消账是否保留当前全正式试用员工授权？ | 保留：业务口径/验收目标 | Q-PART01（§3收敛题） |
| `Q-PART02` | 返库候选是否允许未返回或标“不返”的件？ | 保留：业务口径/验收目标 | Q-PART02（§3收敛题） |
| `Q-PART03` | 工程师使用确认是否恢复“售租”新选？ | 保留：业务口径/验收目标 | Q-PART03（§3收敛题） |
| `Q-PART04` | 库房消账是否恢复售租及租赁后续？ | 移出Q：已证差异/能力说明 | D-PART03 |
| `Q-PART05` | 消账备注是否覆盖库存memos？ | 保留：业务口径/验收目标 | Q-PART05（§3收敛题） |
| `Q-PART06` | 是否承接Deliver/Resign/Writeoff三种库房附件？ | 移出Q：已证差异/能力说明 | D-PART05 |
| `Q-PART07` | 出库单是否需要发起签收/使用/返回的上下文入口？ | 移出Q：已证差异/能力说明 | D-PART06 |
| `Q-PART08` | 使用确认是否承接DOA深链？ | 移出Q：先补外部或既有决定证据 | V-05 / D-PART07 |
| `Q-PART09` | 使用确认是否承接返修深链？ | 移出Q：已证差异/能力说明 | D-PART07 |
| `Q-PART10` | 是否承接旧金额财务核销？ | 移出Q：已证差异/能力说明 | D-PART08 |
| `Q-PART11` | 六流转筛选是否需要表达旧Y/N同时勾选？ | 移出Q：已证差异/能力说明 | D-PART09 |
| `Q-PART12` | 库存筛选Owner是否标为“来源”？ | 移出Q：技术事实/资料已收口 | D-PART10 |
| `Q-PART13` | 是否开放盘点结果保存？ | 移出Q：仅未来可选变更/源一致 | D-PART10 / V-05；无本轮自动恢复/收紧授权 |
| `Q-PART14` | 删除库存主图关联后是否应清Picture引用？ | 移出Q：仅未来可选变更/源一致 | §5.3/TC05；无本轮自动恢复/收紧授权 |
| `Q-PART15` | 部品申请是否继续允许smallint零/负数量？ | 保留：业务口径/验收目标 | Q-PART15（§3收敛题） |
| `Q-PART16` | 空审核配置是否仍允许保存申请？ | 移出Q：已证差异/能力说明 | §5.3/TC07 |
| `Q-PART17` | 带附件上传人姓名超过5字时应如何处理？ | 移出Q：已证差异/能力说明 | §5.3/TC08 |
| `Q-PART18` | DOA组合标签是否允许首次填报告？ | 移出Q：先补外部或既有决定证据 | V-02 / V-03 / D-PART11 |
| `Q-PART19` | DOA承担方案按旧标签还是实际列命名？ | 保留：业务口径/验收目标 | Q-PART19（§3收敛题） |
| `Q-PART20` | DOA确认人是否必须认证身份？ | 移出Q：先补外部或既有决定证据 | V-04 / V-05 |
| `Q-PART21` | DOA的docx导出是否接受替代原页打印？ | 合并：不另计问题 | Q-X20 |
| `Q-PART22` | 维修过程是否允许重复或并发最后覆盖？ | 移出Q：仅未来可选变更/源一致 | V-10；无本轮自动恢复/收紧授权 |
| `Q-PART23` | 联影2022候选是否保留ID>0限制？ | 移出Q：先补外部或既有决定证据 | V-03 / D-PART13 |
| `Q-PART24` | 联影2024是否展示Year非2/3的全部行？ | 移出Q：先补外部或既有决定证据 | V-03 / D-PART13 |
| `Q-PART25` | Philips切分类是否需要保留独立结果？ | 移出Q：已证差异/能力说明 | D-PART14 |
| `Q-PART26` | SIMENS切分类是否需要保留独立结果？ | 移出Q：已证差异/能力说明 | D-PART14 |
| `Q-PART27` | 价格资料是否对所有获准员工可见？ | 移出Q：先补外部或既有决定证据 | V-04 |
| `Q-PART28` | 库存写入是否需要跨超时重试持久幂等？ | 移出Q：仅未来可选变更/源一致 | V-10；无本轮自动恢复/收紧授权 |
| `Q-WB01` | 工作计划customerId/generalTarget是否只是只读上下文？ | 移出Q：技术事实/资料已收口 | D-WB01 |
| `Q-WB02` | 工作计划是否要求保存端原子执行同日/进行中限制？ | 移出Q：技术事实/资料已收口 | D-WB02 / V-02 / V-10 |
| `Q-WB03` | 工作计划保存是否继续固定退2层？ | 移出Q：先补外部或既有决定证据 | V-06 / D-WB03 |
| `Q-WB04` | 日历非旅行半日分界应取12点还是13点？ | 移出Q：技术事实/资料已收口 | D-WB05 |
| `Q-WB05` | 日历修改状态是否同时修改Dates/AMorPM？ | 移出Q：技术事实/资料已收口 | D-WB05 |
| `Q-WB06` | 病假是否允许日历一次录入多日？ | 移出Q：仅未来可选变更/源一致 | D-WB05；无本轮自动恢复/收紧授权 |
| `Q-WB07` | 日历统计是否保持当前8类合计排除病假/其它？ | 移出Q：技术事实/资料已收口 | D-WB07 |
| `Q-WB08` | 日历旅行合并及待命/培训补全是否保留？ | 移出Q：技术事实/资料已收口 | D-WB07 |
| `Q-WB09` | 日历新全天/含端点窗口是否保留？ | 移出Q：先补外部或既有决定证据 | V-02 / D-WB04 |
| `Q-WB10` | 日历定位改myLocationTable是否可接受？ | 移出Q：先补外部或既有决定证据 | V-09 / D-WB06 |
| `Q-WB11` | 休假余额年度是否保留YEAR(starDate)？ | 移出Q：先补外部或既有决定证据 | V-02 / D-WB08 |
| `Q-WB12` | 休假申请是否保留非本人代改/提前结束？ | 移出Q：仅未来可选变更/源一致 | D-WB12；无本轮自动恢复/收紧授权 |
| `Q-WB13` | 休假提前结束是否同步调整日历？ | 移出Q：仅未来可选变更/源一致 | D-WB10；无本轮自动恢复/收紧授权 |
| `Q-WB14` | 休假末日是否按全天算休假中？ | 保留：业务口径/验收目标 | Q-WB14（§3收敛题） |
| `Q-WB15` | 换休编辑允许改变哪些日期/天数键？ | 移出Q：技术事实/资料已收口 | D-WB11 |
| `Q-WB16` | HR三页是否保留全All无条件查询？ | 移出Q：已证差异/能力说明 | D-WB09 |
| `Q-WB17` | 换休NULL状态是否纳入未撤销列表？ | 移出Q：先补外部或既有决定证据 | V-02 / D-WB09 |
| `Q-WB18` | 病假条是否为提交硬条件？ | 移出Q：仅未来可选变更/源一致 | D-WB12；无本轮自动恢复/收紧授权 |
| `Q-WB19` | 休假天数是否严格0.5粒度？ | 移出Q：技术事实/资料已收口 | D-WB12 / V-02 |
| `Q-WB20` | 公告是否允许管理查看他人收件箱？ | 移出Q：先补外部或既有决定证据 | V-02 / V-05 / D-WB13 |
| `Q-WB21` | 公告已发布但附件失败是否可接受？ | 保留：业务口径/验收目标 | Q-WB21（§3收敛题） |
| `Q-WB22` | MyLocation是否接受一条后补地址替代旧两次insert？ | 移出Q：已证差异/能力说明 | D-WB15 |
| `Q-WB23` | SaveLocation API是否必须绑定员工？ | 移出Q：仅未来可选变更/源一致 | D-WB15；无本轮自动恢复/收紧授权 |
| `Q-WB24` | 生产入口是否保留当前SDK示例能力？ | 移出Q：已证差异/能力说明 | §5.1 辅助页性质 |
| `Q-FIN01` | 合同状态是否保持列表终止/详情未执行分处口径？ | 保留：业务口径/验收目标 | Q-FIN01（§3收敛题） |
| `Q-FIN02` | 开票申请电子票应使用什么旧系统存储编码？ | 保留：业务口径/验收目标 | Q-FIN02（§3收敛题） |
| `Q-FIN03` | 数电发票未选票种是否保留select→se技术行为？ | 移出Q：仅未来可选变更/源一致 | §5.1 Invoice现状；无本轮自动恢复/收紧授权 |
| `Q-FIN04` | 报销YR中文是否改为“已报销”而保留原码？ | 移出Q：技术事实/资料已收口 | D-FIN06 |
| `Q-FIN05` | 到款/认领是否需要“其他/未知”单独组？ | 移出Q：先补外部或既有决定证据 | V-03 |
| `Q-X01` | CRM是否保留关键词与结构AND？ | 保留：业务口径/验收目标 | Q-X01（§3收敛题） |
| `Q-X02` | 派工查询是否保留关键词与结构AND？ | 移出Q：先补外部或既有决定证据 | V-12 / Q-X01 |
| `Q-X03` | 在线查询是否保留关键词与结构AND？ | 合并：不另计问题 | Q-X01 |
| `Q-X04` | 小黑板是否保留组合AND且始终区域约束？ | 合并：不另计问题 | Q-X01 |
| `Q-X05` | 维修报告资料库是否保留组合AND？ | 合并：不另计问题 | Q-X01 |
| `Q-X06` | 联影2022是否保留新AND组合搜索？ | 合并：不另计问题 | Q-X01 |
| `Q-X07` | CRM更新日期是否接受新含全天边界？ | 保留：业务口径/验收目标 | Q-X07（§3收敛题） |
| `Q-X08` | CRM计划四日期是否接受独立含全天边界？ | 合并：不另计问题 | Q-X07 |
| `Q-X09` | F/P预计月是否接受整月范围而非仅月初？ | 移出Q：先补外部或既有决定证据 | V-02 / D-X02 |
| `Q-X10` | 派工/点检/在线查询是否保留既定闭日口径？ | 移出Q：先补外部或既有决定证据 | V-12 / D-X02 |
| `Q-X11` | 公司文献结束日是否包含整日？ | 合并：不另计问题 | Q-X07 |
| `Q-X12` | CRM/F-P的100条阈值是否仅提醒并允许分页？ | 保留：业务口径/验收目标 | Q-X12（§3收敛题） |
| `Q-X13` | 三价格页是否允许≥100结果分页？ | 合并：不另计问题 | Q-X12 |
| `Q-X14` | FSM是否接受全表默认及>100软提示？ | 合并：不另计问题 | Q-DIR11 / Q-X12 |
| `Q-X15` | 报告资料库是否接受全表默认分页？ | 合并：不另计问题 | Q-DIR11 |
| `Q-X16` | CRM/F-P/新计划是否接受当前文本空白处理？ | 移出Q：已证差异/能力说明 | D-X04 |
| `Q-X17` | 报告资料库是否必须保留内嵌图片/可点链接？ | 保留：业务口径/验收目标 | Q-X17（§3收敛题） |
| `Q-X18` | 独立报告与计划医院资料是否接受纯文本编辑替代？ | 合并：不另计问题 | Q-X17 |
| `Q-X19` | 即时关联附件的流程是否接受取消后已入库？ | 合并：不另计问题 | Q-WB21 |
| `Q-X20` | 基础目录是否需要替代旧排序/全量导出？ | 保留：业务口径/验收目标 | Q-X20（§3收敛题） |
| `Q-X21` | 当前14天无活动会话是否保留？ | 保留：业务口径/验收目标 | Q-X21（§3收敛题） |
| `Q-X22` | “退出”是否只清客户端身份？ | 保留：业务口径/验收目标 | Q-X22（§3收敛题） |
