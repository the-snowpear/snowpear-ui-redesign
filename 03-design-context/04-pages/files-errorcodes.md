# 设备错误码与厂商参考资料业务输入包

> 2026-11-29静态采集；不含视觉、未打开微信或调用接口。四route都是资料文档下的参考查询，不是库存/设备维修工单。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0核心定位、P1正文、P2隐藏定位/控制。旧移动权威为 `待移植/TQM/document/`，未使用外部落后TQM副本。

<a id="shared-contract"></a>
## 包内公共业务契约

- 四页都显式 `withPageAuth`；GET之外所有查询用POST JSON `{sessionId,...}`。后端 `DocumentController`逐接口验证有效绑定员工，Services/Document对应Service以WeChatUserInfo+HRPersonalInfoTable解析身份，14天活跃期；未追加区域、本人、BU或职位数据范围，不能编成仅维修人员可查。
- 页面进页记录 `/api/Document/SaveUsedlog`：page、platform、width、height、mobile、phone、os、tablet；姓名/Login/RecodeDate由服务端会话解析。日志写入UsedlogTable，不是文件本体写入；日志失败大多静默，不影响只读资料。
- 通用分页字段 `list,totalCount,pageNo,pageSize,hasMore,warnMany,resultTitle,resultLimit`；页面默认50/页，服务最大100；query快照由 `utils/pagination.js`管理，旧响应不夺当前Tab；选项/统计不注入测试项。
- 搜索抽屉有关闭按钮、遮罩、下拉拖拽（>72px且纵向大于横向1.2倍）、系统返回拦截；关闭首次未查询保持“请先设置条件查询”，不默认加载全表。部分页后续主动提交全空条件仍允许全表，这是每route明确的实际规则。
- 加载骨架、无结果、初载失败“重试刷新”、续页错误list-load-state重试；服务缺表/核心列返回not_supported，不用假卡替代。身份失效回EmployeeBind保留route，网络故障可重试。
- 真实列表第1页可由后端BusinessTestMode按当前卡片字段加TEST/test-card-debug条目；全部写API统一测试拒写。这里只读图文/参考查询，点击文件外链不写业务对象；页使用日志与报告附件阅览日志须区分。

## /pages/Document/CANONXCBrowse/CANONXCBrowse

### 1. 页面定位、目标、使用者与核心信息

- 查询CANON XC的SPELLMAN 42KW/72KW错误码解释和排障流程。任何有效员工会话可访问，不按地区或工单绑定。
- 一秒核心：当前42KW/72KW、显示错误串、Detail/Description、是否有流程图。无故障率/工作量KPI。
- POST `/api/Document/GetCanonXcBrowseList` → `DocumentController.cs:45-85` → `CanonXcBrowseService`；42KW源 `xcerror_Table`，72KW源 `XcErroeLogSpellman72Table`（Erroe为真实旧拼写）。

### 2. 入口出口与刷新

Home资料文档CANON XC→完整route无query；深链同准入。默认42KW，onReady约420ms自动开搜索，首次关闭无查询；两个Tab各保留独立搜索与结果，不因切Tab自动查。卡片开本页详情抽屉，无详情route。返回先关详情再搜索，最后wx.navigateBack，无栈为空的Home兜底。已查询可下拉刷新当前条件，触底继续；新查询成功才关闭搜索，失败保留。

### 3. 全字段表

