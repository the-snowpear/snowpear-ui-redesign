# 数坤SWO派单资料包

基线：2026-11-29 当前未提交修改后的 `DispatchShuKunService.cs`、`ShuKunSWOBrowse.js`；没有读取旧 design-previews，没有改业务代码，没有运行服务或数据库。业务显示称“数坤”，任务分组称“束坤”仅为分工名称。

## 数坤派单 — `pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse`

### 1. 页面定位与用户目标

员工查看数坤厂家工单、登记/修改基础信息、接单/拒单，合资格者把已接单记录生成真实派工。核心信息为用户、SWO、到场日期、场地工程师、工单状态及处理结果，**工单状态与处理结果是两套独立字段**。查询全国不代表人人可派工。

`DispatchController.BuildShuKunScope` 明确 `HasGlobalSearch=true`，与旧页生效的空 `strAuthority` 对齐。派工必须 `Dispose='Accept'` 且 Authority 包含大小写敏感子串 `M`，或当前员工姓名精确等于预派工程师 `TQWorker`；列表、详情的 `canDispatch` 和提交锁内重新鉴权均用此条件。基础登记与接/拒单没有额外角色限制，只有员工 session。

### 2. 入口与出口

- Home→派工管理→“数坤派单”，无 route 参数；本页新增、编辑、派工、配置、日志均为内部抽屉，不另注册详情route。
- 返回优先关闭详情，再关闭筛选，再 navigateBack；单页栈 reLaunch Home。
- 写成功列表按 `_appliedQuery` 原查询重载第一页；接/拒单与正式派工关闭抽屉；基础保存保持抽屉并合并新 id/refNo。没有显式回刷详情 cache 的调用（详情走 pageCache.load）。
- 全部 JSON API 为 POST，附 sessionId；API前缀 `/api/Dispatch/`。页面 requestApi 检查HTTP、auth failure、身份上下文，解包 `data`；后端常返回 `message` 而非 msg，包装同时兼容。跨身份响应丢弃不落旧数据。

### 3. 信息模块与字段全量表

表内“主”=核心，“次”=辅助，“隐”=仅标识/契约。默认字符串 trim，展示空值 `-`，组合字段过滤空段后以中文逗号拼接；长备注为text/textarea，前端没有主动substring省略，但后端列表/详情/日志所有BuildTrimmedTextExpression均CAST NVARCHAR(500)，超过500字符会在响应层截断，不能称端到端不限长（未采集CSS截断）。

