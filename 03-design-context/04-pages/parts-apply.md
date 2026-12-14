# /pages/Apply/PartsApply/PartsApply — 申请部品

> 2026-11-29业务上下文快照。只读贯通当前模板/事件、form-state、上传/请求/权限、Controller/DTO/Service/SQL和权威旧移动页；未启动应用、查样本或写数据库。审核、采购与财务核销不属于本route。

## 1. 定位、用户目标与一秒信息

- Home一级“受付申请→申请部品”。先选本人可申请派工，再搜索或手输申请明细和配送资料，提交到部品审批流程；不是从当前库存挑件直接借出。
- 一秒核心：本人派工的医院/设备/RefNo/派工时间，以及当前申请明细项数、发货方式。选中派工后同一route有部品申请、申请履历、使用履历三Tab。
- 无GM/经理放宽范围：全部按`GetRefNoForTravelTimeInput.LoginName=当前Login`，排除RefNo以TQV/TQR开头与包含`/`；不自行推断“只开放某职务”。
- 主数据链 `/api/ApplicationAcceptance/GetPartsApplicableDispatchList/CheckPendingOutstock/SearchParts/GetPartsApplyHistory/GetPartsUsageHistory/SavePartsApply/RepairPartsApplyAuditFlow/UploadPartsApplyAttachment` → `ApplicationAcceptanceController.PartsApply.cs` → `PartsApplyService/PartsApplyAttachmentService`。
- 表/视图：GetRefNoForTravelTimeInput、PartsApplyOutStockView、PartsModelTMSCLastTable、PartsApplyDetailforSAppIDView、PartsDeliver_DetailUsedView、PartsApply_MainTable/DetailTable/AuditTable、ServiceUnionNonServiceView、AreaManagerTable、CurrentServiceContractView、PartsDeliver_AttachFileTable、SendMessageTable、HRPersonalInfoTable。
- 主证据：页面JS:431-538,671-779,870-1093；WXML:58-89,159-443；form-state.js:2-30；PartsApplyService.cs:13-57,83-224,258-278。

## 2. 入口、出口、路由、返回与刷新

- Home.js:551导航完整route，无query；页面忽略外部RefNo深链，初始自己取本人派工列表。
- 点派工先CheckPendingOutstock `{refNo}`：存在`OutNo IS NULL`申请时阻止进入，提示“该派工有待出库的部品申请单，请在部品申请查询页面查询操作！”。若服务端给本人可修复申请候选，走补齐审核流程确认，而不是新建另一申请。
- 进入选中派工仍本route `currentView=detail`，不是新route。返回键先回本页派工列表，submitting或上传时提示“正在保存或上传，请稍候返回”；列表再返回才navigateBack。
- 每个账号+环境+RefNo独立本机草稿，进入恢复，hide/unload/每次updateForm保存；切派工先持久化旧草稿。草稿不含会话或历史响应，附件token保留、无token恢复失败状态。损坏草稿忽略；存储失败仅一次“草稿保存失败，请勿退出页面”。
- 保存成功才清该派工草稿，回列表并重新GetPartsApplicableDispatchList；取消、失败、待出库阻断均保留草稿。没有eventChannel。
- 补齐审核流程成功modal按钮“去审核页”→`/pages/ReviewConfirmation/PartsAudit/PartsAudit`，无参数；“留在本页”重取派工。普通提交成功不会跳审核页。
- 本页没有onPullDownRefresh/触底分页、没有onShow回刷；履历在选派工时请求，Tab空列表时可再加载，错误可点重试。

## 3. 字段全量表

### 派工、搜索、申请与配送

