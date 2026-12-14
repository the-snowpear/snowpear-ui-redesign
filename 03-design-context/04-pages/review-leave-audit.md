# /pages/ReviewConfirmation/LeaveAudit/LeaveAudit

> 休假审批 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

审核申请人年度、假别天数、起止日期、事由和当前审核级别。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 列表all/mine/关键字，默认50条；可见全区不等于有审核资格，保存按当前审核人/GM规则。
- 实际可改leaveClass、leaveDays、starDate、reason、auditResult、auditOpinion；auditor与endDate只读，结束日显示原值，不由当前UI自动计算。reason虽可输入但submitAudit不回传，旧事由不保存，本页不能承诺审核改事由生效（LeaveAudit.js:1397–1416；WXML:252–261）。假别值事假/病假/婚假/产假/陪产/丧假，显示配偶陪产假但提交陪产。
- 申请详情/审核履历/附件/区域休假/申请人历史分别请求；areaView用myArea+annual，historyView用applyLogin+annual；保存id/strID/sequence/class/days/date/applyLogin，不能只提交决定。
- 审批联动SC_CalendarTable，附件下载预览账号上下文隔离；真实历史无RefNo关联日历和真实附件本轮未查。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationSqlHelper.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:552）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1460 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1463 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 申请人 | Name / name / 姓名 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:334 |
| 年度 | Annual / annual | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:335 |
| 申请日期 | ApplyDate / applyDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:336 |
| 区域 | MyArea / myarea / Area / area | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:337 |
| 审批次序 | Sequence / sequence | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:338 |
| 审核人 | Auditor / auditor / 审核人 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:339 |
| 审批状态 | AuditStatus / auditStatus | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:340 |
| 总条数 | totalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:45 |
| 搜索申请人、类别、审核人、登录名或审批次序 | keyword | input | 详情/编辑 | 输入/选择 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:65 |
| 申请人姓名 | item.applicantName | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:98 |
| 审核级别 | item.sequence | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:99 |
| 出差日期摘要 | item.leaveSummary | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:106 |
| 日期摘要 | item.dateSummary | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:110 |
| 区域/申请人/日期组合 | item.requestSummary | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:114 |
| 申请日期 | item.applyDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:118 |
| 年度 | item.annual | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:122 |
| 备注 | item.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.hasRemarks}}；wx:if={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:126 |
| 审核人 | formData.auditor \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:219 |
| 假别规则说明 | memos | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{memos}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:224 |
| 休假类别 | classIndex | picker | 详情/编辑 | 输入/选择 | 候选={{classOptions}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:229 |
| 假别 | formData.leaveClass \|\| texts.classLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:231 |
| 休假天数 | formData.leaveDays | 天数，允许代码定义的小数；非整数推断 | 详情/编辑 | 输入/选择 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:239 |
| 休假时间（开始） | formData.starDate | picker/date | 详情/编辑 | 输入/选择 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:244 |
| 开始日期（原键StarDate） | formData.starDate \|\| texts.formStartLabel | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:246 |
| 结束日期 | formData.endDate \|\| texts.emptyValue | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:255 |
| 休假事由 | formData.reason | input | 详情/编辑 | 输入/选择 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:261 |
| 审核结果 | resultIndex | picker | 详情/编辑 | 输入/选择 | 候选={{resultOptions}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:266 |
| 审核结果 | formData.auditResult \|\| texts.resultLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:268 |
| 审核意见 | formData.auditOpinion | textarea | 详情/编辑 | 输入/选择 | 最长300；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:276 |
| 审核级别 | h.sequence | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailHistory.length}}；wx:if={{detailTab === 'flow'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:323 |
| 状态 | h.status | 接口值/派生值 | 核心 | 只读 | wx:if={{detailHistory.length}}；wx:if={{detailTab === 'flow'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:324 |
| 审核人 | h.auditor | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{h.auditor}}；wx:if={{detailHistory.length}}；wx:if={{detailTab === 'flow'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:327 |
| 审核意见 | h.comments | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{h.comments}}；wx:if={{detailHistory.length}}；wx:if={{detailTab === 'flow'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:331 |
| 姓名 | v.name | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:384 |
| 状态文案 | v.statusText | 接口值/派生值 | 核心 | 只读 | wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:385 |
| 明细名称 | v.summary | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:388 |
| 开始日期（原键StarDate） | v.starDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:391 |
| 审核状态 | v.auditStatus | 接口值/派生值 | 核心 | 只读 | wx:if={{v.auditStatus}}；wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:394 |
| 年度 | v.annual | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:397 |
| 申请日期 | v.applyDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:400 |
| 备注 | v.remarks | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{v.remarks}}；wx:if={{detailYearView.length}}；wx:if={{detailTab === 'year'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:403 |
| 文件名称 | att.fileName | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailAttachments.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:418 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ReviewConfirmationSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:180 |
| LeaveAuditListRequest.filterMode | 全部/本人范围 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:344 |
| LeaveAuditListRequest.keyword | 搜索申请人、类别、审核人、登录名或审批次序 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:345 |
| LeaveAuditListRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:346 |
| LeaveAuditListRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:347 |
| LeaveAuditDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:352 |
| LeaveAuditDetailRequest.strID | 休假申请主键兼容 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:353 |
| LeaveAuditHistoryRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:358 |
| LeaveAuditHistoryRequest.strID | 休假申请主键兼容 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:359 |
| LeaveAuditAttachmentsRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:364 |
| LeaveAuditAttachmentsRequest.strID | 休假申请主键兼容 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:365 |
| LeaveAuditAreaViewRequest.myArea | 区域 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:370 |
| LeaveAuditAreaViewRequest.annual | 年度 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:371 |
| LeaveAuditHistoryViewRequest.applyLogin | 申请人登录标识 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:376 |
| LeaveAuditHistoryViewRequest.annual | 年度 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:377 |
| SaveLeaveAuditRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:382 |
| SaveLeaveAuditRequest.strID | 休假申请主键兼容 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:383 |
| SaveLeaveAuditRequest.auditSequence | 审核级别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:384 |
| SaveLeaveAuditRequest.sequence | 审批次序 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:385 |
| SaveLeaveAuditRequest.auditResult | 审核结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:386 |
| SaveLeaveAuditRequest.auditAdvice | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:387 |
| SaveLeaveAuditRequest.advice | 审核意见兼容名 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:388 |
| SaveLeaveAuditRequest.auditOpinion | 审核意见 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:389 |
| SaveLeaveAuditRequest.remark | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:390 |
| SaveLeaveAuditRequest.remarks | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:391 |
| SaveLeaveAuditRequest.class | 类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:392 |
| SaveLeaveAuditRequest.days | 天数 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:393 |
| SaveLeaveAuditRequest.starDate | 开始日期（原键StarDate） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:394 |
| SaveLeaveAuditRequest.endDate | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:395 |
| SaveLeaveAuditRequest.applyLogin | 申请人登录标识 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:396 |
| LeaveAuditListItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:813 |
| LeaveAuditListItem.name | 申请人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:814 |
| LeaveAuditListItem.class | 类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:815 |
| LeaveAuditListItem.days | 天数 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:816 |
| LeaveAuditListItem.sequence | 审批次序 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:817 |
| LeaveAuditListItem.auditor | 审核人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:818 |
| LeaveAuditListItem.starDate | 开始日期（原键StarDate） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:819 |
| LeaveAuditListItem.endDate | 结束日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:820 |
| LeaveAuditListItem.annual | 年度 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:821 |
| LeaveAuditListItem.applyDate | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:822 |
| LeaveAuditListItem.remarks | 备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:823 |
| LeaveAuditListItem.login | 登录标识（不采值） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:824 |
| LeaveAuditListItem.myArea | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:825 |
| LeaveAuditListItem.auditStatus | 审批状态 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:826 |
| LeaveAuditListItem.photoFile | 头像位置 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:827 |
| LeaveAuditListItem.gender | 性别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:828 |
| LeaveAuditHistoryItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:837 |
| LeaveAuditHistoryItem.status | 状态 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:838 |
| LeaveAuditHistoryItem.sequence | 审批次序 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:839 |
| LeaveAuditHistoryItem.auditDate | 审核日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:840 |
| LeaveAuditHistoryItem.auditResult | 审核结果 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:841 |
| LeaveAuditHistoryItem.comments | 审核意见 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:842 |
| LeaveAuditHistoryItem.auditor | 审核人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:843 |
| LeaveAuditHistoryItem.auditLogin | 审核人登录标识 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:844 |
| LeaveAuditAttachmentItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:849 |
| LeaveAuditAttachmentItem.fileName | 文件名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:850 |
| LeaveAuditAttachmentItem.location | 文件位置（隐藏） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:851 |
| LeaveAuditAreaViewItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:856 |
| LeaveAuditAreaViewItem.login | 登录标识（不采值） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:857 |
| LeaveAuditAreaViewItem.name | 申请人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:858 |
| LeaveAuditAreaViewItem.department | 部门 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:859 |
| LeaveAuditAreaViewItem.myArea | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:860 |
| LeaveAuditAreaViewItem.annual | 年度 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:861 |
| LeaveAuditAreaViewItem.remarks | 备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:862 |
| LeaveAuditAreaViewItem.days | 天数 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:863 |
| LeaveAuditAreaViewItem.class | 类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:864 |
| LeaveAuditAreaViewItem.applyStatus | 申请状态 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:865 |
| LeaveAuditAreaViewItem.auditStatus | 审批状态 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:866 |
| LeaveAuditAreaViewItem.starDate | 开始日期（原键StarDate） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:867 |
| LeaveAuditAreaViewItem.endDate | 结束日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:868 |
| LeaveAuditAreaViewItem.applyDate | 申请日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:869 |
| LeaveAuditAreaViewItem.photoFile | 头像位置 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:870 |
| LeaveAuditAreaViewItem.gender | 性别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:871 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| FILTER_ALL | "all" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:35 |
| FILTER_MINE | "mine" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:36 |
| DEFAULT_PAGE_SIZE | 50 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:40 |
| RESULT_OPTIONS | ["请选择","同意","不同意"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:55 |
| LEAVE_CLASS_OPTIONS | [{"value":"事假","label":"事假"},{"value":"病假","label":"病假"},{"value":"婚假","label":"婚假"},{"value":"产假","label":"产假"},{"value":"陪产","label":"配偶陪产假"},{"value":"丧假","label":"丧假"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:58 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| keyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:513 |
| filterMode | all | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:515 |
| formData | createInitialFormData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:549 |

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
| BuildLeaveAuditOrderBy | return !string.IsNullOrWhiteSpace(orderColumn) ? $"[{orderColumn}] DESC" : "[ID] DESC"; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1219 |
| BuildLeaveViewOrderBy | return !string.IsNullOrWhiteSpace(orderColumn) ? $"[{orderColumn}] DESC" : "1 DESC"; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1225 |
| BuildLeaveAuditWhere | clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{statusCol}], N'') AS NVARCHAR(100)))) = N'审批中'");；if (string.Equals(filterMode, "mine", StringComparison.OrdinalIgnoreCase))；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{auditLoginCol}], N'') AS NVARCHAR(100)))) = @LeaveMineLogin");；parameters.Add("LeaveMineLogin", Normalize(context.Login));；clauses.Add("(" + string.Join(" OR ", searchColumns.Select(static column => $"LTRIM(RTRIM(CAST(ISNULL([{column}], N'') AS NVARCHAR(500)))) LIKE @LeaveKeyword")) + ")");；parameters.Add("LeaveKeyword", "%" + keyword + "%");；return clauses.Count == 0 ? string.Empty : "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1299 |
| BuildLeaveAuditIdentityWhere | parameters.Add("LeaveId", id);；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{statusCol}], N'') AS NVARCHAR(100)))) = N'审批中'");；return "WHERE " + string.Join(" AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1348 |
| CanSaveLeaveAudit | private static bool CanSaveLeaveAudit(ReviewConfirmationAuditUserContext context, string auditor)；{；return string.Equals(Normalize(context.Login), "[旧代码指定身份]", StringComparison.OrdinalIgnoreCase)；\|\| string.Equals(Normalize(context.Name), Normalize(auditor), StringComparison.OrdinalIgnoreCase);；} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1372 |
| AppendLeaveAuditScopeClauses | if (authority.Contains("GM", StringComparison.OrdinalIgnoreCase))；if (string.Equals(name, "SPECIAL_TECH_NAME_A", StringComparison.OrdinalIgnoreCase)；\|\| string.Equals(name, "SPECIAL_TECH_NAME_B", StringComparison.OrdinalIgnoreCase))；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{deptCol}], N'') AS NVARCHAR(100)))) = N'技术部'");；if (authority.Contains("M", StringComparison.OrdinalIgnoreCase) \|\| authority.Contains("AS", StringComparison.OrdinalIgnoreCase))；clauses.Add($"LTRIM(RTRIM(CAST([{areaCol}] AS NVARCHAR(100)))) = @LeaveArea");；parameters.Add("LeaveArea", Normalize(context.Area));；clauses.Add("(" + string.Join(" OR ", ownerColumns.Select(static column => $"LTRIM(RTRIM(CAST(ISNULL([{column}], N'') AS NVARCHAR(100)))) LIKE @LeaveSelfName")) + ")");；parameters.Add("LeaveSelfName", "%" + name + "%"); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1250 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、HRLeaveApplytobeAuditView、AuditTable、BasicAttachFileTable、HRLeaveApplyView、HRLeaveApplyTable、[SC_CalendarTable]、[SendMessageTable]、[INFORMATION_SCHEMA]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 Array.isArray(pages) && pages.length > 1；wx.navigateBack({"delta":1})；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1457 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.isSearchExpanded；拦截 this.data.isSearchVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:36；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:860 |
| 全部 | onFilterTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-mode=all | 拦截 this.data.isLoading；拦截 mode === this.data.filterMode；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:49；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:840 |
| 本人 | onFilterTap / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}；data-mode=mine | 拦截 this.data.isLoading；拦截 mode === this.data.filterMode；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:52；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:840 |
| onKeywordConfirm | onKeywordConfirm / bindconfirm | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:65；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:856 |
| 搜索 | submitSearch / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:73；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:884 |
| 清空 | clearKeyword / bindtap | 查询/导航/切换/关闭 | wx:if={{isSearchVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.keyword；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:78；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:888 |
| [动态值] [动态值] [动态值] 休假类别 [动态值] 开始 [动态值] 审核人 [动态值] 申请日期 [动态值] 年度 [动态值] 休假事由 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:if={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !activeCard；拦截 !this.canAuditCard(activeCard)；title=提示；content=你不是审核人本人，无权审批！！；this.loadPopupData(activeCard) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:91；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1022 |
| onListAvatarError | onListAvatarError / binderror | 查询/导航/切换/关闭 | wx:if={{item.avatarUrl}}；wx:if={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}}；data-src={{item.avatarUrl}} | 拦截 !item \|\| item.avatarUrl !== e.currentTarget.dataset.src | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:96；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1292 |
| [动态值] | retryLeaveList / bindtap | 查询/导航/切换/关闭 | wx:if={{hasListError}}；wx:if={{hasLoaded && !isLoading && !listData.length}}；wx:if={{pageAuthMounted}}； | 拦截 this._disposed \|\| this.data.isLoading \|\| this.data.isLoadingMore；this.getLeavePagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:140；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:928 |
| 休假申请审批 申请信息 详情加载中... 休假审批 审核人 [动态值] [动态值] 休假类别 [动态值] 休假天数 休假时间（开始） [动态值] 休假时间（结束） [动态值] 休假事由 审核结果 [动态值] 审核意见 申请信息 [动态值]  | closePopup / catchtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isPopupVisible | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:169；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1434 |
| 休假申请审批 申请信息 | handlePopupTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._popupDragging；拦截 !touch \|\| (!this._popupTouchStartX && !this._popupTouchStartY)；拦截 Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:171；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:733 |
| 休假申请审批 申请信息 | finishPopupTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch \|\| (!startX && !startY)；拦截 shouldCloseDrawer(deltaX, deltaY)；拦截 offset > 0；this.closePopup() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:171；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:751 |
| handlePopupTouchStart | handlePopupTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:178；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:721 |
| 审批流程 | onDetailTabTap / bindtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-tab=flow | 拦截 tab === this.data.detailTab；this.loadAreaView()；this.loadYearView() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:307；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1132 |
| onViewAvatarError | onViewAvatarError / binderror | 查询/导航/切换/关闭 | wx:if={{v.avatarUrl}}；wx:if={{detailAreaView.length}}；wx:if={{detailTab === 'area'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-tab=area；data-index={{index}}；data-src={{v.avatarUrl}} | 拦截 !item \|\| item.avatarUrl !== e.currentTarget.dataset.src | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:346；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1303 |
| [动态值] 查看 删除 | onAttachmentTap / bindtap | 查询/导航/切换/关闭 | wx:if={{detailAttachments.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-location={{att.location}} | 拦截 !location；title=附件打开失败 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:417；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1206 |
| 删除 | onAttachmentDelete / catchtap | 业务/危险动作 | wx:if={{detailAttachments.length}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-id={{att.id}}；data-name={{att.fileName}} | 拦截 !attachId；拦截 !applyLogin \|\| applyLogin !== identity.getOwnerKey()；拦截 !confirmed；拦截 !result；title=你无权限删除！；title=提示；content=确实要删除吗？；title=已经取消了删除操作；title=result.msg \|\| TEXTS.deleteSuccess；title=(error && error.message) \|\| TEXTS.deleteFailed；this.requestApi(/api/HumanResources/DeleteLeaveApplyAttachment, { id: leaveId, attachmentId: attachId, fileName }, 删除附件失败)；this.reloadAttachments(leaveId) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:420；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1238 |
| [动态值] | submitAudit / bindtap | 业务/危险动作 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isDetailLoading \|\| this.data.isSubmitting；拦截 !auditResult；拦截 !confirmed；拦截 !result；title=请选择审核结果；title=提示；content=确实要保存审核吗？；title=你已取消保存！！；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；this.requestApi(/api/ReviewConfirmation/SaveLeaveAudit, { id, strID: id, auditSequence: sequence, sequence, auditResult, auditAdvice: auditOpinion, advice: auditOpinion, auditOpinion, remark: auditOpinion, remarks: auditOpinion, // 对齐旧页 adultSave：类别/天数/起止取审核人修改后的表单值（事由旧版不回传，保持一致） class: normalizeString(formData.leaveClass), days: normalizeString(formData.leaveDays), starDate: normalizeString(formData.starDate), endDate: normalizeString(formData.endDate), applyLogin: getText(detailInfo, ['Login', 'login']) \|\| activeCard.applyLogin }, 提交休假审批失败)；this.closePopup()；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:431；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1361 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:440；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.wxml:440；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/ReviewConfirmation/GetLeaveAuditList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:44 |
| /api/ReviewConfirmation/GetLeaveAuditDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:45 |
| /api/ReviewConfirmation/SaveLeaveAudit | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:46 |
| /api/ReviewConfirmation/GetLeaveAuditHistory | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:47 |
| /api/ReviewConfirmation/GetLeaveAuditAttachments | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:48 |
| /api/ReviewConfirmation/GetLeaveAuditAreaView | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:49 |
| /api/ReviewConfirmation/GetLeaveAuditHistoryView | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:50 |
| /api/HumanResources/DeleteLeaveApplyAttachment | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:52 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:628 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetLeaveAuditList | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1162 |
| GetLeaveAuditDetail | "validation_failed", "休假申请 ID 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1198 |
| GetLeaveAuditDetail | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1204 |
| GetLeaveAuditDetail | "not_found", "未找到休假审批单据") : BuildSuccess(detail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1208 |
| GetLeaveAuditHistory | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1226 |
| GetLeaveAuditAttachments | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1254 |
| GetLeaveAuditAreaView | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1282 |
| GetLeaveAuditHistoryView | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1307 |
| SaveLeaveAudit | "validation_failed", "请完整填写审核结论" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1335 |
| SaveLeaveAudit | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1341 |
| SaveLeaveAudit | "validation_failed", "你不是审核人本人，无权审批" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1361 |
| ExecuteApiAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3316 |
| ValidateReviewRequest | "session_invalid", "登录状态失效，sessionId 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3360 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3398 |
| SaveLeaveAuditAsync | "Leave audit record was not found." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1109 |
| SaveLeaveAuditAsync | "Current user is not allowed to audit this leave." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1114 |
| SaveLeaveAuditAsync | "审核次序已变化，请刷新后重试。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1120 |
| SaveLeaveAuditAsync | "No leave audit record was updated." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1143 |
| BuildLeaveAuditIdentityWhere | "Leave audit view does not expose ID." | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1353 |
| AcquireAuditWriteLockAsync | "该单据正在处理中，请稍后刷新并重试。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:16 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | page = /pages/ReviewConfirmation/LeaveAudit/LeaveAudit；platform = miniprogram；width = ；height = ；mobile = ；phone = ；os = ；tablet =  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:628 |
| query | filterMode = this.data.filterMode；keyword = keyword | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:923 |
| requestQuickApplyApi | filterMode = query.filterMode；keyword = query.keyword；pageNo = pageNo；pageSize = pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:936 |
| this.requestApi | id = id；strID = id | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1080 |
| this.requestApi | myArea = myArea；annual = currentYear() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1155 |
| this.requestApi | applyLogin = applyLogin；annual = currentYear() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1185 |
| this.requestApi | id = leaveId；attachmentId = attachId；fileName = fileName | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1267 |
| this.requestApi | id = leaveId；strID = leaveId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1283 |
| this.requestApi | id = id；strID = id；auditSequence = sequence；sequence = sequence；auditResult = auditResult；auditAdvice = auditOpinion；advice = auditOpinion；auditOpinion = auditOpinion；remark = auditOpinion；remarks = auditOpinion；class = normalizeString(formData.leaveClass)；days = normalizeString(formData.leaveDays)；starDate = normalizeString(formData.starDate)；endDate = normalizeString(formData.endDate)；applyLogin = getText(detailInfo, ['Login', 'login']) \|\| activeCard.applyLogin | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:1397 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 申请详情/审核履历/附件/区域休假/申请人历史分别请求；areaView用myArea+annual，historyView用applyLogin+annual；保存id/strID/sequence/class/days/date/applyLogin，不能只提交决定。
  - 审批联动SC_CalendarTable，附件下载预览账号上下文隔离；真实历史无RefNo关联日历和真实附件本轮未查。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

当前reason可输入但submitAudit不提交；endDate只读。不得为可输入事由承诺保存成功（LeaveAudit.wxml:252–261、LeaveAudit.js:1397–1416），审核修改保存类别/天数/起止与意见，事由与旧提交约束保持。


| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | 仓库新增休假审核源+Temp.HRLeaveApplyAdultSave，不能因外部TQM无此页漏采。 |
| 无法确认 | 真实年度/角色/历史异常日历未复核。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:55 |
| 类别 | addClass | select | 已映射：formData.leaveClass：假别；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:124 |
| 请假天数 | leaveDays | input/text | 已映射：formData.leaveDays：请假天数；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:138 |
| 出发起日 | DateLeaveFM | input/text | 已映射：formData.starDate：开始日；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:144 |
| 出发止日 | DateLeaveTO | input/text | 已映射：formData.endDate：结束日只读；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:150 |
| 事由 | Reason | input/text | 已保留旧提交限制：可输入，但submitAudit不回传，不能承诺修改生效 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:156 |
| 审核意见选择 | radioAudit | input/radio | 已映射：formData.auditResult：同意/不同意；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:442 |
| 审核意见 | auditAdvice | textarea | 已映射：formData.auditOpinion：审核意见；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:459 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| getLeaveApplytobeAdultList | /tools/Temp.ashx | A1·已定位当前界面/动作：/api/ReviewConfirmation/GetLeaveAuditList；待审休假申请清单，不是休假余额或全部申请正文改写动作。；补充源证：04 review-leave-audit §5.2；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/LeaveAudit/LeaveAudit.js:44；[06a B008](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:297 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/ReviewConfirmation/GetLeaveAuditList、/api/ReviewConfirmation/GetLeaveAuditDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:720 |
| HRLeaveApplyAdultSave | /tools/Temp.ashx | 已定位：/api/ReviewConfirmation/SaveLeaveAudit；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/LeaveApplytobeAudit.html:521 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
