# 工作日历、记录填写与日历统计业务输入包

> 采集2026-11-29；仅静态读源码，不定位、不运行微信、不提交日历/统计请求。此包唯一route为工作日历，统计只是页内抽屉，没有独立“仪表盘/统计页”注册route。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0核心、P1主要、P2隐藏/技术上下文。

## /pages/Apply/quickapply/Calendar/Calendar

### 1. 页面定位、目标、谁何场景与一秒信息

- 以月/周/日查看工作状态日历；录入本人当日日历、修改本人已有记录，管理条件账号可选范围内人员并按部门/日期统计各状态天数。不是打卡考勤、补卡申请、任务评论或薪资统计。
- 核心信息：正在看哪位员工/哪一天、工作状态与时段、当日是否已有记录；统计核心是指定部门日期范围内各姓名的状态天数合计，不新增KPI。
- 准入先withPageAuth，再ensureAuthorization取真实授权context。后台 `GetCalendarWorkers/GetCalendarEvents`从session解析HR信息，管理条件 **Authority包含M或AS（区分大小写Ordinal）**，全国人员条件 **department包含GM**；两个条件不同，不能“Authority=GM即全国”。非管理强制本人；管理非全国时筛选人员department=当前myarea，myarea空则只本人。人员排除在职状态=离职，不额外排退休/挂。
- 当前人员列表/事件服务可查范围、写入本人限制均后台复核；统计接口只校验管理条件，再按请求Area（数据库部门列）查询，未套本人myarea限制。设计不得把它错误归纳成“管理只能统计本区域”。
- 链：QuickApplyController330-780、830-1451；表SC_CalendarTable、HRPersonalInfoTable、WeChatUserInfo；RefNo视图为GetRefNoForTravelTimeInput（Controller.cs:20、599-608），按LoginName=当前员工读取；新增另写dz_location并关联定位请求ID。业务写不在Controller以外独立Service，本文如实记录现架构。

### 2. 入口出口、完整route/query与刷新

- Home工作日历快捷入口/休假考勤模块→完整route，无query；直接深链仍先确认员工身份与授权。
- onLoad默认客户端今天、month、本人，先loadWorkers再loadEvents；进入自动wx.getLocation并保存/逆地理地址用于表单。onShow ensureDefaultWorkerLoaded会把查看人员恢复本人，若之前看他人会重新查本人，不保留选定他人。
- 无详情子route；点击日历事件或下方记录卡开本页修改抽屉。点击月格只是选日/邻月加载，不新建记录；新增总是取当前今天，不以所选历史日期补录。
- 月/周/日切换保留selectedDate；左右箭头按当前视图±月/7日/1日；今天回当前今天；日期标题分别月picker/±3年周选项/日picker，改变后重查窗口。
- 查询所选员工将日期游标重置今天再加载。下拉刷新重读人员并查选人；保存成功关entry抽屉、静默刷新当前事件。统计无业务跳转，表格值不可点击穿透到员工日历。
- 返回由overlay优先关stats再entry；页面goBack栈长>1 navigateBack1，否则Home。无保存后跨页刷新key。

### 3. 全量字段（事件、表单、隐藏提交、统计）

#### 3.1 查询与事件

