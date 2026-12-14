# /pages/Other/CompanyBrowse/CompanyBrowse

## 1. 页面定位与用户目标

标题“供应代理商”，查询供应商、代理商合作单位资料，进入公司详情或新增。实体仍是CustomerTable，强制AccountIF='Y'；不是员工或厂商机型字典。`createDirectoryPage('company')`→`/api/LegacyDirectory/GetBrowseList`→CustomerTableView。实际PC源 `D:/Project/webdatabase/TQ/CompanyBrowse.html`，一级模块“供应代理商/公司管理”；不得采用移动空壳CompanyBrowse替代。

证据 `pages/Other/directory-page.js:13-16`、`Services/LegacyDirectory/LegacyDirectoryService.cs:65-76`。员工准入、请求契约在 [目录公共契约](directory-shared.md#公共准入与请求)；列表SQL无地区/部门/本人范围。

## 2. 入口与出口

Home“其他/供应代理商”→此route（Home.js:724）；无业务query。卡片→`/pages/Other/CompanyDetail/CompanyDetail?id={CustomerID}`；新增→同route不传id。详情返回若曾提交查询则按 `_applied`重查；查询前新增返回不自动查。没有选择器返回对象或eventChannel。旧详情 `CompanyDetail.html?CustomerID=`、旧新增是列表内modal。

## 3. 信息模块与字段全量表

全部只读，P0识别、P1主业务、P2补充；API为 `id/title/subtitle/fields[{label,value}]`，下表列原始列，不假装API fields携带原键。

|业务中文名/原列|位置/响应|类型/格式/单位|优先级/空值|
|---|---|---|---|
|公司编号 CustomerID|id及fields用户编号|string8位|P0；字段空—|
|公司名称 CustomerName|title|string|P0；空“未填写名称”|
|天勤编码 TQCode|subtitle及fields天勤编码|string保留0|P1；subtitle空隐藏|
|区域 Area|fields区域|string|P1|
|省份 Region|fields省份|string|P1|
|城市 City|fields城市|string|P1|
|区县 District|fields区县|string|P2|
|地址 StreetApt|fields地址|string完整长文|P1|
|经度 Longitude|fields经度|string|P2；CompanySelect未取该列，真实卡恒空—|
|纬度 Latitude|fields纬度|string|P2；CompanySelect未取该列，真实卡恒空—|
|录入日期 RecordDate1|fields录入日期|yyyy-MM-dd|P2|
|备注 Remarks1|fields备注|string；删除CR/LF/tab/空格/双引号，反斜杠变_|P2|
|类别 VIPLevel|fields类别|string|P1；供应商/代理商/供应商+代理商|
|分级 医院级别|fields分级|string|P1；A/B/C/D|
|主营产品 MainProducts|fields主营产品|string逗号多选|P1|
|责任区域 SCRegion|fields责任区域|string|P1；实际公司详情称“我司对接人”，标签不一致须留意|
|说明 detail|fields说明|string长文|P1；详情称“过往合作”|
|特点 tese|fields特点|string长文|P1；详情称“经营范围”|
|专业范围 guihua|fields专业范围|string长文|P1|
|负责人 院长名称|fields负责人|string|P1；详情称法人姓名|
|负责人电话 院长电话|fields负责人电话|string|P1|
|联系人 主任名称|fields联系人|string|P1|
|联系人电话 主任电话|fields联系人电话|string|P1|
|其他联系人 设备科长名称|fields其他联系人|string|P2|
|其他电话 设备科长电话|fields其他电话|string|P2|
|序号 ordinal|右上角|已加载顺序，两位补0|P2|
|结果总数 totalCount/已加载数|头部/列表计数|整数条|P1|

服务端CustomerSelect有ID仅内用排序；CompanyFields沿用CustomerFields导致经纬度占位而SELECT不取，这不是有真实经纬度值。其它null/DBNull均转空串→—，值首尾trim。证据Service.cs:31-45,73-75,117-121、directory-list.wxml:12。

## 4. 筛选搜索排序与Tab

|中文名/filters键|默认、来源、联动|匹配方式|
|---|---|---|
|公司名称 name|空文本200字|去全部空白、+分词，每词对CustomerName/CustomerNameOld OR，词间AND|
|公司分类 classify|All；供应商/代理商/供应商+代理商|VIPLevel LIKE|
|公司专长 specialty|空|去全部空白后guihua LIKE|
|公司级别 grade|All；A/B/C/D|医院级别 LIKE|
|省份 region|All；CustomerTable AccountIF=Y ID>0|Region LIKE|
|城市 city|All；同表受region|City LIKE；省份变时清城市|
|综合关键字 keywords|空；+连接|去全部空白，分词AND；每词OR匹配tese、guihua、detail、Remarks、MainProducts、CustomerName、院长名称、院长电话、主任名称、主任电话、设备科长名称、设备科长电话|

允许无条件查询；初进自动开筛选，若直接关筛选且未查询，自动用初始全空条件查AccountIF=Y。无Tab。固定CustomerName ASC,ID ASC；分页20、后端max50，通用状态在directory-shared.md。

## 5. 交互操作清单

- 核心“筛选查询”：可输入上表7条件，GetSearchOptions(kind=company,filters)取候选；重置只改草稿，不请求列表；“查询资料”GetBrowseList，不需要任何附加条件。
- 关闭筛选：遮罩/×/下拖/系统返回，首轮无 `_applied` 时自动全公司查询；其它时候取消草稿，不改变查询。
- 核心“查看详情”：整卡导航CompanyDetail?id；“新增记录”：加号导航无id，新增必填与编辑不同，完整表见 [公司详情](company-detail.md)。
- 下拉刷新、上拉更多、失败重试：保留已提交条件；无删除公司/导入/批量/打印/导出/拨号入口；无ActionSheet。
- 操作无保存确认；只读查询请求generation取消旧回包，追加互斥；页面使用日志失败不影响查询。

## 6. 状态与边界场景

初始设置条件、正在查询资料、查询未完成、0条、重试、无更多以及候选失败按公共目录契约显示。换号不复用旧分页结果。公司历史分类/省市不在候选可保留到下拉；CompanyDetail类别转换后列表回刷移出AccountIF=Y。查询LIKE接受数据库通配符；“公司专长”去空白不等于数据库字段去空白。无实际DB调用，不推定旧视图运行结果。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据|
|---|---|---|
|已还原|AccountIF=Y、全量查询、7筛选、+分词及12个综合字段、名称/省市/分级/主营专长/三联系人/对接人/备注|PC CompanyBrowse:408-618；Service.BuildQuery:65-76|
|已还原|旧新增必须公司名称/简称/分类/主营/联系人1和电话/对接人/专长/级别/经营范围，已转CompanyDetail新建模式，不沿用旧审查称缺必填|旧:1051-1174；当前Fields会社create required集合:50-63|
|新增|当前把公司编号、区域、区县、地址、录入日期、天勤编码、过往合作独立列出；旧列表主要合并公司业务与联系人|旧列:523-616；CompanyFields:34-36|
|部分还原|SCRegion旧列明确“对接人”，当前卡标签“责任区域”，详情又“我司对接人”；同值语义标签不一致|旧CompanyBrowse:593-598；新CompanyFields:35；Fields:57|
|平台差异|旧showColumns/全屏/Refresh/Export全部记录与前端15/25/50分页→当前固定卡片20条，无列显隐/全量导出|旧:509-520；新directory-list.wxml；是否提供替代导出由用户决定|
|新增/需确认|当前公司卡沿用经纬度字段但SQL未取值，展示空位；不当作业务坐标已迁移|当前CustomerFields+CompanyFields与CompanySelect差异，代码事实，无需用户猜原因|
|无法确认|外部Handler.ashx GetSearchList后的IIS会话限制、视图实际派生/列容量|只读静态，未运行旧站/DB|