|中文/准确键|类型格式单位|优先级|展示/编辑/必填|来源、枚举与空值/长文|
|---|---|---|---|---|
|记录ID `id`|string|P2|隐藏只读|源ID，无值生成前端唯一键|
|类别 `category`|42KW/72KW|P0|Tab选择|默认42KW|
|显示码 `displayCode`|string|P0|卡片/详情只读|42KW在20字符3F串替换相应位置；72KW在13个F掩码按行位置构造|
|数据库代码 `code`|string|P1|非空卡片/详情|空不显示|
|具体信息 `detail`|string|P1|非空卡片/详情|纯文本，不做业务翻译|
|描述 `description`|长string|P1|非空卡片/详情|列表JS前80字符+…，详情完整；保留文字/换行|
|错误类型 `type`|string|P1|非空显示|72KW表值，未在页内定义枚举|
|注记 `note`|长string|P1|非空详情|列表不显示完整注记|
|位置 `codeLocation`|string|P2|详情|42KW数据库9–18；72KW1–13|
|十六进制码 `hexCode`|string|P2|详情|与codeLocation任一存在时两项显示，缺—|
|排障流程 `flowchart`|路径/URL string|P1|条件打开/复制|按旧 `/TQM/document/CANONXCBrowse.html` 所在目录解析相对链接，不拼错误WxOpen虚拟目录|
|有流程 `hasFlowchart`|bool|P1|列表提示与详情按钮条件|接口flag或非空flowchart|
|42位数 `filters.positionUi`|int1–10|P0|picker必选|UI1→DB9，以+8映射；请求也兼容codeLocation9–18优先，但页面不提交此隐藏兼容键|
|42输入 `filters.errorCode` / errorCode42|去全部空白string，长度2|P0|输入，必填|默认/重置3f，WXML maxlength8，校验仍要求2；不强制首位3，查询只取第二字符|
|72模式 `filters.mode`|code/mask|P0|模式Tab|代码C/掩码R，默认code|
|72代码 `filters.errorCode` / errorCode72|string|P0|code模式输入|默认 `40404040,40404040,40404040,40404040`；关键字非空时忽略|
|72掩码 `filters.mask` / mask72|string，转大写|P0|mask模式输入|默认13个F；最多前13位有效|
|72关键字 `filters.keyword` / keyword72|string去全部空白|P0|两模式均可输入|非空优先，仅code/detail/description OR LIKE|
|会话 `sessionId` 与分页 `pageNo/pageSize`|string/int|P2|隐藏请求|准入与页码契约|

条目12键（含category/hasFlowchart）；筛选共6个接口键，页面实际使用positionUi/errorCode/mode/keyword/mask5类，codeLocation为兼容输入，不误画表单。

### 4. 筛选、校验、默认与分页

- 42位数必选，码长度2。3f/3F仅提示“结果正常！”、不请求且保留原结果/抽屉；位数缺失与正常码可拼成联合校验文案。SQL CodeLocation精确且HexCode精确=输入第二字符，服务不修剪数据库原值再比。
- 72关键字与代码不能单独为4/0/40，分别提示“关键字不能为‘4’、‘0’、‘40’！”/“错误代码不能为‘4’、‘0’、‘40’！”。关键字不为空时忽略C/R其他值；C code包含；R逐非F字符构造 `(CodeLocation=位置 AND HexCode=字符)` OR，全部F或空→“请选择条件查询！”。>13提示“错误代码长度超过13个字符，只查询前13个有效字符！”并继续，标题保留完整掩码。
- 42排序CodeLocation/HexCode/Code ASC；72 ID ASC；50/页，total>100软提示。不存在跨类别合计统计，两个Tab数字为各自已查询总数，未查—。

### 5. 操作、弹层与反馈

操作族13项：切42/72、搜索开关、选位数、编辑42码、切C/R、编辑72码/掩码/关键字、重置、查询、卡片详情、打开流程、复制流程链接、关闭/返回、下拉/触底/失败重试（输入归一个动作族）。无新增/编辑错误码、删除、批量、上传、审批。
- 核心查询POST `{sessionId,category,filters,pageNo,pageSize}`；成功“已应用搜索条件”，验证失败不查询。
- 详情完整显示displayCode/code/detail/type/description/note/codeLocation/hexCode；无二次detail API，卡片数据直接展开。
- 流程图图片png/jpg/jpeg/gif/webp→previewImage，其余下载+openDocument(showMenu)，失败复制已解析绝对链接提示“无法直接打开，已复制链接”；显式复制“链接已复制”。链接空“无流程图链接”；无确认弹窗。

### 6. 边界

