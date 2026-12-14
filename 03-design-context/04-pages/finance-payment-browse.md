# /pages/FinanceManagement/PaymentBrowse/PaymentBrowse

> 付款台账 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

查询申请/实付，核心客户业务号、申请与实付金额、审核/付款状态、账户日期。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 筛选部门/申请人仅Recoder/审核/付款状态/付款单位/独立日期及keyword，固定候选与真实视图匹配旧限制不擅改。
- RefNoID/PAID业务号与RefNo_ID内部键分开；ApplyAmount1/PaymentAmount1可NULL，未知非0。
- 详情只读，无登记付款/删款API；申请从ContractDetail、审核从PaymentAudit。空审核为审核中及独立日期为保留决定，不恢复旧读错控件/不存在RefNo列。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/PaymentBrowseService.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:351）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:776 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 用户名称 | Customer / customer | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:245 |
| PAID | PAID / paid | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:247 |
| 理由 | PurchaseType / purchaseType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:248 |
| 付款方式 | PaymentType / paymentType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:249 |
| 期限 | Deadline1 / deadline1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:252 |
| 付款日期 | PaymentDate1 / paymentDate1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:253 |
| 申请人 | Recoder / recoder | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:254 |
| 申请日期 | RecoderDate1 / recoderDate1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:255 |
| 付款区域 | FKArea / fkArea | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:256 |
| 审核人 | AdultWorker / adultWorker | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:257 |
| 审核结果 | AdultResult / adultResult | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:258 |
| 审核日期 | AdultDate1 / adultDate1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:259 |
| 审核意见 | AdultAdvice1 / adultAdvice1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:260 |
| 备注 | Remarks1 / remarks1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:261 |
| 付款单位 | PaymentCo / paymentCo | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:268 |
| 付款银行 | PaymentBank / paymentBank | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:269 |
| 付款账号 | PaymentAccount / paymentAccount | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:270 |
| 付款人 | PaymentWorker / paymentWorker | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:271 |
| 收款人 | AcceptName / acceptName | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:272 |
| 收款银行 | AcceptBank / acceptBank | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:273 |
| 收款账户 | AcceptAccount / acceptAccount | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:274 |
| 票据信息 | ReceiptInfo1 / receiptInfo1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:275 |
| 页面标题 | pageTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:117 |
| 明细摘要 | summaryText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:23 |
| 用户名称 | item.customer | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:44 |
| 状态文案 | item.statusText | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:44 |
| 付款方式/期限组合 | item.paymentSummary | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:46 |
| 申请人日期组合 | item.applyText | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:47 |
| 采购类别 | item.purchaseType | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:48 |
| 备注 | item.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.remarks}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:49 |
| 搜索单号、用户、理由、付款方式或账户 | filterKeyword | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:95 |
| 申请区域、部门 | filterDepartment | picker | 详情/编辑 | 输入/选择 | 候选={{departmentOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:96 |
| 部门候选 | departmentOptions[filterDepartment] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:96 |
| 输入关联号码 | filterRefNo | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:96 |
| 输入用户名称 | filterCustomerName | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:97 |
| 申请人 | filterWorker | picker | 详情/编辑 | 输入/选择 | 候选={{workerOptionLabels}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:98 |
| 人员候选显示名 | workerOptionLabels[filterWorker] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:98 |
| 审核情况 | filterAuditStatus | picker | 核心 | 输入/选择 | 候选={{auditStatusOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:98 |
| 字段文案 | auditStatusOptions[filterAuditStatus].label | 接口值/派生值 | 核心 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:98 |
| filterDateFrom | filterDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:99 |
| 开始日期 | filterDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:99 |
| filterDateTo | filterDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:99 |
| 结束日期 | filterDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:99 |
| filterPaymentDateFrom | filterPaymentDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:100 |
| 付款日期下界 | filterPaymentDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:100 |
| filterPaymentDateTo | filterPaymentDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:100 |
| 付款日期上界 | filterPaymentDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:100 |
| 付款情况 | filterPaymentStatus | picker | 核心 | 输入/选择 | 候选={{paymentStatusOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:101 |
| 字段文案 | paymentStatusOptions[filterPaymentStatus].label | 接口值/派生值 | 核心 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:101 |
| 付款单位 | filterPaymentCo | picker | 详情/编辑 | 输入/选择 | 候选={{paymentCoOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:101 |
| 付款单位候选 | paymentCoOptions[filterPaymentCo] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:101 |
| 用户名称 | detailHeader.customer | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:127 |
| 状态文案 | detailHeader.statusText | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:128 |
| 申请金额 | detailHeader.applyAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:131 |
| 实付金额 | detailHeader.paymentAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:132 |
| 关联内部ID | detailHeader.refNoId | 接口值/派生值 | 核心 | 只读 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:134 |
| 字段文案 | row.label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{accountRows.length}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:151 |
| 字段值 | row.value | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{accountRows.length}}；wx:if={{detailVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:151 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| PaymentBrowseRequest.mode | 查询模式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:461 |
| PaymentBrowseRequest.filters | 筛选对象 | PaymentBrowseFilters | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:462 |
| PaymentBrowseRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:463 |
| PaymentBrowseRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:464 |
| PaymentDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:473 |
| PaymentDetailRequest.paymentId | 付款主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:474 |
| PaymentBrowseFilters.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:565 |
| PaymentBrowseFilters.department | 部门 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:566 |
| PaymentBrowseFilters.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:567 |
| PaymentBrowseFilters.customerName | 用户名称 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:568 |
| PaymentBrowseFilters.worker | 人员 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:569 |
| PaymentBrowseFilters.auditStatus | 审核状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:570 |
| PaymentBrowseFilters.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:571 |
| PaymentBrowseFilters.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:572 |
| PaymentBrowseFilters.paymentDateFrom | 付款日期下界 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:573 |
| PaymentBrowseFilters.paymentDateTo | 付款日期上界 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:574 |
| PaymentBrowseFilters.paymentStatus | 付款状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:575 |
| PaymentBrowseFilters.paymentCo | 付款单位 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:576 |
| PaymentBrowseItem.paymentId | 付款主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:608 |
| PaymentBrowseItem.customer | 用户名称 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:609 |
| PaymentBrowseItem.purchaseType | 理由 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:610 |
| PaymentBrowseItem.paymentType | 付款方式 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:611 |
| PaymentBrowseItem.RefNo_ID | 关联内部ID | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:612 |
| PaymentBrowseItem.pAID | PAID | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:614 |
| PaymentBrowseItem.RefNoID | 关联内部ID | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:615 |
| PaymentBrowseItem.paymentBank | 付款银行 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:617 |
| PaymentBrowseItem.paymentAccount | 付款账号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:618 |
| PaymentBrowseItem.paymentWorker | 付款人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:619 |
| PaymentBrowseItem.paymentDate1 | 付款日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:620 |
| PaymentBrowseItem.paymentCo | 付款单位 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:621 |
| PaymentBrowseItem.acceptName | 收款人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:622 |
| PaymentBrowseItem.acceptAccount | 收款账户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:623 |
| PaymentBrowseItem.acceptBank | 收款银行 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:624 |
| PaymentBrowseItem.receiptInfo1 | 票据信息 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:625 |
| PaymentBrowseItem.remarks1 | 备注 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:626 |
| PaymentBrowseItem.applyAmount1 | 申请金额（原第1项） | decimal? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:628 |
| PaymentBrowseItem.paymentAmount1 | 实付金额（原第1项） | decimal? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:629 |
| PaymentBrowseItem.recoderDate1 | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:630 |
| PaymentBrowseItem.deadline1 | 期限 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:631 |
| PaymentBrowseItem.adultDate1 | 审核日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:632 |
| PaymentBrowseItem.adultWorker | 审核人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:633 |
| PaymentBrowseItem.adultResult | 审核结果 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:634 |
| PaymentBrowseItem.adultAdvice1 | 审核意见 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:635 |
| PaymentBrowseItem.recoder | 申请人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:636 |
| PaymentBrowseItem.fKArea | 付款区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:637 |
| PaymentBrowseItem.paymentStatus | 付款状态 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:638 |
| PaymentSearchOptionsResult.departmentOptions | 部门候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:673 |
| PaymentSearchOptionsResult.workerOptions | 人员候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:674 |
| PaymentSearchOptionsResult.workerOptionLabels | 人员候选显示名 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:675 |
| PaymentSearchOptionsResult.auditStatusOptions | 审核状态候选 | IReadOnlyList<PaymentStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:676 |
| PaymentSearchOptionsResult.paymentStatusOptions | 付款状态候选 | IReadOnlyList<PaymentStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:677 |
| PaymentSearchOptionsResult.paymentCoOptions | 付款单位候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:678 |
| PaymentStatusOption.value | 字段值 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:701 |
| PaymentStatusOption.label | 字段文案 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:702 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:10 |
| DEFAULT_OPTIONS | {"departmentOptions":["All"],"workerOptions":["All"],"auditStatusOptions":[{"value":"All","label":"All"},{"value":"YES","label":"已审核"},{"value":"NO","label":"审核中"}],"paymentStatusOptions":[{"value":"All","label":"All"},{"value":"PAID","label":"已付款"},{"value":"PART","label":"部分付款"},{"value":"UNPAID","label":"未付款"}],"paymentCoOptions":["All"]} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:104 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| filterVisible | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:319 |
| filterEntered | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:320 |
| filterKeyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:323 |
| filterDepartment | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:324 |
| filterRefNo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:325 |
| filterCustomerName |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:326 |
| filterWorker | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:327 |
| filterAuditStatus | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:328 |
| filterDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:329 |
| filterDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:330 |
| filterPaymentDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:331 |
| filterPaymentDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:332 |
| filterPaymentStatus | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:333 |
| filterPaymentCo | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:334 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY RecoderDate DESC, Payment_ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/PaymentBrowseService.cs:85 |
| ORDER BY p.department ASC, p.name ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/PaymentBrowseService.cs:259 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、PaymentDetailView；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:3；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.detailVisible；拦截 this.data.filterVisible；this.closeDetail()；this.closeFilter()；wx.navigateBack() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:12；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:773 |
| goAdd | goAdd / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | title=付款新增完善中...... | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:25；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:745 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:26；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:744 |
| [动态值] [动态值] 付款 [动态值] 申请 [动态值] 理由 [动态值] 备注 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{idx}} | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:41；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:746 |
| retryPaymentList | retryPaymentList / bindretry | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}； | this.getPaymentPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:56；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:482 |
| 筛选条件 关键字 申请区域、部门 [动态值] RefNo（合同/采购号） 用户名称 申请人 [动态值] 审核情况 [动态值] 申请日期 从 清空 [动态值] 申请日期 至 清空 [动态值] 付款日期 从 清空 [动态值] 付款日期 至 清空 | closeFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(filter) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:62；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:617 |
| 筛选条件 | handleDrawerTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !this['_' + prefix + 'Dragging'] \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:65；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:714 |
| 筛选条件 | finishDrawerTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !this['_' + prefix + 'Dragging']；拦截 !touch \|\| e.type === 'touchcancel'；拦截 deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2；this.closeDrawer(prefix) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:65；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:724 |
| handleDrawerTouchStart | handleDrawerTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !touch \|\| !this.data[prefix + 'Entered'] \|\| this['_' + prefix + 'CloseTimer'] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:73；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:703 |
| submitFilter | submitFilter / bindconfirm | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterKeyword | self.closeFilter()；self.loadPaymentList({ mode: 'search', filters: filters }, {"toast":"已应用搜索条件"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:95；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:591 |
| clearFilterInput | clearFilterInput / catchtap | 查询/导航/切换/关闭 | wx:if={{filterRefNo}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterRefNo | 拦截 !field | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:96；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:793 |
| 默认查询 | runDefaultFilterQuery / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | self.closeFilter()；self.loadPaymentList({"mode":"default","filters":{}}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:104；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:604 |
| [动态值] 付款详情 [动态值] [动态值] 申请金额（元） [动态值] 付款金额（元） [动态值] RefNo（合同/采购号） [动态值] 详情加载中... 01 申请信息 [动态值] [动态值] 02 收付款信息 [动态值] [动态值] | closeDetail / catchtap | 查询/导航/切换/关闭 | wx:if={{detailVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(detail) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:109；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:770 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:163；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.wxml:163；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetPaymentBrowseList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:26 |
| /api/FinanceManagement/GetPaymentSearchOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:27 |
| /api/FinanceManagement/GetPaymentDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:28 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:29 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetPaymentBrowseList | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:565 |
| GetPaymentBrowseList | "query_failed", "加载付款申请列表失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:592 |
| GetPaymentSearchOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:599 |
| GetPaymentSearchOptions | "query_failed", "加载付款筛选条件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:610 |
| GetPaymentDetail | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:617 |
| GetPaymentDetail | "not_found", "未查询到付款详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:627 |
| GetPaymentDetail | "not_found", "未查询到付款详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:630 |
| GetPaymentDetail | "query_failed", "加载付款详情失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:636 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| common.requestQuickApplyApi | mode = query.mode === 'search' ? 'search' : 'default'；filters = query.filters \|\| {}；pageNo = request.pageNo；pageSize = request.pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:487 |
| self.requestApi | id = card.paymentId；paymentId = card.paymentId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/PaymentBrowse/PaymentBrowse.js:754 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 筛选部门/申请人仅Recoder/审核/付款状态/付款单位/独立日期及keyword，固定候选与真实视图匹配旧限制不擅改。
  - RefNoID/PAID业务号与RefNo_ID内部键分开；ApplyAmount1/PaymentAmount1可NULL，未知非0。
  - 详情只读，无登记付款/删款API；申请从ContractDetail、审核从PaymentAudit。空审核为审核中及独立日期为保留决定，不恢复旧读错控件/不存在RefNo列。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 部分还原 | 旧缺陷不复制，独立日期/NULL审核/扩展详情保留。 |
| 已还原 | 只读台账保留NULL金额和业务标识。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:87 |
| 申请区域、部门 | Departmentselect | select | 已映射：filters.department：部门；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:131 |
| RefNo(合同号) | RefNo | input/text | 已映射：filters.refNo或详情RefNo：业务号；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:148 |
| 用户名称 | CustomerName | input/text | 已映射：filters.customerName：客户名称；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:154 |
| 申请人 | workerselect | select | 已映射：filters.worker：人员；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:160 |
| 审核情况 | AuditStatus | select | 已映射：filters.auditStatus：审核状态；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:167 |
| from | DateFm | input/text | 已映射：filters.dateFrom：日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:178 |
| to | DateTo | input/text | 已映射：filters.dateTo：日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:184 |
| from | DatefkFm | input/text | 已映射：filters.paymentDateFrom：付款日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:191 |
| to | DatefkTo | input/text | 已映射：filters.paymentDateTo：付款日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:197 |
| 付款情况 | Status | select | 已映射：statusOptions/编辑statusIndex：状态；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:203 |
| 付款单位 | PaymentCo | select | 已映射：filters.paymentCo：付款单位；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:214 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:308 |
| GetWorkerListwithGroup | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetPaymentSearchOptions.workerOptions；Payment台账筛选候选；多个旧动作合并专用选项。实际动态候选值未采，不声称旧新名单/SQL逐字相同。；补充源证：04 finance-payment-browse.md §3/5.2；[06a B060](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:345 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetPaymentBrowseList、/api/FinanceManagement/GetPaymentDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/PaymentBrowse.html:384 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