|业务名|准确前端/API键|类型/格式/单位|层级、编辑/必填|来源/空值/条件|
|---|---|---|---|---|
|记录ID|`form.id` / `id`|string化主键|隐、只读|ShuKunSWOView.id；新增后 identity 或字符GUID；详情优先按ID取|
|正式派工号|`form.refNo` / `refNo`|string|主、只读|卡片 refLabel 优先 refNo，再 SWO；保存生成 TQS-五位|
|内部客户ID|`form.customerId`|string|隐、选择、新增必选|SearchShuKunCustomers 返回；编辑锁关联，不可换客户|
|内部客户名称|`form.tqCustomerName`|string|主、选择/编辑只读|新增选客户；旧内部客户名与厂家客户名不可混用|
|设备ID|`form.sApparatusId`|string|主、新增必选，编辑只读|客户编号前缀、StatusInUse=使用中、ApparatusModel含数坤；不按厂商放宽|
|设备型号|`form.apparatusModel`|string|次、只读|设备下拉显示“ID / 型号”，编辑只读型号或ID|
|数坤用户|`form.customerName` / `customerName`|string|主、必填、可编辑|ShuKunSWOtable.CustomerName；不要与TQ客户字段换位|
|数坤大区|`form.area` / `area`|string|次、可编辑|原工单Area；列表位置第一段|
|客户区域|`form.tqArea`|string|次、只读|视图TQArea；**高级筛选area匹配此列而非数坤Area**|
|客户省份|`form.region`|string|次、只读|视图Region，筛选region匹配此列|
|数坤区域|`form.skRegion` → 保存 `region`|string|次、可编辑|视图SKRegion；SaveSKSWO兼容DTO的region实际写工单表Region，不能写客户省份|
|城市|`form.city`|string|次、列表位置显示/表单无控件|视图City；筛选额外支持城市|
|SWO编号|`form.swo` / `swo`|string|主、必填、可编辑|列表“工单”与类别合并；允许字面All，不当作空值|
|工单类别|`form.type` / `type`|string|主、必填、自由输入|筛选取视图Type distinct；不是固定生命周期枚举|
|创建人|`form.creator` / `creator`|string、最长10字符|次、可编辑、选填|业务原单创建人，可为空；服务端独立于Recoder审计|
|创建时间|`form.createTimeText` → `createTime`|yyyy-MM-dd HH:mm:ss，输入最多23字符|主、前端必填|原单CreateTime，保留时分秒；服务端允许空，但非空必须有效SQL datetime范围|
|工单状态|`form.status` / `status`|Normal/Delay/Cancel|主、可编辑、默认Normal|标签正常/延迟/取消，其他非空显示未知，空列表显示未知|
|处理结果|`form.dispose`、`statusForm.dispose` / `dispose`|Accept/RefNo/Refuse/空|主、条件编辑|标签接单/派工/拒绝；非空未知=未定，空=未定；单独接拒动作不能靠基础保存覆盖|
|到场日期|`form.planDate` / `planDate`|yyyy-MM-dd|主、可编辑、选填|详情计划日期取前10位；默认列表按PlanDate日差[-4,+7]|
|场地工程师|`form.worker` / `worker`|string|主、自由输入、选填|厂家场地人，与预派/正式出差人独立；列表与日期电话拼接|
|联系方式|`form.mobile` / `mobile`|string|主、自由输入、选填|不做号码格式校验，无拨打按钮|
|备注|`form.memo` / `memo`|string、多行|次、可编辑、选填|有memo才显示列表备注行；textarea未显式maxlength，平台默认边界未运行验证|
|接单工程师/预派人|`statusForm.acceptWorker` → `engineer`；详情`tqWorker`|string姓名|主、Accept必填|服务端HR查该姓名取得login，找不到拒绝；不回写场地人电话|
|拒绝原因|`statusForm.refuseType`|string enum|主、Refuse必填|距离太远、时间不符合、工单重复指派、人员指派错误、OPS系统已经完成工单；先有请选择空项|
|详细拒绝原因|`statusForm.refuseDetail`|string多行|主、Refuse必填|切Accept清；服务端互斥字段置NULL|
|出差工程师|`dispatchForm.dispatchWorker`|string姓名|主、正式派工必填|打开派工预填TQWorker，否则Worker；服务端HR.name精确查login，非员工拒绝|
|出发日期|`dispatchForm.dispatchDate`|yyyy-MM-dd|主、必填|每次开派工为空，不把PlanDate冒充正式出发日期|
|建议工时|`dispatchForm.dispatchHours`|decimal小时，>0|主、必填|input digit；前端只非空，服务端生成链校验decimal且>0，无上限/整数要求|
|注意事项|`dispatchForm.dispatchMemo`|string多行|次、选填|只给正式派工，不覆盖基础备注，缺失列时service别名回退需部署schema确认|
|可派工资格|返回 `canDispatch`|bool|隐、只读|Accept且M或本人；必须布尔true，不用文本truthy|
|审计录入人|返回 `recoder`|string|隐、前端未展示|服务端保存身份，不从creator取|
|审计录入时间|返回 `recodeDate`|datetime string|隐、前端未展示|只在新增审计写入，不等于业务CreateTime|
|日志内容|`logList[].content`|string|次、日志Tab只读|GetShuKunSystemLogs；空=-|
|日志操作者|`recorder` → `metaText`第一段|string|次、只读|与时间以“ · ”拼接|
|日志时间|`recordTimeText` → `metaText`第二段|datetime string|次、只读|日志接口top50，空段去除|
|日志类型/关联号|返回 `type,refNo`|string|隐、未显示|前端只取content/recorder/time；API字段没有单独标题控件|

