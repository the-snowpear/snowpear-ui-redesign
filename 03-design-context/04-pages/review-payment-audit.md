# /pages/ReviewConfirmation/PaymentAudit/PaymentAudit

> 付款审批 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

审批付款申请，核心关联号/客户、类别、金额、方式期限、收款信息及当前审核人；不登记实付。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 列表all/mine/关键字；表单只读auditor、必选auditResult、可填auditOpinion。确认“确实要审批吗？”，取消“已经取消了审批操作”。
- 13项详情固定显示，空--：Customer、RefNoID、PurchaseType、PaymentType、ApplyAmount、FKArea、Deadline、AcceptName、AcceptBank、AcceptAccount、Recoder、RecoderDate、Remarks；列表期限加“前”。
- 提交id/paymentId/审人兼容字段/auditResult/意见别名，服务端仍用认证身份。GM或当前审核人可审且AdultResult须select；无履历API，无登记付款金额银行按钮。成功关闭刷新当前筛选。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationSqlHelper.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:351）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:954 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:957 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 用户名称 | Customer / customer / CustomerName / customerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:205 |
| 关联号码 | RefNoID / refNoID / RefNoId / refNoId / RefNo / refNo | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:206 |
| 采购类别 | PurchaseType / purchaseType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:207 |
| 付款方式 | PaymentType / paymentType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:208 |
| 付款金额 | ApplyAmount / applyAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:209 |
| 付款区域 | FKArea / fkArea / Area / area | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:210 |
| 付款期限 | Deadline / deadline / Deadline1 / deadline1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:211 |
| 收款人 | AcceptName / acceptName | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:212 |
| 收款银行 | AcceptBank / acceptBank | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:213 |
| 收款账户 | AcceptAccount / acceptAccount | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:214 |
| 申请人 | Recoder / recoder / Recorder / recorder | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:215 |
| 申请日期 | RecoderDate / recoderDate / RecoderDate1 / recoderDate1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:216 |
| 备注 | Remarks / remarks / Remarks1 / remarks1 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:217 |
| 总条数 | totalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:45 |
| 搜索关联号码、客户、付款方式、申请人、区域或收款信息 | keyword | input | 详情/编辑 | 输入/选择 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:65 |
| 用户名称 | item.customerName | 接口值/派生值 | 核心 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:96 |
| 关联内部ID | item.refNoId | 接口值/派生值 | 核心 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:97 |
| 付款方式/期限组合 | item.paymentSummary | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:104 |
| 采购类别/申请金额组合 | item.contentSummary | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:104 |
| 区域/申请人/日期组合 | item.requestSummary | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:108 |
| 审核人 | item.auditor | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:112 |
| 备注 | item.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.hasRemarks}}；wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:116 |
| 审核人 | formData.auditor \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:209 |
| 审核结果 | resultIndex | picker | 详情/编辑 | 输入/选择 | 候选={{resultOptions}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:215 |
| 审核结果 | formData.auditResult \|\| texts.resultLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:217 |
| 审核意见 | formData.auditOpinion | textarea | 详情/编辑 | 输入/选择 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:225 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ReviewConfirmationSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:180 |
| PaymentAuditListRequest.filterMode | 全部/本人范围 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:280 |
| PaymentAuditListRequest.keyword | 搜索关联号码、客户、付款方式、申请人、区域或收款信息 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:281 |
| PaymentAuditListRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:282 |
| PaymentAuditListRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:283 |
| PaymentAuditDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:288 |
| PaymentAuditDetailRequest.paymentId | 付款主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:289 |
| SavePaymentAuditRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:294 |
| SavePaymentAuditRequest.paymentId | 付款主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:295 |
| SavePaymentAuditRequest.auditResult | 审核结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:296 |
| SavePaymentAuditRequest.auditAdvice | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:297 |
| SavePaymentAuditRequest.auditOpinion | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:298 |
| SavePaymentAuditRequest.remark | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:299 |
| SavePaymentAuditRequest.remarks | 备注 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:300 |
| PaymentAuditListItem.paymentId | 付款主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:736 |
| PaymentAuditListItem.refNoID | 关联号码 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:737 |
| PaymentAuditListItem.customer | 用户名称 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:738 |
| PaymentAuditListItem.purchaseType | 采购类别 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:739 |
| PaymentAuditListItem.deadline | 付款期限 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:740 |
| PaymentAuditListItem.paymentType | 付款方式 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:741 |
| PaymentAuditListItem.applyAmount | 付款金额 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:742 |
| PaymentAuditListItem.recoder | 申请人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:743 |
| PaymentAuditListItem.fKArea | 付款区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:744 |
| PaymentAuditListItem.area | 付款区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:745 |
| PaymentAuditListItem.adultWorker | 审批人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:746 |
| PaymentAuditListItem.adultResult | 审批结果 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:747 |
| PaymentAuditListItem.adultAdvice | 审批意见 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:748 |
| PaymentAuditListItem.remarks | 备注 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:749 |
| PaymentAuditListItem.recoderDate | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:750 |
| PaymentAuditListItem.acceptName | 收款人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:751 |
| PaymentAuditListItem.acceptBank | 收款银行 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:752 |
| PaymentAuditListItem.acceptAccount | 收款账户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:753 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| FILTER_ALL | "all" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:30 |
| FILTER_MINE | "mine" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:31 |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:32 |
| RESULT_OPTIONS | ["请选择","同意","不同意"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:40 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| keyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:322 |
| filterMode | all | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:324 |
| formData | createInitialFormData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:348 |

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
| BuildPaymentAuditWhere | if (string.Equals(filterMode, "mine", StringComparison.OrdinalIgnoreCase))；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{auditorColumn}], '') AS NVARCHAR(100)))) = @PaymentAuditorName");；parameters.Add("PaymentAuditorName", Normalize(context.Name));；clauses.Add("(" + string.Join(" OR ", searchColumns.Select(column => $"LTRIM(RTRIM(CAST(ISNULL([{column}], '') AS NVARCHAR({(longTextColumns.Contains(column) ? "MAX" : "200")})))) LIKE @PaymentKeyword")) + ")");；parameters.Add("PaymentKeyword", "%" + keyword + "%");；return clauses.Count == 0 ? string.Empty : "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3526 |
| BuildPaymentAuditIdentityWhere | parameters.Add("PaymentId", Normalize(id));；return "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3582 |
| BuildPaymentAuditOrderBy | return $"[{recoderDateColumn}] DESC, [{idColumn}] DESC";；return $"[{recoderDateColumn}] DESC";；return !string.IsNullOrWhiteSpace(idColumn)；? $"[{idColumn}] DESC"；: "(SELECT NULL)"; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3613 |
| CanSavePaymentAudit | private static bool CanSavePaymentAudit(ReviewConfirmationAuditUserContext context, string adultWorker)；{；return Normalize(context.Authority).Contains("GM", StringComparison.OrdinalIgnoreCase) \|\|；string.Equals(Normalize(context.Name), Normalize(adultWorker), StringComparison.OrdinalIgnoreCase);；} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4734 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、PaymentDetailView、FinancePaymentTable、[SendMessageTable]、[INFORMATION_SCHEMA]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 Array.isArray(pages) && pages.length > 1；wx.navigateBack({"delta":1})；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:951 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.isSearchExpanded；拦截 this.data.isSearchVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:36；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:619 |
| 全部 | onFilterTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-mode=all | 拦截 this.data.isLoading；拦截 mode === this.data.filterMode；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:49；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:599 |
| 本人 | onFilterTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-mode=mine | 拦截 this.data.isLoading；拦截 mode === this.data.filterMode；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:52；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:599 |
| onKeywordConfirm | onKeywordConfirm / bindconfirm | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:65；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:615 |
| 搜索 | submitSearch / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:73；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:643 |
| 清空 | clearKeyword / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.keyword；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:78；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:647 |
| [动态值] [动态值] 付款 [动态值] / [动态值] 申请 [动态值] 审核人 [动态值] 备注 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !activeCard；this.loadPopupData(activeCard) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:91；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:770 |
| [动态值] | retryPaymentList / bindtap | 查询/导航/切换/关闭 | wx:if={{hasListError}}；wx:if={{hasLoaded && !isLoading && !listData.length}}；wx:if={{pageAuthMounted}}； | 拦截 this._disposed \|\| this.data.isLoading \|\| this.data.isLoadingMore；this.getPaymentPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:130；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:688 |
| 付款申请审批 申请信息 详情加载中... 付款审批 审核人 [动态值] 审核结果 [动态值] 审核意见 申请信息 [动态值] [动态值] [动态值] [动态值] 关闭 [动态值] | closePopup / catchtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isPopupVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:159；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:929 |
| 付款申请审批 申请信息 | handlePopupTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._popupDragging；拦截 !touch \|\| (!this._popupTouchStartX && !this._popupTouchStartY)；拦截 Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:161；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:502 |
| 付款申请审批 申请信息 | finishPopupTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch \|\| (!startX && !startY)；拦截 shouldCloseDrawer(deltaX, deltaY)；拦截 offset > 0；this.closePopup() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:161；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:520 |
| handlePopupTouchStart | handlePopupTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:168；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:490 |
| [动态值] | submitAudit / bindtap | 业务/危险动作 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isDetailLoading \|\| this.data.isSubmitting；拦截 !auditResult；拦截 !confirmed；拦截 !result；title=请选择审核结果；title=提示；content=确实要审批吗？；title=已经取消了审批操作；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；this.requestApi(/api/ReviewConfirmation/SavePaymentAudit, { id, paymentId: id, adultWorker: auditor, auditor, auditResult, auditAdvice: auditOpinion, auditOpinion, remark: auditOpinion, remarks: auditOpinion }, 提交付款审批失败)；this.closePopup()；this.loadList(this._committedKeyword \|\| '', this._committedFilterMode \|\| FILTER_ALL) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:259；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:862 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:268；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.wxml:268；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/ReviewConfirmation/GetPaymentAuditList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:35 |
| /api/ReviewConfirmation/GetPaymentAuditDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:36 |
| /api/ReviewConfirmation/SavePaymentAudit | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:37 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetPaymentAuditList | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1051 |
| GetPaymentAuditDetail | "validation_failed", "Payment_ID 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1087 |
| GetPaymentAuditDetail | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1093 |
| GetPaymentAuditDetail | "not_found", "未找到付款审批单据") : BuildSuccess(detail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1097 |
| SavePaymentAudit | "validation_failed", "请完整填写审核结论" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1117 |
| SavePaymentAudit | "validation_failed", "审核结果无效，请选择同意或不同意" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1123 |
| SavePaymentAudit | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1129 |
| SavePaymentAudit | "business_failed", ex.Message | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1139 |
| ExecuteApiAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3316 |
| ValidateReviewRequest | "session_invalid", "登录状态失效，sessionId 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3360 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3398 |
| SavePaymentAuditAsync | "付款审批记录不存在或已审批。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:514 |
| SavePaymentAuditAsync | "只有总经理、审核人有权审批！！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:521 |
| SavePaymentAuditAsync | "付款审批记录更新失败。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:546 |
| BuildPaymentAuditIdentityWhere | "Payment audit view does not expose an identity column." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3587 |
| AcquireAuditWriteLockAsync | "该单据正在处理中，请稍后刷新并重试。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:16 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | filterMode = query.filterMode；keyword = query.keyword；pageNo = pageNo；pageSize = pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:696 |
| this.requestApi | id = id；paymentId = id | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:810 |
| this.requestApi | id = id；paymentId = id；adultWorker = auditor；auditor = auditor；auditResult = auditResult；auditAdvice = auditOpinion；auditOpinion = auditOpinion；remark = auditOpinion；remarks = auditOpinion | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PaymentAudit/PaymentAudit.js:899 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 13项详情固定显示，空--：Customer、RefNoID、PurchaseType、PaymentType、ApplyAmount、FKArea、Deadline、AcceptName、AcceptBank、AcceptAccount、Recoder、RecoderDate、Remarks；列表期限加“前”。
  - 提交id/paymentId/审人兼容字段/auditResult/意见别名，服务端仍用认证身份。GM或当前审核人可审且AdultResult须select；无履历API，无登记付款金额银行按钮。成功关闭刷新当前筛选。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 部分还原 | 新版禁止重复审批覆盖，用户保留不还原旧改判。 |
| 已还原 | 字段与确认/取消反馈完整迁移。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不复制旧class/style/配色布局。逐控件“无法确认”是诚实边界，不因同名自动判还原；当前业务语义已在1–6节完整列出。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:54 |
| 审核结果 | AuditResult | select | 已映射：formData.auditResult：审核结果；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:121 |
| 审核意见 | AuditAdvice | textarea | 已映射：formData.auditOpinion：审核意见；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:131 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:291 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/ReviewConfirmation/GetPaymentAuditList、/api/ReviewConfirmation/GetPaymentAuditDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:348 |
| PaymentAuditSave | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/SavePaymentAudit；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/PaymenttobeAudit.html:420 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