|中文/准确键|类型格式单位|优先级|展示/编辑/必填|来源、枚举与空行为|
|---|---|---|---|---|
|当前员工 `currentUserLogin/currentUserName/currentUserDepartment`|string3键|P1|身份只读|服务器GetCalendarWorkers响应data.login/name/department，不信任前端自由输入|
|可管理 `canManage`|bool|P0|人员picker/查询/统计禁用条件|后台scope.CanManageCalendar|
|人员选项 `workerOptions[].login/value/label`|string3键|P0|管理可选|label姓名(login)，含占位请选择，当前本人可补入|
|选定日 `selectedDate`|yyyy-MM-dd|P0|点击日期/控件改变|客户端今天默认|
|视图 `currentView`|month/week/day|P1|三选|月/周/日，不是业务状态Tab|
|窗口 `start/end/login`|日期string/账号|P2|隐藏请求必填|按view生成，不分页|
|事件ID `id`|string|P2|隐藏修改键|SC_CalendarTable.ID|
|事件日期 `start/inputDate` → date|yyyy-MM-dd / yyyy/MM/dd|P0|只读|后端inputDate，异常日期前端丢弃|
|状态 `workstatus` → statusValue/title|enum string|P0|卡片/日历只读，抽屉可改|来自工作状态，显示下表12值；旧可能出差也兼容|
|原标题 `title`|string|P2|响应兼容|非整天按A/P前缀+状态，前端拆AM/PM，不当独立状态|
|时段 `AMorPM` → timeLabel|持久键AM/PM；显示可为全天|P0|只读，不可手选|完整天由Dates=1/1.0/1.00判定并显示全天，不存All；Edit不改原时段|
|天数 `Dates` → days|string，天|P0|卡片显示，编辑锁定/新增可填|1/1.0/1.00视整天；缺时段默认整天/半天|
|受付号 `RefNo` → refNo|string|P1|可见关联键，不可跳转|NA不显示；原select标准化空|
|地点 `WorkAddress` → workAddress|长string|P1|卡片/抽屉|只读时空不显示，表单可写|
|当日工作 `Report` → report|长string|P1|卡片/抽屉|空不显示；表单未显式maxlength，平台默认|
|当日总结 `Result` → result|长string|P1|仅修改抽屉展示/编辑|新增不显示，服务Edit才写Result|
|来日计划 `ScPlan` → plan|长string|P1|抽屉编辑|空可留；未显式maxlength|
|备注 `Note` → note|长string|P1|抽屉编辑|源数据库备注；未显式maxlength|
|节假日 `isLocal` → isLocal|Y/空→bool|P1|出差类型显示checkbox|文字标签节假日，不是地理本地标记|
|记录所有人 `LoginName` → ownerLogin|string|P2|隐藏|本人修改判断，不能管理代改|
|颜色 `color`|string|P2|响应辅助|非业务字段，不在设计包提颜色值|

原事件响应16键：id/title/start/color/LoginName/workstatus/RefNo/Dates/AMorPM/WorkAddress/Note/Report/ScPlan/Result/isLocal/inputDate；前端再派生日/周全天/时间线/预览，月格最多2事件标题，多余+N，选中日完整列表。

#### 3.2 新增/修改输入与完整提交键

|中文/页面键 → 请求准确键|类型/单位|优先级|可编辑/必填|条件/默认/来源|
|---|---|---|---|---|
|记录 `editingId` → `strID`|string|P2|隐藏，Edit必需|Add下午可传当天AM继承ID|
|日期 `_entryLegacyDate` → `strDate`|yyyy/M/d|P0|只读|Add今天，Edit原事件日期；无补录日期picker|
|工作状态 `entryStatusIndex` → `workstatus`|string枚举|P0|可选必填|请选择/坐班/市技/外技/市商/外商/库房/外出/居家/培训/待命/休假/病假|
|受付号 `entryRefNoIndex` → `RefNo`|string|P0|条件可选/必填|市技/外技/市商/外商/出差显示且必选；本人派工RefNo选项，可补原事件RefNo|
|节假日 `entryForm.isLocal` → `isLocal`|Y/空|P1|出差类checkbox非必填|默认false，改非出差清false|
|时间 `entryForm.timeLabel`|AM/PM|P0|只读、不提交|客户端按当前时刻推导；Add按服务器时刻重算，Edit不更新原AMorPM，改状态重算表单不代表持久时段改变|
|天数 `entryForm.days` → `CalendarDates`|数值string天|P0|Add可写，Edit控件只读；必填|上午默认1，下午.5；Edit改状态会重算并提交表单值，但服务不改原Dates；半天格式限制见第6节|
|地点 `entryForm.workAddress` → `WorkAddress`|string|P1|条件必填|市技/外技/市商/外商/出差/外出/培训/待命必填；缓存地址默认取逗号前2段|
|当日工作 `entryForm.report` → `Report`|string|P1|条件必填|外出/培训/库房必填|
|当日总结 `entryForm.result` → `Result`|string|P1|Edit可写非必填|Add隐藏/不写|
|来日计划 `entryForm.plan` → `Plan`|string|P1|可写非必填|后端映ScPlan|
|备注 `entryForm.note` → `Note`|string|P1|可写非必填|后端映备注|
|操作类型 → `EditorNew`|Add/Edit|P2|隐藏必需|不由标题猜，showResult决定前端提交|
|当前姓名 → `name`、当前login → `login`、当前部门 → `area`|string3键|P2|隐藏传递|后台忽略前端身份，强制session本人name/login/department|
|地址原文 `_cachedLocationDescription` → `address`|string|P2|隐藏|原完整逆解析地址，用location_discription，与可编辑WorkAddress不同|
|会话 → `sessionId`|string|P2|隐藏必填|auth|

