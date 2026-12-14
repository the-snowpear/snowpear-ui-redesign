# /pages/CRM/CRMBrowse/CRMBrowse

## 1. 页面定位与用户目标

CRM客户设备关系记录列表，查看最近更新或按业务条件查设备现状/责任并进详情。权威旧源仓库 `待移植/TQM/crm/CRMBrowse.html`，一级模块“CRM”；后端旧仓库HandlerU.GetCRMList，不用外部TQM版本。

当前 `/api/CRM/GetCRMBrowseList`、`GetCRMSearchOptions`，源CustomerRelationMannageView1。数据范围由服务端HR会话：Authority大写子串GM全国；否则M或AS→Area等于myarea原值（空也=空，不回退所在区，无成都兼西安）；其它→PersonInCharge/PersonInCharge05/PersonInChargeSales/08/09五列OR LIKE本人姓名。总部/特殊login不自动全国。证据Controller CRM.cs:961-981,1056-1097,1165-1200；旧ready:278-289。详情读取范围不复用此列表规则。

## 2. 入口与出口

Home CRM模块→此route无query；卡片取sApparatusId→`/pages/CRM/CRMDetail/CRMDetail?sApparatusId={encodeURIComponent}`；空ID提示“缺少设备编号”。旧是 `CRMDetail.html?ID={设备ID&Model=型号的编码串}`，新不再解析拼在ID里的Model。

返回按钮抽屉开则先关，否则navigateBack，无Home兜底。详情返回列表onShow只同步导航布局，不自动重查业务数据；没有eventChannel/刷新标记。使用日志SaveUsedlog记真实route，失败静默。

## 3. 信息模块与字段全量表

P0识别、P1主业务、P2补充，所有字段只读/非必填；API接受大小写兼容，trim，空用卡片指定占位。

|中文名/API键 ← 源列|类型/格式/单位|优先级、可见位置|
|---|---|---|
|记录ID id ← SApparatusID|string|P0内部key，不另显示|
|设备编号 sApparatusId ← SApparatusID|string|P0导航键，列表未单列|
|医院/用户 customerName ← CustomerName|string|P0标题，空“未命名医院”|
|ModelSN modelSN ← ModelSN|string|P1与型号合并deviceText，以--连接|
|设备型号 apparatusModel ← ApparatusModel|string|P1合并设备|
|厂家 producer ← Producer|string|P1与type合并producerText|
|BU/类型 type ← TYPE|string|P1合并厂家/类型|
|授权 authorization ← shouquan|string|P1与关注/责任姓名合并workerText|
|关注度 attention ← guanzhudu|string|P1合并责任|
|责任人 worker ← PersonInChargeSales|string|P1合并责任|
|现状 maintenanceStatus ← 维修情况|长文，API不截200|P1状态标签+现状行，空“---”|
|事件级别 itemClass ← Class|string|P1用于levelText/业务级别判定，WXML不单独文字展示|
|区域 area ← Area|string|P2JS保留未单列|
|省份 region ← Region|string|P2JS保留未单列|
|更新日期 updateDate ← Date|yyyy-MM-dd|P2JS保留未单列|
|总量 totalCount|整数条|P1标题计数|
|结果标题 resultTitle|string|P2最近更新/CRM查询|
|超量提示 showManyResultTip|totalCount>100|P1常驻提示，不阻止看记录|

接口有但decorateCRMList未保留/未呈现：City→city、保修类型→warrantyType、ScheduleResult→scheduleResult、SchedulePlan→schedulePlan；这些详情API另有展示，不是此列表可见卡字段。pageNo/pageSize/hasMore元数据。原旧GetCRMList还取保修结束时间、Progress、Service_Type、Scheme1、StatusInUse、CustomerID、tqtype、typename、TubeStatus，旧卡本身不显示；新列表DTO没有这些额外列，不把旧SELECT自动等于旧可见列。

## 4. 筛选搜索排序与Tab

|中文/请求filters键|默认、候选、锁定|实际匹配|
|---|---|---|
|关键字 keyword（顶层请求）|空|12列OR：PersonInChargeSales/CustomerName/ApparatusModel/维修情况/保修类型/ScheduleResult/Producer/shouquan/SchedulePlan/Area/Region/City；NVARCHAR(MAX)全文|
|区域 area|M/AS默认myarea，其余All；视图distinct当前范围|Area LIKE|
|省份 region|All；视图distinct受区域/BU/厂家|Region LIKE|
|BU bu|All；视图TYPE优先|TYPE LIKE|
|厂家 producer|All；视图distinct|Producer LIKE|
|设备型号 apparatusModel|All；视图distinct，当前只有picker|ApparatusModel LIKE|
|责任人 worker|普通员工锁本人；M/AS/GM All可选；HR部门·姓名展示，提交姓名|销售/销售08/销售09三列OR LIKE；不是列表权限的五列|
|事件级别 itemClass|All；视图Class distinct|Class LIKE|
|关注度 attention|All；视图guanzhudu distinct|guanzhudu LIKE|
|授权 authorization|All；视图shouquan distinct|shouquan LIKE|
|用户名 customerName|空文本|CustomerName LIKE|
|更新从 updateDateFrom|空 date|CONVERT(date,Date)>=起日|
|更新至 updateDateTo|空 date|CONVERT(date,Date)<=止日|

