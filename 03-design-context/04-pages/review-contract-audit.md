# /pages/ReviewConfirmation/ContractAudit/ContractAudit

> 合同审核 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

审核当前合同级别和财务项目；核心合同号、客户/最终用户、类型金额、审核人。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 列表all/mine/关键字，详情优先当前未审级别。表单auditResult、auditOpinion、financeProject、originalFinanceProject；项目修改独立SaveContractFinanceProject，不随意见隐式写。
- expectedAuditSequence防换级误审；服务端指定审核人或本页旧特例，不能套用ContractDetail仅指定审核人的更严格规则。
- 金额/期限/保养/特别条款/备注及合同履历有独立字段；同意推进下一人、终审与不同意各写不同Move与消息邮件队列。成功关闭详情回读列表。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationSqlHelper.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:484）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1313 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1316 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 合同 | ContractId / contractId / ContractID / contractID | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:245 |
| 客户 | CustomerName / customerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:246 |
| 终端客户 | EndCustomerName / endCustomerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:247 |
| 设备 | ApparatusModel / apparatusModel | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:248 |
| 单位 | Company / company | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:249 |
| 状态 | Status / status | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:250 |
| 合同类别 | ContractClass / contractClass / Class / class | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:251 |
| 合同类型 | ContractType / contractType / Type / type | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:252 |
| 合同金额 | Amount / amount / ContractAmount / contractAmount | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:253 |
| 财务项目 | FinanceProjectCode / financeProjectCode / FinanceProject / financeProject | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:254 |
| 签约人 | SignWorker / signWorker / SignedBy / signedBy | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:258 |
| 销售负责人 | PersonInChargeSales / personInChargeSales | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:259 |
| 签约日期 | SignDate / signDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:260 |
| 开始日期 | BeginDate / beginDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:261 |
| 结束日期 | EndDate / endDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:262 |
| 审核次序 | AuditSequence / auditSequence / Auditor / auditor | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:263 |
| 维护内容 | Maintenance / maintenance | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:267 |
| 特别条款 | SpecialItem / specialItem | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:268 |
| 备注 | Memo / memo | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:269 |
| 总条数 | totalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:45 |
| 搜索合同号、客户、审核人、签约人或设备 | keyword | input | 详情/编辑 | 输入/选择 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:65 |
| 用户名称 | item.customerName | 接口值/派生值 | 核心 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:96 |
| 审核级别 | item.auditSequence | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:97 |
| 合同号码 | item.contractId | 接口值/派生值 | 核心 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:104 |
| 合同摘要 | item.contractSummary | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:104 |
| 签订人日期组合 | item.signSummary | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:108 |
| 审核摘要 | item.auditSummary | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:112 |
| 设备型号 | item.apparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:116 |
| 审核结论 | resultIndex | picker | 详情/编辑 | 输入/选择 | 候选={{resultOptions}}；disabled={{!canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:210 |
| 审核结果 | formData.auditResult \|\| texts.resultLabel | 接口值/派生值 | 次要或详情 | 只读 | disabled={{!canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:212 |
| 描述 | desc | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{financeDescVisible}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:228 |
| 动态字段 | financeProjectIndex | picker | 详情/编辑 | 输入/选择 | 候选={{financeProjectOptions}}；disabled={{!canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:231 |
| 已选财务项目名称 | selectedFinanceProjectLabel \|\| texts.financeLabel | 接口值/派生值 | 次要或详情 | 只读 | disabled={{!canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:233 |
| 审核意见 | formData.auditOpinion | textarea | 详情/编辑 | 输入/选择 | disabled={{!canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:247 |
| 辅助信息 | item.meta | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{historyItems.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:283 |
| 内容 | item.content | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.content && item.content !== texts.emptyValue}}；wx:if={{historyItems.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:285 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ContractActionRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:11 |
| ContractAuditSaveRequest.sequence | 审核级别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:38 |
| ContractAuditSaveRequest.result | 结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:39 |
| ContractAuditSaveRequest.advice | 审核意见兼容名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:40 |
| ContractAuditItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1061 |
| ContractAuditItem.canAudit | 是否可审核 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1062 |
| ContractAuditItem.sequence | 审核级别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1063 |
| ContractAuditItem.auditTime | 审核时间 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1064 |
| ContractAuditItem.result | 结果 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1065 |
| ContractAuditItem.advice | 审核意见兼容名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1066 |
| ContractAuditItem.auditor | 审核次序 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1067 |
| ReviewConfirmationSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:180 |
| ContractAuditListRequest.filterMode | 全部/本人范围 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:232 |
| ContractAuditListRequest.keyword | 搜索合同号、客户、审核人、签约人或设备 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:233 |
| ContractAuditListRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:234 |
| ContractAuditListRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:235 |
| ContractAuditDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:240 |
| ContractAuditDetailRequest.contractId | 合同 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:241 |
| ContractAuditDetailRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:242 |
| ContractAuditHistoryRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:247 |
| ContractAuditHistoryRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:248 |
| ContractAuditHistoryRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:249 |
| ContractAuditHistoryRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:250 |
| SaveContractAuditRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:255 |
| SaveContractAuditRequest.contractId | 合同 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:256 |
| SaveContractAuditRequest.expectedAuditSequence | 用户看到的审核步骤 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:258 |
| SaveContractAuditRequest.auditResult | 审核结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:259 |
| SaveContractAuditRequest.auditAdvice | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:260 |
| SaveContractAuditRequest.auditOpinion | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:261 |
| SaveContractAuditRequest.companyOpinion | 公司意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:262 |
| SaveContractAuditRequest.auditRemark | 审核意见兼容名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:263 |
| SaveContractAuditRequest.remark | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:264 |
| SaveContractAuditRequest.remarks | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:265 |
| SaveContractFinanceProjectRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:270 |
| SaveContractFinanceProjectRequest.contractId | 合同 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:271 |
| SaveContractFinanceProjectRequest.financeProject | 财务项目 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:272 |
| SaveContractFinanceProjectRequest.financeProjectCode | 财务项目 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:273 |
| SaveContractFinanceProjectRequest.financeProjectName | 财务项目名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:274 |
| SaveContractFinanceProjectRequest.originalFinanceProjectCode | 原财务项目编码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:275 |
| ReviewFinanceProjectOptionItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:576 |
| ReviewFinanceProjectOptionItem.code | 用户编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:577 |
| ReviewFinanceProjectOptionItem.name | 姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:578 |
| ReviewFinanceProjectOptionItem.label | 字段文案 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:579 |
| ReviewFinanceProjectOptionItem.value | 字段值 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:580 |
| ContractAuditListItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:702 |
| ContractAuditListItem.contractId | 合同 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:703 |
| ContractAuditListItem.sApparatusID | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:704 |
| ContractAuditListItem.customerName | 客户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:705 |
| ContractAuditListItem.endCustomerName | 终端客户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:706 |
| ContractAuditListItem.apparatusModel | 设备 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:707 |
| ContractAuditListItem.contractClass | 合同类别 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:708 |
| ContractAuditListItem.contractType | 合同类型 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:709 |
| ContractAuditListItem.amount | 合同金额（元） | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:710 |
| ContractAuditListItem.signWorker | 签约人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:711 |
| ContractAuditListItem.signDate | 签约日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:712 |
| ContractAuditListItem.auditSequence | 审核次序 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:713 |
| ContractAuditListItem.auditor | 审核次序 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:714 |
| ContractAuditListItem.auditorLogin | 审核人登录标识 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:715 |
| ContractAuditListItem.area | 区域 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:716 |
| ContractAuditListItem.financeProject | 财务项目 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:717 |
| ContractAuditListItem.financeProjectCode | 财务项目 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:718 |
| ContractAuditDetailItem.company | 单位 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:723 |
| ContractAuditDetailItem.status | 状态 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:724 |
| ContractAuditDetailItem.personInChargeSales | 销售负责人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:725 |
| ContractAuditDetailItem.signedBy | 签约人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:726 |
| ContractAuditDetailItem.beginDate | 开始日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:727 |
| ContractAuditDetailItem.endDate | 结束日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:728 |
| ContractAuditDetailItem.maintenance | 维护内容 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:729 |
| ContractAuditDetailItem.specialItem | 特别条款 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:730 |
| ContractAuditDetailItem.memo | 备注 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:731 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| FILTER_ALL | "all" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:31 |
| FILTER_MINE | "mine" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:32 |
| RESULT_OPTIONS | ["请选择","同意","不同意"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:58 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| keyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:447 |
| filterMode | all | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:449 |
| formData | createInitialFormData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:475 |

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
| BuildContractAuditWhere | if (string.Equals(filterMode, "mine", StringComparison.OrdinalIgnoreCase))；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{auditorColumn}], '') AS NVARCHAR(100)))) = @AuditorName");；parameters.Add("AuditorName", Normalize(context.Name));；clauses.Add("(" + string.Join(" OR ", searchColumns.Select(column => $"LTRIM(RTRIM(CAST(ISNULL([{column}], '') AS NVARCHAR({(longTextColumns.Contains(column) ? "MAX" : "200")})))) LIKE @Keyword")) + ")");；parameters.Add("Keyword", "%" + keyword + "%");；return clauses.Count == 0 ? string.Empty : "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3335 |
| BuildContractAuditIdentityWhere | parameters.Add("Identity", Normalize(id));；return "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3388 |
| AppendContractScopeClauses | if (authority.Contains("GM", StringComparison.OrdinalIgnoreCase))；if (authority.Contains("M", StringComparison.OrdinalIgnoreCase) \|\|；authority.Contains("AS", StringComparison.OrdinalIgnoreCase))；clauses.Add($"LTRIM(RTRIM(CAST([{areaColumn}] AS NVARCHAR(100)))) = @Area");；parameters.Add("Area", scopeArea);；clauses.Add("(" + string.Join(" OR ", ownerColumns.Select(static column => $"LTRIM(RTRIM(CAST(ISNULL([{column}], '') AS NVARCHAR(100)))) LIKE @NameLike")) + ")");；parameters.Add("NameLike", likeValue); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3458 |
| BuildContractAuditOrderBy | return $"[{signDateColumn}] DESC, [{idColumn}] DESC";；return $"[{signDateColumn}] DESC, [{contractIdColumn}] DESC";；return $"[{signDateColumn}] DESC";；return !string.IsNullOrWhiteSpace(idColumn)；? $"[{idColumn}] DESC"；: !string.IsNullOrWhiteSpace(contractIdColumn)；? $"[{contractIdColumn}] DESC"；: "(SELECT NULL)"; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3499 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、ContracttobeAuditView、保修合同ListView、保修合同、[ContractAuditTable]、Receipt_ProjectTable、[SendMessageTable]、[FinanceMessageUpdateTable]、[INFORMATION_SCHEMA]、[SendMailTable]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 Array.isArray(pages) && pages.length > 1；wx.navigateBack({"delta":1})；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1310 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.isSearchExpanded；拦截 this.data.isSearchVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:36；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:901 |
| 全部 | onFilterTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-mode=all | 拦截 this.data.isLoading；拦截 mode === this.data.filterMode；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:49；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:876 |
| 本人 | onFilterTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-mode=mine | 拦截 this.data.isLoading；拦截 mode === this.data.filterMode；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:52；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:876 |
| onKeywordConfirm | onKeywordConfirm / bindconfirm | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:65；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:897 |
| 搜索 | submitSearch / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:73；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:927 |
| 清空 | clearKeyword / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.keyword；this.loadList({"keyword":""}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:78；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:931 |
| [动态值] [动态值] 合同 [动态值] / [动态值] 签约 [动态值] 审核 [动态值] 合同信息 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !activeCard；this.loadPopupData(activeCard) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:91；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:963 |
| retryList | retryList / bindretry | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.isLoading \|\| this.data.isLoadingMore；this.getListPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:133；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:868 |
| 合同审核 请核对合同信息后完成审核 详情加载中... 审核表单 审核结论 [动态值] 财务项目 [动态值] 财务项目说明 [动态值] [动态值] [动态值] 审核意见 合同信息 [动态值] [动态值] [动态值] [动态值] 历史合同 [动 | closePopup / catchtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isPopupVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:161；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1286 |
| 合同审核 请核对合同信息后完成审核 | handlePopupTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._popupDragging；拦截 !touch \|\| (!this._popupTouchStartX && !this._popupTouchStartY)；拦截 Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:163；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:643 |
| 合同审核 请核对合同信息后完成审核 | finishPopupTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch \|\| (!startX && !startY)；拦截 shouldCloseDrawer(deltaX, deltaY)；拦截 offset > 0；this.closePopup() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:163；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:664 |
| handlePopupTouchStart | handlePopupTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:170；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:630 |
| 审核表单 审核结论 [动态值] 财务项目 [动态值] 财务项目说明 [动态值] [动态值] [动态值] 审核意见 合同信息 [动态值] [动态值] [动态值] [动态值] 历史合同 [动态值] [动态值] [动态值] 暂无历史合同 | onPopupScrollToLower / bindscrolltolower | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | historyPaging.loadMoreHistory(this, history) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:203；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1087 |
| [动态值] | toggleFinanceDesc / bindtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:221；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1116 |
| [动态值] | saveFinanceProject / bindtap | 业务/危险动作 | wx:if={{canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isDetailLoading \|\| this.data.isFinanceSaving \|\| this.data.isSubmitting；拦截 !this.data.canAudit；拦截 !financeProject；拦截 financeProject === originalFinanceProject；拦截 !(await this.confirmAction(TEXTS.confirmFinanceTitle, TEXTS.confirmFinanceContent))；拦截 !result；title=你不是审核人本人，无权审批！！；title=请选择财务项目；title=财务项目未变更；title=result.msg \|\| TEXTS.saveFinanceSuccess；title=(error && error.message) \|\| TEXTS.saveFinanceFailed；this.requestApi(/api/ReviewConfirmation/SaveContractFinanceProject, { id: normalizeString(getText(raw, ['Id', 'id']) \|\| activeCard.id), contractId: normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) \|\| activeCard.contractId), financeProject, financeProjectCode: financeProject, financeProjectName, originalFinanceProjectCode: originalFinanceProject }, 保存财务项目失败)；this.loadPopupData(Object.assign({}, activeCard, { raw: nextRaw }))；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:240；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1146 |
| retryHistory | retryHistory / bindretry | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-key=history | historyPaging.retryHistory(this, event) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:290；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1086 |
| [动态值] | submitAudit / bindtap | 业务/危险动作 | wx:if={{canAudit}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isDetailLoading \|\| this.data.isSubmitting \|\| this.data.isFinanceSaving；拦截 !this.data.canAudit；拦截 !auditResult；拦截 !expectedAuditSequence；拦截 !(await this.confirmAction(TEXTS.confirmAuditTitle, TEXTS.confirmAuditContent)) \|\| !current()；拦截 !result \|\| !current()；title=你不是审核人本人，无权审批！！；title=请选择审核结论；title=审核步骤缺失，请刷新详情后重试；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；this.requestApi(/api/ReviewConfirmation/SaveContractAudit, { id: normalizeString(getText(raw, ['Id', 'id']) \|\| activeCard.id), contractId: normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) \|\| activeCard.contractId), expectedAuditSequence, auditResult, auditAdvice: auditOpinion, auditOpinion, companyOpinion: auditOpinion, auditRemark: auditOpinion, remark: auditOpinion, remarks: auditOpinion }, 提交合同审核失败)；this.closePopup()；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:299；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1219 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:308；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.wxml:308；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/ReviewConfirmation/GetContractAuditList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:50 |
| /api/ReviewConfirmation/GetContractAuditDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:51 |
| /api/ReviewConfirmation/GetContractAuditHistory | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:52 |
| /api/ReviewConfirmation/GetReviewFinanceProjectOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:53 |
| /api/ReviewConfirmation/SaveContractAudit | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:54 |
| /api/ReviewConfirmation/SaveContractFinanceProject | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:55 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetContractAuditList | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:894 |
| GetContractAuditDetail | "validation_failed", "Id 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:930 |
| GetContractAuditDetail | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:936 |
| GetContractAuditDetail | "not_found", "未找到合同审核单据") : BuildSuccess(detail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:940 |
| GetContractAuditHistory | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:958 |
| SaveContractAudit | "validation_failed", "请完整填写审核结论" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:988 |
| SaveContractAudit | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:994 |
| SaveContractFinanceProject | "validation_failed", "请先选择财务项目" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1017 |
| SaveContractFinanceProject | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1023 |
| GetReviewFinanceProjectOptions | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1597 |
| ExecuteApiAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3316 |
| ValidateReviewRequest | "session_invalid", "登录状态失效，sessionId 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3360 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3398 |
| SaveContractAuditAsync | "审核结果无效，请选择同意或不同意。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:289 |
| SaveContractAuditAsync | "合同审核记录不存在或已审批。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:300 |
| SaveContractAuditAsync | "审核步骤已变化，请刷新详情后重新确认。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:304 |
| SaveContractAuditAsync | "当前用户不是该合同的指定审核人，无权审批。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:310 |
| SaveContractAuditAsync | "合同审核记录更新失败。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:343 |
| SaveContractFinanceProjectAsync | "合同审核记录不存在或已审批。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:780 |
| SaveContractFinanceProjectAsync | "当前用户不是该合同的指定审核人，无权修改财务项目。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:788 |
| SaveContractFinanceProjectAsync | "请选择财务项目。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:794 |
| BuildContractAuditIdentityWhere | "合同审核视图缺少合同标识列。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:3394 |
| AcquireAuditWriteLockAsync | "该单据正在处理中，请稍后刷新并重试。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:16 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | filterMode = normalizeString(query && query.filterMode) \|\| FILTER_ALL；keyword = normalizeString(query && query.keyword)；pageNo = pageNo；pageSize = pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:785 |
| this.requestApi | id = id；contractId = contractId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1022 |
| this.requestApi | id = normalizeString(getText(raw, ['Id', 'id']) \|\| activeCard.id)；contractId = normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) \|\| activeCard.contractId)；financeProject = financeProject；financeProjectCode = financeProject；financeProjectName = financeProjectName；originalFinanceProjectCode = originalFinanceProject | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1182 |
| this.requestApi | id = normalizeString(getText(raw, ['Id', 'id']) \|\| activeCard.id)；contractId = normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) \|\| activeCard.contractId)；expectedAuditSequence = expectedAuditSequence；auditResult = auditResult；auditAdvice = auditOpinion；auditOpinion = auditOpinion；companyOpinion = auditOpinion；auditRemark = auditOpinion；remark = auditOpinion；remarks = auditOpinion | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ContractAudit/ContractAudit.js:1255 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 金额/期限/保养/特别条款/备注及合同履历有独立字段；同意推进下一人、终审与不同意各写不同Move与消息邮件队列。成功关闭详情回读列表。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | ContractAdultSave和ContracteditXMSave分为审核与项目保存。 |
| 新增功能 | 步骤快照+写锁避免旧多级审核竞态。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不复制旧class/style/配色布局。逐控件“无法确认”是诚实边界，不因同名自动判还原；当前业务语义已在1–6节完整列出。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:55 |
| 审核结果 | AuditResult | select | 已映射：formData.auditResult：审核结果；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:132 |
| 审核意见 | AuditAdvice | textarea | 已映射：formData.auditOpinion：审核意见；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:148 |
| 财务项目选择 | XMselect | select | 已映射：financeProjectOptions / xmCode：财务项目；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:215 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:363 |
| Getfp_xiangmu | /tools/HandlerF.ashx | 已定位：/api/ReviewConfirmation/GetReviewFinanceProjectOptions（财务项目）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:392 |
| GetContracttobeAdultList | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/GetContractAuditList；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:445 |
| GetContractHistoryList | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/GetContractAuditHistory；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:536 |
| GetContractDetail | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/GetContractAuditDetail；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:653 |
| ContractAdultSave | /tools/HandlerH.ashx | 已定位：/api/ReviewConfirmation/SaveContractAudit；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:719 |
| ContracteditXMSave | /tools/HandlerH.ashx | 已定位：/api/ReviewConfirmation/SaveContractFinanceProject；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/ContracttobeAudit.html:758 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