表单可操作9项：状态、出差号、节假日、天数、地点、工作、总结、计划、备注，其中总结仅Edit。完整POST键17个：sessionId、strID、strDate、name、login、address、area、workstatus、RefNo、WorkAddress、Report、Plan、Note、CalendarDates、EditorNew、Result、isLocal，不含只读timeLabel。

工作状态选项显示对应

|提交值|用户文案|
|---|---|
|坐班|坐班|
|市技|出差(市内技术)|
|外技|出差(外埠技术)|
|市商|出差(市内商务)|
|外商|出差(外埠商务)|
|库房|库房|
|外出|外出办事|
|居家|居家办公|
|培训|培训|
|待命|待命|
|休假|休假|
|病假|病假|

#### 3.3 统计字段、口径与缺列

|中文/准确键|类型/单位|优先级|输入/显示|实际口径|
|---|---|---|---|---|
|开始 `StartDate`|yyyy-MM-dd|P0|必填picker|inputDate DATE>=开始|
|结束 `EndDate`|yyyy-MM-dd|P0|必填picker|inputDate DATE<=结束，服务拒结束早于开始|
|部门 `Area`|string|P0|必选|SC_CalendarTable.部门精确等值；选项办公室/北京/成都/广州/上海/沈阳/西安，另请选择|
|姓名 `name`|string|P0|行只读|GROUP BY 姓名，不是按login分组，同名可能合并|
|坐班 `zuoban`|decimal天|P1|列|工作状态=坐班的Dates有效值和|
|出差 `chuchai`、`shiji/waiji/shishang/waishang`|5个decimal天|P1|前端合并一列出差|将通用出差+市技+外技+市商+外商相加|
|库房 `kufang`|decimal天|P1|列|工作状态=库房|
|外出 `waichu`|decimal天|P1|列|=外出|
|居家 `jujia`|decimal天|P1|列|=居家|
|待命 `daimin`|decimal天|P1|列|=待命；键拼写daimin|
|培训 `peixun`|decimal天|P1|列|=培训|
|休假 `xiujia`|decimal天|P1|列|=休假|
|其它 `qita`|decimal天|P2|API有、前端忽略|=其它|
|病假 `bingjia`|decimal天|P2|API有、前端忽略|=病假，不能纳入当前显示合计|
|前端合计 `total`|string化number天|P0|只读|上述8显示列之和，不含qita/bingjia|

SQL Dates仅1/1.0/1.00→1，0.5/.5/0.50/0.500→0.5，其余含异常值→0；聚合DECIMAL(10,1)。显示姓名+8类别+合计10列，API name+14数值（出差5+其余9）共15键。当前统计不包含工作日应出勤、比率、绩效、收费或收入，无跳转钻取。

### 4. 所有搜索、默认、排序、分页、Tab

- 人员picker只管理可改，选定后点“查询”才请求并回今天。普通员工按钮呈禁用且事件会提示“当前账号只能查看本人日历”。无关键字/状态/设备/区域搜索。
- 月视图42格，从本月1号所在周日开始；请求边界为网格开始前1日到网格开始+42日，后端含两端，稍宽于实际显示。周请求周日前1日到周日+7日；日请求当天前1日到当天+1日；后台按目标login+inputDate DATE>=start<=end。无分页，加载整个窗口。
- 每日先全天、再时段文本排序；后端inputDate ASC、AM先PM后、ID ASC。周/日时间轴只8:00–18:00；展示半日切线旅行类14:00、非旅行13:00，而保存规则旅行仅字面出差14:00其余12:00，二者明确不同。
- 统计默认起止空、部门请选择；不自动运行，必须三项。SQL按姓名ASC；表头name/8显示类别/total均可点排序，首次升序再次降序，前端本地排序无新查询。统计无分页/Tab/跳转。

### 5. 全部操作、抽屉、校验、确认与保存副作用

动作族22项：人员选择、查询、统计开/关、新增、前区间/后区间、今天、快速月/周/日选择、月/周/日切换、日期格选择、事件/记录卡修改、工作状态选择、RefNo选择、节假日勾选、天数输入、地点/工作/总结/计划/备注输入、保存、entry取消、统计日期/部门输入、运行统计、统计表头排序、返回、下拉/认证重试。无ActionSheet、无附件上传、无批量删除、无评论。

#### 新增与修改

