# 实时出差与未完成任务资料包

基线2026-11-29工作区。三条route各自完整模板；当前共用factory `pages/Home/DispatchTaskList/shared.js`只覆盖未到达/未完成，不套给TravelList。未采样式，未查生产视图定义，未启动任何服务。

## 实时出差（维修工程师/巡访业务） — `pages/Home/TravelList/TravelList`

### 1. 页面定位与用户目标

员工查看正在维修工程师或巡访业务的在途工单集合，点开真实工单流程。不是出差申请或自己的个人行程列表。category决定业务集合；后台仅员工正式/试用准入，没有区域/M/本人过滤，全国可查。核心为出差人、客户设备、目的/故障、出发日期、RefNo。

### 2. 入口与出口

Home实时维修入口带`category=engineer`，巡访带`category=business`。前端仅字面business（忽略大小写）采用业务模式，其他值默认engineer；后端实际API category只接受engineer/business，未知category_invalid。卡片原始RefNo非空才跳 `/pages/Home/DispatchDetail/DispatchDetail?refNo=`，不直接跳巡访详情；返回上一层，短栈Home。onShow二次展示静默刷当前category，保留滚动不重播；日志SaveUsedlog静默失败。

### 3. 信息模块与字段全量表

|业务名|API键→前端键|格式/单位|层级、读写、空长文本|
|---|---|---|---|
|派工号|RefNo→rawRefNo/refNo|string|核心只读，空显示--但raw空阻导航|
|人员|RequesterBy→requesterBy|string|核心只读；空--；无头像用姓名首字，姓名空?|
|头像|PhotoFile→avatarUrl|URL/本地缓存|string次要只读；HR按姓名**唯一1人**才取头像，重名留空，加载失败回姓名首字|
|客户|CustomerName→customerName|string|核心只读，空--|
|设备型号|ApparatusModel→deviceName|string|核心只读，空--|
|BU|BU→deviceType，areaText末段|string|次要只读，空--不显示类型标签|
|故障/目的|TroubleDescription→troubleDescription|string长文本|核心只读；engineer标签故障，business目的；后端仅清旧换行/制表/空格，不改反斜杠|
|故障/申请日期|FailureDateText→failureDateText|yyyy-MM-dd|核心只读；engineer标签故障日期，business申请日期，源仍FailureDate|
|出发日期|TravelDateText→travelDateText|yyyy-MM-dd|核心只读；GetTravelTimeView.出发日期|
|区域|Area→areaText第一段|string|次要只读，与Region/BU去空拼 /|
|省份|Region→areaText第二段|string|次要只读，空段去除|

字段 **11**。travelCount=返回totalCount（本列表工单行数），不是唯一在途人员数；前端列表id/refNo、badgeText等技术派生不新增业务字段。没有金额、数量编辑。

### 4. 筛选搜索排序与Tab

无筛选/搜索/Tab/分页，category在路由入口固定，页面没有模式切换按钮。`GetTravelList{category}` → `{category,title,list,totalCount}`。源GetTravelTimeView，回程到达IS NULL、CONVERT(date,出发日期)>2026-01-01；engineer额外DsipatchStatus='0'且RefNo不以TQV/TQR开头，business仅RefNo以TQV开头，不加DsipatchStatus=0。出发日期DESC、RefNo DESC，可能一人多行。Home实时人数用**回程出发**IS NULL、名字去重，与本列表**回程到达**IS NULL不同，不应强行共用同一计数。

### 5. 交互操作清单

1. 按入口category自动加载。2. onShow返回静默刷新。3. 下拉重新鉴权并刷新。4. 内部auth-state失败重试（retryAuth）。5. 点卡跳工单。6. 头像失败回首字（显示回退，不是业务写）。7. 返回。**7项**。无新增、编辑、复制、拨号、附件、批量、导出。

### 6. 状态与边界场景

公共withPageAuth外还有ensureTravelReady/authState准入，身份改变重建页面；在途响应用cache上下文检查。首次骨架；engineer空暂无在途维修记录，business暂无在途巡访记录；首次普通失败清列表+toast，界面随后仍用正常空态文案，**没有独立列表error重试按钮**，只能下拉。静默失败保留旧列表但身份失效仍处理。加载互斥；无金额/日期输入；2026-01-01严格>整日是硬编码截止，不随今天滚动。

### 7. Web端对照说明

