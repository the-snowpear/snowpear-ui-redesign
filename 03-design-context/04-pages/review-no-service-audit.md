# /pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit

> 非维修确认 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

审核非维修RefNo，核心客户设备、服务类型、申请人及审核结果/财务项目。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 当前读取：先验证有效session、已绑定login和员工（ReviewConfirmationController.cs:2096–2145），列表GetNoServiceAuditListAsync的whereSql为空，按NonServiceTobeDispatchListView读取并分页，不额外叠加GM/总部、M/AS区域或本人三档范围（ReviewConfirmationAuditService.cs:1750–1782）。详情仅按RefNo及可用/已传SApparatusID精确定位（同文件:1785–1814、4027–4048）。本轮未查视图定义，不能据此声称视图自身没有过滤。
- 当前审核资格与读取分开：Trim后的context.Name与RequesterBy按Ordinal相等，或Authority按Ordinal包含M，才可保存；这里是姓名本人，不是login本人（ReviewConfirmationAuditService.cs:2334–2347）。历史MIG-NS-01三档保留文字不是当前执行事实，不作为新的用户决策。
- 表单auditResult同意/不同意、financeProject、financeProjectText、auditOpinion；项目由Receipt_ProjectTable返回，提交编码且保留原编码变化语义。RefNo与SApparatusID隐藏保留。
- 案件审核/申请信息/申请履历是实际Tab；GetNoServiceVisitPlan先解析计划ID，不能把RefNo当计划主键。审核同意才写STD正式派工，不同意不创建；成功关闭详情刷新列表。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationSqlHelper.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:523）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateTo | `${VISIT_PLAN_DETAIL_PAGE}?visitPlanId=${encodeURIComponent(planId)}` | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1340 |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1388 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1391 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 申请信息 | apply | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:69 |
| 区域 | Area / area | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:251 |
| 关联号码 | OriRefNo / oriRefNo / Ori_RefNo / ori_RefNo / OriginRefNo / originRefNo / OriginalRefNo / originalRefNo | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:252 |
| BU | BU / bu | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:256 |
| 设备型号 | ApparatusModel / apparatusModel | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:257 |
| 医院名称 | CustomerName / customerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:261 |
| 派工类别 | ServiceType / serviceType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:267 |
| 申请人 | RequestBy / requestBy / RequesterBy / requesterBy / Requester / requester | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:268 |
| 工作内容 | WorkContent / workContent / Reason / reason / Content / content / Remarks / remarks / Remark / remark | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:272 |
| 申请日期 | RequestDate / requestDate / RequestTime / requestTime / ApplyTime / applyTime / CreateTime / createTime | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:278 |
| 总条数 | totalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:35 |
| 业务号 | item.refNo \|\| texts.refNoLabel | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:66 |
| 用户名称 | item.customerName | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:73 |
| 设备型号 | item.apparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:77 |
| 申请人日期组合 | item.applyText | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{historyCards.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:297 |
| 日期时间文案 | item.timeText | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:85 |
| 工作内容 | item.workContent | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:89 |
| 详情标题 | detailHeaderTitle \|\| texts.popupTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:147 |
| 详情业务号 | detailHeaderRefNo | 接口值/派生值 | 核心 | 只读 | wx:if={{detailHeaderRefNo}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:148 |
| 详情副信息 | detailHeaderSubtitle \|\| texts.popupSubtitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailHeaderSubtitle \|\| texts.popupSubtitle}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:150 |
| 按动态字段定义取值 | detailTabBadges[item.key] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.key === 'history'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:193 |
| 审核结论 | resultIndex | picker | 详情/编辑 | 输入/选择 | 候选={{resultOptions}}；wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:216 |
| 审核结果 | formData.auditResult \|\| texts.resultLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:218 |
| 描述 | desc | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{financeDescVisible}}；wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:234 |
| 动态字段 | financeProjectIndex | picker | 详情/编辑 | 输入/选择 | 候选={{financeProjectOptions}}；wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:237 |
| 财务项目名称 | formData.financeProjectText \|\| formData.financeProject \|\| texts.financeLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:239 |
| 备注 | formData.auditOpinion | textarea | 详情/编辑 | 输入/选择 | 最长-1；wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:247 |
| 描述 | item.descriptionText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{historyCards.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:301 |
| 审核摘要 | item.auditText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{historyCards.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:305 |
| 完成信息 | item.finishText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{historyCards.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:309 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ApplicationAcceptanceSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:8 |
| SaveNoServiceApplyRequest.serviceType | 派工类别 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:130 |
| SaveNoServiceApplyRequest.userType | 用户类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:131 |
| SaveNoServiceApplyRequest.customerName | 医院名称 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:132 |
| SaveNoServiceApplyRequest.customerId | 客户编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:133 |
| SaveNoServiceApplyRequest.deviceId | 设备ID | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:134 |
| SaveNoServiceApplyRequest.deviceModel | 设备型号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:135 |
| SaveNoServiceApplyRequest.oriRefNo | 关联号码 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:136 |
| SaveNoServiceApplyRequest.targetAddress | 目的地 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:137 |
| SaveNoServiceApplyRequest.warehouse | 库房 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:138 |
| SaveNoServiceApplyRequest.workContent | 工作内容 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:139 |
| ReviewConfirmationSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:180 |
| NoServiceAuditListRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:401 |
| NoServiceAuditListRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:402 |
| NoServiceAuditDetailRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:407 |
| NoServiceAuditDetailRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:408 |
| NoServiceAuditHistoryRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:413 |
| NoServiceAuditHistoryRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:414 |
| NoServiceAuditHistoryRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:415 |
| NoServiceAuditHistoryRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:416 |
| GetNoServiceVisitPlanRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:425 |
| SaveNoServiceAuditRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:430 |
| SaveNoServiceAuditRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:431 |
| SaveNoServiceAuditRequest.auditResult | 审核结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:432 |
| SaveNoServiceAuditRequest.auditAdvice | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:433 |
| SaveNoServiceAuditRequest.auditOpinion | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:434 |
| SaveNoServiceAuditRequest.companyOpinion | 公司意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:435 |
| SaveNoServiceAuditRequest.auditRemark | 审核意见兼容名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:436 |
| SaveNoServiceAuditRequest.remark | 工作内容 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:437 |
| SaveNoServiceAuditRequest.remarks | 工作内容 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:438 |
| SaveNoServiceAuditRequest.financeProject | 财务项目 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:439 |
| SaveNoServiceAuditRequest.financeProjectId | 财务项目ID | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:440 |
| SaveNoServiceAuditRequest.financeProjectCode | 财务项目编码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:441 |
| SaveNoServiceAuditRequest.financeProjectName | 财务项目名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:442 |
| SaveNoServiceAuditRequest.originalFinanceProjectCode | 原财务项目编码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:443 |
| ReviewFinanceProjectOptionItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:576 |
| ReviewFinanceProjectOptionItem.code | 用户编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:577 |
| ReviewFinanceProjectOptionItem.name | 姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:578 |
| ReviewFinanceProjectOptionItem.label | 字段文案 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:579 |
| ReviewFinanceProjectOptionItem.value | 字段值 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:580 |
| NoServiceAuditHistoryItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:605 |
| NoServiceAuditHistoryItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:606 |
| NoServiceAuditHistoryItem.requestBy | 申请人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:607 |
| NoServiceAuditHistoryItem.serviceType | 派工类别 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:608 |
| NoServiceAuditHistoryItem.requestDate | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:609 |
| NoServiceAuditHistoryItem.workContent | 工作内容 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:610 |
| NoServiceAuditHistoryItem.auditResult | 审核结果 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:611 |
| NoServiceAuditHistoryItem.auditDate | 审核日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:612 |
| NoServiceAuditHistoryItem.auditor | 审核人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:613 |
| NoServiceAuditHistoryItem.finishDate | 完成日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:614 |
| NoServiceAuditListItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:876 |
| NoServiceAuditListItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:877 |
| NoServiceAuditListItem.customerName | 医院名称 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:878 |
| NoServiceAuditListItem.apparatusModel | 设备型号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:879 |
| NoServiceAuditListItem.requesterBy | 申请人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:880 |
| NoServiceAuditListItem.serviceType | 派工类别 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:881 |
| NoServiceAuditListItem.requestTime | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:882 |
| NoServiceAuditListItem.workContent | 工作内容 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:883 |
| NoServiceAuditListItem.sApparatusID | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:884 |
| NoServiceAuditListItem.area | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:885 |
| NoServiceAuditDetailItem.oriRefNo | 关联号码 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:890 |
| NoServiceAuditDetailItem.bU | BU | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:891 |
| NoServiceAuditDetailItem.requestDate | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:892 |
| NoServiceAuditDetailItem.remarks | 工作内容 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:893 |
| NoServiceAuditDetailItem.auditResult | 审核结果 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:894 |
| NoServiceAuditDetailItem.auditOpinion | 审核意见 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:895 |
| NoServiceAuditDetailItem.financeProject | 财务项目 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:896 |
| NoServiceAuditDetailItem.financeProjectCode | 财务项目编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:897 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| RESULT_OPTIONS | ["请选择","同意","不同意"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:66 |
| DETAIL_TABS | [{"key":"audit","label":"案件审核"},{"key":"apply","label":"申请信息"},{"key":"history","label":"申请履历"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:67 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| keyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:484 |
| formData | createInitialFormData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:520 |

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
| BuildNoServiceIdentityWhere | parameters.Add("RefNo", Normalize(refNo));；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{deviceColumn}], '') AS NVARCHAR(100)))) = @SApparatusID");；parameters.Add("SApparatusID", Normalize(sApparatusId));；return "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4027 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、NonServiceTobeDispatchListView、NonServiceTable、Receipt_ProjectTable、Get保修状态fromNonserviceView、[SendMessageTable]、serviceTypeView、CustomerVisitTable、STD_Table、[STD_Table]、[INFORMATION_SCHEMA]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 Array.isArray(pages) && pages.length > 1；wx.navigateBack({"delta":1})；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1385 |
| [动态值] [动态值] 客户 [动态值] 设备 [动态值] 申请人 / 服务类型 [动态值] 申请时间 [动态值] 工作内容 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !activeCard；this.loadDetail(activeCard) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:60；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:931 |
| [动态值] | retryList / bindtap | 查询/导航/切换/关闭 | wx:if={{hasListError}}；wx:elif={{hasLoaded}}；wx:if={{pageAuthMounted}}； | 拦截 this._disposed \|\| this.data.isLoading \|\| this.data.isLoadingMore；this.getListPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:103；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:815 |
| [动态值] [动态值] [动态值] [动态值] [动态值] [动态值] [动态值] 详情加载中... 案件审核 审核结论 [动态值] 财务项目 [动态值] 财务项目说明 [动态值] [动态值] 备注 申请信息 [动态值] [动态值] [动态 | closePopup / catchtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isPopupVisible \|\| this._popupCloseTimer | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:125；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1221 |
| [动态值] [动态值] [动态值] | handlePopupTouchEnd / catchtouchend | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:127；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1315 |
| [动态值] [动态值] [动态值] | handlePopupTouchCancel / catchtouchcancel | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:127；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1319 |
| handlePopupTouchStart | handlePopupTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:134；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1246 |
| handlePopupTouchMove | handlePopupTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._popupDragging；拦截 !touch \|\| (!startX && !startY)；拦截 Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:134；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1259 |
| [动态值] [动态值] | onDetailTabTap / bindtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-tab={{item.key}} | 拦截 !nextTab \|\| nextTab === this.data.detailTab；拦截 nextIndex < 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:171；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1057 |
| 案件审核 审核结论 [动态值] 财务项目 [动态值] 财务项目说明 [动态值] [动态值] 备注 申请信息 [动态值] [动态值] [动态值] [动态值] 申请履历 同意 不同意 未审批 [动态值] 申请： [动态值] 描述： [动态值]  | onPopupScrollToLower / bindscrolltolower | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | historyPaging.loadMoreHistory(this, this.data.detailTab) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:207；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1055 |
| [动态值] | toggleFinanceDesc / bindtap | 查询/导航/切换/关闭 | wx:if={{detailTab === 'audit'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:227；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1344 |
| [动态值] 申请： [动态值] 描述： [动态值] 审批： [动态值] 结束： [动态值] | onHistoryCardTap / bindtap | 查询/导航/切换/关闭 | wx:if={{historyCards.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !refNo；拦截 !planId；title=无此派工的计划！；this.requestOptionalApi(/api/ReviewConfirmation/GetNoServiceVisitPlan, { refNo })；wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?visitPlanId=${encodeURIComponent(planId)}` }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:293；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1324 |
| retryHistory | retryHistory / bindretry | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-key=history | historyPaging.retryHistory(this, event) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:317；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1054 |
| [动态值] | submitAudit / bindtap | 业务/危险动作 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isSubmitting；拦截 validationMessage；拦截 !(await this.confirmSubmit())；拦截 !result；title=提示；content=validationMessage；title=已经取消了保存操作！；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；this.requestApi(/api/ReviewConfirmation/SaveNoServiceAudit, { id: normalizeString(getText(detailInfo, ['Id', 'id']) \|\| activeCard.id), refNo: normalizeString(activeCard.refNo \|\| getText(detailInfo, ['RefNo', 'refNo'])), sApparatusId: normalizeString(activeCard.sApparatusId \|\| getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId'])), auditResult: normalizeString(formData.auditResult), financeProject: normalizeString(formData.financeProject), auditOpinion: normalizeString(formData.auditOpinion), companyOpinion: normalizeString(formData.auditOpinion), remark: normalizeString(formData.auditOpinion), remarks: normalizeString(formData.auditOpinion) }, 提交非维修确认失败)；this.closePopup()；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:328；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1169 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:337；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.wxml:337；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/ReviewConfirmation/GetNoServiceAuditList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:34 |
| /api/ReviewConfirmation/GetNoServiceAuditDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:35 |
| /api/ReviewConfirmation/GetNoServiceAuditHistory | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:36 |
| /api/ReviewConfirmation/GetReviewFinanceProjectOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:37 |
| /api/ReviewConfirmation/SaveNoServiceAudit | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:38 |
| /api/ReviewConfirmation/GetNoServiceVisitPlan | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:39 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1371 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetNoServiceAuditList | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1517 |
| GetNoServiceAuditDetail | "validation_failed", "RefNo 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1547 |
| GetNoServiceAuditDetail | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1553 |
| GetNoServiceAuditDetail | "not_found", "未找到非维修确认单据") : BuildSuccess(detail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1557 |
| GetNoServiceAuditHistory | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1575 |
| GetReviewFinanceProjectOptions | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1597 |
| SaveNoServiceAudit | "validation_failed", "请完整选择审核结论和财务项目" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1622 |
| SaveNoServiceAudit | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1628 |
| SaveNoServiceAudit | "forbidden", ex.Message | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1639 |
| GetNoServiceVisitPlan | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1658 |
| ExecuteApiAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3316 |
| ValidateReviewRequest | "session_invalid", "登录状态失效，sessionId 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3360 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3398 |
| SaveNoServiceAuditAsync | "No non-service audit record was found." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2339 |
| SaveNoServiceAuditAsync | "需要本人或者经理审核！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2347 |
| SaveNoServiceAuditAsync | "No updatable columns were found for non-service audit." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2364 |
| SaveNoServiceAuditAsync | "No non-service audit record was updated." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2378 |
| BuildNoServiceIdentityWhere | "No RefNo column was found." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4032 |
| InsertNoServiceStdDispatchAsync | "STD_Table was not found." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:5777 |
| InsertNoServiceStdDispatchAsync | "No STD_Table columns were available for non-service dispatch." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:5811 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | pageNo = pageNo；pageSize = pageSize；keyword = normalizeString(query && query.keyword) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:847 |
| this.requestApi | refNo = normalizeString(card.refNo)；sApparatusId = normalizeString(card.sApparatusId) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:966 |
| formData | auditResult = auditResult；financeProject = financeProject \|\| ''；financeProjectText = financeProjectText；auditOpinion = auditOpinion | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1007 |
| this.requestApi | id = normalizeString(getText(detailInfo, ['Id', 'id']) \|\| activeCard.id)；refNo = normalizeString(activeCard.refNo \|\| getText(detailInfo, ['RefNo', 'refNo']))；sApparatusId = normalizeString(activeCard.sApparatusId \|\| getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']))；auditResult = normalizeString(formData.auditResult)；financeProject = normalizeString(formData.financeProject)；auditOpinion = normalizeString(formData.auditOpinion)；companyOpinion = normalizeString(formData.auditOpinion)；remark = normalizeString(formData.auditOpinion)；remarks = normalizeString(formData.auditOpinion) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1191 |
| requestQuickApplyApi | page = /pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit；platform = miniprogram；width = ；height = ；mobile = ；phone = ；os = ；tablet =  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:1371 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 表单auditResult同意/不同意、financeProject、financeProjectText、auditOpinion；项目由Receipt_ProjectTable返回，提交编码且保留原编码变化语义。RefNo与SApparatusID隐藏保留。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已核当前执行范围；视图定义未验 | 当前列表whereSql为空、count/list同查NonServiceTobeDispatchListView；详情只按业务标识，未执行Global/Area/Self三档。旧页与当前JS的三档分支均为注释（旧NoServicetobeAudit.html:394–416；NoServiceAudit.js:823–851），历史MIG-NS-01文字不覆盖当前源码。不能把未查视图定义说成数据库无过滤；审核写入另按姓名本人或Authority含M。 |
| 已还原 | NoServiceDetailSave→SaveNoServiceAudit，申请详情与履历独立。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 审批意见 | audltadvice | select | 已映射：formData.auditResult：同意/不同意；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:139 |
| 财务项目选择 | XMselect | select | 已映射：financeProjectOptions / xmCode：财务项目；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:167 |
| 备&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;注 | remarks | textarea | 已映射：formData.auditOpinion：审核意见；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:175 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:336 |
| Getfp_xiangmu | /tools/HandlerF.ashx | 已定位：/api/ReviewConfirmation/GetReviewFinanceProjectOptions（财务项目）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:367 |
| GetBUDispatchList | /tools/HandlerU.ashx | A1·已定位当前界面/动作：/api/ReviewConfirmation/GetNoServiceAuditList；非维修清单/详情；当前不启用GM/区域/本人过滤，旧三档代码亦注释。写动作另核本人姓名或M；view自身是否过滤未查。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1750–1814,2342–2347,4027–4048；04 review-no-service-audit §5；[06a B009](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:416 |
| GetNoServiceDetail | /tools/HandlerU.ashx | A1·已定位当前界面/动作：/api/ReviewConfirmation/GetNoServiceAuditDetail；非维修清单/详情；当前不启用GM/区域/本人过滤，旧三档代码亦注释。写动作另核本人姓名或M；view自身是否过滤未查。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1750–1814,2342–2347,4027–4048；04 review-no-service-audit §5；[06a B010](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:472 |
| NoServiceDetailSave | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/SaveNoServiceAudit；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:550 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/ReviewConfirmation/GetNoServiceAuditList、/api/ReviewConfirmation/GetNoServiceAuditDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/NoServicetobeAudit.html:633 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