唯一字段按键计 **37**（日志type/refNo按两个键，显示引用正式refNo不重复；用户查询词另属筛选/选择输入），列表可见源字段 **16**：customerName/refNo/area/region/city/swo/type/creator/createTimeText/planDateText/worker/mobile/status/dispose/tqWorker/memo。业务表字段与合成显示键已展开，不能仅用合成文本代替。

### 4. 筛选搜索排序与Tab

- 初始 mode=default，`DATEDIFF(day,GETDATE(),PlanDate) BETWEEN -4 AND 7`，客户名非空，按CreateTime DESC、RefNo DESC；每页20，后端最大50，COUNT+OFFSET同条件，触底追加与下拉刷新原查询快照。
- keyword模式**只关键词**；为空提示“请输入关键字”。OR匹配15列：TQArea、RefNo、Area、Region、SWO、Type、CustomerName、Memo、Status、Dispose、TQCustomerName、Worker、TQWorker、RefuseType、RefuseDetail；`NVARCHAR(MAX)`包含，不截长备注。
- filter模式**只结构条件**，13个输入=关键字之外12条件：area(TQArea)、region、city、type、status、dispose、customerName(厂家/内部客户OR)、swo、createTimeFrom/To、planDateFrom/To。前6 selector空/All不限制，customerName/swo为真实文本，字面All仍搜索。
- 高级日期使用日期粒度严格 `>起日`、`<止日`，两端整日排除；默认到场窗口独立，不套高级边界；无前端起止倒置校验。无排序切换控件。
- 筛选area/region/city/type只进页调一次GetShuKunSearchOptions；前端切area**没有**请求联动，虽然后端 options DTO 支持完整联动。后端返回 creatorOptions/workerOptions/statusOptions/disposeOptions，前端只消费前4个数组，status/dispose使用固定枚举。
- 已有记录详情Tab：工单信息 info、配置信息 config、系统日志 logs。新增/正式派工不显示Tab。配置只占位“配置/附件功能暂未开放”。日志切到logs才按 `{shuKunId,id对应值,refNo,top:50}` 读取，实际键为shuKunId。
- 新增客户查询 `{keyword,top:100}`，匹配客户ID/名称、名称升序；空不请求。换客户/重搜立即清设备关联并用序列丢弃晚回；设备最多100，无更多入口。

### 5. 交互操作清单

1. **默认查询**：清keyword，mode=default，关筛选，保留其他筛选草稿但不应用，重载第一页。
2. **关键词搜索**：键盘搜索runKeywordSearch，非空才请求；界面无独立“关键字搜索”按钮（虽有TEXTS键）。
3. **条件查询**：构造12筛选，关抽屉后查询；关键词不参加。
4. **打开/关闭筛选**：遮罩/关闭/下拉/系统返回；关闭不回滚未提交筛选草稿；customerName和swo有逐项清除。
5. **新增工单**：空白form，Normal，必须客户设备、数坤用户、SWO、类别、创建时间；creator可留空。不预填当前创建时间。
6. **查询/选择客户**：查询中禁客户picker，结果“名称(ID)”；未命中toast；选择客户即清设备并请求在用数坤设备。
7. **选择设备**：加载中或未选客户禁用；保存期间禁选；填ID/型号/BU/modelType隐字段；无设备提示“该用户无数坤设备，请先添加数坤设备”，没有本页添加设备按钮。
8. **查看/修改基础**：点击整卡拉详情，绑定基础表白名单；可切Normal/Delay/Cancel，修改保存不夹带Dispose/TQWorker/正式派工号。确认“确认保存吗？”，按钮保存/取消；成功toast并刷新列表，**保持详情开着**。
9. **接单**：选择Accept显示接单工程师并清拒因；必填姓名，提交处理结果 `{id,refNo,dispose:'Accept',engineer,refuseType:'',refuseDetail:''}`，确认“确认保存吗？”。成功关抽屉/刷新；服务端置拒绝列NULL并给预派工程师排队微信通知。
10. **拒单（危险）**：选择Refuse清工程师，显示原因5项及详细原因，两者必填；同API提交空engineer；成功关/刷新。基础status不会随接/拒单自动改变。
11. **正式派工（核心写）**：卡片仅canDispatch显示“派工”；打开再读详情验证状态/资格；姓名、出发日、工时必填；确认“确认保存派工吗？”。出站 `{id,refNo,dispatchResult:'RefNo',dispatchDate,dispatchHours,dispatchWorker,dispatchMemo}`。服务器锁内重读TQWorker/Dispose、员工校验、生成TQS号；成功关/刷。
12. **切详情Tab/读日志**：配置不调用附件API；日志显示content/操作者/时间，无编辑删除。
13. **重试列表/下拉/触底**：公共pagination；当前query快照，抽屉开时禁止触底。
14. **取消/关闭详情**：新增草稿直接丢弃无未保存确认；保存中仍可关，序列使待确认/晚回不更新已离开记录。
15. **返回**：先关最上层抽屉，无复制、拨号、附件、导入导出、批量操作。

