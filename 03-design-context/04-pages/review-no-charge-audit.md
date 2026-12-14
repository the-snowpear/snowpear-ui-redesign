# /pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit

> 无收费确认 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

确认已提交不收费的派工，核心RefNo、客户设备、不收费原因/提交人；不创建零金额收费单。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 主列表关键字；本页不是all/mine通用审核。详情Tab收费单确认/详情/费用履历；提交仅RefNo、SApparatusID，不能添加不同意/驳回表单。
- 确认写STD_Table确认人/日期，不建ShouFeiDanTable；服务端先按当前数据范围验证记录存在。旧此确认无结果通知，不能凭其他审批页补通知承诺。
- 成功关闭详情刷新列表，失败保留提示；履历为展示集合，含ID不代表都可点击。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationSqlHelper.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:357）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1015 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1018 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 详情 | info | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:41 |
| 提交人 | JDEImportPerson / jdeImportPerson | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:231 |
| 提交时间 | JDEImportDate / jdeImportDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:232 |
| 医院名称 | CustomerName / customerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:248 |
| 设备型号 | ApparatusModel / apparatusModel | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:249 |
| 区域 | Area / area | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:250 |
| 省份 | Region / region | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:251 |
| 城市 | City / city | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:252 |
| BU | BU / bu | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:253 |
| 派工日期 | RequestDate / requestDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:254 |
| 维修类型 | ServiceType / serviceType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:255 |
| RefNo | RefNo / refNo | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:256 |
| 设备编号 | SApparatusID / sApparatusID / SApparatusId / sApparatusId | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:257 |
| 总条数 | totalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:37 |
| 搜索客户、设备、提交人或 RefNo | keyword | input | 详情/编辑 | 输入/选择 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:53 |
| 业务号 | item.refNo \|\| texts.refNoLabel | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:101 |
| 设备型号 | item.apparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:108 |
| 提交人日期组合 | item.submitText | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:112 |
| 事由文案 | item.reasonText | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:116 |
| 详情业务号 | detailHeaderRefNo | 接口值/派生值 | 核心 | 只读 | wx:if={{detailHeaderRefNo}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:149 |
| 无收费理由 | formData.noChargeReason | textarea | 详情/编辑 | 输入/选择 | 最长1000；wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:208 |
| 故障内容 | formData.troubleDescription | textarea | 详情/编辑 | 输入/选择 | 最长1000；wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:212 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ReviewConfirmationSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:180 |
| NoChargeAuditListRequest.keyword | 搜索客户、设备、提交人或 RefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:448 |
| NoChargeAuditListRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:449 |
| NoChargeAuditListRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:450 |
| NoChargeAuditDetailRequest.refNo | RefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:455 |
| NoChargeAuditDetailRequest.sApparatusID | 设备编号 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:456 |
| SaveNoChargeAuditRequest.refNo | RefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:461 |
| SaveNoChargeAuditRequest.sApparatusID | 设备编号 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:462 |
| NoChargeAuditListItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:902 |
| NoChargeAuditListItem.refNo | RefNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:903 |
| NoChargeAuditListItem.requesterBy | 申请人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:904 |
| NoChargeAuditListItem.customerName | 医院名称 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:905 |
| NoChargeAuditListItem.apparatusModel | 设备型号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:906 |
| NoChargeAuditListItem.area | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:907 |
| NoChargeAuditListItem.bU | BU | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:908 |
| NoChargeAuditListItem.sApparatusID | 设备编号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:909 |
| NoChargeAuditListItem.region | 省份 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:910 |
| NoChargeAuditListItem.city | 城市 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:911 |
| NoChargeAuditListItem.serviceType | 维修类型 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:912 |
| NoChargeAuditListItem.requestDate | 派工日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:913 |
| NoChargeAuditListItem.jDEImportPerson | 提交人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:914 |
| NoChargeAuditListItem.jDEImportDate | 提交时间 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:915 |
| NoChargeAuditListItem.troubleDescription | 故障描述 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:916 |
| NoChargeAuditListItem.noChargeReason | 不收费原因 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:917 |
| NoChargeAuditDetailItem.confirmUser | 确认人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:922 |
| NoChargeAuditDetailItem.confirmDate | 确认日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:923 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 50 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:14 |
| DETAIL_TABS | [{"key":"audit","label":"收费单确认"},{"key":"info","label":"详情"},{"key":"history","label":"费用履历"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:39 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| keyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:325 |
| formData | buildFormData({}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:351 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY {BuildPartsAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3947 |
| ORDER BY {BuildContractAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4657 |
| ORDER BY {pendingOrder}{BuildContractAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:181 |
| ORDER BY {BuildPaymentAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4691 |
| ORDER BY {BuildPurchaseAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4728 |
| ORDER BY {BuildPurchaseDetailOrderBy(detailColumns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:651 |
| ORDER BY {BuildPurchaseAuditHistoryOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:684 |
| ORDER BY {BuildLeaveAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1522 |
| ORDER BY {orderBy} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:981 |
| ORDER BY {BuildLeaveViewOrderBy(orderCol)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1087 |
| ORDER BY [RequestTime] DESC, [RefNo] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1775 |
| ORDER BY [RefNo] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:5624 |
| ORDER BY {BuildChargesAuditOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4303 |
| ORDER BY [ID] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1989 |
| ORDER BY CAST([{idColumn}] AS INT) ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2303 |
| ORDER BY [{codeColumn}] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2307 |
| ORDER BY {BuildNoChargeOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2461 |
| order by RecoderDate desc；附 Id 降序作分页稳定次序 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2525 |
| ORDER BY [{idOrderColumn}] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2529 |
| ORDER BY [{recoderDateOrderColumn}] DESC{(string.IsNullOrWhiteSpace(idOrderColumn) ? string.Empty : $ | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2530 |
| ORDER BY [Id] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2588 |
| order by ScheduleDate desc、无条数上限 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2603 |
| ORDER BY [{scheduleDateOrderColumn}] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2607 |
| ORDER BY [{historyIdColumn}] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2608 |
| order by RecoderDate desc、无条数上限 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2652 |
| ORDER BY [PipelineId] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2654 |
| ORDER BY [{fpOrderColumn}] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2654 |
| ORDER BY {BuildPartsAuditFlowOrderBy(flowColumns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2777 |
| ORDER BY {BuildPartsAuditHistoryOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2834 |
| ORDER BY {BuildPartsAuditChargeHistoryOrderBy(columns)} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2885 |
| ORDER BY {orderBy}) AS [__HistoryRow], | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3147 |
| ORDER BY [__HistoryRow] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3149 |
| order by（按插入序=第一→第四）；用 CASE 映射中文次序还原流程顺序 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3804 |
| ORDER BY [BeginDate] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4386 |
| ORDER BY [ID] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:5761 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| BuildNoChargeScopeWhere | clauses.Add("(" + string.Join(" OR ", searchColumns.Select(column => $"LTRIM(RTRIM(CAST(ISNULL([{column}], '') AS NVARCHAR({(longTextColumns.Contains(column) ? "MAX" : "200")})))) LIKE @Keyword")) + ")");；parameters.Add("Keyword", "%" + keyword + "%");；return clauses.Count == 0 ? string.Empty : "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3743 |
| BuildNoChargeIdentityWhere | parameters.Add("RefNo", Normalize(refNo));；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{deviceColumn}], '') AS NVARCHAR(100)))) = @SApparatusID");；parameters.Add("SApparatusID", Normalize(sApparatusId));；return "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3970 |
| AppendNoChargeScopeClauses | if (authority.Contains("GM", StringComparison.Ordinal))；if (authority.Contains("M", StringComparison.Ordinal) \|\|；authority.Contains("AS", StringComparison.Ordinal))；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{areaColumn}], '') AS NVARCHAR(100)))) = @Area");；parameters.Add("Area", Normalize(context.LocatedArea));；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{requesterColumn}], '') AS NVARCHAR(100)))) LIKE @NameLike");；parameters.Add("NameLike", "%" + Normalize(context.Name) + "%"); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3999 |
| BuildNoChargeOrderBy | return $"[{importDateColumn}] DESC, [{refNoColumn}] DESC";；return $"[{importDateColumn}] DESC";；return !string.IsNullOrWhiteSpace(refNoColumn)；? $"[{refNoColumn}] DESC"；: "[RefNo] DESC"; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4616 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、NoChargesTobeAuditView、STD_Table；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 Array.isArray(pages) && pages.length > 1；wx.navigateBack({"delta":1})；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1012 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.isSearchExpanded；拦截 this.data.isSearchVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:39；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:604 |
| onKeywordConfirm | onKeywordConfirm / bindconfirm | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:53；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:600 |
| 搜索 | submitSearch / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:61；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:630 |
| 清空 | clearKeyword / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.keyword；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:66；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:634 |
| [动态值] [动态值] 设备型号 [动态值] 提交 [动态值] 理由 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !activeCard；this.loadDetail(activeCard) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:95；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:780 |
| [动态值] | retryNoChargeList / bindtap | 查询/导航/切换/关闭 | wx:if={{hasListError}}；wx:elif={{hasLoaded}}；wx:if={{pageAuthMounted}}； | 拦截 this._disposed \|\| this.data.isLoading \|\| this.data.isLoadingMore；this.getNoChargePagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:130；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:704 |
| 无收费确认 [动态值] 请核对无收费提交信息 [动态值] [动态值] 详情加载中... 收费单确认 [动态值] [动态值] 无收费理由 故障内容 [动态值] 相关信息 [动态值] [动态值] [动态值] [动态值] 相关信息 [动态值] [ | closePopup / catchtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isPopupVisible \|\| this._popupCloseTimer | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:139；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:911 |
| 无收费确认 [动态值] 请核对无收费提交信息 | handlePopupTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._popupDragging；拦截 !touch \|\| (!startX && !startY)；拦截 Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:141；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:948 |
| 无收费确认 [动态值] 请核对无收费提交信息 | handlePopupTouchEnd / catchtouchend | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:141；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1004 |
| 无收费确认 [动态值] 请核对无收费提交信息 | handlePopupTouchCancel / catchtouchcancel | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:141；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1008 |
| handlePopupTouchStart | handlePopupTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:142；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:935 |
| [动态值] | onDetailTabTap / bindtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-tab={{item.key}} | 拦截 !nextTab \|\| nextTab === this.data.detailTab；拦截 nextIndex < 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:165；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:652 |
| [动态值] | submitAudit / bindtap | 业务/危险动作 | wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isSubmitting；拦截 !confirmed；拦截 !result；title=你已取消保存；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；this.requestApi(/api/ReviewConfirmation/SaveNoChargeAudit, { refNo: normalizeString(activeCard.refNo \|\| getText(detailInfo, ['RefNo', 'refNo'])), sApparatusId: normalizeString(activeCard.sApparatusId \|\| getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId'])) }, 确认无收费失败)；this.closePopup()；this.loadList(this._committedKeyword \|\| '') | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:216；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:872 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:277；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.wxml:277；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/ReviewConfirmation/GetNoChargeAuditList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:34 |
| /api/ReviewConfirmation/GetNoChargeAuditDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:35 |
| /api/ReviewConfirmation/SaveNoChargeAudit | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:36 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetNoChargeAuditList | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1680 |
| GetNoChargeAuditDetail | "validation_failed", "RefNo 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1710 |
| GetNoChargeAuditDetail | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1716 |
| GetNoChargeAuditDetail | "not_found", "未找到无收费确认单据") : BuildSuccess(detail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1720 |
| SaveNoChargeAudit | "validation_failed", "RefNo 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1738 |
| SaveNoChargeAudit | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1744 |
| ExecuteApiAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3316 |
| ValidateReviewRequest | "session_invalid", "登录状态失效，sessionId 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3360 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3398 |
| SaveNoChargeAuditAsync | "No charge confirmation record was not found." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2479 |
| SaveNoChargeAuditAsync | "No charge confirmation columns were not found in STD_Table." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2488 |
| SaveNoChargeAuditAsync | "No pending no charge confirmation record was updated." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2511 |
| BuildNoChargeIdentityWhere | "No RefNo column was found." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3975 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | pageNo = pageNo；pageSize = pageSize；keyword = query.keyword | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:712 |
| this.requestApi | refNo = normalizeString(card.refNo)；sApparatusId = normalizeString(card.sApparatusId) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:808 |
| this.requestApi | refNo = normalizeString(activeCard.refNo \|\| getText(detailInfo, ['RefNo', 'refNo']))；sApparatusId = normalizeString(activeCard.sApparatusId \|\| getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId'])) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit.js:888 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 确认写STD_Table确认人/日期，不建ShouFeiDanTable；服务端先按当前数据范围验证记录存在。旧此确认无结果通知，不能凭其他审批页补通知承诺。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | NoChargesAdultSave→SaveNoChargeAudit，保留无收费确认而非新建收费。 |
| 无法确认 | 真实非空权限样本与日期状态分布本轮未查。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不复制旧class/style/配色布局。逐控件“无法确认”是诚实边界，不因同名自动判还原；当前业务语义已在1–6节完整列出。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:54 |
| 提交人 | JDEImportPerson | input/text | 已映射：JDEImportPerson：不收费提交人只读；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:103 |
| 提交时间 | JDEImportDate | input/text | 已映射：JDEImportDate：不收费提交时间只读；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:109 |
| 不收费理由 | noChargeReason | textarea | 已映射：NoChargeReason：不收费原因只读；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:115 |
| 故障内容 | TroubleDescription | textarea | 已映射：TroubleDescription：故障描述只读；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:121 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:272 |
| GetNoChargestobeAuditList | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/GetNoChargeAuditList；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:303 |
| NoChargesAdultSave | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/SaveNoChargeAudit；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoChargestobeAudit.html:379 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
