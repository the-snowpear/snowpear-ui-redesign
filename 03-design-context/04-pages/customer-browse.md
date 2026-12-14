# /pages/Other/UserBrowse/UserBrowse

## 1. 页面定位与用户目标

标题“用户查询”，查询客户/医院基础档案并打开详情或新建。不是员工账户。当前 `createDirectoryPage('user')` → POST `/api/LegacyDirectory/GetBrowseList` kind=user → `LegacyDirectoryService.BuildQuery` → `CustomerTableView`，强制 `(AccountIF IS NULL OR AccountIF='')`。页面未按区域、部门或负责人限制数据；登录/正式或试用员工准入仍执行。证据 `pages/Other/UserBrowse/UserBrowse.js:1-4`、`Services/LegacyDirectory/LegacyDirectoryService.cs:65-76`。

旧一级模块为 PC TQ“用户管理”（源 `D:/Project/webdatabase/TQ/CustomerBrowse.html`），移动首页“其他/用户查询”只是入口别名，不能拿同名移动页当完整旧源。

## 2. 入口与出口

- Home其他入口 `/pages/Other/UserBrowse/UserBrowse`，无业务query（`pages/Home/Home.js:722`）。
- 卡片→`/pages/Other/UserDetail/UserDetail?id={CustomerID}`；新增→同route无id。原Web分别为 `CustomerDetail.html?CustomerID=` 与列表内新增弹窗。
- 返回详情后 `_returnRefresh && _applied` 才重查已提交筛选，保持筛选快照；无选择器回调、无eventChannel、无返回客户对象。返回兜底及准入见 [目录公共契约](directory-shared.md)。

## 3. 信息模块与字段全量表

信息优先级P0=识别/核心操作，P1=主要业务，P2=补充；不是旧样式要求。列表全部只读，无必填。

|业务中文名|API键/来源列|类型/格式/单位|优先级|展示/编辑/必填与空值|
|---|---|---|---|---|
|用户编号|id、fields.CustomerID ← CustomerID|string，8位业务编号|P0|顶部编号及字段重复展示；不可编辑；空显示—|
|用户名称|title ← CustomerName|string|P0|空用“未填写名称”|
|天勤编码|subtitle及fields.TQCode ← TQCode|string，保留前导0|P1|subtitle为空不显示，字段为空—|
|区域|fields.Area ← Area|string|P1|只读|
|省份|fields.Region ← Region|string|P1|只读|
|城市|fields.City ← City|string|P1|只读|
|区县|fields.District ← District|string|P1|只读|
|地址|fields.StreetApt ← StreetApt|string，可长地址|P1|完整文本，无前端截短|
|经度|fields.Longitude ← Longitude|数字转字符串；度|P2|非地图链接|
|纬度|fields.Latitude ← Latitude|数字转字符串；度|P2|非地图链接|
|录入日期|fields.RecordDate1 ← CONVERT RecordDate|string yyyy-MM-dd|P2|空—|
|备注|fields.Remarks1 ← Remarks|string，SQL删除换行/tab/空格、反斜杠变_、删除双引号|P2|显示的是旧列表清洗版本，不是原备注|
|序号|ordinal|前端已加载顺序+1，两位补0|P2|非数据库主键|
|结果总量|totalCount|整数/条|P1|含后端测试项时按接口数|
|已加载/总量|list.length / totalCount|整数/条|P2|正文计数|

接口有但未显示：`ID`为SQL排序及查询内部数值键；`VIPLevel`在SELECT中但CustomerFields映射不呈现；列表对象不返回完整原始行。`hasMore/pageNo/pageSize`是分页元数据。证据 `LegacyDirectoryService.cs:31-45,117-121`、`pages/Other/directory-list.wxml:1-14`。

## 4. 筛选搜索排序与Tab

