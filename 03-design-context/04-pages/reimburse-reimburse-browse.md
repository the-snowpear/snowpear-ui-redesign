# /pages/Dispatch/ReimburseBrowse/ReimburseBrowse

> 报销查询统计 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

查询报销单与期间人员统计，核心报销码/RefNo姓名事由、起止日期和审核审批报销状态。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- GM/GS/FD全国；非全国AS/M本区域且锁区域；其余本人。与DispatchBrowse的M全国不同，不能复用。
- 筛选area/worker/refNo/customerName/status/dateFrom/dateTo；统计独立area/worker/dateFrom/dateTo，不继承全部。详情ReimburseDetail?refNo=业务号，ID亦需保留重复记录上下文。
- NV未审核/NA未审批/NR未报销/YV已审核/YA已审批；YR业务含义为已报销，但当前StatusOptions实际标签仍是“已保修”，沿用旧移动误字，PC为“已报销”（DispatchReimburseService.cs:19–28；旧移动ReimburseBrowse.html:155；PC ReimburseBrowse.html:112）。YR实际筛选为“报销人 <> N'' OR 报销人 IS NOT NULL”（服务:177–178），不是保修状态，且旧空串NULL不等同；本轮未修改业务标签/状态码，也未HTTP或真机核发布结果。统计Name分组Days小数；Allowance天住交补+加班+other，Total再住宿/市内车/邮费/办公/其它+JTe。日期报销统计View.leave，不引用缺列。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.Legacy.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:349）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:607 |
| wx.navigateTo | REIMBURSE_DETAIL_PAGE + '?refNo=' + encodeURIComponent(refNo) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:623 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 页面标题 | pageTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:22 |
| 结果标题 | resultTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:34 |
| 明细摘要 | summaryText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:35 |
| 姓名 | item.name | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:112 |
| 天数 | item.days | 天数，允许代码定义的小数；非整数推断 | 次要或详情 | 只读 | wx:if={{item._isStats}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:93 |
| 补助合计 | item.allowance | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:if={{item._isStats}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:97 |
| 总额 | item.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{item._isStats}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:101 |
| 业务号 | item.refNo | 接口值/派生值 | 核心 | 只读 | wx:if={{item.refNo}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:113 |
| 事由 | item.reason | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:119 |
| 出差区间组合显示文案 | item._tripText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item._tripText}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:123 |
| 提交日期 | item.submitDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{item.submitDate}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:127 |
| 审核人 | item.verifyName | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item._hasVerify}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:131 |
| 审核日期 | item.verifyDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{item._hasVerify}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:131 |
| 审核人 | item.auditName | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item._hasAudit}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:135 |
| 审核日期 | item.auditDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{item._hasAudit}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:135 |
| 报销人 | item.reimburseName | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item._hasReimburse}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:139 |
| 报销日期 | item.reimburseDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{item._hasReimburse}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:139 |
| 区域 | filterArea | picker | 详情/编辑 | 输入/选择 | 候选={{areaOptions}}；disabled={{areaLocked}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:200 |
| 区域候选 | areaOptions[filterArea] | 接口值/派生值 | 次要或详情 | 只读 | disabled={{areaLocked}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:202 |
| 报销人 | filterWorker | picker | 详情/编辑 | 输入/选择 | 候选={{workerOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:211 |
| 人员候选 | workerOptions[filterWorker] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:213 |
| 输入单号 | filterRefNo | input | 核心 | 输入/选择 | wx:if={{filterMode !== 'stats'}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:226 |
| 报销单状态 | filterStatus | picker | 核心 | 输入/选择 | 候选={{statusOptions}}；wx:if={{filterMode !== 'stats'}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:239 |
| 字段文案 | statusOptions[filterStatus].label | 接口值/派生值 | 核心 | 只读 | wx:if={{filterMode !== 'stats'}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:241 |
| 输入事由关键字 | filterReason | input | 详情/编辑 | 输入/选择 | wx:if={{filterMode !== 'stats'}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:252 |
| 提交日期 从 | filterDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:266 |
| 开始日期 | filterDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:268 |
| 提交日期 至 | filterDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:277 |
| 结束日期 | filterDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:279 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| DispatchReimburseSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:5 |
| DispatchReimburseBrowseRequest.mode | 查询模式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:10 |
| DispatchReimburseBrowseRequest.filters | 筛选对象 | DispatchReimburseBrowseFilters | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:11 |
| DispatchReimburseBrowseRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:12 |
| DispatchReimburseBrowseRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:13 |
| DispatchReimburseBrowseFilters.area | 区域 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:18 |
| DispatchReimburseBrowseFilters.worker | 人员 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:19 |
| DispatchReimburseBrowseFilters.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:20 |
| DispatchReimburseBrowseFilters.customerName | 用户名称 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:21 |
| DispatchReimburseBrowseFilters.status | 状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:22 |
| DispatchReimburseBrowseFilters.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:23 |
| DispatchReimburseBrowseFilters.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:24 |
| DispatchReimburseStatisticsRequest.area | 区域 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:33 |
| DispatchReimburseStatisticsRequest.worker | 人员 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:34 |
| DispatchReimburseStatisticsRequest.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:35 |
| DispatchReimburseStatisticsRequest.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:36 |
| DispatchReimburseBrowseItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:123 |
| DispatchReimburseBrowseItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:124 |
| DispatchReimburseBrowseItem.baoxiaoCode | 报销码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:125 |
| DispatchReimburseBrowseItem.area | 区域 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:126 |
| DispatchReimburseBrowseItem.date1 | 日期（原第1项） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:127 |
| DispatchReimburseBrowseItem.name | 姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:128 |
| DispatchReimburseBrowseItem.reason | 事由 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:129 |
| DispatchReimburseBrowseItem.verifier | 审核人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:130 |
| DispatchReimburseBrowseItem.auditor | 审核人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:131 |
| DispatchReimburseBrowseItem.reimburser | 报销人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:132 |
| DispatchReimburseBrowseItem.verifyDate | 审核日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:133 |
| DispatchReimburseBrowseItem.auditDate | 审核日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:134 |
| DispatchReimburseBrowseItem.reimburseDate | 报销日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:135 |
| DispatchReimburseBrowseItem.leave1 | 出发日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:136 |
| DispatchReimburseBrowseItem.goback1 | 返回日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:137 |
| DispatchReimburseBrowseItem.days | 天数 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:138 |
| DispatchReimburseStatisticsItem.name | 姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:143 |
| DispatchReimburseStatisticsItem.days | 天数 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:144 |
| DispatchReimburseStatisticsItem.allowance | 补助合计 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:145 |
| DispatchReimburseStatisticsItem.total | 总额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:146 |
| DispatchReimburseSearchOptionsResult.areaOptions | 区域候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:151 |
| DispatchReimburseSearchOptionsResult.workerOptions | 人员候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:152 |
| DispatchReimburseSearchOptionsResult.statusOptions | 状态候选 | IReadOnlyList<DispatchReimburseStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:153 |
| DispatchReimburseSearchOptionsResult.areaLocked | 区域筛选锁定 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:155 |
| DispatchReimburseSearchOptionsResult.lockArea | 锁定区域 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:156 |
| DispatchReimburseStatusOption.value | 字段值 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:161 |
| DispatchReimburseStatusOption.label | 字段文案 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:162 |
| DispatchReimburseBrowseScope.login | 登录标识（不采值） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:248 |
| DispatchReimburseBrowseScope.name | 姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:249 |
| DispatchReimburseBrowseScope.authority | 权限代码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:250 |
| DispatchReimburseBrowseScope.area | 区域 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:251 |
| DispatchReimburseBrowseScope.hasGlobalSearch | 是否全国查询 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:252 |
| DispatchReimburseBrowseScope.hasAreaSearch | 是否区域查询 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:253 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:17 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| filterVisible | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:331 |
| filterEntered | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:332 |
| filterMode | search | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:334 |
| filterArea | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:335 |
| filterWorker | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:336 |
| filterStatus | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:337 |
| filterRefNo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:338 |
| filterReason |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:339 |
| filterDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:340 |
| filterDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:341 |
| statusOptions | [{"value":"All","label":"All"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:346 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY [Date] DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:85 |
| ORDER BY [Value] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:202 |
| ORDER BY [Name] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:316 |
| ORDER BY id ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:378 |
| ORDER BY ID ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:395 |
| ORDER BY ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:632 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ApplyScope | where.Add("Area LIKE @ScopeAreaLike");；parameters.Add("ScopeAreaLike", "%" + (scope.Area ?? string.Empty) + "%");；where.Add("姓名 LIKE @ScopeNameLike");；parameters.Add("ScopeNameLike", "%" + (scope.Name ?? string.Empty) + "%"); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchReimburseService.cs:104 |
| BuildLegacyReimburseScope | var hasGlobal = authority.IndexOf("GM", StringComparison.Ordinal) >= 0；\|\| authority.IndexOf("GS", StringComparison.Ordinal) >= 0；\|\| authority.IndexOf("FD", StringComparison.Ordinal) >= 0;；&& (authority.IndexOf("AS", StringComparison.Ordinal) >= 0；\|\| authority.IndexOf("M", StringComparison.Ordinal) >= 0);；return new DispatchReimburseBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:362 |
| ResolveReimburseScopeAsync | return (false, Ok(BuildError("session_invalid", "登录状态失效，sessionId 不能为空")), null, string.Empty);；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null, string.Empty);；return (false, Ok(BuildError("user_not_found", "未查询到员工信息")), null, string.Empty);；return (true, null, scope, scope.Name); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:386 |
| BuildScope | var hasGlobalSearch = authority.IndexOf("M", StringComparison.Ordinal) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.Ordinal) >= 0;；return new DispatchBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:1165 |

- 追到的数据对象引用：ReimburseSearchView、HRPersonalInfoTable、报销统计View、WeChatUserInfo；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:7；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.filterVisible；this.closeFilter()；wx.navigateBack() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:17；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:605 |
| goStats | goStats / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:38；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:610 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.filterVisible；this.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:45；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:614 |
| [动态值] [动态值] 事由 [动态值] 行程 [动态值] 提交 [动态值] 审核 [动态值],[动态值] 审批 [动态值],[动态值] 报销 [动态值],[动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-refno={{item.refNo}} | 拦截 this.data.isStatsMode；拦截 !refNo；title=请求失败；wx.navigateTo({ url: REIMBURSE_DETAIL_PAGE + '?refNo=' + encodeURIComponent(refNo) }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:107；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:619 |
| retryBrowseList | retryBrowseList / bindretry | 查询/导航/切换/关闭 | wx:if={{!isStatsMode}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}； | this.getBrowsePagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:148；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:455 |
| [动态值] 区域 [动态值] 报销人 [动态值] RefNo 报销单状态 [动态值] 事由 提交日期 从 [动态值] 提交日期 至 [动态值] 重置 [动态值] | closeFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:175；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:637 |
| [动态值] | handleFilterTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._filterDragging；拦截 !touch \|\| (!startX && !startY)；拦截 Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:177；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:666 |
| [动态值] | handleFilterTouchEnd / catchtouchend | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch \|\| (!startX && !startY)；拦截 shouldCloseFilterGesture(dx, dy)；拦截 offset > 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:177；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:679 |
| [动态值] | handleFilterTouchCancel / catchtouchcancel | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:177；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:712 |
| handleFilterTouchStart | handleFilterTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:178；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:655 |
| clearFilterInput | clearFilterInput / catchtap | 查询/导航/切换/关闭 | wx:if={{filterRefNo}}；wx:if={{filterMode !== 'stats'}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterRefNo | 拦截 !field | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:227；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:738 |
| 重置 | resetFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:290；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:767 |
| [动态值] | submitFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 拦截 self.data.filterMode === 'stats'；title=已生成统计结果；self.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:293；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:745 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:302；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.wxml:302；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/Dispatch/GetReimburseSearchOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:405 |
| /api/Dispatch/GetReimburseBrowseList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:461 |
| /api/Dispatch/GetReimburseStatistics | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:560 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetReimburseBrowseList | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:409 |
| GetReimburseBrowseList | "query_failed", "加载报销列表失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:434 |
| GetReimburseSearchOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:441 |
| GetReimburseSearchOptions | "query_failed", "加载报销搜索条件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:453 |
| GetReimburseStatistics | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:460 |
| GetReimburseStatistics | "invalid_param", "必须输入统计开始日期、结束日期") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:463 |
| GetReimburseStatistics | "query_failed", "加载报销统计失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:476 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2397 |
| ResolveReimburseScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null, string.Empty | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:390 |
| ResolveReimburseScopeAsync | sessionState.ResultType, sessionState.Message)), null, string.Empty | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:395 |
| ResolveReimburseScopeAsync | "user_not_found", "未查询到员工信息")), null, string.Empty | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:400 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

本页未发现该类启用项。

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 筛选area/worker/refNo/customerName/status/dateFrom/dateTo；统计独立area/worker/dateFrom/dateTo，不继承全部。详情ReimburseDetail?refNo=业务号，ID亦需保留重复记录上下文。
  - NV未审核/NA未审批/NR未报销/YV已审核/YA已审批；YR业务含义为已报销，但当前StatusOptions实际标签仍是“已保修”，沿用旧移动误字，PC为“已报销”（DispatchReimburseService.cs:19–28；旧移动ReimburseBrowse.html:155；PC ReimburseBrowse.html:112）。YR实际筛选为“报销人 <> N'' OR 报销人 IS NOT NULL”（服务:177–178），不是保修状态，且旧空串NULL不等同；本轮未修改业务标签/状态码，也未HTTP或真机核发布结果。统计Name分组Days小数；Allowance天住交补+加班+other，Total再住宿/市内车/邮费/办公/其它+JTe。日期报销统计View.leave，不引用缺列。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 部分还原 | JTe总额和实际日期列、小数Days按确认实现，不能复制旧缺列。 |
| 已还原 | 区域锁定、状态查询与独立统计有对应。 |
| 已核技术事实/旧移动标签沿用 | YR的业务语义及SQL条件均为已报销；当前API候选Label仍“已保修”，与旧移动一致、与PC“已报销”不同（DispatchReimburseService.cs:19–28、177–178；旧移动:155；PC:112）。这是标签与含义需分开记录的确定事实，不是让用户猜YR含义；本轮不改标签或状态码。与个人票据Invoice的YR→BX兼容无关。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 区域 | Area | select | 已定位当前字段：filterArea、areaOptions[filterArea]；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:126 |
| 报销人 | Worker | select | 已定位当前字段：filterWorker、workerOptions[filterWorker]；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:134 |
| RefNo | RefNo | input/text | 已映射：filters.refNo或详情RefNo：业务号；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:142 |
| 报销单状态 | Status | select | 已映射：statusOptions/编辑statusIndex：状态；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:148 |
| 事由（用户名称） | CustomerName | input/text | 已映射：filters.customerName：客户名称；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:162 |
| from | DateFm | input/text | 已映射：filters.dateFrom：日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:169 |
| to | DateTo | input/text | 已映射：filters.dateTo：日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:175 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:282 |
| GetWorkerListwithGroup | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/Dispatch/GetReimburseSearchOptions.workerOptions；报销筛选相关人，不是领款人字段；动态候选实际姓名未采。；补充源证：04 reimburse-reimburse-browse §5.2；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ReimburseBrowse/ReimburseBrowse.js:405；[06a B011](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:343 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/Dispatch/GetReimburseBrowseList；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/dispatch/ReimburseBrowse.html:601 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