复用[公共契约](#shared-contract)。42查询3f是正常结果提示而非零条故障；不重新清空旧结果。72全F不是“无故障”状态，而是无有效查询条件。未校验R字符一定合法十六进制，不能新增资料规则。当前图文内容支持长文本，非URL内容不可凭空做动作。TEST卡流程只读，不写真实故障数据；未验证文件存在/微信可打开。

### 7. Web逐项对照

权威旧 `待移植/TQM/document/CANONXCBrowse.html:347-435,443-588`，实际 `/tools/HandlerU.ashx/GetQueryResult`→`待移植/tools/HandlerU.ashx:4996-5006`（只执行前端SQL，无额外业务where）。一级模块资料文档。
- 已还原：42位数9–18与二字符第二位过滤、3f正常提示；72关键字优先、C包含、R非F按位置OR、13位截断、4/0/40拒绝；旧Detail/Description/Type/Note/Code和流程链接均有当前字段。
- 已还原：42/72各独立结果；平台差异：旧页面同时区域与按钮/浏览器直链，新Tab+详情+preview/openDocument/复制链接，业务信息不删。
- 新增：分页、重试、字段详情、流程URL正确相对解析、结果>100软提示。旧不分页，不能把新总数当旧限制。
- 旧Description替换反斜线为|仅为字符串拼JSON；新返回纯文本保留原文，属于平台文本传输差异，不是人工改故障含义。

## /pages/Document/Mx16Browse/Mx16Browse

### 1. 定位、目标与核心信息

MX-16参考查询，三Tab为Error Code、FRU EOL、FRU LIST；分别回答错误解释、后继替代、部件参考属性。是资料，不是可下单部品库存。任一有效员工无区域分档。核心为错误码/Number及解释。API GetMx16SearchOptions/GetMx16BrowseList，`Mx16BrowseService.cs:123-348`，表 `Mx16ErrorListTable`、`MX16_FRU_EOL_Appendix`、`MX16_FRU_LIST`。

### 2. 入口出口与刷新

Home资料文档MX-16完整route，无query。默认error自动搜索；各Tab保留自己的结果与条件，不查时—。无详情route/弹层，卡片全部只读正文。返回先关搜索、再navigateBack无Home兜底；首次关闭保持未查询，触底继续当前Tab；没有onPullDownRefresh业务实现。

### 3. 全字段表

所有内容string、只读、非用户必填；中英文配对有两者用“英文（中文）”，只一者显示一者，两者无则—。长文本无JS裁剪。

|中文/准确键|类型/优先级|展示/编辑|源字段、空行为|
|---|---|---|---|
|ID/类别 `id/category`|string/P2|隐藏|前端synthetic唯一键/当前error,eol,parts|
|错误码 `errorCode`|string/P0|卡片标题|ErrorCode|
|目录 `catalog`|string/P0|与severity/errorCode合成标题|Catalog|
|严重度 `severity`|string/P0|标题|Severity，任意库值，不新增严重度中文等级|
|定义 `defineEng/defineChn`|两个string/P1|合并defineText|DefineENG/DefineCHN|
|原因 `causeEng/causeChn`|两个string/P1|合并causeText|CauseENG/CauseCHN|
|措施 `measureEng/measureChn`|两个string/P1|合并measureText|MeasureENG/MeasureCHN|
|部件号 `number`|string/P0|EOL/parts标题|Number|
|旧部件描述 `description`|string/P1|EOL恒显，空—|Description|
|SLISSD `slissd`|string/P1|EOL非空|SLISSD|
|动作 `action`|string/P1|EOL恒显，空—|action|
|后继件 `successor`|string/P1|EOL非空|Successor|
|后继描述 `description1`|string/P1|EOL非空|Description1|
|注释 `comments`|string/P1|EOL非空|Comments|
|零件描述 `partDescription`|string/P1|parts恒显|PartDescription|
|关键性 `critical`|string/P1|parts恒显，空—|Critical；筛选All/A/N/R/Y|
|SBOM `sbom`|string/P1|parts恒显，空—|SBOM；同筛选值|
|eSPF `espf`|string/P1|parts恒显，空—|eSPF；同筛选值|
|主块 `physicalViewMainBlock`|string/P1|parts恒显，空—|PhysicalViewMainBlock|
|子块 `physicalViewSubBlock`|string/P2|API有、当前decorateList/WXML丢弃|PhysicalViewSubBlock；参与关键字但无独立展示|
|技术数据 `technicalData`|string/P1|parts非空|TechnicalData|
|ICG/LHG组合 `icgLhgCombination`|string/P1|parts非空|ICGLHGCombination|
|前代件 `predecessorMaterial`|string/P1|parts非空|PredecessorMaterial|
|前代处置 `dispositionOfPredecessor`|string/P1|parts非空|DispositionofPredecessor|
|每系统数量 `qtyPerSystem`|string/P1|parts非空|QtyperSystem，单位/精度未在本页定义|
|BU审批要求 `buApprovalRequired`|string/P1|parts非空|BUApprovalRequired，不是当前可点审批按钮|

Error9个业务键，EOL7个键，parts13个键（number跨Tab共用；包含未显示子块）；条目并集30键含id/category。筛选Error6、EOL6、parts9，其中Number两Tab共用，总筛选并集20键。

### 4. 全筛选、默认、排序分页

|Tab|准确filters键与中文|匹配/默认|
|---|---|---|
|error|severity严重度、catalog目录、errorCode码、define定义、cause原因、measure措施|前二动态distinct+All，其余空；每项LIKE，define/cause/measure各自中英文OR，项目间AND|
|eol|action动作、number号、successor后继、nDescription原件描述、sDescription后继描述、comments注释|action动态distinct+All，其余空；各列LIKE AND|
|parts|number、partDescription、critical、sbom、espf、physicalViewMainBlock、icgLhgCombination、buApprovalRequired、keywords|critical/sbom/espf固定All/A/N/R/Y，其余选项动态distinct+All；Keywords九列OR（Number/PartDescription/PhysicalViewMainBlock/PhysicalViewSubBlock/TechnicalData/ICGLHGCombination/PredecessorMaterial/DispositionofPredecessor/BUApprovalRequired），与其它AND，不搜Qty/Critical/SBOM/eSPF|

页面trim首尾，不移除全部内部空白。无条件提交允许全表；重置仅清当前Tab到All/空，不马上查。error按ErrorCode ASC，EOL/parts按Number ASC；50/页，>50软提示继续分页；选项去空trim并忽略大小写去重。SQL保留LIKE通配符语义。

### 5. 全操作

9动作族：切Tab、开/关/拖拽搜索、各文本编辑/单项清空、各picker选择、重置当前条件、查询、返回、触底、失败重试。核心查询POST `{sessionId,category,pageNo,pageSize,filters}`；选项POST仅sessionId。无卡片tap、无隐藏详情表单、无ActionSheet、无写入/删除/上传/批量业务。搜索提交即关闭，成功提示“已应用搜索条件”；当前空数据“未查询到相关记录”，初次未查为不同空态。

### 6. 边界

[公共契约](#shared-contract)；三个Tab分别保存分页错误，隐藏Tab迟到响应不能切回。选项初取失败静默可能只剩All，重进可重试，不能臆造枚举。后端子块有返回但前端未映射；没有单独显示Qty的数字格式与计量单位。TEST为后端资料卡，页面无测试条件分支。

### 7. Web逐项对照

旧 `待移植/TQM/document/Mx16Browse.html:538-650,660-784,796-1022` →实际HandlerU.GetQueryResult。一级模块资料文档。
- 已还原：三套表、九项错误字段的中英文内容、EOL七项、parts旧实际渲染的12项；PhysicalViewSubBlock旧SQL选但旧卡片也未呈现，新仍不呈现，不能判成单方面新丢字段。
- 已还原：Severity/Catalog/Action/三个parts动态选项、A/N/R/Y、各LIKE及九列keyword、50阈值仍可出结果（旧警告后继续渲染，不是阻断）。
- 平台差异：旧无分页全部渲染，新50/页；旧无条件可查询，新亦可。旧三个区的展开搜索变为Tab当前条件，字段不删。
- 新增：统一准入/重试/查询快照。未知：字典值完整集合取决于数据库，不写虚构“其它”选项；需获准只读取distinct值才可固定演示选项。

## /pages/Document/AccessCTBrowse/AccessCTBrowse

### 1. 定位、目标与核心信息

AccessCT错误码与FRU参考清单，两个Tab error/fru；有效员工无区域过滤。核心是Code/PartNumber及报错原因/维护方法或零件描述。GetAccessCTSearchOptions/GetAccessCTBrowseList→AccessCTBrowseService→AccessErrorCodeTable、AccessCT_FRU_List_v08。

### 2. 入口出口与刷新

Home资料文档AccessCT完整route无query；默认error自动搜索。首次关闭保留未查空态；切Tab恢复快照，不自动请求。无卡片详情、无子route，返回先关搜索再navigateBack无Home兜底。触底50分页，无onPullDownRefresh业务。

### 3. 全量字段

|中文/准确键|类型/格式|优先级|展示/可编辑/必填|来源/空行为|
|---|---|---|---|---|
|ID/类别 `id/category`|string|P2|隐藏只读|服务生成err-/fru-前缀与tab|
|错误代码 `code`|string|P0|error标题只读|Code，空—|
|报错描述 `description`|长string|P1|error或fru恒显只读|Description，空—，无JS裁剪|
|可能原因 `cause`|长string|P1|error恒显|Cause，空—|
|维修方法 `maintenance`|长string|P1|error恒显|Maintenance，空—|
|部件号 `partNumber`|string|P0|fru标题|PartNumber，空—|
|适用子块 `subBlock`|string|P1|fru非空显示|SubBlock|
|技术数据 `technicalData`|长string|P1|fru非空显示|TechnicalData|
|错误筛选 `filters.errorCode/keywords`|两个string|P0|输入，至少一项|去全部空白；关键词优先|
|FRU筛选 `filters.subBlock/number/description/technicalData`|4string|P1|picker+文本，至少一项非All/空|number映PartNumber；SubBlock动态distinct+All|
|凭据/分页 `sessionId/pageNo/pageSize`|string/int|P2|隐藏|公共契约|

主内容7业务键并集（description共享）+id/category2控制键；筛选6键。无可写业务表单。

### 4. 筛选、默认、排序分页

- error关键词非空只查Code/Description/Cause/Maintenance四列OR，不与errorCode交集；否则code LIKE。两者空提示“请选择条件查询！”不请求。
- fruSubBlock≠All也算条件；SubBlock/PartNumber/Description/TechnicalData各LIKE AND；全空提示“请输入相关条件查询！”。所有文本去全部空白；重置All/空，当前Tab独立。
- error Code ASC；fru ID ASC（缺ID退PartNumber）；50/页、>50软提示；后端本身不阻空条件，但页面阻止。不是全部开放全表按钮。

### 5. 所有操作

9动作族：切Tab、搜索开关/关闭/遮罩/下拉/系统返回、输入/清空文本、SubBlock选择、重置、查询、返回、触底、错误重试。POST GetAccessCTBrowseList `{sessionId,category,pageNo,pageSize,filters}`；无确认弹窗、无文件、无上传、无详情跳转、无写入或批量业务。

### 6. 边界

[公共契约](#shared-contract)；关闭首次抽屉不代表0条查询结果；未查与空结果分开。错误三段无内容仍以—保留标签；FRU两项可选段缺失隐藏。查询结果原文换行保留，新传输不需要旧反斜线替换。TEST仅普通后端条目，不生成真实设备故障。

### 7. Web逐项对照

旧权威 `待移植/TQM/document/AccessCodeBrowse.html:337-359,369-541`→HandlerU.GetQueryResult，一级模块资料文档。已还原error四列、FRU PartNumber/Description/SubBlock/TechnicalData，关键词优先、去全部空白、无条件阻断、排序。旧JS还读取Position但不进入SQL且本页无有效该输入，不新增一个位置筛选。平台差异为Tab独立快照、分页/重试；无可确认旧写操作缺失。

## /pages/Document/HologicErrorBrowse/HologicErrorBrowse

### 1. 定位、目标、权限与核心信息

HOLOGIC错误信息参考查询，非即时设备监测。有效员工、无区域分档；核心为Name/Code、Description/RecommendedAction与标志原值。GetHologicErrorSearchOptions/GetHologicErrorBrowseList→HologicErrorBrowseService→HOLOGICErrorTable。

### 2. 入口出口与刷新

Home资料文档HOLOGIC完整route无query。无Tab，进页自动开搜索，首次关闭未查空态。没有详情route/点击卡片，所有字段在卡片。返回先关搜索、再navigateBack无Home兜底。触底50，未实现下拉业务刷新。

### 3. 全字段

全部string只读非必填，无单位推断；长文完整绑定。服务映camelCase，准确键如下。

|中文/准确键|源列|优先级|显示/空值规则|
|---|---|---|---|
|名称 `name`|Name|P0|标题，空回code再—|
|组 `strGroup` → 前端group|strGroup|P1|非空显示|
|代码 `code`|Code|P0|非空显示|
|显示字符串 `displayString`|Display_String|P1|非空长文|
|描述 `description`|Description|P1|非空长文|
|推荐动作 `recommendedAction`|Recommended_Action|P1|非空长文，不是业务提交按钮|
|中止曝光 `abortsExposure` → 前端abrtsExposure|Aborts_Exposure|P1|恒显，空-；前端拼写abrtsExposure保留|
|阻止曝光 `preventsExposure`|Prevents_Exposure|P1|恒显空-|
|内部可清 `internalClearable`|Internal_Clearable|P1|恒显空-|
|外部可清 `externalClearable`|External_Clearable|P1|恒显空-|
|重发 `resend`|Resend|P1|恒显空-|
|服务 `service`|Service|P1|恒显空-|
|向用户显示 `displaytoUser`|DisplaytoUser|P1|恒显空-|
|故障 `fault`|Fault|P1|恒显空-|
|字符串 `string`|String|P1|恒显空-|
|序列/标识 `sn`|SN|P1|恒显空-，不推断为设备序列号|
|查找 `lookup`|Lookup|P1|非空显示|
|技术ID `id`|服务合成|P2|隐藏|
|筛选 `filters.keyword/group/string/lookup`|4个string|P1|关键字文本，其余picker|
|分页 `pageNo`、`pageSize` 与会话 `sessionId`|int、int、string|P2|隐藏|

主条目17业务字段+id；“12个flag”是旧注释，真实恒显flag只有10个，本文按WXML110-151逐项列全，不按注释虚增。

### 4. 筛选默认、匹配与分页

- keyword空，group/string/lookup默认All；选项均HOLOGICErrorTable真实列distinct、升序、trim去空+前端忽略大小写去重。
- group LIKE strGroup，lookup LIKE Lookup；string选项取String列，实际过滤Display_String列，这是旧契约，不自动纠正。keyword九列OR：Name/strGroup/Code/Display_String/Description/Recommended_Action/Lookup/String/SN；与三选项AND，不搜另外八种flag。
- 无条件主动提交允许全表；重置只改草稿；Name ASC，50/页，>50软提示，不硬拦。无Tab/年度/状态/时间筛选。

### 5. 操作

8动作族：搜索开/关/遮罩/拖拽/系统返回、关键字输入/清空、3选项选择、重置、查询、返回、触底、失败重试。核心查询POST `{sessionId,pageNo,pageSize,filters}`。无详情、无ActionSheet、无业务写操作、无上传/删除/批量。RecommendedAction是文本不是指令执行。

### 6. 边界

[公共契约](#shared-contract)；空字段部分隐藏，10flag仍有占位；错误查询与没搜区分，选项失败只剩All不生成虚构值。字符串/Lookup匹配不按bool解释，不把N/Y自译为业务许可。TEST条目只读；未验证文件/外部设备或现场故障。

### 7. Web逐项对照

旧权威 `待移植/TQM/document/HologicErrorBrowse.html:267-315,455-484`→HandlerU.GetQueryResult。一级模块资料文档。
- 已还原：17字段（Name/strGroup/Code/8行为flag+String/SN/Display_String/Description/Recommended_Action/Lookup），三个动态选项，String取值过滤Display_String，九列关键字AND其余条件，Name排序。
- 已还原：全空条件也可query；新首次不自动查不等于禁止无条件提交。
- 平台差异/新增：50分页、加载/重试/准入。旧数据文本通过REPLACE拼JSON，新保留原文字，不评价原文是否合理。

## 本包问题与确认方法

- FILE-Q1：四页旧前端/当前后端无区域范围，是否对所有员工开放是业务确认项；不能为设计新增“维修工程师”角色。确认方法：总控权限范围清单结合指定有效账号只读查询；不看静态菜单可见性代替数据权限。
- FILE-Q2：MX16子块 `physicalViewSubBlock` 在API存在但前端未渲染，旧也只SELECT未渲染。若希望新增展示属业务决策，不应误报新迁移漏项。
- FILE-Q3：动态选项确切数据库值、字典是否含历史空白差异、本地文件能否打开均未运行验证。字段和匹配链已自包含；正式样本要取授权只读distinct结果，不凭行业补枚举。