**已还原**：旧home/RealtimeEngneer.html正常实时模式及RealtimeBusiness.html分别看维修/巡访，点RefNo进DispatchDetail；当前同源GetTravelTimeView，保留不同TQV过滤。**新增功能**：唯一姓名头像与下载缓存、两源合一category路由，非新增业务权限。**平台差异/需确认替代方案**：旧全量页面重进重查，现返回静默刷新；**无法确认**：视图对旅途记录聚合与过期数据真实值未查DB，不能凭“正在”字面编超过X小时阈值。证据当前TravelList.js:13-55,157-189,276-335,471-579；HomeDashboardTravelRepository.cs:88-104；旧home两页实际HandlerU请求（待移植版）。

## 未到达派工 — `pages/Home/NoArrivalDispatch/NoArrivalDispatch`

### 1. 页面定位与用户目标

从Home待办查未到达任务，查到工单后进入流程完成到达等动作。集合由 `没有到达派工View`定义，当前路由不计算“超时N小时”。全国只认Authority含GM或login精确命中`SPECIAL_ACCOUNT_A/B`；非全国M/AS按负责区域Area，其他RequesterBy LIKE本人。LocatedArea总部不自动全国。

### 2. 入口与出口

Home待办“未到达派工”，无query；旧相当RealtimeEngneer.html?strS=noArrive。factory endpoint=`/api/HomeDashboard/GetNoArrivalDispatchList`；卡片跳 `/pages/Home/DispatchDetail/DispatchDetail?refNo=`；返回上一层短栈Home。onShow只同步导航，**不自动回刷详情改变**；下拉可重新查。

### 3. 信息模块与字段全量表

|业务名|源→前端键|格式、层级、读写、空|
|---|---|---|
|RefNo|RefNo→refNo/id|string核心只读，空--；有效号才导航|
|出差人|RequesterBy→requesterBy|string核心只读，空--|
|职务|Duty→duty|string次要只读，非空显示| 
|头像|PhotoFile→avatarUrl|string次只读，HR姓名唯一才取，失败回姓名首字；姓名空?|
|客户|CustomerName→customerName|string核心只读，空--|
|设备|ApparatusModel→modelName|string核心只读，空--|
|BU|BU→modelType|string次，空--时隐藏类型标签|
|故障描述|TroubleDescription→troubleDescription|string长文本核心只读，空--|
|故障日期|FailureDateText→failureDateText|yyyy-MM-dd核心只读|
|出发日期|TravelDateText→secondaryDateText|yyyy-MM-dd核心只读，**固定源DispatchDate**，不是同视图的出发日期候选|

字段 **10**。factory另生成apparatusModel=`BU--型号`兼容串，本页WXML用拆分modelName/modelType；不是又多一个设备业务字段。总数COUNT同where，空无角色提示。

### 4. 筛选搜索排序与Tab

无用户筛选、keyword、Tab；20/页，API `{pageNo,pageSize}`，最大归Controller NormalizePaging；same范围count/list。排序DispatchDate优先（列不存在按候选派工/申请/故障等日期），DESC、RefNo DESC。未到达/超时逻辑在视图，不在此查询外加日期窗口或客户端告警。

### 5. 交互操作清单

1. 进入自动查。2. 下拉重载。3. 触底下一页。4. 首次/追加失败重试（加载时直接return）。5. 点卡进入工单。6. 头像失败回首字。7. 返回。**7项**。无本页到达确认按钮、没有附件/复制/拨号/批量。

### 6. 状态与边界场景

首次骨架；空“暂无未到达派工/当前没有需要处理的未到达派工，稍后下拉刷新看看”；失败“加载未到达派工失败/网络开了个小差，请点击按钮重新获取最新任务”，含重试；成功空也显示重试刷新按钮，但handler走pagination.retry()且当前无errorPhase时不发请求，故成功空态该按钮实际无刷新；追加错误list-load-state保留已有卡；身份失败统一处理，disposal防旧写回。没有用户输入日期或金额；跨页回来未刷新属于当前实际协议，不假设已更新。

### 7. Web端对照说明

**已还原**：旧RealtimeEngneer.html:189-218对GM/特定账号/M/AS/本人分流、strS=noArrive选择源视图；当前BuildNoArrivalDispatchWhereSql完全保留，不把总部额外放全国。字段客户/人员/BU设备/故障/双日期均保留，新增Duty/头像。**平台差异**：分页20与内联重试；**无法确认/需拍板**：Home描述“超时未到场”未给客户端小时阈值，需查视图定义确定实际阈值，而不是凭产品常识写24/48小时。证据NoArrivalDispatch.js、shared.js:52-88,219-378、WXML:59-125，Controller:768-833,7920-7987。