|中文名|请求filters键|默认/候选来源|实际匹配|
|---|---|---|---|
|用户名称|name|空；文本200字|去所有空白后以+分词；每词对 CustomerName 或 CustomerNameOld LIKE；词与词AND|
|区域|area|All；AreaIndexTable按IndexNo取Area|Area LIKE包含|
|省份|region|All；CustomerTable AccountIF IS NULL、ID>0，受area条件|Region LIKE包含|
|城市|city|All；同源AccountIF IS NULL，受region|City LIKE包含|
|区县|district|All；同源AccountIF IS NULL，受city|District LIKE包含|
|用户编号|id|空|CustomerID LIKE包含，不要求精确8位筛选|
|天勤编码|code|空|TQCode LIKE包含|

查询只允许至少1项有效条件；无Tab。固定CustomerName ASC, ID ASC；首屏20，上拉20，后端最多50。首次自动开筛选，不自动查全部。字典只取AccountIF NULL而列表同时接受空串，这是明确保留的旧口径，不能擅自“修齐”。联动重置、失败、刷新详见 [目录公共契约的公共目录列表行为](directory-shared.md#公共目录列表行为)。

## 5. 交互操作清单

|操作|条件/表单/确认|接口与结果|
|---|---|---|
|核心：打开筛选|初进自动；手动搜索入口/空态设置查询|GetSearchOptions kind=user；无确认|
|编辑筛选|上表7项；候选联动区域→省→市→县|每次picker刷新候选；不立即查列表|
|重置|恢复文本空、picker All|只清草稿|
|核心：查询资料|至少一项；不满足Toast“请选择条件查询！”|GetBrowseList；成功展示摘要和卡片，失败可重试|
|取消筛选|遮罩/×/下拖/系统返回|不提交草稿；无company自动全查行为|
|核心：打开用户详情|卡片任意处|携带CustomerID；返回按已提交快照刷新|
|核心：新增记录|加号，无角色隐藏|进入UserDetail无id，新建字段/校验见 [客户详情第3、5节](customer-detail.md)|
|刷新/更多/重试|已有查询；抽屉关着|分页工具去重/阻止并发追加；重试保留查询|

无删除客户、批量选择、导入、打印或拨号操作。列表没有独立ActionSheet。

## 6. 状态与边界场景

初始“请设置条件查询/从一个条件开始查找”；加载骨架；成功0条“未查询到相关记录”；失败“资料暂时没有加载成功/查询条件已保留，可以重新加载”；无更多“当前查询已全部呈现”。候选失败可以点击重试，历史已选字典值保留。登录失效及员工不合格见公共准入。查询中再次查询由分页generation抛弃旧回包；追加互斥。所有文本LIKE通配字符未转义，SQL参数化但 `%/_/[` 仍按数据库LIKE语义。输入字面All在name由Tokens保留为文字，其他Like筛选把All当不限；无数据运行验证，数据库排序/空值的实际结果需同库验收。

## 7. Web端对照说明

|分类|旧字段/操作 vs 当前|证据与需确认|
|---|---|---|
|已还原|7项条件、现名/历史名+分词AND、AccountIF NULL/空串、经纬度和地址备注录入日期、详情/新增入口|PC CustomerBrowse:447-628；BuildQuery:65-76|
|平台差异|旧客户端15/25/50页及跳页→当前服务端20条上拉；列排序→固定稳定排序|旧:510-525、546-616；当前BrowseAsync:103-115；是否需要列排序需用户决策|
|已还原|新增全表单移到UserDetail新建模式，仍需名称/简称/经纬度及行政区|旧:135-258、1068-1180；当前customer-detail.md|
|未还原|旧新增弹窗“提取”：按“地址：电话：坐标：”解析填地址、电话、经纬度；当前无提取输入和按钮|旧:240-245、1033-1058；当前customer-page/WXML无对应事件；是否恢复需用户决定|
|未还原|旧区县geo与输入经纬度±1度比较/偏差提示；当前只做数字有效性，不做行政区坐标偏差|旧:920-1011；当前LegacyCustomerService.Write.FieldValue、chooseGeo只写地名和DistrictId；影响见客户详情|
|新增|候选失败重试、统一登录状态、服务端姓名重复/ID并发生成校验|静态源码确认，未测真实数据|
|无法确认|旧Handler外部IIS/session额外准入、视图内权限、数据库实际列容量|本次明确不查DB；需批准后的只读核验或服务器现有契约证据|