| 中文名 | API/提交键 | 类型/格式/单位 | 优先级 | 展示/编辑/必填 | 来源、空值/长度语义 |
| --- | --- | --- | --- | --- | --- |
| 受付/派工号 | `refNo`（模板归一`RefNo`） | string | 核心 | 卡片/头部只读、保存必需 | 本人派工源，服务端再核归属 |
| 医院/客户 | `customerName`（模板`CustomerName`） | string | 核心 | 列表/头部只读 | 源视图原值 |
| 设备型号 | `apparatusModel`（模板`ApparatusModel`） | string | 核心 | 列表/头部只读 | 原值 |
| 派工时间 | `dispatchDate`（模板`DispatchDate`） | yyyy-MM-dd HH:mm:ss | 次要 | 列表/头部只读 | DispatchDate DESC |
| 设备ID | 响应`sApparatusID`，请求`sApparatusId` | string原值 | 核心 | 隐藏保存身份/历史键 | 不trim用于历史；不能用RefNo替代空ID扩大范围 |
| 搜索模式 | 本地`inputMode` | search/manual | 核心 | 二选/本地草稿 | 默认search，不直接提交 |
| 搜索字段 | `searchType` | PartsNo/PartsName | 核心 | picker | 默认PartsNo，label部品编号/部品名称 |
| 搜索关键字 | `keyword` | string，trim | 核心 | 输入/搜索必填 | 名称或编号包含，模板默认maxlength100 |
| 搜索部品名 | `SearchParts.list[].partsName` | string | 核心 | 搜索列表只读 | PartsModelTMSCLastTable |
| 搜索部品号 | `SearchParts.list[].partsNo` | string | 核心 | 搜索列表只读 | 目录真实编号 |
| 搜索数量 | 本地`searchResults[].qty`→`partsItems[].qty` | 原始string，件 | 核心 | 搜索行可编辑 | 默认'1'，可空，type=text maxlength=-1；不在添加时改小数 |
| 手输部品名 | 本地`manualPartsName`→`partsItems[].partsName` | string | 核心 | 编辑/添加时非空 | 不trim，英文逗号换中文逗号，maxlength=-1 |
| 手输部品号 | 本地`manualPartsNo`→`partsItems[].partsNo` | string | 核心 | 编辑/添加时非空 | 无目录强制，maxlength=-1，逗号换中文 |
| 手输数量 | 本地`manualQty`→`partsItems[].qty` | 原始string，件 | 核心 | 编辑/添加时非空 | type=text，不自动取整，服务端smallint校验 |
| 申请明细名 | `partsItems[].partsName` | string | 核心 | 列表只读/来自搜索或手输 | 重复名称/号每次独立追加，不合并 |
| 申请明细号 | `partsItems[].partsNo` | string | 核心 | 列表只读 | 保存逗号换中文逗号 |
| 申请明细量 | `partsItems[].qty` | string或JSON number兼容；smallint，件 | 核心 | 加减调整/保存必校验 | 空/空白→0；允许-32768..32767整数；小数拒绝，不按行业预设必须正数 |
| 发货方式 | `deliveryType` | 自提/快递/航空/中铁/物流/汽运 | 核心 | picker/必填 | 默认“请选择”不是合法提交值 |
| 希望到货/取货时间 | `expectedDate` | yyyy-MM-dd HH:mm组合 | 核心 | 日期+时间编辑 | 自提可全空；否则日期时间都必填；只选一半拒绝；无未来日约束 |
| 收货人 | `consigneeName` | string≤10 | 核心 | 非自提展示/必填 | 自提隐藏但旧输入仍在payload，不自动清空；空入库NULL |
| 收货人电话 | `consigneePhone` | varchar≤25 | 核心 | 非自提展示/必填 | 不加手机号码regex，保留座机等文本 |
| 收货地址 | `consigneeAddress` | string≤250 | 核心 | 非自提展示/必填 | 空入NULL，不由设备地址自动填 |
| 备注 | `note` | string≤250 | 次要 | textarea/可选 | 空NULL；可含中文换行，非库存去空格规则 |
| 勾选附件 | `attachments[].token` | 受保护string | 次要 | 勾选/可选 | 只提交选中ready项；其他名字路径不由客户端信任 |