## 未完成派工 — `pages/Home/NoFinishDispatch/NoFinishDispatch`

### 1. 页面定位与用户目标

Home未完成派工清单，按 `未完成派工View`当前集合看尚未完成工单、进入流程。权限与本页后端明确三分支：GM或两个特定login全国，非全国M/AS负责区域，其余本人RequesterBy LIKE；不因为与未到达共用factory而省略此规则。一秒核心人员、工单、客户设备、故障和出发日。

### 2. 入口与出口

Home待办未完成派工，旧RealtimeEngneer.html?strS=noFinish；当前无query。factory endpoint GetNoFinishDispatchList，卡片编码refNo进DispatchDetail。返回上一层短栈Home；onShow只同步导航，无自动回刷，必须下拉更新。与DispatchBrowse每次onShow静默刷新不同。

### 3. 信息模块与字段全量表

|业务名|源→前端键|格式/层级/读写/空|
|---|---|---|
|工单|RefNo→refNo/id|string核心只读，空--|
|人员|RequesterBy→requesterBy|string核心只读，空--|
|客户|CustomerName→customerName|string核心只读，空--|
|机型|ApparatusModel→modelName|string核心只读|
|BU|BU→modelType|string次只读，空隐藏标签|
|故障|TroubleDescription/优先TroubleDescription1→troubleDescription|string长文本核心只读|
|故障日期|FailureDateText（优先FailureDate1）→failureDateText|yyyy-MM-dd核心只读|
|出发日期|TravelDateText（固定DispatchDate）→secondaryDateText|yyyy-MM-dd核心只读|

字段 **8**。factory支持Duty/PhotoFile但GetNoFinishDispatchList SQL**未返回**，本页WXML也没有职务行，头像必然走姓名首字（若全局测试注入另当别论）。不能因为共用factory把未到达头像/职务能力记为此页已提供。

### 4. 筛选搜索排序与Tab

无筛选/搜索/Tab。20/页，count/list同本页权限，排序优先视图**出发日期**，回退出发日期1/TravelDate/LeaveDate/DepartureDate/FailureDate/CreateDate，DESC、RefNo DESC；但卡片出发日期展示仍取DispatchDate，两列可能不同，此API/显示排序口径脱节保留说明。未完成定义内藏视图，未运行确认，不编“解决状态未/中”等外部条件。

### 5. 交互操作清单

1. 首次自动查。2. 下拉重载。3. 触底。4. 初次/追加错误重试。5. 卡片工单跳转。6. 头像占位失败回退handler（通常无图片事件）。7. 返回。**7项**。本页无技术关闭/报销/附件/拨号/复制/批量操作，它们在详情页而不是在列表卡隐藏actionSheet。

### 6. 状态与边界场景

首屏骨架；空“暂无未完成派工/当前没有需要处理的未完成派工，稍后下拉刷新看看”；错误加载失败与重试；成功空也有“重试刷新”按钮，但retry()无errorPhase时不请求，实际需下拉刷新；追加loading/error/finished；登录失效统一auth；并发分页互斥，身份换上下文丢旧响应。无可编辑日期、金额、数量；故障长文本只源取值，未人为截短。后端无额外2026 cutoff，视图可能自带，不能从TravelList移植同截止。

### 7. Web端对照说明

**已还原**：旧noFinish参数选择未完成派工View、三分支权限及原双日期/故障字段；当前保留源。**新增功能**：公共分页重试、姓名首字占位，不等于实际档案头像已返回。**已核实的日期来源差异**：卡片标签“出发日期”固定取DispatchDate，排序优先视图出发日期，不能将两者当同一来源；生产列是否同值及如何派生未核，归schema/视图验证边界，不让用户猜列含义。**其它未验证项**：旧HandlerU.noFinish把ApparatusName别名ApparatusModel，当前SQL优先视图ApparatusModel再回退ApparatusName，若两列并存取值口径不同需确认；视图实际“未完成”状态及时间阈值需数据库只读确认，当前静态不能定。证据NoFinishDispatch.js/WXML、shared.js、Controller:837-902,7991-8014；旧RealtimeEngneer.html。

## 旧源与验证边界

旧一级模块 **Home home**：RealtimeEngneer.html（普通/noArrive/noFinish三模式）、RealtimeBusiness.html，实际调用待移植tools/HandlerU.ashx。当前依赖GetTravelTimeView、没有到达派工View、未完成派工View、HRPersonalInfoTable；只读源码，不保证这些视图在真实TQ的定义/数据与静态候选一致。3route字段11/10/8，操作7/7/7。
