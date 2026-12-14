# /pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse

> 数电发票个人票据 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

登记本人报销用票据，核心票号日期金额类别、归属/报销状态；与对外Receipt台账不同。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- InvoiceOwner LIKE本人限制，keyword/票种/状态再叠加；编号/代码/备注去全部空白。新增/修改本人，重复票号提示，Save服务端再验。
- 票种01专票/04普票/08电子专票/10电子普票/31电子发票专/32电子发票普；未知51保留原值显示类别(51)不猜定义；编辑select仍旧char2变se，不擅改成必填或NULL。
- 搜索NV未打印/NA未报销/YV已打印/BX已报销/GQ过期/ZF作废；编辑select/BX/GQ/ZF。旧BX改select清R_ID/XC_ID/R_Class/R_Remarks，不能仅标签变化。
- 上传PDF/图像原名按日同名覆盖，识别二维码可失败并手填；不把合成识别当真实字典。保存后回当前查询，上传/保存失败保留表单；打印/浏览器定位为平台差异。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceRecognitionService.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:337）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:1049 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 页面标题 | pageTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:13 |
| 明细摘要 | summaryText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:23 |
| 状态文案 | item.statusText | 接口值/派生值 | 核心 | 只读 | wx:if={{item.statusText}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:46 |
| 票据金额 | item.invoiceAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:48 |
| 发票日期 | item.invoiceDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:49 |
| 票据所有人 | item.invoiceOwner | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:50 |
| 购方 | item.purchaser | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:51 |
| 录入日期 | item.recodDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:52 |
| 备注 | item.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.remarks}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:53 |
| 搜索发票号码、代码、所属、购买方、备注 | filterKeyword | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:111 |
| 输入发票号码 | filterInvoiceNo | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:112 |
| 输入发票代码 | filterInvoiceCode | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:112 |
| 发票类别 | filterInvoiceType | picker | 详情/编辑 | 输入/选择 | 候选={{invoiceTypeOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:113 |
| 字段文案 | invoiceTypeOptions[filterInvoiceType].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:113 |
| 发票状态 | filterStatus | picker | 核心 | 输入/选择 | 候选={{statusOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:113 |
| 字段文案 | statusOptions[filterStatus].label | 接口值/派生值 | 核心 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:113 |
| 开票日期 从 | filterDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:114 |
| 开始日期 | filterDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:114 |
| 开票日期 至 | filterDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:114 |
| 结束日期 | filterDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:114 |
| 编辑标题 | editTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:143 |
| 输入发票号码 | editForm.invoiceNo | input | 核心 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:159 |
| 输入发票代码 | editForm.invoiceCode | input | 详情/编辑 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:160 |
| 0.13 | editForm.invoiceRate | input/digit | 详情/编辑 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:163 |
| 0.00 | editForm.invoiceAmount | input/digit | 核心 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:164 |
| 开票日期 * | editForm.invoiceDate | picker/date | 详情/编辑 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:167 |
| 发票日期 | editForm.invoiceDate \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:167 |
| 发票类别 | editForm.invoiceTypeIndex | picker | 详情/编辑 | 输入/选择 | 候选={{editInvoiceTypeOptions}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:168 |
| 字段文案 | editInvoiceTypeOptions[editForm.invoiceTypeIndex].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:168 |
| 0 | editForm.prints | input/number | 详情/编辑 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:171 |
| 发票状态 | editForm.statusIndex | picker | 核心 | 输入/选择 | 候选={{editStatusOptions}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:172 |
| 字段文案 | editStatusOptions[editForm.statusIndex].label | 接口值/派生值 | 核心 | 只读 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:172 |
| reimRemarks | editForm.reimRemarks | input | 详情/编辑 | 输入/选择 | wx:if={{editShowReimRemarks}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:174 |
| 购买方 | editForm.purchaserIndex | picker | 详情/编辑 | 输入/选择 | 候选={{purchaserOptions}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:176 |
| 字段文案 | purchaserOptions[editForm.purchaserIndex].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:176 |
| 动态字段 | editForm.recoder | input | 次要或详情 | 只读 | disabled={{true}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:177 |
| 动态字段 | editForm.recodDate | input | 次要或详情 | 只读 | disabled={{true}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:180 |
| remarks | editForm.remarks | input | 详情/编辑 | 输入/选择 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:182 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| EInvoiceBrowseRequest.mode | 查询模式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:479 |
| EInvoiceBrowseRequest.filters | 筛选对象 | EInvoiceBrowseFilters | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:480 |
| EInvoiceBrowseRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:481 |
| EInvoiceBrowseRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:482 |
| EInvoiceDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:491 |
| EInvoiceSaveRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:498 |
| EInvoiceSaveRequest.invoiceNo | 发票号码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:499 |
| EInvoiceSaveRequest.invoiceCode | 发票代码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:500 |
| EInvoiceSaveRequest.invoiceType | 票据类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:501 |
| EInvoiceSaveRequest.invoiceAmount | 票据金额 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:502 |
| EInvoiceSaveRequest.invoiceDate | 发票日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:503 |
| EInvoiceSaveRequest.prints | 打印次数 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:504 |
| EInvoiceSaveRequest.status | 状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:506 |
| EInvoiceSaveRequest.statusOld | 保存前报销状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:508 |
| EInvoiceSaveRequest.filePath | 附件位置 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:509 |
| EInvoiceSaveRequest.purchaser | 购方 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:510 |
| EInvoiceSaveRequest.rRemarks | 报销备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:511 |
| EInvoiceSaveRequest.remarks | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:512 |
| EInvoiceSaveRequest.source | 来源类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:513 |
| EInvoiceCheckNoRequest.invoiceNo | 发票号码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:519 |
| EInvoiceCheckNoRequest.excludeId | 排除本记录ID | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:520 |
| EInvoiceAttachmentRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:525 |
| EInvoiceAttachmentRequest.originalFileName | 原始文件名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:526 |
| EInvoiceAttachmentRequest.file | 上传文件 | IFormFile? | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:527 |
| EInvoiceAttachmentResult.filePath | 附件位置 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:533 |
| EInvoiceAttachmentResult.fileType | 文件类型 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:534 |
| EInvoiceAttachmentResult.fileName | 文件名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:535 |
| EInvoiceAttachmentResult.recognition | 识别结果对象（可能为空） | EInvoiceRecognition? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:536 |
| EInvoiceAttachmentResult.recognitionMessage | 识别反馈 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:537 |
| EInvoiceRecognition.invoiceNo | 发票号码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:542 |
| EInvoiceRecognition.invoiceCode | 发票代码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:543 |
| EInvoiceRecognition.invoiceType | 票据类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:544 |
| EInvoiceRecognition.invoiceAmount | 票据金额 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:545 |
| EInvoiceRecognition.invoiceDate | 发票日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:546 |
| EInvoiceBrowseFilters.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:581 |
| EInvoiceBrowseFilters.invoiceNo | 发票号码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:582 |
| EInvoiceBrowseFilters.invoiceCode | 发票代码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:583 |
| EInvoiceBrowseFilters.invoiceType | 票据类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:584 |
| EInvoiceBrowseFilters.status | 状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:585 |
| EInvoiceBrowseFilters.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:586 |
| EInvoiceBrowseFilters.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:587 |
| EInvoiceBrowseItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:643 |
| EInvoiceBrowseItem.invoiceType | 票据类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:644 |
| EInvoiceBrowseItem.invoiceNo | 发票号码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:645 |
| EInvoiceBrowseItem.invoiceCode | 发票代码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:646 |
| EInvoiceBrowseItem.invoiceAmount | 票据金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:647 |
| EInvoiceBrowseItem.invoiceDate1 | 票据日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:648 |
| EInvoiceBrowseItem.invoiceOwner | 票据所有人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:649 |
| EInvoiceBrowseItem.prints | 打印次数 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:650 |
| EInvoiceBrowseItem.rId | 关联报销ID | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:651 |
| EInvoiceBrowseItem.rStatus | 报销状态 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:652 |
| EInvoiceBrowseItem.rRemarks | 报销备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:653 |
| EInvoiceBrowseItem.filePath | 附件位置 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:654 |
| EInvoiceBrowseItem.fileName | 文件名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:655 |
| EInvoiceBrowseItem.remarks | 备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:656 |
| EInvoiceBrowseItem.recoder | 记录人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:657 |
| EInvoiceBrowseItem.recodDate1 | 录入日期（原第1项） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:658 |
| EInvoiceBrowseItem.purchaser | 购方 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:659 |
| EInvoiceSearchOptionsResult.invoiceTypeOptions | 票据类别候选 | IReadOnlyList<EInvoiceOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:689 |
| EInvoiceSearchOptionsResult.statusOptions | 状态候选 | IReadOnlyList<EInvoiceOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:690 |
| EInvoiceOption.value | 字段值 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:707 |
| EInvoiceOption.label | 字段文案 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:708 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:14 |
| INVOICE_TYPE_OPTIONS | [{"value":"All","label":"All"},{"value":"01","label":"增值税专用发票"},{"value":"04","label":"增值税普通发票"},{"value":"08","label":"增值税专用发票（电子）"},{"value":"10","label":"增值税普通发票（电子）"},{"value":"31","label":"电子发票(专用发票)"},{"value":"32","label":"电子发票(普通发票)"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:111 |
| STATUS_OPTIONS | [{"value":"All","label":"All"},{"value":"NV","label":"未打印"},{"value":"NA","label":"未报销"},{"value":"YV","label":"已打印"},{"value":"BX","label":"已报销"},{"value":"GQ","label":"已过期"},{"value":"ZF","label":"已作废"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:121 |
| EDIT_INVOICE_TYPE_OPTIONS | [{"value":"select","label":"请选择"},{"value":"01","label":"增值税专用发票"},{"value":"04","label":"增值税普通发票"},{"value":"08","label":"增值税专用发票（电子）"},{"value":"10","label":"增值税普通发票（电子）"},{"value":"31","label":"电子发票(专用发票)"},{"value":"32","label":"电子发票(普通发票)"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:131 |
| EDIT_STATUS_OPTIONS | [{"value":"select","label":"请选择"},{"value":"BX","label":"报销"},{"value":"GQ","label":"过期"},{"value":"ZF","label":"作废"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:132 |
| PURCHASER_OPTIONS | [{"value":"select","label":"请选择"},{"value":"北京天勤安捷","label":"北京天勤安捷"},{"value":"上海天勤安捷","label":"上海天勤安捷"},{"value":"北京瑞祥科服","label":"北京瑞祥科服"},{"value":"北京富瑞特斯","label":"北京富瑞特斯"},{"value":"上海先祺工贸","label":"上海先祺工贸"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:139 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| filterVisible | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterEntered | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterKeyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterInvoiceNo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterInvoiceCode |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterInvoiceType | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterStatus | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| filterDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:328 |
| statusOptions | [{"value":"All","label":"All"},{"value":"NV","label":"未打印"},{"value":"NA","label":"未报销"},{"value":"YV","label":"已打印"},{"value":"BX","label":"已报销"},{"value":"GQ","label":"已过期"},{"value":"ZF","label":"已作废"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:329 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY RecodDate DESC, ID DESC{pagingSql} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:95 |
| ORDER BY RecodDate DESC, ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:160 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |
| ApplyOwnerScope | where.Add("InvoiceOwner LIKE @InvoiceOwner");；parameters.Add("InvoiceOwner", Like(scope.Name)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:163 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、eInvoiceTable；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:3；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.editVisible；拦截 this.data.filterVisible；this.closeEdit()；this.closeFilter()；wx.navigateBack() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:12；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:1049 |
| onAddTap | onAddTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:25；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:664 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:26；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:661 |
| [动态值] [动态值] 发票金额 [动态值]元 开票日期 [动态值] 发票所属 [动态值] 购买方 [动态值] 上传日期 [动态值] 备注说明 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{idx}} | 拦截 !card | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:43；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:665 |
| retryList | retryList / bindretry | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}； | this.getListPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:60；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:429 |
| 筛选条件 关键字 发票号码 发票代码 发票类别 [动态值] 发票状态 [动态值] 开票日期 从 [动态值] 开票日期 至 [动态值] 默认查询 查询 | closeFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(filter) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:79；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:529 |
| 筛选条件 | handleDrawerTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !this['_' + prefix + 'Dragging'] \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:81；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:631 |
| 筛选条件 | finishDrawerTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix；拦截 !touch \|\| (!startX && !startY)；拦截 deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2；this.closeDrawer(prefix) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:81；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:641 |
| handleDrawerTouchStart | handleDrawerTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:89；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:620 |
| submitFilter | submitFilter / bindconfirm | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterKeyword | this.closeFilter()；this.loadList({ query: { mode: hasSearchFilters(filters) ? 'search' : 'default', filters: filters }, meta: { toastOnSuccess: TEXTS.filterApplied } }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:111；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:518 |
| 默认查询 | runDefaultFilterQuery / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | this.closeFilter()；this.loadList({"query":{"mode":"default","filters":{}}}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:117；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:524 |
| [动态值] 详情加载中... 扫码识别 发票号码 * 发票代码 税率 计税 发票金额 * 开票日期 * [动态值] 发票类别 [动态值] 打印次数 发票状态 [动态值] 报销备注 购买方 [动态值] Recoder RecodDate 发票 | closeEdit / bindtap | 查询/导航/切换/关闭 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(edit) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:122；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:733 |
| 扫码识别 | scanInvoiceQr / bindtap | 查询/导航/切换/关闭 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | 拦截 typeof wx.scanCode !== 'function'；拦截 self._disposed \|\| self._editVersion !== version；拦截 !parsed；title=未识别到二维码，请手工录入！ | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:156；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:842 |
| onInvoiceNoBlur | onInvoiceNoBlur / bindblur | 查询/导航/切换/关闭 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}；data-field=invoiceNo | 拦截 !invoiceNo；title=提示；content=该发票已经登记，请仔细核对后再录入！如需查询重复发票号码使用情况，请联系财务人员！如继续保存，系统会提示错误！；self.requestApi(REQUEST_ENDPOINTS.checkNo, { invoiceNo: invoiceNo, excludeId: self.data.editId }, TEXTS.loadFailed).then(function (result) { var data = result.data \|\| {}; var exists = data.exists === true \|\| data.Exists === true; if (exists) { wx.showModal({ title: TEXTS.duplicateTitle, content: TEXTS.duplicateMsg, showCancel: false }); } }).catch(function () {})；self.requestApi(REQUEST_ENDPOINTS.checkNo, { invoiceNo: invoiceNo, excludeId: self.data.editId }, TEXTS.loadFailed).then(function (result) { var data = result.data \|\| {}; var exists = data.exists === true \|\| data.Exists === true; if (exists) { wx.showModal({ title: TEXTS.duplicateTitle, content: TEXTS.duplicateMsg, showCancel: false }); } })；self.requestApi(/api/FinanceManagement/CheckEInvoiceNo, { invoiceNo: invoiceNo, excludeId: self.data.editId }, 加载数电发票列表失败) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:159；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:766 |
| 计税 | calcRateAmount / bindtap | 查询/导航/切换/关闭 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | 拦截 rate && !(r > 0 && r < 1)；拦截 !normalizeString(this._invoiceBaseAmount) \|\| !Number.isFinite(base)；title=税率必须为0到1之间的小数！ | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:163；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:806 |
| onAmountBlur | onAmountBlur / bindblur | 查询/导航/切换/关闭 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}；data-field=invoiceAmount | title=错误：发票金额输入框只能输入数字！ | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:164；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:780 |
| onPrintsBlur | onPrintsBlur / bindblur | 查询/导航/切换/关闭 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}；data-field=prints | title=错误：打印次数输入框只能输入数字！ | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:171；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:795 |
| chooseInvoiceFile | chooseInvoiceFile / bindselect | 查询/导航/切换/关闭 | disabled={{editUploading \|\| editSaving \|\| editLoading}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | 拦截 self.data.editUploading \|\| self.data.editSaving \|\| self.data.editLoading；拦截 !files.length；拦截 UPLOAD_FILE_EXTENSIONS.indexOf(extension) < 0；拦截 !apiBaseUrl \|\| !sessionId；拦截 !isCurrent()；拦截 !result \|\| result.success === false；title=请选择pdf或者图像文件！；title=上传失败；title=(result && result.msg) \|\| TEXTS.uploadFailed；title=normalizeString(data.recognitionMessage \|\| data.RecognitionMessage) \|\| TEXTS.qrNotFound | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:186；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:862 |
| onInvoiceFileChooseFailed | onInvoiceFileChooseFailed / bindfail | 查询/导航/切换/关闭 | disabled={{editUploading \|\| editSaving \|\| editLoading}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | title=上传失败 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:186；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:925 |
| 查看附件 | openEditAttachment / bindtap | 查询/导航/切换/关闭 | wx:if={{editAttachmentUrl}}；wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !url；拦截 this.data.editAttachmentIsImage；拦截 !filePath；拦截 error && error.discarded；title=打开附件失败；title=(error && error.message) \|\| TEXTS.openAttachmentFailed | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:187；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:932 |
| 保存 | saveInvoice / bindtap | 业务/危险动作 | wx:if={{editVisible}}；wx:if={{pageAuthMounted}}； | 拦截 self.data.editSaving \|\| self.data.editLoading \|\| self.data.editUploading；拦截 !invoiceNo \|\| !invoiceAmount \|\| !invoiceDate；title=提示；content=必须输入发票号码、发票金额，并选择发票归属！；title=normalizeString(result.msg \|\| result.Msg) \|\| '已保存发票信息！'；title=(error && error.message) \|\| TEXTS.saveFailed；self.requestApi(REQUEST_ENDPOINTS.save, payload, TEXTS.saveFailed).then(function (result) { self.setData({ editSaving: false }); wx.showToast({ title: normalizeString(result.msg \|\| result.Msg) \|\| '已保存发票信息！', icon: 'none' }); self.closeEdit(); // 对齐旧页保存成功后按当前条件刷新列表（SearchSumbit） self.loadList(); }).catch(function (error) { self.setData({ editSaving: false }); wx.showToast({ title: (error && error.message) \|\| TEXTS.saveFailed, icon: 'none' }); })；self.requestApi(REQUEST_ENDPOINTS.save, payload, TEXTS.saveFailed).then(function (result) { self.setData({ editSaving: false }); wx.showToast({ title: normalizeString(result.msg \|\| result.Msg) \|\| '已保存发票信息！', icon: 'none' }); self.closeEdit(); // 对齐旧页保存成功后按当前条件刷新列表（SearchSumbit） self.loadList(); })；self.requestApi(/api/FinanceManagement/SaveEInvoice, payload, 保存时出错！请刷新页面，重新操作。)；self.closeEdit()；self.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:192；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:955 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:198；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.wxml:198；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetEInvoiceBrowseList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:32 |
| /api/FinanceManagement/GetEInvoiceSearchOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:33 |
| /api/FinanceManagement/GetEInvoiceDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:34 |
| /api/FinanceManagement/SaveEInvoice | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:35 |
| /api/FinanceManagement/CheckEInvoiceNo | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:36 |
| /api/FinanceManagement/UploadEInvoiceAttachment | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:37 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:388 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetEInvoiceBrowseList | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:643 |
| GetEInvoiceBrowseList | "query_failed", "加载数电发票列表失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:669 |
| GetEInvoiceSearchOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:676 |
| GetEInvoiceSearchOptions | "query_failed", "加载数电发票筛选条件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:686 |
| GetEInvoiceDetail | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:693 |
| GetEInvoiceDetail | "not_found", "未查询到数电发票详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:700 |
| GetEInvoiceDetail | "query_failed", "加载数电发票详情失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:706 |
| SaveEInvoice | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:714 |
| SaveEInvoice | "save_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:726 |
| SaveEInvoice | "save_failed", "保存数电发票失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:731 |
| CheckEInvoiceNo | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:739 |
| CheckEInvoiceNo | "query_failed", "发票号码查重失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:750 |
| UploadEInvoiceAttachment | "upload_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:767 |
| UploadEInvoiceAttachment | "upload_failed", "上传附件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:772 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |
| SaveAsync | "测试卡片不能保存" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:247 |
| SaveAttachmentAsync | "测试卡片不能上传附件" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:355 |
| SaveAttachmentAsync | "未找到可修改的本人发票" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:357 |
| SaveAttachmentAsync | "上传失败" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:359 |
| SaveAttachmentAsync | "请选择pdf或者图像文件！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:366 |
| SaveAttachmentAsync | "附件名称包含不支持的字符" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/EInvoiceBrowseService.cs:369 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| common.requestQuickApplyApi | page = /TQM/finance/InvoiceBrowse.html；platform = miniprogram；width = ；height = ；mobile = ；phone = ；os = ；tablet =  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:388 |
| payload | mode = normalizeString(query.mode) \|\| 'default'；filters = query.filters \|\| {}；pageNo = request.pageNo；pageSize = request.pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:434 |
| self.requestApi | id = invoiceId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:687 |
| self.requestApi | invoiceNo = invoiceNo；excludeId = self.data.editId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:770 |
| payload | id = self.data.editId；invoiceNo = invoiceNo；invoiceCode = invoiceCode；invoiceType = getSelectedOption(self.data.editInvoiceTypeOptions, form.invoiceTypeIndex)；invoiceAmount = invoiceAmount；invoiceDate = invoiceDate；prints = normalizeString(form.prints)；status = getSelectedOption(EDIT_STATUS_OPTIONS, form.statusIndex)；statusOld = self.data.editStatusOld；filePath = normalizeString(form.filePath)；purchaser = getSelectedOption(PURCHASER_OPTIONS, form.purchaserIndex)；rRemarks = reimRemarks；remarks = remarks；source = Mobile | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:969 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - InvoiceOwner LIKE本人限制，keyword/票种/状态再叠加；编号/代码/备注去全部空白。新增/修改本人，重复票号提示，Save服务端再验。
  - 票种01专票/04普票/08电子专票/10电子普票/31电子发票专/32电子发票普；未知51保留原值显示类别(51)不猜定义；编辑select仍旧char2变se，不擅改成必填或NULL。
  - 搜索NV未打印/NA未报销/YV已打印/BX已报销/GQ过期/ZF作废；编辑select/BX/GQ/ZF。旧BX改select清R_ID/XC_ID/R_Class/R_Remarks，不能仅标签变化。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | SaveInvoice/附件对应新API，归属加固不扩全国。 |
| 无法确认 | 历史51正式含义/空类别取舍需财务确认；当前se是旧技术行为。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 发票号码 | InvoiceNo | input/text | 已映射：invoiceNo/editForm.invoiceNo：发票号码；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:126 |
| 发票代码 | InvoiceCode | input/text | 已映射：invoiceCode/editForm.invoiceCode：发票代码；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:132 |
| 发票类别 | InvoiceType | select | 已映射：invoiceType候选代码；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:138 |
| 发票状态 | Status | select | 已映射：statusOptions/编辑statusIndex：状态；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:152 |
| from | DateFm | input/text | 已映射：filters.dateFrom：日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:167 |
| to | DateTo | input/text | 已映射：filters.dateTo：日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:173 |
| 个人票据号码 | EditInvoiceNo | input/text | A1·已定位当前界面/动作：editForm.invoiceNo；个人票据号码；旧×为相邻关闭控件误吸，不是删除；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B053](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:200 |
| 票据代码 | EditInvoiceCode | input/text | A1·已定位当前界面/动作：editForm.invoiceCode；个人票据代码；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B054](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:206 |
| 二维码识别税率 | EditInvoiceRate | input/text | 已映射：二维码识别税率中间值，非新增服务字段；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:214 |
| 票据金额 | EditInvoiceAmount | input/text | A1·已定位当前界面/动作：editForm.invoiceAmount；票据金额（元），非对外开票申请金额；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B055](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:221 |
| 开票日期 | DateInvoiceEdit | input/text | 已映射：editForm.invoiceDate：开票日期；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:227 |
| 票种选择 | selectInvoiceType | select | 已映射：editInvoiceTypeOptions：票种；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:233 |
| 打印次数 | EditPrints | input/text | A1·已定位当前界面/动作：editForm.prints；打印次数可编辑，不证明微信可执行PC打印；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B056](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:247 |
| 状态选择 | selectStatus | select | 已映射：编辑候选或查询状态，按本页表区分；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:253 |
| 报销备注 | EditReimRemarks | input/text | 已映射：editForm.reimRemarks→rRemarks：报销备注；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:264 |
| 购方选择 | selectPurchaser | select | 已映射：editForm.purchaserIndex：购方；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:270 |
| 登记人 | EditRecoder | input/text | A1·已定位当前界面/动作：editForm.recoder；登记人，只读；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B057](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:283 |
| 录入日期 | EditRecodDate | input/text | A1·已定位当前界面/动作：editForm.recodDate；录入时间，只读；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B058](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:289 |
| 票据备注 | EditRemarks | input/text | A1·已定位当前界面/动作：editForm.remarks；票据备注，保存去全部空白；对应本人Invoice实体，不混对外Receipt。；补充源证：04 finance-invoice-browse:68–84；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:970–992；[06a B059](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:295 |
| 附件上传 | uploadImage | input/file | 已映射：file-upload-picker→上传附件；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:302 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:397 |
| SaveUsedlog | /tools/tqaj.ashx | 已定位：/api/Document/SaveUsedlog；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:462 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetEInvoiceBrowseList、/api/FinanceManagement/GetEInvoiceDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:932 |
| SaveInvoice | /tools/tqaj.ashx | 已定位：/api/FinanceManagement/SaveEInvoice；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:908 |
| myLocationSave | /tools/Handler.ashx | C3·平台/输入能力替代：wx.getLocation → /api/WeChatLogin/SaveLocation / ResolveLocationAddress；浏览器定位改小程序定位；进票据页保存后逆解析回写，不是票据业务字段或定位能力全丢失。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse.js:998–1035；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/location.js:291–344；[06a B052](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:1087 |
| execstrSQL | /tools/HandlerU.ashx | 部分还原：不保留任意SQL透传，改当前显式保存/删除接口；未找到显式动作的旧分支无法确认 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/InvoiceBrowse.html:1107 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