- **核心新增**先GetCalendarEntriesByDate `{sessionId,date:客户端今天yyyy/M/d}`查本人：当前AM已有任何记录就阻“当天日历已经输入，请点击当天记录进行修改”；当前PM仅有一条非PM可继承，新建半日，已有PM或≥2条阻“当天下午日历已经输入，请点击当天记录进行修改”。新增不根据月格日期补历史，当前没有补录入口。
- 状态变化会重算默认days/timeLabel，并重新取本人RefNo；编辑状态变化也会改前端只读days/timeLabel，但服务Edit不更新Dates/AMorPM，此处表单看值与实际持久值可能不一致。
- 基础校验：必须选择状态、天数不能为空、格式仅整数或.0/.5；非休假/培训只能1或.5；PM非多日只能.5。旅行类要RefNo、八类要地点、三类要工作内容。修改owner不是当前login→“日历只能本人修改”，后台亦查ID.owner复核。
- 保存确认原文：title“保存提醒”，content“确实要保存日历吗？”。POST `/api/QuickApply/SaveCalendarEntry`完整17键见第3节。isSubmitting锁重复/关entry；服务EditorNew只Add/Edit，日期可解析，身份强制当前员工。
- Add事务写SC_CalendarTable（姓名/LoginName/部门/日期/工作状态/RefNo/inputDate/AMorPM/Dates/地点/备注/输入人/输入日期/location/Report/ScPlan/location_discription/isLocal）。本人有phone还先写dz_location请求(is_location0,mobile,Name,RefNo,Localtion_type=mobile工作日历,req_time)，结果ID关联location，不代表GPS已回传成功。
- AM多日：每整日写Dates1/AM，末.5写下一日AM。PM：继承原AM改Dates.5，当前日写PM.5，后续整日和末日按旧拆法写AM；后续行未带isLocal（而首日有），不能假设节假日勾选复制所有天。服务用当前服务器小时，只有字面“出差”14:00，其余状态含市技/外技/市商/外商均12:00；页面默认也此规则。
- Edit仅更新工作状态/RefNo/地点/备注/Report/ScPlan/isLocal/Result，日期/Dates/AMorPM不改。成功“已成功修改日历！”或“已成功保存新日历！”并重查事件；失败Toast保留抽屉。

#### 统计

- 非管理“当前账号无权查看统计”；有权限只开抽屉，无自动请求。部门未选“必须选择部门”，日期空“开始日期和结束日期都不能为空”；服务另校验结束>=开始。
- POST `/api/QuickApply/GetCalendarStats` `{sessionId,StartDate,EndDate,Area}`；返回name与14值，前端合并出差与计算total。isStatsLoading只用于状态/阻关闭，runStats入口未先return防重；不可宣称重复查询合并。
- 无数据时statsRows=[]，WXML没有专用统计空文案；失败保留旧statsRows并Toast“统计失败”，可能旧结果与新输入范围并存，应明示“已应用范围”并非现有字段能力，不能擅自加UI。

#### 定位

进入与新增缺地址时自动wx.getLocation(gcj02高精度15秒)，helper SaveLocation写myLocationTable（非本页日历主表）、逆地理补地址；失败默认静默，用户可手填WorkAddress，不阻无地点必填类型。原完整地址address隐藏存location_discription，可编辑地点默认前2段。此route并不提供微信定位授权设置按钮。

### 6. 全边界、禁用、时间、重复与TEST

- 初次权限失败Toast并return，可能停未初始化页面；公共auth-state检测/重试；事件取数失败清事件再显示“当前日期暂无记录”，与真空依靠Toast区分；无事件失败专用重试卡，用户下拉/切日期重查。
- 前端/后端多日集合实际仅休假/培训，文案“非休假/病假/培训”仍提病假，但病假并未获多日放行，不能写成病假可一次多日。日期/时段与服务器时区取当前时间，跨午/跨日开抽屉后提交服务器可重新判PM，依最终服务为准。
- 显示时间轴非旅行13点与实际保存12点差异、修改状态前端days变而服务不变均为当前确定契约不一致；不是视觉问题。
- 记录长文本后端按实际DB列最大长度TrimToColumnLength裁切，前端textarea未显式maxlength，无法从页面保证长文全存；必须用实际列定义才可确定上限。WorkAddress用于列表前端为原值，缓存默认地址仅前两段。
- 加载的人员范围和统计范围不是同一筛选；没有经理替别人写功能，后端强制本人。UI打开他人entry可查看完整工作/总结/计划/备注，但提交拒绝。
- 后端可给GetCalendarEvents和GetCalendarEntriesByDate注TEST测试记录，按普通事件打开；任何Save请求含TEST/test-card-debug被全局写保护拒绝，不能为测试条目绕过owner/日期限制。统计与options不注测试值；测试EntriesByDate可能使前端认为当天已存在记录，须独立说明测试模式影响，不能把其算真实已填。
- 未运行GPS、未写日历/定位请求、未查真实同名员工/异常Dates；统计结果并非已核验人事考勤账。

