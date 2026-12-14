# /pages/Other/DeviceBrowse/DeviceBrowse

## 1. 页面定位与用户目标

“设备查询/安装设备”，查询具体已安装设备，查看或新增安装档案；不是机型字典ApparatusBrowse。PC权威源 `D:/Project/webdatabase/TQ/SaledApparatusBrowse.html`，一级模块“安装设备管理”。当前 `createDirectoryPage('device')`，POST `/api/LegacyDirectory/GetBrowseList` kind=device → `customerappqry`。无actor地区/部门/本人SQL限制；正式/试用员工登录准入见 [目录公共契约](directory-shared.md)。

## 2. 入口与出口

Home“其他/设备查询”→此route无query；整卡→`/pages/Other/DeviceDetail/DeviceDetail?id={SApparatusID}`，不另传Producer，后端从设备查真实厂家；新增→同页无id。返回有已提交查询则refresh，未查询则不主动查。没有eventChannel，也不是快速申请设备选择器。旧详情为 `SaledApparatusDetail.html?SApparatusID=&Producer=`，旧新增在此列表modal。客户详情新增安装设备也复用DeviceDetail?customerId=（不是本页query）。

## 3. 信息模块与字段全量表

卡片API结构id/title/subtitle/fields(label,value)，字段全部只读/非必填，P0识别、P1主要、P2补充，空串→—，DateTime→yyyy-MM-dd。

|中文业务名/数据库列|API展示|格式/单位/优先级|
|---|---|---|
|设备编号 SApparatusID|id + fields设备编号|string11位 P0|
|安装医院 CustomerName|title|string P0；空“未填写名称”|
|设备型号 ApparatusModel|subtitle + fields设备型号|string P1|
|BU BU|fields BU|string P1|
|序列号 SeriesNo|fields序列号|string P0，保留0和符号，不作数值|
|厂家 Producer|fields厂家|string P1|
|区域 Area|fields区域|string P1|
|省份 Region|fields省份|string P1|
|城市 City|fields城市|string P1|
|责任工程师 PersonInCharge|fields责任工程师|string姓名 P1|
|销售负责人 PersonInChargeSales|fields销售负责人|string姓名 P1|
|使用状态 StatusInUse|fields使用状态|string原值 P1|
|验收日期 InstallationCompleteDate|fields验收日期|yyyy-MM-dd P1|
|安装结束 ToDate|fields安装结束|yyyy-MM-dd P1|
|出保日期 SWDate|fields出保日期|yyyy-MM-dd P1|
|序号 ordinal|前端排序序号|两位补0 P2|
|总数 totalCount、已加载数list.length|头部/列表|条 P1|

当前查询SELECT上述15列；没有其它被响应丢弃的业务列。页码/size/hasMore内部使用。设备“使用状态”不是配置部品Running枚举，不能混合。

## 4. 筛选搜索排序与Tab

|中文名/filters键|默认/来源/依赖|实际匹配|
|---|---|---|
|区域 area|All；AreaIndexTable按IndexNo|Area LIKE|
|省份 region|All；customerappqry distinct受已选条件|Region LIKE；区域变清省/市|
|城市 city|All；同视图受已选条件|City LIKE；省变清市|
|用户名称 name|空文本|CustomerName OR CustomerNameOld LIKE单整体，不+分词、不去内空白|
|品牌 producer|All；同视图distinct|Producer LIKE；改变清model|
|BU bu|All；同视图distinct|BU LIKE；改变清model|
|设备型号 model|All；同视图distinct，受area/region/city/bu/producer/status|ApparatusModel LIKE|
|编号类型 idField|SeriesNo；SeriesNo/SApparatusID|选择白名单决定identity列|
|设备SN/ID identity|空|所选列LIKE|
|使用状态 status|使用中；All/使用中/备用/移机/转售/淘汰/退机/立项取消|StatusInUse LIKE|
|责任人 engineer|All；视图PersonInCharge distinct|PersonInCharge LIKE|
|销售 sales|All；HR非离职退休且部门有正式员工、按部门姓名|PersonInChargeSales LIKE|
|日期类型 dateField|GetInsCheckDate；立项/机房检查/安装开始/安装结束/验收/出保分别为GetInsCheckDate/SiteCheckDate/FromDate/ToDate/InstallationCompleteDate/SWDate|白名单列，非条件本体|
|开始日期 dateFrom|空 date|CONVERT(date,所选列)>=起日，含当天|
|结束日期 dateTo|空 date|CONVERT(date,所选列)<=止日，含当天|
|配置设备编号 deviceNo|空文本|SApparatusID IN SoldDeviceListView WHERE DeviceNo LIKE|
|配置设备SN deviceSerial|空文本|SApparatusID IN SoldDeviceListView WHERE SeriesNo LIKE|

所有文本maxlength200，日期可清；不验证开始<=结束，反区间自然无结果。默认使用中即有效条件；若把全部改All且无文字/日期则提示必须条件。固定CustomerName ASC,SApparatusID ASC，20条上拉max50。无Tab。候选请求也取SApparatusID IS NOT NULL，以已选6条件共筛，HR销售不受设备视图过滤。原代码没有用户数据区范围，“区域”只是筛选。

## 5. 交互操作清单

核心打开筛选、17个筛选控件、清日期、重置、查询、取消筛选、整卡详情、新增、下拉刷新、上拉更多、整页/追加重试，契约完整见 [目录公共契约的公共目录列表行为](directory-shared.md#公共目录列表行为)。查询GetBrowseList，候选GetSearchOptions；新建/详情出入口如第2节。无删除设备、导出、批量、拨号、ActionSheet。旧新增表单已由DeviceDetail新建模式承载，并非丢失。

## 6. 状态与边界场景

初次只自动开抽屉，不立即查使用中；点击查询后才取列表。候选加载/失败重试与历史值保留；查询0条、接口失败、登录失效、员工不合格分别按公共契约。编号过滤不用11位精确校验，详情则必须11位；未知历史状态可作为查询值保留，但详情新改状态白名单校验。%/_等仍SQL LIKE通配语义。pageNo最大边界用long偏移。没有运行数据库验证状态分布或机型样例。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据|
|---|---|---|
|已还原|17项条件、状态使用中默认、SN/ID切换、6日期列、配置设备编号/SN子查询、15个列表信息|PC SaledApparatusBrowse:488-687；当前directory-page.config.device、BuildQuery:78-91|
|已还原|旧SearchCondition中的strAuthority未加；当前未凭CRM规则给设备目录加地区范围|旧:520；新Options:136-145及BuildQuery无actor|
|已还原|BU→型号选择、责任人/销售、联系人/安装日期等新增保存复用同一SaveSApparatus业务|旧:873-1148、外部HandlerBasic:1942起；新LegacyDeviceCreate、equipment-detail.md|
|平台差异|旧客户端15/25/50分页及列排序→当前固定20上拉、固定稳定排序|旧bootstrapTable:688起；新BrowseAsync；需确认排序/导出替代需求|
|新增|详情不信任query Producer，由真实设备查厂家；候选历史值保留/统一错误重试|DeviceDetail与Service.GetDeviceAsync|
|无法确认|customerappqry/SoldDeviceListView内部join/去重、权限或生产数据状态|源码只显依赖；本次禁止查DB，不编机型和状态样本|