### 履历全部返回字段

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 展示/编辑 | 来源/空值 |
| --- | --- | --- | --- | --- | --- |
| 申请受付号 | `applyHistory[].refNo` | string | 核心 | 申请文本只读 | PartsApplyDetailforSAppIDView |
| 申请人 | `applyHistory[].applicant` | string | 次要 | 申请文本 | 申请人 |
| 申请部品名 | `applyHistory[].partsName` | string | 核心 | 标题 | PartsName |
| 申请部品号 | `applyHistory[].partsNo` | string | 核心 | 标题 | PartsNo |
| 申请量 | `applyHistory[].qty` | int，件 | 详情 | API有、模板不显示 | 旧SQL也取Qty但卡片不展示 |
| 申请日期 | `applyHistory[].applyDate` | yyyy-MM-dd | 次要 | 申请文本 | 申请日期 |
| 申请状态 | `applyHistory[].status` | string默认空 | 详情 | DTO有，SQL未选择、页面不用 | 不可编造审批标签 |
| 申请故障描述 | `applyHistory[].troubleDescription` | string | 核心 | 故障文本 | 去LF/CR/TAB/空格、反斜杠→下划线，空“暂无故障描述” |
| 使用受付号 | `usageHistory[].refNo` | string | 核心 | 申请文本 | PartsDeliver_DetailUsedView |
| 使用工程师 | `usageHistory[].engineer` | string | 次要 | 申请文本 | Engineer1 |
| 使用部品名 | `usageHistory[].partsName` | string | 核心 | 标题 | PartsName |
| 使用部品号 | `usageHistory[].partsNo` | string | 核心 | 标题 | PartsNo |
| 使用量 | `usageHistory[].qty` | int，件 | 详情 | API有、模板不显示 | ISNULL(Qty,0)，不表示剩余数 |
| 消账类型 | `usageHistory[].type` | string | 核心 | 销账文本/本地筛选 | 包含售/DOA/原返/良返，组合可重复展示 |
| 使用日期 | `usageHistory[].usageDate` | yyyy-MM-dd | 次要 | receiveDate缺时兜底 | SQL取ReceiveDate同一源 |
| 收件日期 | `usageHistory[].receiveDate` | yyyy-MM-dd | 核心 | 顶部日期/申请文本 | ReceiveDate |
| 消账日期 | `usageHistory[].settleDate` | yyyy-MM-dd | 次要 | 销账文本 | 为空只显示type |
| 序列号 | `usageHistory[].seriesNo` | string | 核心 | 编号文本 | 空'-' |
| 防伪号 | `usageHistory[].captcha` | string | 核心 | 编号文本 | 空'-' |

附件本地全字段：`id,fileName,filePath,fileType,isImage,isPdf,selected,status,progress,token,error`；后台暂存返回`fileName,fileType,location,url,token`，name含扩展名≤30、扩展≤10；location不是可随意提交的信任路径。修复候选返回`appId,refNo,applicantName,applyDate,detailCount`，只在确认文案/修复提交使用。

## 4. 全部搜索、过滤、默认、排序、分页与Tab

- 本人派工按DispatchDate DESC，一次取全；无区域/关键字筛选、分页、排序切换。派工选择与提交都查待出库，服务端保存还在事务中重查。
- 部品搜索按PartsNo或PartsName `%keyword%`，目录只有PartsModelTMSCLastTable，PartsNo排序；空不查。**totalCount≥50不返回可选行**，modal“查询到部品超50件，共：N件，请缩小范围查询！”，不是分页。49可选、50不可选；不从库存/历史自动降级。
- 申请履历按设备ID**原值相等**、申请日期DESC；使用履历按设备ID原值相等、ReceiveDate DESC。空设备ID按空查询，不回退RefNo，不trim后扩大关联。
- 使用履历本地开关默认售出/返回/DOA全部true：售出=type含“售”；DOA=含“DOA”；返回=含“原返”或“良返”；独立if顺序售出→DOA→返回，组合一条可出现多次；全关则空，不显示其余type。
- 主Tab：0部品申请、1申请履历、2使用履历。输入模式search/manual仅影响编辑区，不清申请列表或配送草稿；无用户排序、批量勾选部品、价格Tab。

## 5. 全部按钮、确认、隐藏表单与副作用