### 7. 旧Web逐项对照、状态与确切差异

旧移动权威 `待移植/TQM/home/calander.html`；实际handler `待移植/tools/CalendarFormatnew.ashx:26-63`、Handler.GetworkerforArea、HandlerU.GetQueryResult/CalendarSave(1661-1799)/CalendarCount(1802-1815)、Handler.myworksPositionSave。一级模块Home工作日历/休假考勤。没有采用PC同名不同handler替代。

|旧字段/操作|当前|还原状态/证据|
|---|---|---|
|月/周/日、prev/next/today、选员工、事件详情12字段、当日新增/本人修改|都有；新可快速日期控件和下方全记录|已还原核心/新增辅助；旧613-681，新WXML|
|旧管理M/AS可查，department含GM传All；GetworkerforArea部门=负责区域、排离职|新服务端同档位/同值来源并限制Events跨员工|已还原范围；不能推为AuthorityGM全国|
|CalendarFormatnew只Dates文本1.0视全天，日期严格>start/<end|新1/1.0/1.00均全天，请求窗口更宽且>=/<=|部分还原/边界扩展；需1、1.00与月边界样本核对|
|旧输入状态12类、旅行RefNo/isLocal、当日工作/总结/来日计划/备注；保存字面出差14其余12|新同表同写键、同拆日与所有人校验后台化|已还原核心|
|旧UI日期change只休假/培训多日，状态change短暂允许病假|新实际仅休假/培训；错误文案仍提病假|契约不明确，记录真实路径不凭文案放行|
|旧进页GPS写LocationTable，Localtion_type=myCalendargaode，再update地址|新helper按Calendar路由写myLocationTable，后端补Address|部分还原/数据来源表变化，旧calander422-445，新SaveLocation815-872；需确认其他定位查询是否依赖旧表|
|旧CalendarCount返回坐班/四旅行/库房/外出/居家/其它/病假/休假，缺chuchai/daimin/peixun；旧JS直接读三键，单元格为undefined，Number(undefined)使合计NaN|新API补全14指标；前端合并通用出差+四旅行，显示姓名+8类别+合计10列|明确修正，非逐SQL等价；旧待移植/tools/HandlerU.ashx:1802-1815、待移植/TQM/home/calander.html:1108-1121；新Controller714-759、JS640-662|
|旧JS的合计公式未引用qita/bingjia，但因上述缺键实际合计为NaN|新合计仍不含这两类，休假只计工作状态=休假|公式取项范围延续，不代表旧合计数值有效或与新值相等|
|旧统计部门任选，无where区域权限|新管理准入但仍任部门Area精确|已还原UI可用范围；服务授权加强，非“统计仅本区域”|
|旧浏览器直接SQL/前端身份参数|新固定查询/会话本人/事务|平台差异；date/time/定位副作用仍须业务验收|

## 本route待确认与计数

- CAL-Q1（事实已核）：当前出差合并通用出差+四旅行，补全待命/培训；合计只加8个显示类别，不含病假/其它，两者也不并入休假。旧SQL缺chuchai/daimin/peixun，旧JS对应undefined且合计NaN；当前是明确修正，不是旧有效统计数值的逐项还原。真实统计值未查库，不编“应出勤”。
- CAL-Q2：Calendar定位从LocationTable变myLocationTable是否影响旧下游，需查读取myCalendargaode的实际SQL/视图后由用户决定；本轮未写定位。
- CAL-Q3：已核事实为时间轴旅行五值14点、非旅行13点；新增默认及Add保存仅字面出差14点，其余12点，达到分界即PM。Edit改状态只重算表单days/timeLabel，不改原日期/Dates/AMorPM；不把这两条不同代码路径交用户猜。病假多日文案的另项仍按第6节记录，不在此定新规则。证据JS425-457/518-525/1590-1609与Controller1046-1075/1447-1451。
- CAL-Q4：新日期窗口含端点与全天识别扩展、同名统计合并、仅认可特定Dates文本均需真实边界样本确认；无新增报表KPI推断。
- 计数：事件响应16键；完整保存17键；表单9项（部分条件/状态显示）；状态12值；统计输入3项、API15字段、显示10列；动作族22。无独立统计route、无任务评论、无附件上传。
