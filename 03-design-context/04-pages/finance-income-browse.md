# /pages/FinanceManagement/IncomeBrowse/IncomeBrowse

> 到款与认领 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

到账款项与按来源认领，核心日期、总额/剩额、摘要、收款单位/状态；非付款审批。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 状态已认领/部分认领/未认领，三状态勾选控制显示统计；总额/已领/未领由服务端全量统计，旧无stats降级仅已加载不能称全量。
- 属性票据/现金/预付款/保证金；类别FP发票/SF收费/HT合同；查客户→关联号→票据串联，变更上游清下游并版本保护。无发票时Receipt=0，多个票可选多张票0，不能把0当未选必拒。
- payload准确incomeId/customerId/claimRefNo/claimReceipt/claimAmount/claimAmountSpare/claimRemarks/amountAttribute/claimType；金额两位，非零、剩余>=-0.005、关联号必选；服务事务内重读剩余/目标防超额并发，保存成功关闭详情重查。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:393）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:921 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 页面标题 | pageTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:13 |
| 明细摘要 | summaryText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:23 |
| 未认领状态桶 | statusCounts.unclaimed | 接口值/派生值 | 核心 | 只读 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:33 |
| 部品 | statusCounts.part | 接口值/派生值 | 核心 | 只读 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:34 |
| 全部/已领状态桶，依本页 | statusCounts.all | 接口值/派生值 | 核心 | 只读 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:35 |
| 总金额 | totalAmountText | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{hasStats}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:38 |
| 已认领金额 | claimedAmountText | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{hasStats}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:39 |
| 待认领金额 | spareAmountText | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{hasStats}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:40 |
| 用户名称 | item.customerName | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:54 |
| 认领状态文案 | item.claimStatusLabel | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:54 |
| 交易类型 | item.transactionType | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:56 |
| 到账日期 | item.transactionDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:56 |
| 收款单位 | item.receiptCompany | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:57 |
| 到款金额 | item.amountReceived | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:57 |
| 已认领合计 | item.claimAmountTotal | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:58 |
| 待认领金额 | item.claimAmountSpare | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:59 |
| 摘要显示文案 | item.abstractText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:60 |
| 备注 | item.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.remarks !== texts.emptyValue}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:61 |
| 搜索用户、摘要、银行流水、状态 | filterKeyword | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:119 |
| 收款单位 | filterReceiptCompany | picker | 详情/编辑 | 输入/选择 | 候选={{receiptCompanyOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:120 |
| 收款单位候选 | receiptCompanyOptions[filterReceiptCompany] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:120 |
| 认领情况 | filterStatus | picker | 核心 | 输入/选择 | 候选={{statusOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:120 |
| 状态候选 | statusOptions[filterStatus] | 接口值/派生值 | 核心 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:120 |
| 输入用户名 | filterCustomerName | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:121 |
| 输入到款摘要 | filterAbstract | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:122 |
| filterDateFrom | filterDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:126 |
| 开始日期 | filterDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:126 |
| filterDateTo | filterDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:130 |
| 结束日期 | filterDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:130 |
| 用户名称 | detailHeader.customerName | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:145 |
| 待认领金额 | detailHeader.claimAmountSpare | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:142 |
| 交易类型 | detailHeader.transactionType | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:145 |
| 到账日期 | detailHeader.transactionDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:145 |
| 到款属性 | claimAttribute | picker | 详情/编辑 | 输入/选择 | 候选={{amountAttributeOptions}}；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:153 |
| 金额属性候选 | amountAttributeOptions[claimAttribute] | 接口值/派生值 | 核心 | 只读 | wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:153 |
| 领用类别 | claimType | picker | 详情/编辑 | 输入/选择 | 候选={{claimTypeOptions}}；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:153 |
| 字段文案 | claimTypeOptions[claimType].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:153 |
| 请输入用户关键字 | claimKeyword | input | 详情/编辑 | 输入/选择 | wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:154 |
| 用户名称 | claimCustomerIndex | picker | 核心 | 输入/选择 | 候选={{claimCustomerOptions}}；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:155 |
| 关联号码 | claimRefIndex | picker | 详情/编辑 | 输入/选择 | 候选={{claimRefOptions}}；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:156 |
| 缺失费用提示 | claimMissingFeeItems | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{claimMissingFeeItems}}；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:159 |
| 发票号码 | claimReceiptIndex | picker | 详情/编辑 | 输入/选择 | 候选={{claimReceiptOptions}}；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:161 |
| 认领金额 | claimAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 输入/选择 | wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:163 |
| 认领备注 | claimRemarks | textarea | 详情/编辑 | 输入/选择 | 最长300；wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:164 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| IncomeBrowseRequest.mode | 查询模式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:264 |
| IncomeBrowseRequest.filters | 筛选对象 | IncomeBrowseFilters | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:265 |
| IncomeBrowseRequest.visibleStatuses | 展示状态筛选 | IReadOnlyList<string>? | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:267 |
| IncomeBrowseRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:268 |
| IncomeBrowseRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:269 |
| IncomeDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:278 |
| IncomeClaimCustomerRequest.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:283 |
| IncomeClaimCustomerRequest.claimType | 领用类别 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:284 |
| IncomeClaimRefNoRequest.customerId | 客户编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:289 |
| IncomeClaimRefNoRequest.claimType | 领用类别 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:290 |
| IncomeClaimReceiptRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:295 |
| IncomeClaimReceiptRequest.claimType | 领用类别 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:296 |
| IncomeClaimSaveRequest.incomeId | 到款主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:301 |
| IncomeClaimSaveRequest.customerId | 客户编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:302 |
| IncomeClaimSaveRequest.claimRefNo | 认领关联记录ID | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:303 |
| IncomeClaimSaveRequest.claimReceipt | 认领发票ID（0为无/多张） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:304 |
| IncomeClaimSaveRequest.claimAmount | 认领金额 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:305 |
| IncomeClaimSaveRequest.claimAmountSpare | 待认领金额 | decimal | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:306 |
| IncomeClaimSaveRequest.claimRemarks | 认领备注 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:307 |
| IncomeClaimSaveRequest.amountAttribute | 金额属性 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:308 |
| IncomeClaimSaveRequest.claimType | 领用类别 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:309 |
| IncomeBrowseFilters.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:314 |
| IncomeBrowseFilters.receiptCompany | 收款单位 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:315 |
| IncomeBrowseFilters.status | 状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:316 |
| IncomeBrowseFilters.customerName | 用户名称 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:317 |
| IncomeBrowseFilters.abstract | 摘要 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:318 |
| IncomeBrowseFilters.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:319 |
| IncomeBrowseFilters.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:320 |
| IncomeBrowseItem.incomeId | 到款主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:325 |
| IncomeBrowseItem.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:326 |
| IncomeBrowseItem.abstract | 摘要 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:327 |
| IncomeBrowseItem.bankStatementId | 银行流水号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:328 |
| IncomeBrowseItem.transactionType | 交易类型 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:329 |
| IncomeBrowseItem.transactionDate1 | 到账日期（原第1项） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:330 |
| IncomeBrowseItem.status | 状态 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:331 |
| IncomeBrowseItem.remarks | 备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:332 |
| IncomeBrowseItem.amountReceived1 | 到款金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:333 |
| IncomeBrowseItem.claimAmountTatol1 | 已认领合计 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:334 |
| IncomeBrowseItem.claimAmountSpare1 | 可认领余额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:335 |
| IncomeBrowseItem.recoderDate1 | 记录日期（原第1项） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:336 |
| IncomeBrowseItem.attachFile | 原申请历史附件 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:337 |
| IncomeBrowseItem.receiptAccount | 收款账户 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:338 |
| IncomeBrowseItem.receiptCompany | 收款单位 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:339 |
| IncomeSearchOptionsResult.receiptCompanyOptions | 收款单位候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:344 |
| IncomeSearchOptionsResult.statusOptions | 状态候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:345 |
| IncomeBrowseStats.unclaimed | 未认领状态桶 | IncomeBrowseStatusStats | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:351 |
| IncomeBrowseStats.part | 部品 | IncomeBrowseStatusStats | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:352 |
| IncomeBrowseStats.all | 全部/已领状态桶，依本页 | IncomeBrowseStatusStats | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:353 |
| IncomeBrowseStatusStats.count | 条数 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:358 |
| IncomeBrowseStatusStats.amountReceived | 到款金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:359 |
| IncomeBrowseStatusStats.claimAmountTatol | 认领合计（原拼写Tatol） | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:360 |
| IncomeBrowseStatusStats.claimAmountSpare | 待认领金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:361 |
| IncomeClaimCustomerItem.customerId | 客户编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:741 |
| IncomeClaimCustomerItem.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:742 |
| IncomeClaimRefItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:747 |
| IncomeClaimRefItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:748 |
| IncomeClaimRefItem.starDate | 开始日期（原键StarDate） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:749 |
| IncomeClaimRefItem.tatol | 金额/数量（原拼写Tatol，依集合） | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:750 |
| IncomeClaimRefItem.missingFeeItems | 未填写费用项提示 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:751 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:11 |
| COMPANY_OPTIONS | ["All","北京天勤安捷","上海天勤安捷","北京瑞祥科服","北京富瑞特斯","上海先祺工贸","上海楚祺工贸"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:116 |
| STATUS_OPTIONS | ["All","已认领","部分认领","未认领"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:117 |
| ATTRIBUTE_OPTIONS | ["票据","现金","预付款","保证金"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:118 |
| CLAIM_TYPE_OPTIONS | [{"value":"FP","label":"发票"},{"value":"SF","label":"收费单"},{"value":"HT","label":"合同"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:119 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| statusFilters | {"unclaimed":true,"part":true,"all":true} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:349 |
| statusCounts | {"unclaimed":0,"part":0,"all":0} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:350 |
| filterVisible | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:354 |
| filterEntered | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:355 |
| filterKeyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:358 |
| filterReceiptCompany | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:359 |
| filterStatus | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:360 |
| filterCustomerName |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:361 |
| filterAbstract |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:362 |
| filterDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:363 |
| filterDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:364 |
| statusOptions | ["All","已认领","部分认领","未认领"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:366 |
| claimTypeOptions | [{"value":"FP","label":"发票"},{"value":"SF","label":"收费单"},{"value":"HT","label":"合同"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:375 |
| claimAttribute | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:376 |
| claimType | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:377 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY TransactionDate DESC, Income_ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:61 |
| ORDER BY SignDate DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:163 |
| ORDER BY recoder_date DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:170 |
| ORDER BY fp_date DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:182 |
| ORDER BY TransactionDate DESC, Income_ID DESC OFFSET @OffsetRows ROWS FETCH NEXT @FetchRows ROWS ONLY | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:324 |
| ORDER BY 1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:354 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |
| BuildVisibleWhere | if (statuses == null) return whereSql;；if (values.Length == 3) return whereSql;；if (values.Length == 0) return whereSql + " AND 1 = 0";；parameters.Add("VisibleStatuses", values);；return whereSql + " AND Status IN @VisibleStatuses"; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:82 |
| BuildClaimReceiptWhere | parameters.Add("RefNo", Like(refNo));；where.Add("CAST(ID AS NVARCHAR(50)) LIKE @RefNo");；where.Add("fp_source_ID LIKE @RefNo");；where.Add("fp_source = @ClaimType");；parameters.Add("ClaimType", NormalizeClaimType(claimType));；return where; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:187 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、FinanceIncomeView、[\u4fdd\u4fee\u5408\u540cListView]、[ShoufeidanDetailView]、[CustomerTable]、[ReceiptApplyBrowView]、[\u4fdd\u4fee\u5408\u540c]、[FinanceIncomeTable]、[Receipt_ApplyTable]、[保修合同]、[FinanceIncomeClaimTable]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:3；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.detailVisible；拦截 this.data.filterVisible；this.closeDetail()；this.closeFilter()；wx.navigateBack() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:12；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:918 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:24；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:833 |
| 未认领 [动态值] | toggleStatusFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{hasLoaded}}；wx:if={{pageAuthMounted}}；data-status=unclaimed | 拦截 !key；拦截 next[key] === this.data.statusFilters[key]；this.loadList(null, {"statusChanged":true}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:33；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:677 |
| [动态值] [动态值] 交易 [动态值] / [动态值] 收款 [动态值] / [动态值]元 已领 [动态值]元 未领 [动态值]元 到款摘要 [动态值] 备注 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-id={{item.id}} | 拦截 this.data.isLoading \|\| this.data.isClaimSaving；拦截 !card | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:51；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:834 |
| retryList | retryList / bindretry | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.getListPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:68；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:535 |
| 筛选条件 关键字 收款单位 [动态值] 认领情况 [动态值] 到款用户名称 到款摘要 交易日期 从 清除 [动态值] 交易日期 至 清除 [动态值] 默认查询 查询 | closeFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(filter) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:87；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:695 |
| 筛选条件 | handleDrawerTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !this['_' + prefix + 'Dragging'] \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:89；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:803 |
| 筛选条件 | finishDrawerTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix；拦截 !touch \|\| (!startX && !startY)；拦截 deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2；this.closeDrawer(prefix) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:89；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:813 |
| handleDrawerTouchStart | handleDrawerTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:97；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:792 |
| submitFilter | submitFilter / bindconfirm | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterKeyword | self.closeFilter()；self.loadList({ mode: 'search', filters: filters }, {"fromFilter":true}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:119；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:655 |
| clearFilterInput | clearFilterInput / catchtap | 查询/导航/切换/关闭 | wx:if={{filterCustomerName}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterCustomerName | 拦截 !field | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:121；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:940 |
| 默认查询 | runDefaultFilterQuery / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | self.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:135；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:668 |
| 到款认领 [动态值] / [动态值]元 [动态值] [动态值] / [动态值] [动态值] [动态值] [动态值] [动态值] [动态值] 重新加载 到款属性 [动态值] 领用类别 [动态值] 关键字 查询 用户名称 [动态值]未填写，合计 | closeDetail / catchtap | 查询/导航/切换/关闭 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}}； | 拦截 self.data.isClaimSaving | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:139；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:905 |
| 重新加载 | retryDetail / bindtap | 查询/导航/切换/关闭 | wx:if={{detailError}}；wx:if={{detailLoading \|\| detailError}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.detailVisible \|\| this.data.detailLoading | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:150；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:901 |
| searchClaimCustomers | searchClaimCustomers / bindconfirm | 查询/导航/切换/关闭 | wx:if={{detailReady}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}}；data-field=claimKeyword | 拦截 !self.canEditClaim()；拦截 !keyword；拦截 !self.isCurrentDetail(context) \|\| version !== self._claimVersion；title=请输入关键字查询；self.requestApi(ENDPOINTS.claimCustomers, { keyword: keyword, claimType: CLAIM_TYPE_OPTIONS[self.data.claimType].value }, TEXTS.loadFailed).then(function (result) { if (!self.isCurrentDetail(context) \|\| version !== self._claimVersion) return; self.setData({ claimLookupLoading: false, claimCustomerOptions: normalizeClaimOptions(result.data) }); }).catch(function (error) { self.handleClaimLookupError(context, version, error); })；self.requestApi(ENDPOINTS.claimCustomers, { keyword: keyword, claimType: CLAIM_TYPE_OPTIONS[self.data.claimType].value }, TEXTS.loadFailed).then(function (result) { if (!self.isCurrentDetail(context) \|\| version !== self._claimVersion) return; self.setData({ claimLookupLoading: false, claimCustomerOptions: normalizeClaimOptions(result.data) }); })；self.requestApi(/api/FinanceManagement/SearchIncomeClaimCustomers, { keyword: keyword, claimType: CLAIM_TYPE_OPTIONS[self.data.claimType].value }, 加载到款列表失败) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:154；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:953 |
| 认领保存 | saveClaim / bindtap | 业务/危险动作 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !self.canEditClaim() \|\| self.data.claimLookupLoading；拦截 errors.length；拦截 !self.isCurrentDetail(context)；拦截 !res.confirm；title=errors.join('；')；title=提示；content=确实要保存吗？；title=已经取消了保存操作 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:168；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1035 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:174；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.wxml:174；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetIncomeBrowseList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:26 |
| /api/FinanceManagement/GetIncomeSearchOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:27 |
| /api/FinanceManagement/GetIncomeDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:28 |
| /api/FinanceManagement/SearchIncomeClaimCustomers | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:29 |
| /api/FinanceManagement/GetIncomeClaimRefNos | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:30 |
| /api/FinanceManagement/GetIncomeClaimReceipts | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:31 |
| /api/FinanceManagement/SaveIncomeClaim | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:32 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:33 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetIncomeBrowseList | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:369 |
| GetIncomeBrowseList | "query_failed", "加载到款列表失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:381 |
| GetIncomeSearchOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:388 |
| GetIncomeSearchOptions | "query_failed", "加载到款筛选条件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:399 |
| GetIncomeDetail | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:406 |
| GetIncomeDetail | "not_found", "未查询到到款详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:413 |
| GetIncomeDetail | "query_failed", "加载到款详情失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:419 |
| SearchIncomeClaimCustomers | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:779 |
| SearchIncomeClaimCustomers | "query_failed", "查询用户失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:790 |
| GetIncomeClaimRefNos | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:797 |
| GetIncomeClaimRefNos | "query_failed", "查询关联号码失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:808 |
| GetIncomeClaimReceipts | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:815 |
| GetIncomeClaimReceipts | "query_failed", "查询发票号码失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:826 |
| SaveIncomeClaim | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:833 |
| SaveIncomeClaim | "validation_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:843 |
| SaveIncomeClaim | "save_failed", "到款认领保存失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:848 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |
| SaveClaimAsync | "认领类别无效，请重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:209 |
| SaveClaimAsync | "到款记录无效，请刷新后重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:217 |
| SaveClaimAsync | "请选择关联号码" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:219 |
| SaveClaimAsync | "关联号码无效，请重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:221 |
| SaveClaimAsync | "认领金额必须大于 0，且最多保留两位小数" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:223 |
| SaveClaimAsync | "到款记录不存在，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:233 |
| SaveClaimAsync | "认领金额大于当前未领金额，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:236 |
| SaveClaimAsync | "到款余额已变化，请刷新后重新认领，勿重复提交" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:241 |
| SaveClaimAsync | "所选发票不存在，请刷新后重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:249 |
| SaveClaimAsync | "关联记录不存在，请刷新后重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:263 |
| SaveClaimAsync | "所选发票无效，请重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:270 |
| SaveClaimAsync | "所选发票已不在当前关联号码的可选范围内，请刷新后重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/IncomeBrowseService.cs:279 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| payload | mode = query.mode === 'search' ? 'search' : 'default'；filters = Object.assign({}, query.filters \|\| {})；visibleStatuses = query.visibleStatuses；pageNo = request.pageNo；pageSize = request.pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:543 |
| self.requestApi | id = context.id | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:876 |
| self.requestApi | keyword = keyword；claimType = CLAIM_TYPE_OPTIONS[self.data.claimType].value | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:961 |
| self.requestApi | customerId = customer.customerId \|\| customer.CustomerId；claimType = CLAIM_TYPE_OPTIONS[self.data.claimType].value | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:981 |
| self.requestApi | refNo = ref.id \|\| ref.Id；claimType = CLAIM_TYPE_OPTIONS[self.data.claimType].value | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1002 |
| payload | incomeId = context.id；customerId = customer && (customer.customerId \|\| customer.CustomerId)；claimRefNo = ref.id \|\| ref.Id；claimReceipt = receipt ? (receipt.id \|\| receipt.Id) : '0'；claimAmount = amount；claimAmountSpare = 0；claimRemarks = normalizeString(self.data.claimRemarks)；amountAttribute = ATTRIBUTE_OPTIONS[self.data.claimAttribute]；claimType = claimType | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:1052 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 状态已认领/部分认领/未认领，三状态勾选控制显示统计；总额/已领/未领由服务端全量统计，旧无stats降级仅已加载不能称全量。
  - payload准确incomeId/customerId/claimRefNo/claimReceipt/claimAmount/claimAmountSpare/claimRemarks/amountAttribute/claimType；金额两位，非零、剩余>=-0.005、关联号必选；服务事务内重读剩余/目标防超额并发，保存成功关闭详情重查。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | 旧IncomeClaimSave和客户/号/票查询逐级对接。 |
| 无法确认 | 当前FinanceIncomeTable与旧PaymentReceived早期变体不默认同义，真实关联非空本轮未查。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:87 |
| 状态/履历类别勾选（第1项） | Checkbox1 | input/checkbox | 已映射：三种状态勾选；Receipt为未开/未清/已清，Income/Claim为未领/部分/已领，按本页实际状态表 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:114 |
| 状态/履历类别勾选（第2项） | Checkbox2 | input/checkbox | 已映射：三种状态勾选；Receipt为未开/未清/已清，Income/Claim为未领/部分/已领，按本页实际状态表 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:117 |
| 状态/履历类别勾选（第3项） | Checkbox3 | input/checkbox | 已映射：三种状态勾选；Receipt为未开/未清/已清，Income/Claim为未领/部分/已领，按本页实际状态表 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:120 |
| 到款属性 | paymenttype | input/radio | 已映射：Income认领的claimAttribute（金额属性），票据/现金/预付款/保证金；旧标签与四radio见IncomeBrowse.html:171–175。此键不表示Contract付款申请的paymentType（银行转账/银行汇款/现金/其它），不可跨实体借用 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:175 |
| 领用类别 | claimtype | input/radio | 已映射：claimType：FP/SF/HT；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:183 |
| 关键字: | ClaimKeyWord | input/text | 已映射：claimKeyword：认领客户搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:190 |
| 用户名称: | ClaimUserSelect | select | 已映射：claimCustomerOptions/claimCustomerIndex；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:198 |
| 关联号码: | ClaimRefNo | select | 已映射：claimRefOptions/claimRefIndex→claimRefNo；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:206 |
| 发票号码: | ClaimReceipt | select | 已映射：claimReceiptOptions/claimReceiptIndex→claimReceipt；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:214 |
| 认领金额（元） | ClaimAmount | input/text | 已映射：claimAmount：认领金额；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:222 |
| 未领金额（元） | ClaimAmountSpare | input/text | 已映射：claimAmountSpare：认领后余额；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:228 |
| 认领备注: | ClaimRemarks | textarea | 已映射：claimRemarks：认领备注；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:234 |
| 收款单位 | Companyselect | select | 已映射：filters.company/receiptCompany：单位；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:261 |
| 认领情况 | ClaimStatus | select | 已定位当前字段：item.claimStatusLabel；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:275 |
| 到款用户名称 | CustomerName | input/text | 已映射：filters.customerName：客户名称；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:286 |
| 到款摘要 | Abstract | input/text | 已定位当前字段：item.abstractText、filterAbstract；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:292 |
| from | DateSignF | input/text | 已映射：filters.dateFrom：日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:299 |
| to | DateSignT | input/text | 已映射：filters.dateTo：日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:305 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:391 |
| GetWorkerListwithGroup | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetIncomeSearchOptions.workerOptions；Income台账筛选候选；多个旧动作合并专用选项。实际动态候选值未采，不声称旧新名单/SQL逐字相同。；补充源证：04 finance-income-browse.md §3/5.2；[06a B050](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:428 |
| GetAreaList | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetIncomeSearchOptions.areaOptions；Income台账筛选候选；多个旧动作合并专用选项。实际动态候选值未采，不声称旧新名单/SQL逐字相同。；补充源证：04 finance-income-browse.md §3/5.2；[06a B051](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:464 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetIncomeBrowseList、/api/FinanceManagement/GetIncomeDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:492 |
| GetAddAccountCustomerSearch | /tools/HandlerT.ashx | 已定位：/api/FinanceManagement/SearchIncomeClaimCustomers；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:735 |
| GetAddAccountRefNo | /tools/HandlerT.ashx | 已定位：/api/FinanceManagement/GetIncomeClaimRefNos；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:782 |
| GetClaimReceiptNo | /tools/HandlerT.ashx | 已定位：/api/FinanceManagement/GetIncomeClaimReceipts；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:811 |
| IncomeClaimSave | /tools/HandlerF.ashx | 已定位：/api/FinanceManagement/SaveIncomeClaim；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/IncomeBrowse.html:933 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