- 选择派工：待出库阻断或进入内页；多个快速点击用_checkingDispatch互斥。
- 目录“搜索”、键盘确认、结果“隐藏”、每行数量编辑/“添加”；添加后隐藏结果、toast“已添加”，每次独立行。
- “手动输入”“搜索部品”切换；手输添加必须PartsName/PartsNo/数量三个字符串非空，提示“PartsName,PartsNo,数量都必须填写！”，添加不清输入。
- 申请列表加1/减1按parseInt运算；仅当前字符串恰'1'时减号拒绝“部品数量最少1件，如不申请该部品，请点击删除按钮！”，不是所有≤1都阻止；文本空/非数值可变NaN，最终后台拒绝不合法整数。删除modal“确实要移出该部品吗？”，取消再提示“你已取消移出该部品！！”。
- 发货方式改变自提隐藏收货三项并改“希望取货时间”，非自提显示“希望到货时间”；清空时间同时清date/time。没有收货地址选择器或日期最小今天。
- 附件ActionSheet四项：打开手机摄像头、打开本地相册、打开本地文件、从聊天记录选取文件。每次最多9，无扩展业务白名单；本地wx.chooseFile不可用明确提示，不用聊天替代。取消静默。
- 选择后逐个暂存上传，进度/状态待上传→上传中→ready/failed；可取消勾选，点“重试未完成的附件”只重试选中未ready项。提交前所选必须全部ready有token，否则“请重试上传未完成的附件，或取消勾选后提交”。
- 附件预览：图previewImage；mp4/mov/webm且支持时previewMedia；PDF/Office下载openDocument；其他shareFileMessage，不支持则复制URL；未ready提示“请先完成附件上传”。没有独立删除本机条目按钮。
- 核心“提交申请”：明细非空、发货方式、非自提收货信息和日期时间、所选附件完成→再次CheckPendingOutstock→确认“确实要保存该部品申请吗？共 N 项部品”。取消“你已取消保存！！”。payload带refNo/sApparatusId、deliveryType/expectedDate/收件三项/note、partsItems[{partsName,partsNo,qty}]、attachments[{token}]；sessionId后台解析申请人。
- 保存事务：对RefNo取sp_getapplock(10秒)+Serializable，核本人派工及设备ID、无待出库→写主表/每条明细→写审核流程和通知队列→关联所选附件。全部成功才回列表；失败不清草稿。
- 审核流程：RefNo包含TQW时第一SPECIAL_PARTS_REVIEWER_A/SPECIAL_PARTS_REVIEWER_ACCOUNT_A“审批中”、第二SPECIAL_FINANCE_NAME/SPECIAL_ACCOUNT_HR“未审批”；其他先AreaManagerTable PartAudit=1且Area匹配的**末行**作为第一，第二SPECIAL_PARTS_REVIEWER_A；设备CurrentServiceContractView的**末行**Type为白金保/标准保/金牌保/全保才加第四SPECIAL_FINANCE_NAME。配置空仍按旧行为保存空审核人，不自行增加拒绝；第一审核人有微信通知入SendMessageTable，不在请求内直接发送。本段SPECIAL_PARTS_REVIEWER_A与SPECIAL_PARTS_REVIEWER_ACCOUNT_A仅为另一固定姓名及其login的去标识别名，不是正式角色；SPECIAL_FINANCE_NAME/SPECIAL_ACCOUNT_HR沿用02既有同一姓名/login标记，姓名条件与账号条件仍分开。
- 补齐审核流程（新增/需慎重写操作）：仅后端repairCandidate，modal“本人的申请 #ID（时间，N项部品）尚未出库且缺少审核流程。确定为这笔申请补齐审核流程吗？”，确认文字“确认修复”。提交`RepairPartsApplyAuditFlow {refNo,appId}`；重查唯一设备、本人正式/试用且无同名账号、该RefNo最新单、审批状态空、零审核记录、零出库、至少一明细。只补审核不重写申请明细；不满足报已变化需重查。

没有作废申请、撤回、删除数据库申请、打印、批量审批、库存扣减或财务核销。

## 6. 加载、空、权限、错误、数量日期附件边界