无Tab。初进并行取候选与default最近更新TOP50，固定Date DESC，pageSize50、hasMore=false；search分页20（后端max100），仍Date DESC，无相同Date主键兜底（边界重复排序稳定性未实测）。抽屉查询会把keyword和全部结构条件同时AND，不像旧关键词按钮与结构化互斥；Enter也走submitFilter。区域/BU/厂家改变联动options，省份只改本地选值；所有下拉是单选，不能自由输入型号。

“重置”回初始服务端defaultFilters，不立即查；再次开抽屉回已应用条件；候选异步sequence丢弃旧返回。没有下拉刷新实现/JSON启用，列表更新靠重新查询；上拉和重试走pagination。

## 5. 交互操作清单

核心进页最近50、打开/关闭筛选、输入keyword与用户名、13筛选控件、清keyword/用户名、重置、查询、整卡详情、上拉、失败重试、返回。所有筛选/查询只读无确认、无新增/删除/保存；无ActionSheet/导出/文件入口。

GetCRMSearchOptions传area/region/bu/producer，并与同一scope筛候选；HR责任人候选非离职/退休且所在部门至少有正式员工，按部门/name，姓名去重。查询提交先关抽屉，成功Toast“已应用搜索条件”，失败不误报；>100提示“查询到记录数超100个，为更好浏览，请选择合适条件查询！”而仍分页显示。抽屉可遮罩/关闭/手柄/系统返回关闭。

## 6. 状态与边界场景

首次骨架；成功0条“暂无CRM记录/当前筛选条件下没有匹配的客户设备记录”；整页失败重试刷新、追加失败保留卡片可重试、无更多。统一withPageAuth；业务requestCRMApi本身success=false只throwError，不调用auth.handleUnauthorized，返回前台认证会再统一核验；不能宣称所有中途鉴权失败都立刻业务重登。

责任人锁定在UI与default选项，服务端列表始终附角色范围；但search worker未再次强制本人（只范围不可越）。空myarea仍Area=''，不自动全国。日期picker无倒序校验，服务端无效日期忽略（不是报错）；空/all不加条件。列表generation防过期查询，卸载dispose。未实测DB全文、同Date分页和字典缺列fallback。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/需决策|
|---|---|---|
|已还原|ready GM全国/M-AS myarea/普通五列相关、最近更新50、客户/设备/厂家/责任/现状卡字段|旧CRMBrowse:278-303,448-507；旧HandlerU:2329-2348；新Controller范围/SQL和WXML|
|已还原|不采用旧未调用GetAuthority中的成都/西安扩展，不凭总部账号扩大|旧GetAuthority:330-375无ready调用；新BuildCRMBrowseListScope|
|部分还原|旧型号editableSelect允许选择或输入关键字；当前只有单选picker，后端LIKE仍支持文字但页面无输入入口|旧CRMBrowse:510-535；新WXML:220，JS onFilterApparatusModelChange；是否恢复文本需产品决定|
|已还原|旧BU/厂家/区域/省份均普通单选select，当前picker单选；handler虽支持逗号拆分，不能据此虚构页面有多选|旧CRMBrowse.html:119-157无multiple属性；当前WXML:210-220；本项无需产品猜测|
|平台差异|旧关键词按钮单独查询、结构提交清keyword；当前合并AND；旧>=100不绘卡并alert，当前>100提示仍分页（恰100无提示）|旧:462-502,550-561,799-859；新submitFilter/Controller search；行为差异已确证，不让用户猜|
|平台差异|旧Date > 起日、<止日（datetime），当前date>=/<=含全天；范围边界扩大|旧CRMBrowse:801-811；新Controller:1316-1332；需确认日期口径|
|新增|服务端权限/参数化、全文不截断、错误重试/分页|当前源码事实；未运行同库黄金测试|
|无法确认|真实Class/授权/关注候选、视图字段缺失fallback与旧IIS额外权限|禁止DB本次未查|