写动作共用 `_saveTask` 锁，覆盖**确认+网络**；冻结payload、session、detail序列和ID，确认期间换单/关闭/换身份则零出站；失败保留表单，finally释放锁。

派工事务落库链必须保留：ShuKunSWOtable UPDLOCK/HOLDLOCK → 员工姓名查login → 生成 ServiceTable TQS-序号 → CallCenterReceiptTable S-五位（在线支持/直接受付/接通/数坤派单）→ OnlineSupport_ServiceTable（B/Others/提交区域处理、一般案件、新故障、建议工时）→ ServiceTable → STD_Table → SendMessageTable → 更新原单RefNo/Dispose/派工字段及SystemLogTable，一起提交。已有原单RefNo且ServiceTable、STD都存在则幂等返回“工单已经派工”，不重复生成。保修取设备视图BaoxiuYN：TQ保修→Service Contract，否则Rate Service。不能补造报修→校准→结单生命周期。

### 6. 状态与边界场景

- loading首次骨架，hasLoaded空结果“暂无数坤派单/当前条件下没有匹配记录”；失败“加载失败/重试刷新”，追加错误保留已有数据。
- 详情失败保持detailLoaded=false、toast，抽屉持续“加载中”，没有专属重试按钮，需关后重开。切日志失败没有页内error绑定，需重切Tab。
- 状态全表：Normal正常、Delay延迟、Cancel取消；处理结果Accept接单、RefNo派工、Refuse拒绝、空未定，其他未定。**RefNo仍能基础修改和接/拒重写**，后端SaveSwoStatus未禁止已正式派工记录再次接/拒；需确认旧业务是否允许撤回处理结果。
- 新增/修改CreateTime前端必填，服务端允许NULL（旧handler可空）。creator最长10，datetime范围1753-01-01至9999-12-31；日期picker无min/max；派工小时正数无上限，姓名自由输入但必须能HR解析。
- 所有权限不是由查询范围推断。附件管理 CanManageAttachments 虽由含M控制，页面无附件操作，不将这个隐藏契约当已交付能力。
- 后端 Write没有显式BusinessTestMode TEST拦截分支，本页也不生成前端测试卡；TEST写保护是否被全局拦截不能从本模块确认。

### 7. Web端对照说明

旧移动源：`待移植/TQM/dispatch/ShuKunSWOBrowse.html`（一级派工dispatch），真实请求 `/tools/HandlerU.ashx` 查询、`HandlerR.ashx` SaveSKSWO/SaveSKSWOStatus/SaveSKSWORefNo、`Handler.ashx` 人员客户。对应读取**待移植版**，没有使用外部webdatabase/TQM替代；source-map未对本route另行指定PC映射。