- 公共withPageAuth/auth-state先认证，页内请求SessionId、账号/环境上下文校验；后端ApplicationAcceptance会话有效才用当前login。派工列表加载骨架，空“暂无可申请的派工记录”；失败modal原msg，页面没有专门列表retry按钮（重新进入可取）。履历各自loading/error/空与点击重试。
- 数量是smallint原契约：-32768..32767整数，空白→0；可兼容JSON数字但不把1.9截1；字符串数量录入不做新正数门槛。加减按钮行为和最终允许范围并不一致，设计不能擅自“修正”为正数。
- 收件三项长度10/25/250，备注250；服务端参数Size沿旧约束，旧客户端超长行为可能按参数截容量，当前模板限制。部品名称/编号无前端长度限制，数据库实际列容量未现场探测。
- 日期非自提必须完整；自提可全空或完整，不可半选；后端DateTime解析，无今天/未来/到货≥申请日约束。没有价格/总金额、低库存、零库存阻断；申请不预占库存。
- 上传零文件拒绝，名称≤30含扩展、扩展≤10，无显式单文件大小限制代码（受宿主请求限制）；服务端暂存受保护token绑定login+RefNo，保存验证存在文件且去重token。姓名超过数据库附件上传人5字时**带附件保存全事务拒绝**；无附件不触发此边界。
- submitting、_saveStarted、上传队列、确认检查阻重复；服务端应用锁与待出库检查防并发新增，响应丢失后不自动生成第二单。人工再次提交可能被待出库阻断；本页未提供持久幂等回执。
- 测试标识TEST/test-card-debug写拒绝，不造前端测试数据。异步搜索/履历按detailVersion与request serial丢旧响应；退出abort当前上传。草稿恢复不证明附件路径仍存在，服务端token验证最终决定。

## 7. Web对照、差异与需决定项

旧权威`待移植/TQM/apply/PartsApply.html`（受付申请），真实`/tools/HandlerU.ashx GetQueryResult`查派工/待出库/履历，`/tools/HandlerPart.ashx GetPartsApplySearchList/PartsApplySave`保存，`FilesUpload.ashx`传附件。后台以**实际未注释的**`待移植/tools/HandlerPart.ashx:1120-1321`为准，不使用306行注释旧实现。

| 能力 | 状态 | 旧与当前具体对照 |
| --- | --- | --- |
| 本人派工与排除TQV/TQR/斜杠 | 已还原 | 旧397与当前DispatchSql相同，不因GM改全国 |
| 待出库拦截 | 已还原 | 旧同步CheckApplyOut478，当前异步正确等待并在事务再核，提示原文保留 |
| 搜索/手输/重复独立行/加减删 | 已还原 | 旧585-684每次追加、逗号替换、仅等1阻减；当前保留，不按部品号合并 |
| 搜索50门槛 | 已还原 | 旧tatol<50显示，≥50要求缩范围；当前后端不返大结果，未误用分页100门槛 |
| 收件条件与原长度、审核人分支 | 已还原 | 自提隐藏非自提必填；第一/第二/第四及末行取值保持，通知写队列 |
| 两履历字段与组合type重复显示 | 已还原 | 旧Qty在SQL有但卡片不展示，当前API保留不补假字段；同设备原值/空值范围保留 |
| 本机草稿 | 新增功能 | 旧页面只有运行内存，当前账号+环境+派工持久化；提交成功才清 |
| 缺审核流程修复 | 新增功能 | 旧待出库直接阻断；当前对本人安全候选提供确认后补流，不是自动修复全部旧申请 |
| 附件平台入口与私有token预览 | 平台差异/需确认替代方案 | 旧浏览器文件→勾选→保存，当前四来源/逐个暂存/同样勾选提交；任意格式下载能力随微信open/share能力变 |
| 数量零/负数 | 已还原 | 旧数据库smallint/文本可以0和负值；当前保留-32768..32767，界面“至少1”文案与实际范围有历史张力，是否收紧必须用户决定 |
| 保存原子性 | 新增功能 | 旧MAX(id)+逐条写可能部分成功；当前scope identity/事务/RefNo锁，失败全回滚，不把旧残缺单继续扩大 |

需业务确认但未擅改：零/负数量是否继续允许；空审核配置是否保留；带附件姓名5字容量如何处理；这些都不能由新视觉方案自行舍弃。实际旧IIS会话与生产字典未现场验证。
