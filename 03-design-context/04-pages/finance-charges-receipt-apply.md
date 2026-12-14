# /pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply

> 发票申请 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

由合同HT或收费SF发起开票，核心来源号、客户项目、票种明细金额；无来源不可申请。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- query.id=来源主ID，source默认SF只许SF/HT；HT显示合同号/合同项目，SF收费号/收费项目，源身份由后端验证。
- form完整invoiceType/invoiceCompany/invoiceContent/courier/recipient/phone/address/memo/receiptName/taxRegistration/receiptAddress/receiptPhone/bankDeposit/bankAccount/keepCustomerInfo；items summary/specification/unit/amount/amountText/unitPrice。
- 纸普票→6%，纸专票→13%；电子发票编码未定后端明确拒绝，不能把可选项当成功能力。专票需完整税务，电子前端手机校验不越过服务端门禁。
- 单价最多4小数、合计4位；空数量和字面0按1，0.00按0；备注和电话去空白。与ReceiptDetail明确0按0不同。客户资料变更由快照判断，勾不更新则不回写。
- 删除确认“确实要移出该明细吗？”，取消“你已取消移出该明细！！”；保存“确认保存吗？”，取消“已经取消了保存操作。”；完整回执后栈>2退2、>1退1，无栈HT合同台账/SF收费台账。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/receipt-apply-values.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:49）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | delta=2 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:217 |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:218 |
| wx.redirectTo | this._source === 'HT' ? '/pages/FinanceManagement/ContractBrowse/ContractBrowse' : '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse' | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:219 |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:226 |
| wx.redirectTo | (this._source === 'HT' ? '/pages/FinanceManagement/ContractDetail/ContractDetail?id=' : '/pages/FinanceManagement/ChargesDetail/ChargesDetail?id=') + encodeURIComponent(this._id) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:227 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 快递方式 | courier | 文本 | 详情/编辑 | 字段/表单定义 | 最长20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:14 |
| 收件人姓名 | recipient | 文本 | 详情/编辑 | 字段/表单定义 | 最长20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:14 |
| 收件人联系电话 | phone | 文本 | 详情/编辑 | 字段/表单定义 | 最长20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:15 |
| 邮寄地址 | address | 文本 | 详情/编辑 | 字段/表单定义 | 最长100 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:15 |
| 发票抬头 | receiptName | 文本 | 详情/编辑 | 字段/表单定义 | 最长50 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:18 |
| 纳税人识别号 | taxRegistration | 文本 | 详情/编辑 | 字段/表单定义 | 最长50 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:18 |
| 地址 | receiptAddress | 文本 | 详情/编辑 | 字段/表单定义 | 最长100 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:19 |
| 电话 | receiptPhone | 文本 | 详情/编辑 | 字段/表单定义 | 最长20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:19 |
| 开户行 | bankDeposit | 文本 | 详情/编辑 | 字段/表单定义 | 最长50 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:20 |
| 银行账户 | bankAccount | 文本 | 详情/编辑 | 字段/表单定义 | 最长30 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:20 |
| 用户名称 | detail.customerName | 接口值/派生值 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:18 |
| 用户编码 | detail.tqCode | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:18 |
| 来源标签 | sourceLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:19 |
| 业务号 | detail.refNo | 接口值/派生值 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:19 |
| 项目标签 | projectLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:20 |
| 项目编码 | detail.projectCode | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:20 |
| 项目名称 | detail.projectName | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:20 |
| 发票类别 | typeIndex | picker | 详情/编辑 | 输入/选择 | 候选={{invoiceTypes}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:27 |
| 票种候选 | invoiceTypes[typeIndex] | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:27 |
| 开票单位 | companyIndex | picker | 详情/编辑 | 输入/选择 | 候选={{invoiceCompanies}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:31 |
| 开票单位候选 | invoiceCompanies[companyIndex] | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:31 |
| 开票内容 | contentIndex | picker | 详情/编辑 | 输入/选择 | 候选={{invoiceContents}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:35 |
| 开票内容候选 | invoiceContents[contentIndex] | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:35 |
| {{item.label}} | form[item.key] | input | 详情/编辑 | 输入/选择 | 最长{{item.max}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:49 |
| 备注 | form.memo | textarea | 详情/编辑 | 输入/选择 | 最长500；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:41 |
| 动态字段 | keep | checkbox | 详情/编辑 | 输入/选择 | wx:if={{customerChanged}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:54 |
| 明细名称 | item.summary | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:62 |
| 规格型号 | item.specification \|\| '--' | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:62 |
| 总额 | item.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:62 |
| 单位 | item.unit \|\| '--' | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:63 |
| 明细数量 | item.amount \|\| '--' | 数量；单位由同一行unit确定，空/0规则见本页 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:63 |
| 单价 | item.unitPrice | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:63 |
| 总额 | total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:66 |
| 货物或应税劳务、服务名称 | draft.summary | input | 详情/编辑 | 输入/选择 | 最长50；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:80 |
| 规格型号 | draft.specification | input | 详情/编辑 | 输入/选择 | 最长50；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:81 |
| 单位 | draft.unit | input | 详情/编辑 | 输入/选择 | 最长5；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:83 |
| 明细数量 | draft.amount | 数量；单位由同一行unit确定，空/0规则见本页 | 核心 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:84 |
| 单价（元） | draft.unitPrice | 金额/元；可空与0区别，精度按本页金额规则 | 详情/编辑 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:86 |
| 总额 | draft.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:87 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ChargesReceiptApplyRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:5 |
| ChargesReceiptApplyRequest.source | 来源类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:7 |
| ChargesReceiptApplySaveRequest.form | 表单对象 | ChargesReceiptForm | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:12 |
| ChargesReceiptApplySaveRequest.items | 明细集合 | IReadOnlyList<ChargesReceiptLine> | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:13 |
| ChargesReceiptApplySaveRequest.customerInfoChanged | 相对进页快照的税务变更 | bool | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:15 |
| ChargesReceiptForm.invoiceType | 票据类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:20 |
| ChargesReceiptForm.invoiceCompany | 开票单位 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:21 |
| ChargesReceiptForm.invoiceContent | 开票内容 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:22 |
| ChargesReceiptForm.courier | 快递方式 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:23 |
| ChargesReceiptForm.recipient | 收件人姓名 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:24 |
| ChargesReceiptForm.phone | 收件人联系电话 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:25 |
| ChargesReceiptForm.address | 邮寄地址 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:26 |
| ChargesReceiptForm.memo | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:27 |
| ChargesReceiptForm.receiptName | 发票抬头 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:28 |
| ChargesReceiptForm.taxRegistration | 纳税人识别号 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:29 |
| ChargesReceiptForm.receiptAddress | 地址 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:30 |
| ChargesReceiptForm.receiptPhone | 电话 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:31 |
| ChargesReceiptForm.bankDeposit | 开户行 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:32 |
| ChargesReceiptForm.bankAccount | 银行账户 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:33 |
| ChargesReceiptForm.keepCustomerInfo | 不更新客户税务档案 | bool | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:35 |
| ChargesReceiptLine.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:40 |
| ChargesReceiptLine.summary | 明细名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:41 |
| ChargesReceiptLine.specification | 规格型号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:42 |
| ChargesReceiptLine.unit | 单位 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:43 |
| ChargesReceiptLine.amount | 明细数量（单位由unit确定） | decimal? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:44 |
| ChargesReceiptLine.amountText | 原始数量文本 | string? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:46 |
| ChargesReceiptLine.unitPrice | 单价 | decimal? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:47 |
| ChargesReceiptApplyDetail.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:52 |
| ChargesReceiptApplyDetail.source | 来源类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:53 |
| ChargesReceiptApplyDetail.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:54 |
| ChargesReceiptApplyDetail.sApparatusId | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:55 |
| ChargesReceiptApplyDetail.customerId | 客户编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:56 |
| ChargesReceiptApplyDetail.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:57 |
| ChargesReceiptApplyDetail.tQCode | 用户编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:58 |
| ChargesReceiptApplyDetail.projectName | 项目名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:59 |
| ChargesReceiptApplyDetail.projectCode | 项目编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:60 |
| ChargesReceiptApplyDetail.manHourFee | 工时费 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:61 |
| ChargesReceiptApplyDetail.travelFee | 差旅费 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:62 |
| ChargesReceiptApplyDetail.otherFee | 其他费 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:63 |
| ChargesReceiptApplyDetail.form | 表单对象 | ChargesReceiptForm | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:64 |
| ChargesReceiptApplyDetail.items | 明细集合 | IReadOnlyList<ChargesReceiptLine> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:65 |
| ChargesReceiptApplyDetail.invoiceTypes | 票种候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:66 |
| ChargesReceiptApplyDetail.invoiceCompanies | 开票单位候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:67 |
| ChargesReceiptApplyDetail.invoiceContents | 开票内容候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:68 |
| ChargesReceiptApplySaveResult.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:73 |
| ChargesReceiptApplySaveResult.customerInfoUpdated | 是否已更新客户信息 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:74 |
| ChargesReceiptApplySaveResult.notificationQueued | 通知是否入队 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:75 |
| ChargesReceiptApplySaveResult.message | 反馈消息 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:76 |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| ChargesReceiptItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:859 |
| ChargesReceiptItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:860 |
| ChargesReceiptItem.fpDanwei | 开票单位 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:861 |
| ChargesReceiptItem.fpNeirong | 开票内容 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:862 |
| ChargesReceiptItem.fpDate | 发票申请日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:863 |
| ChargesReceiptItem.fpWorker | 发票申请人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:864 |
| ChargesReceiptItem.fpKaipiaoDate | 开票日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:865 |
| ChargesReceiptItem.fpNo | 发票号码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:866 |
| ChargesReceiptItem.fpMemo | 发票备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:867 |
| ChargesReceiptItem.summary | 明细名称 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:868 |
| ChargesReceiptItem.incomeAmount | 到款金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:869 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| FIELD_GROUPS | {"deliveryFields":[{"key":"courier","label":"快递方式","max":20},{"key":"recipient","label":"收件人姓名","max":20},{"key":"phone","label":"收件人联系电话","max":20},{"key":"address","label":"邮寄地址","max":100,"full":true}],"receiptFields":[{"key":"receiptName","label":"发票抬头","max":50,"full":true},{"key":"taxRegistration","label":"纳税人识别号","max":50,"full":true},{"key":"receiptAddress","label":"地址","max":100,"full":true},{"key":"receiptPhone","label":"电话","max":20},{"key":"bankDeposit","label":"开户行","max":50},{"key":"bankAccount","label":"银行账户","max":30,"full":true}]} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:12 |
| RECEIPT_FIELDS | ["receiptName","taxRegistration","receiptAddress","receiptPhone","bankDeposit","bankAccount"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/receipt-apply-values.js:3 |
| FORM_FIELDS | ["receiptName","taxRegistration","receiptAddress","receiptPhone","bankDeposit","bankAccount","courier","recipient","phone","address","memo"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/receipt-apply-values.js:4 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| form | {} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:42 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:74 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |
| ToChargesScope | var global = authority.Contains("M", StringComparison.OrdinalIgnoreCase);；return new ChargesBrowseScope；HasAreaSearch = !global && authority.Contains("AS", StringComparison.OrdinalIgnoreCase) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:958 |

- 追到的数据对象引用：Receipt_ApplyTable、Receipt_ApplyDetailTable、CustomerTable、SendMessageTable、ContractAuditTable、WeChatUserInfo、HRPersonalInfoTable；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:2；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.sheetVisible；拦截 this.data.isSaving；this.closeLine()；wx.navigateBack({"delta":1})；wx.redirectTo({ url: (this._source === 'HT' ? '/pages/FinanceManagement/ContractDetail/ContractDetail?id=' : '/pages/FinanceManagement/ChargesDetail/ChargesDetail?id=') + encodeURIComponent(this._id) }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:223 |
| 添加明细 | openLine / bindtap | 查询/导航/切换/关闭 | wx:elif={{detail}}；wx:if={{pageAuthMounted}}；data-index=-1 | 拦截 this.data.isSaving \|\| this.data.isLoading | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:59；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:137 |
| [动态值] | save / bindtap | 业务/危险动作 | wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isSaving \|\| this._confirmingSave \|\| this.data.isLoading \|\| !this.data.detail；拦截 this._disposed \|\| this.data.isSaving；拦截 !confirmed；拦截 errors.length；拦截 !result \|\| !result.success；拦截 this._disposed；title=发票申请；content=确认保存吗？；content=result.msg \|\| '已成功提交发票申请！'；requestQuickApplyApi(/api/FinanceManagement/SaveChargesReceiptApply, { id: this._id, source: this._source, form, customerInfoChanged: customerReceiptChanged(form, this._originalForm), items: this.data.items.map(item => ({ id: item.id, summary: item.summary, specification: item.specification, unit: item.unit, amount: item.amount === '' ? null : Number(item.amount), amountText: item.amount, unitPrice: Number(item.unitPrice) })) })；cache.invalidateTags(["charges-list"])；wx.navigateBack({"delta":2})；wx.navigateBack({"delta":1})；wx.redirectTo({ url: this._source === 'HT' ? '/pages/FinanceManagement/ContractBrowse/ContractBrowse' : '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse' }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:68；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:185 |
| 重试 | loadDetail / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 !['SF', 'HT'].includes(this._source)；拦截 !this._id；拦截 this._disposed；拦截 !result \|\| !result.success；requestQuickApplyApi(/api/FinanceManagement/GetChargesReceiptApplyDetail, { id: this._id, source: this._source }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:70；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:90 |
| [动态值]元 删除 取消 加入明细表 | closeLine / catchtap | 查询/导航/切换/关闭 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:72；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:180 |
| 删除 | removeLine / bindtap | 业务/危险动作 | wx:if={{editingIndex >= 0}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.editingIndex < 0；拦截 !result.confirm；title=删除明细；content=确实要移出该明细吗？；this.closeLine() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:91；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:171 |
| 加入明细表 | saveLine / bindtap | 业务/危险动作 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !normalizeString(draft.summary) \|\| normalizeString(draft.unitPrice) === ''；拦截 !Number.isFinite(Number(draft.unitPrice)) \|\| !Number.isFinite(Number(draft.amount \|\| 0))；拦截 Math.abs(Number(draft.unitPrice) * 10000 - Math.round(Number(draft.unitPrice) * 10000)) > 0.000001；this.closeLine() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:93；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:154 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:98；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.wxml:98；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetChargesReceiptApplyDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:10 |
| /api/FinanceManagement/SaveChargesReceiptApply | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:11 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:87 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| ExecuteChargesReceiptAsync | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:27 |
| ExecuteChargesReceiptAsync | "permission_denied", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:36 |
| ExecuteChargesReceiptAsync | "validation_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:40 |
| ExecuteChargesReceiptAsync | "request_failed", "发票申请处理失败，请重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:45 |
| SaveReceiptApplyAsync | "当前数据库发票类别字段无法保存旧系统编码，请联系管理员检查字段兼容性" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:122 |
| SaveReceiptApplyAsync | "收费单已改变或没有开票权限" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:133 |
| SaveReceiptApplyAsync | "收费单金额已变为0，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:137 |
| NormalizeReceiptSource | "只能通过合同或者收费单申请发票" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:38 |
| GetReceiptApplyAsync | source == "HT" ? "缺少合同编号" : "缺少收费单编号" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:46 |
| GetReceiptApplyAsync | "未查到收费单详情" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:50 |
| GetReceiptApplyAsync | "部品明细未加载完整，请重试后再申请发票" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:51 |
| GetReceiptApplyAsync | "只有提交者本人、经理、文员及财务有开票权限" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:52 |
| GetReceiptApplyAsync | "收费单金额为0，不能开票，请修改金额后再申请发票" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:53 |
| GetReceiptSourceRowsAsync | source == "HT" ? "未查到可开票的合同信息" : "收费单缺少可用客户信息，不能申请发票" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:100 |
| EnsureContractReceiptAllowedAsync | "合同未审核完成或者审核不同意，暂不能申请发票！如急需，请联系审核人！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:145 |
| EnsureContractReceiptAllowedAsync | "只有签订者本人、经理、文员及财务有权限！！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.ReceiptSources.cs:147 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |
| ValidateReceipt | "缺少开票信息" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:19 |
| ValidateReceipt | string.Join("\n", errors) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:34 |
| ValidateReceipt | "货物或应税劳务、服务名称和单价必须填写" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:39 |
| ValidateReceipt | "发票单价最多支持四位小数" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:41 |
| EnsureReceiptLength | $"{label}不能超过{length}个字符" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:91 |
| ResolveReceiptStoredType | "电子发票的旧系统存储规则尚未确认，暂不能提交；请联系财务确认后处理" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:100 |
| ResolveReceiptStoredType | "请选择发票类别！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Receipt.cs:101 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | id = this._id；source = this._source | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:95 |
| requestQuickApplyApi | id = this._id；source = this._source；form = form；customerInfoChanged = customerReceiptChanged(form, this._originalForm)；items = this.data.items.map(item => ({ id: item.id, summary: item.summary, specification: item.specification, unit: item.unit, amount: item.amount === '' ? null : Number(item.amount), amountText: item.amount, unitPrice: Number(item.unitPrice) })) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:200 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 纸普票→6%，纸专票→13%；电子发票编码未定后端明确拒绝，不能把可选项当成功能力。专票需完整税务，电子前端手机校验不越过服务端门禁。
  - 单价最多4小数、合计4位；空数量和字面0按1，0.00按0；备注和电话去空白。与ReceiptDetail明确0按0不同。客户资料变更由快照判断，勾不更新则不回写。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | HT/SF共用、纸票旧编码及客户变更选择保留。 |
| 无法确认 | 电子票存储编码须财务决策，当前明确不可提交。 |
| 平台差异/需确认替代方案 | 申请明细可变行，未定义与完整详情相同六行限，不统一推断。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不复制旧class/style/配色布局。逐控件“无法确认”是诚实边界，不因同名自动判还原；当前业务语义已在1–6节完整列出。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 发票类别 | fp_type | select | 已映射：invoiceType（申请）/fp_type（完整详情）：纸票6%/13%，申请电子未确认阻止；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:99 |
| 开票单位 | fp_danwei | select | 已映射：invoiceCompany/fp_danwei：开票单位；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:110 |
| 开票内容 | fp_neirong | select | 已映射：invoiceContent/fp_neirong：内容；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:124 |
| 快递方式 | fp_kuaidi | input/text | 已映射：courier/fp_kuaidi：快递方式；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:134 |
| 收件人姓名 | fp_shoujian | input/text | 已映射：recipient/fp_shoujian：收件人；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:140 |
| 收件人联系电话 | fp_phone | input/text | 已映射：phone/fp_phone：联系手机；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:146 |
| 邮寄地址 | fp_address | input/text | 已映射：address/fp_address：邮寄地址；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:152 |
| 备注 | fp_memo | textarea | 已映射：memo/fp_memo：申请备注；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:158 |
| 发票抬头 | Receipt_name | input/text | 已映射：receiptName/Receipt_name：抬头；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:169 |
| 纳税人识别号 | Tax_registration | input/text | 已映射：taxRegistration/Tax_registration：税号；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:175 |
| 地址 | Receipt_add | input/text | 已映射：receiptAddress/Receipt_add：开票地址；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:181 |
| 电话 | Receipt_phone | input/text | 已映射：receiptPhone/Receipt_phone：电话；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:187 |
| 开户行 | Bank_deposit | input/text | 已映射：bankDeposit/Bank_deposit：开户行；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:193 |
| 银行账户 | Bank_account | input/text | 已映射：bankAccount/Bank_account：账户；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:199 |
| 银行账户 | savechecked | input/checkbox | 已映射：keepCustomerInfo：不更新客户资料；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:204 |
| 货物或应税劳务、服务名称 | summary | input/text | 已映射：items[].summary：明细名称；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:227 |
| 规&nbsp;格&nbsp;型&nbsp;号 | Specification | input/text | 已映射：items[].specification：规格；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:233 |
| 单&nbsp;&nbsp;位 | unit | input/text | 已映射：items[].unit：单位；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:239 |
| 数&nbsp;&nbsp;量 | amount | input/text | 已映射：items[].amount/amountText：数量；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:245 |
| 单&nbsp;&nbsp;价(元) | unitprice | input/text | 已映射：items[].unitPrice：单价；校验/权限差异见本页特别规则 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:251 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:342 |
| GetReceiptApplyRelate | /tools/HandlerF.ashx | 已定位：/api/FinanceManagement/GetChargesReceiptApplyDetail；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:399 |
| GetSApparatusIDXiangmuCode | /tools/Handler.ashx | 已定位：/api/FinanceManagement/GetChargesAddOptions（项目编码）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:518 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetChargesReceiptApplyDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:535 |
| GetReceiptApplyCount | /tools/HandlerF.ashx | 已定位：/api/FinanceManagement/GetChargesReceiptApplyDetail（来源/关联检查）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:562 |
| ReceiptApplySave | /tools/HandlerU.ashx | 已定位：/api/FinanceManagement/SaveChargesReceiptApply；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ReceiptApply.html:822 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