|状态|旧字段/操作与当前逐项差异|证据/确认问题|
|---|---|---|
|已还原|旧默认到场[-4,+7]、空权限全国、15列keyword、高级TQArea/双客户名/严格日期边界；现同口径，另新增城市过滤|旧HTML:577-606,1062-1170；现Service:1098-1281,1350-1397|
|已还原|旧新增必须数坤设备、厂家用户、SWO、类别、创建时间；现客户→在用数坤设备链及5必填，编辑设备锁定；当前region传SKRegion非客户省份|旧HTML:1238-1259,1331-1433；现JS:1156-1240,1403-1435|
|已还原|旧M或预派本人派工；现列表/详情/事务统一，Accept才派，真实生成受付+维修+STD+微信而不是只写编号|旧HTML:984-1059、HandlerR.ashx:761；现Service:722-840,1707-1759|
|已还原|旧接/拒单4列互斥、接单通知；当前仅写Dispose/TQWorker/RefuseType/RefuseDetail，不顺带改Status/Memo|现Service:641-713|
|部分还原|旧列表基础条件仅id IS NOT NULL，当前加CustomerName去空白非空，缺厂家客户名的历史记录被排除，不能称同一完整集合。是否应展示缺名称记录以内部TQ名回退，需数据/业务确认|旧HTML:725；现Service.BuildBrowseWhereClause:1107|
|未还原|旧SWOBlur查询重复工单，命中alert“该工单重复，请确认后再输入！”，当前无blur请求，虽有CheckShuKunSwoDuplicate API但页面不调用，SaveSwo也无重复SWO校验。应否恢复**警告而非擅自禁止**重复需拍板|旧HTML:1268-1285；现JS:1403-1439、Service:449-615|
|未还原|旧GetWorkerList返回历史Worker,Mobile，输入“姓名,电话”失焦自动填电话并拆出姓名；当前只有两个自由输入，无候选和联动；正式出差工程师旧为在职分组选择，当前自由姓名+后端精确查HR|旧HTML:1292-1326,1014；现WXML:397-415,534-540|
|部分还原|旧编辑无改动提示“信息没有变化！”且不出站，当前无diff检测仍可保存；旧成功关详情，当前基础成功不关。日志旧Action/Items/Detail分别拼，现单content通用描述，历史字段合成需确认完整性|旧HTML:1378-1443,1576-1605；现JS:1436-1439,1529-1533|
|平台差异/需确认替代方案|旧配置/附件整段函数从1611行起注释，当前配置占位与实际停用对齐；不能把未暴露Get/Upload/Delete附件API称为恢复附件|旧HTML:1611起注释；现WXML:586-593|
|部分还原|旧超100条alert收窄条件；当前本route没有showManyResultTip/MANY_RESULT_THRESHOLD，分页总数仍显示但无100条告警。是否保持提醒需确认|旧HTML:738-740；现JS pagination|
|部分还原|旧系统日志显示id、Action、Items、Detail、RecodeDate、Recoder完整历史且按Sid LIKE %ID%、id DESC；当前日志只返回Detail映射content/操作者/时间，丢Action和Items，Sid等值或RefNo等值且按日期倒序，top50。基础修改又从旧字段逐项前后差异strChange变成通用保存描述，不能称审计字段全还原|旧HTML:1576-1605、HandlerR:644-647；现Service:216-276,593-601|
|部分还原/需确认|旧HandlerR基础参数最大长度已知：Area5、Creator10、Worker20、Mobile50、Region50、Remarks255，派工备注CallCenter上限150，拒因50/详情255；当前前端只Creator10显式限，其他自由文本/后端500读取，真实表列长度和超限报错需查schema，不能沿用旧输入长度作为已验证现限制|旧HandlerR:536-598,688-705,785；当前Service.BuildTrimmedTextExpression:1929-1934|
|无法确认|部署schema若无DispatchDate/DispatchMemo等列的兼容回退可能影响PlanDate/Memo；禁止仅凭DTO宣称字段物理隔离已在生产证实|Service:799-802；未查DB|

## 证据与交付计数

- 当前前端 `Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse.{js,wxml,json}`，后端 `Controllers/DispatchController.cs:87-359`、`Controllers/Contracts/DispatchShuKunContracts.cs`、`Services/Dispatch/DispatchShuKunService.cs`。
- route数1，业务字段37（另12筛选字段、客户查询词），有编号操作15。没有运行线上查询/提交或真实权限验证。
- 需要确认：重复SWO仅警告还是禁止；历史场地人员/电话候选是否保留；已派工是否允许再接拒；基础成功是否关闭；超100提醒；schema回退字段真实归属。不得由设计者自行删除这些旧行为。
