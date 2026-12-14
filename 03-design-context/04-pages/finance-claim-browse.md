# /pages/FinanceManagement/ClaimBrowse/ClaimBrowse

> 认领记录 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

查询已发生认领，核心客户关联号、认领金额、到账日期、认领人/发票；不是发起认领表单。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 列表筛选/状态，ReceiptCompany固定5单位并与后端兼容；不要把Income单位候选数强行统一。
- 详情只读认领/到账/关联信息，没有保存删除审核API时不得设计新增写按钮。分页20、刷新/触底/重试；文本空--、备注保留正文。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ClaimBrowseService.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:346）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:924 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 认领用户 | ClaimCustomerName / claimCustomerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:236 |
| 用户名称 | CustomerName / customerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:237 |
| 关联号码 | RefNo / refNo | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:238 |
| 发票号 | FpNo1 / fpNo1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:239 |
| 认领情况 | Status / status | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:240 |
| 收款单位 | ReceiptCompany / receiptCompany | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:241 |
| 认领人员 | Recoder / recoder | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:245 |
| 认领日期 | RecoderDate1 / recoderDate1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:246 |
| 交易日期 | TransactionDate1 / transactionDate1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:247 |
| 领用类别 | ClaimType / claimType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:248 |
| 到款属性 | AmountAttribute / amountAttribute | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:249 |
| TQCode | TQCode / tqCode | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:250 |
| XMCode | XMCode / xmCode | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:251 |
| 到款摘要 | AbstractText / Abstract / abstractText / abstract | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:252 |
| 备注 | Remarks1 / Remarks / remarks1 / remarks | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:253 |
| 页面标题 | pageTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:15 |
| 明细摘要 | summaryText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:27 |
| 未认领状态桶 | statusCounts.unclaimed | 接口值/派生值 | 核心 | 只读 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:41 |
| 部品 | statusCounts.part | 接口值/派生值 | 核心 | 只读 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:42 |
| 全部/已领状态桶，依本页 | statusCounts.all | 接口值/派生值 | 核心 | 只读 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:43 |
| 认领客户名称 | item.claimCustomerName | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:61 |
| 认领状态文案 | item.claimStatusLabel | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:62 |
| 到款金额 | item.amountReceived | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:66 |
| 认领金额 | item.claimAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:66 |
| 业务号 | item.refNo | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:67 |
| 发票号码 | item.fpNo | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:67 |
| 记录人 | item.recoder | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:68 |
| 记录日期 | item.recoderDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:68 |
| 备注 | item.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.remarks !== texts.emptyValue}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:69 |
| 搜索用户、金额、摘要、认领状态等 | filterKeyword | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:117 |
| 输入关联号码 | filterClaimRefNo | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:122 |
| 收款单位 | filterReceiptCompany | picker | 详情/编辑 | 输入/选择 | 候选={{receiptCompanyOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:123 |
| 收款单位候选 | receiptCompanyOptions[filterReceiptCompany] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:123 |
| 输入用户名称 | filterCustomerName | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:126 |
| 输入到款摘要 | filterAbstract | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:127 |
| 认领人员 | filterWorker | picker | 详情/编辑 | 输入/选择 | 候选={{workerOptionLabels}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:130 |
| 人员候选显示名 | workerOptionLabels[filterWorker] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:130 |
| 认领情况 | filterStatus | picker | 核心 | 输入/选择 | 候选={{statusOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:131 |
| 状态候选 | statusOptions[filterStatus] | 接口值/派生值 | 核心 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:131 |
| filterDateFrom | filterDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:135 |
| 开始日期 | filterDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:135 |
| filterDateTo | filterDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:136 |
| 结束日期 | filterDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:136 |
| 认领客户名称 | detailHeader.claimCustomerName | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:153 |
| 认领状态文案 | detailHeader.claimStatusLabel | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:147 |
| 业务号 | detailHeader.refNo | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:154 |
| 到款金额 | detailHeader.amountReceived | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:154 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| ClaimBrowseRequest.mode | 查询模式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:366 |
| ClaimBrowseRequest.filters | 筛选对象 | ClaimBrowseFilters | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:367 |
| ClaimBrowseRequest.visibleStatuses | 展示状态筛选 | IReadOnlyList<string>? | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:369 |
| ClaimBrowseRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:370 |
| ClaimBrowseRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:371 |
| ClaimDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:380 |
| ClaimBrowseFilters.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:385 |
| ClaimBrowseFilters.claimRefNo | 认领关联记录ID | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:386 |
| ClaimBrowseFilters.receiptCompany | 收款单位 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:387 |
| ClaimBrowseFilters.status | 认领情况 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:388 |
| ClaimBrowseFilters.customerName | 用户名称 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:389 |
| ClaimBrowseFilters.abstractText | 到款摘要 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:390 |
| ClaimBrowseFilters.worker | 人员 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:391 |
| ClaimBrowseFilters.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:392 |
| ClaimBrowseFilters.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:393 |
| ClaimBrowseItem.claimId | 认领ID | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:398 |
| ClaimBrowseItem.incomeId | 到款主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:399 |
| ClaimBrowseItem.customerName | 用户名称 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:400 |
| ClaimBrowseItem.claimCustomerName | 认领用户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:401 |
| ClaimBrowseItem.receiptCompany | 收款单位 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:402 |
| ClaimBrowseItem.abstractText | 到款摘要 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:403 |
| ClaimBrowseItem.transactionDate1 | 交易日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:404 |
| ClaimBrowseItem.status | 认领情况 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:405 |
| ClaimBrowseItem.refNo | 关联号码 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:406 |
| ClaimBrowseItem.remarks1 | 备注 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:407 |
| ClaimBrowseItem.amountReceived1 | 到款金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:408 |
| ClaimBrowseItem.claimAmount1 | 认领金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:409 |
| ClaimBrowseItem.claimAmountSpare1 | 可认领余额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:410 |
| ClaimBrowseItem.recoderDate1 | 认领日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:411 |
| ClaimBrowseItem.recoder | 认领人员 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:412 |
| ClaimBrowseItem.claimType | 领用类别 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:413 |
| ClaimBrowseItem.receiptId1 | 发票主键（原第1项） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:414 |
| ClaimBrowseItem.amountAttribute | 到款属性 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:415 |
| ClaimBrowseItem.tQCode | TQCode | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:416 |
| ClaimBrowseItem.xMCode | XMCode | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:417 |
| ClaimBrowseItem.refId | 关联主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:418 |
| ClaimBrowseItem.refType | 关联类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:419 |
| ClaimBrowseItem.customerId | 客户编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:420 |
| ClaimBrowseItem.fpNo1 | 发票号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:421 |
| ClaimSearchOptionsResult.receiptCompanyOptions | 收款单位候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:426 |
| ClaimSearchOptionsResult.workerOptions | 人员候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:428 |
| ClaimSearchOptionsResult.workerOptionLabels | 人员候选显示名 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:429 |
| ClaimSearchOptionsResult.statusOptions | 状态候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:430 |
| ClaimSearchOptionsResult.defaultFilters | 默认筛选 | ClaimBrowseFilters | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:431 |
| ClaimStatusCounts.unclaimed | 未认领状态桶 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:437 |
| ClaimStatusCounts.part | 部品 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:438 |
| ClaimStatusCounts.all | 全部/已领状态桶，依本页 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:439 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:11 |
| COMPANY_OPTIONS | ["All","北京天勤安捷","上海天勤安捷","北京瑞祥科服","北京富瑞特斯","上海先祺工贸"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:96 |
| STATUS_OPTIONS | ["All","已认领","部分认领","未认领"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:97 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| statusFilters | {"unclaimed":true,"part":true,"all":true} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:320 |
| statusCounts | {"unclaimed":0,"part":0,"all":0} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:321 |
| filterVisible | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:322 |
| filterEntered | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:323 |
| filterKeyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:326 |
| filterClaimRefNo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:327 |
| filterReceiptCompany | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:328 |
| filterStatus | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:329 |
| filterCustomerName |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:330 |
| filterAbstract |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:331 |
| filterWorker | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:332 |
| filterDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:333 |
| filterDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:334 |
| statusOptions | ["All","已认领","部分认领","未认领"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:336 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY RecoderDate DESC, Claim_ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ClaimBrowseService.cs:326 |
| ORDER BY [Name] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ClaimBrowseService.cs:208 |
| ORDER BY [Department] ASC, [Name] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ClaimBrowseService.cs:209 |
| ORDER BY 1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ClaimBrowseService.cs:379 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、FinanceClaimView；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:3；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.detailVisible；拦截 this.data.filterVisible；this.closeDetail()；this.closeFilter()；wx.navigateBack() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:13；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:921 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:30；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:859 |
| 未认领 [动态值] | toggleStatusFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}}；data-status=unclaimed | 拦截 !Object.prototype.hasOwnProperty.call(this.data.statusFilters, key)；this.loadClaimList({ mode: query.mode, filters: query.filters, statusFilters: next }, {"statusSwitch":true}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:41；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:703 |
| [动态值] [动态值] 到款/领用 [动态值]元 / [动态值]元 RefNo/发票 [动态值] / [动态值] 认领/时间 [动态值] / [动态值] 备注 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-id={{item.id}} | 拦截 !card | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:56；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:864 |
| retryClaimList | retryClaimList / bindretry | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.getClaimPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:76；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:527 |
| 筛选条件 关键字 关联号码 收款单位 [动态值] 用户名称 到款摘要 认领人员 [动态值] 认领情况 [动态值] 认领日期 从 [动态值] 认领日期 至 [动态值] 默认查询 查询 | closeFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(filter) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:82；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:721 |
| 筛选条件 | handleDrawerTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !this['_' + prefix + 'Dragging'] \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:829 |
| 筛选条件 | finishDrawerTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix；拦截 !touch \|\| (!startX && !startY)；拦截 deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2；this.closeDrawer(prefix) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:839 |
| handleDrawerTouchStart | handleDrawerTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:92；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:818 |
| onKeywordConfirm | onKeywordConfirm / bindconfirm | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterKeyword | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:117；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:666 |
| clearFilterInput | clearFilterInput / catchtap | 查询/导航/切换/关闭 | wx:if={{filterClaimRefNo}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterClaimRefNo | 拦截 !field | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:122；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:945 |
| 默认查询 | runDefaultFilterQuery / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | self.closeFilter()；self.loadClaimList({"mode":"default","filters":{}}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:140；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:693 |
| 查询 | submitFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | self.closeFilter()；self.loadClaimList({ mode: 'search', filters: filters }, {"toast":"已应用搜索条件"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:140；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:668 |
| 领用详情 [动态值] / [动态值] 详情加载中... [动态值] [动态值] / [动态值]元 [动态值] [动态值] [动态值] [动态值] 关闭 | closeDetail / catchtap | 查询/导航/切换/关闭 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:144；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:908 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:173；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.wxml:173；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetClaimBrowseList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:28 |
| /api/FinanceManagement/GetClaimSearchOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:29 |
| /api/FinanceManagement/GetClaimDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:30 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:31 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetClaimBrowseList | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:426 |
| GetClaimBrowseList | "query_failed", "加载领用列表失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:452 |
| GetClaimSearchOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:459 |
| GetClaimSearchOptions | "query_failed", "加载领用筛选条件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:470 |
| GetClaimDetail | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:477 |
| GetClaimDetail | "not_found", "未查询到领用详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:484 |
| GetClaimDetail | "query_failed", "加载领用详情失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:490 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| this.requestApi | page = /pages/FinanceManagement/ClaimBrowse/ClaimBrowse；platform = miniprogram；width = ；height = ；mobile = ；phone = ；os = ；tablet =  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:431 |
| common.requestQuickApplyApi | mode = query.mode === 'search' ? 'search' : 'default'；filters = query.filters \|\| {}；visibleStatuses = getVisibleStatuses(query.statusFilters \|\| self.data.statusFilters)；pageNo = request.pageNo；pageSize = request.pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:534 |
| self.requestApi | id = card.claimId \|\| card.id | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ClaimBrowse/ClaimBrowse.js:892 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 列表筛选/状态，ReceiptCompany固定5单位并与后端兼容；不要把Income单位候选数强行统一。
  - 详情只读认领/到账/关联信息，没有保存删除审核API时不得设计新增写按钮。分页20、刷新/触底/重试；文本空--、备注保留正文。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | 旧查询与只读详情对应。 |
| 无法确认 | 当前库真实集合、金额统计未复跑。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:87 |
| 状态/履历类别勾选（第1项） | Checkbox1 | input/checkbox | 已映射：三种状态勾选；Receipt为未开/未清/已清，Income/Claim为未领/部分/已领，按本页实际状态表 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:114 |
| 状态/履历类别勾选（第2项） | Checkbox2 | input/checkbox | 已映射：三种状态勾选；Receipt为未开/未清/已清，Income/Claim为未领/部分/已领，按本页实际状态表 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:117 |
| 状态/履历类别勾选（第3项） | Checkbox3 | input/checkbox | 已映射：三种状态勾选；Receipt为未开/未清/已清，Income/Claim为未领/部分/已领，按本页实际状态表 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:120 |
| 关联号码 | ClaimRefNo | input/text | 已映射：claimRefOptions/claimRefIndex→claimRefNo；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:143 |
| 收款单位 | Companyselect | select | 已映射：filters.company/receiptCompany：单位；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:149 |
| 用户名称 | CustomerName | input/text | 已映射：filters.customerName：客户名称；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:162 |
| 到款摘要 | Abstract | input/text | 已定位当前字段：AbstractText / Abstract / abstractText / abstract、filterAbstract；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:168 |
| from | DateSignF | input/text | 已映射：filters.dateFrom：日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:175 |
| to | DateSignT | input/text | 已映射：filters.dateTo：日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:181 |
| 认领人员 | workerselect | select | 已映射：filters.worker：人员；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:187 |
| 认领情况 | ClaimStatus | select | 已定位当前字段：item.claimStatusLabel、detailHeader.claimStatusLabel；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:194 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:285 |
| GetWorkerListwithGroup | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetClaimSearchOptions.workerOptions；Claim台账筛选候选；多个旧动作合并专用选项。实际动态候选值未采，不声称旧新名单/SQL逐字相同。；补充源证：04 finance-claim-browse.md §3/5.2；[06a B040](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:322 |
| GetAreaList | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetClaimSearchOptions.areaOptions；Claim台账筛选候选；多个旧动作合并专用选项。实际动态候选值未采，不声称旧新名单/SQL逐字相同。；补充源证：04 finance-claim-browse.md §3/5.2；[06a B041](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:358 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetClaimBrowseList、/api/FinanceManagement/GetClaimDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ClaimBrowse.html:386 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
