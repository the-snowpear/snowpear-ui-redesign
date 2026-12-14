# /pages/FinanceManagement/ChargesBrowse/ChargesBrowse

> 收费单台账 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

检索收费单进入详情或新增，核心RefNo/客户型号、收费状态/费用、区域财务确认、提交人。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- mode=default/search与keyword、area/producer/worker/project、确认/费用/开票/到款及日期联合筛选；服务端全量过滤分页，不在已加载页替代。
- 详情ChargesDetail?id=主ID，新增ChargesAdd；每页20，total/hasMore来自后端；下拉/触底/失败重试保留查询。保存/开票使charges-list缓存失效，onShow按实际缓存刷新。
- FeeSum可NULL，未知不能写成0；列表不编辑费用。旧同页新增拆独立路由，不等于新业务。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:322）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateTo | /pages/FinanceManagement/ChargesAdd/ChargesAdd | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:816 |
| wx.navigateTo | DETAIL_PAGE + '?' + query | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:828 |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:836 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 页面标题 | pageTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:22 |
| 明细摘要 | summaryText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:36 |
| 业务显示号 | item.headerNo | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:80 |
| 用户名称 | item.customerName | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:81 |
| 设备型号 | item.apparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:87 |
| 费用摘要 | item.feeText | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:91 |
| 提交人日期组合 | item.submitText | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:95 |
| 备注 | item.note | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.hasNote}}；wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:99 |
| 搜索客户、设备、RefNo、提交人 | filterKeyword | input | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:154 |
| 区域 | filterArea | picker | 详情/编辑 | 输入/选择 | 候选={{areaOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:166 |
| 区域候选 | areaOptions[filterArea] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:167 |
| 设备厂家 | filterProducer | picker | 详情/编辑 | 输入/选择 | 候选={{producerOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:172 |
| 生产厂家候选 | producerOptions[filterProducer] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:173 |
| 输入用户名 | filterCustomerName | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:181 |
| 输入单号 | filterRefNo | input | 核心 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:189 |
| 相关人 | filterWorker | picker | 详情/编辑 | 输入/选择 | 候选={{workerOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:193 |
| 人员候选 | workerOptions[filterWorker] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:194 |
| filterDateFrom | filterDateFrom | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:202 |
| 开始日期 | filterDateFrom \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:203 |
| filterDateTo | filterDateTo | picker/date | 详情/编辑 | 输入/选择 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:208 |
| 结束日期 | filterDateTo \|\| texts.selectDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:209 |
| 区域确认 | filterAreaConfirm | picker | 详情/编辑 | 输入/选择 | 候选={{confirmOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:217 |
| 字段文案 | confirmOptions[filterAreaConfirm].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:218 |
| 财务确认 | filterFinanceConfirm | picker | 详情/编辑 | 输入/选择 | 候选={{confirmOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:223 |
| 字段文案 | confirmOptions[filterFinanceConfirm].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:224 |
| 项目 | filterProject | picker | 详情/编辑 | 输入/选择 | 候选={{projectOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:232 |
| 项目候选 | projectOptions[filterProject] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:233 |
| 费用情况 | filterCost | picker | 详情/编辑 | 输入/选择 | 候选={{costOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:238 |
| 字段文案 | costOptions[filterCost].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:239 |
| 发票情况 | filterReceipt | picker | 详情/编辑 | 输入/选择 | 候选={{receiptOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:247 |
| 字段文案 | receiptOptions[filterReceipt].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:248 |
| 到款情况 | filterIncome | picker | 详情/编辑 | 输入/选择 | 候选={{incomeOptions}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:253 |
| 字段文案 | incomeOptions[filterIncome].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:254 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| ChargesBrowseRequest.mode | 查询模式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:12 |
| ChargesBrowseRequest.filters | 筛选对象 | ChargesBrowseFilters | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:13 |
| ChargesBrowseRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:14 |
| ChargesBrowseRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:15 |
| ChargesSearchOptionsRequest.area | 区域 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:20 |
| ChargesSearchOptionsRequest.producer | 生产厂家 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:21 |
| ChargesBrowseFilters.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:141 |
| ChargesBrowseFilters.area | 区域 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:142 |
| ChargesBrowseFilters.producer | 生产厂家 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:143 |
| ChargesBrowseFilters.customerName | 用户名称 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:144 |
| ChargesBrowseFilters.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:145 |
| ChargesBrowseFilters.worker | 人员 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:146 |
| ChargesBrowseFilters.dateFrom | 开始日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:147 |
| ChargesBrowseFilters.dateTo | 结束日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:148 |
| ChargesBrowseFilters.areaConfirm | 区域确认 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:149 |
| ChargesBrowseFilters.financeConfirm | 财务确认人 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:150 |
| ChargesBrowseFilters.project | 项目 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:151 |
| ChargesBrowseFilters.costStatus | 费用状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:152 |
| ChargesBrowseFilters.receiptStatus | 开票状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:153 |
| ChargesBrowseFilters.incomeStatus | 到款状态 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:154 |
| ChargesBrowseScope.login | 登录标识（不采值） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:159 |
| ChargesBrowseScope.name | 姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:160 |
| ChargesBrowseScope.area | 区域 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:161 |
| ChargesBrowseScope.authority | 权限代码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:162 |
| ChargesBrowseScope.hasGlobalSearch | 是否全国查询 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:163 |
| ChargesBrowseScope.hasAreaSearch | 是否区域查询 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:164 |
| ChargesBrowseItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:756 |
| ChargesBrowseItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:757 |
| ChargesBrowseItem.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:758 |
| ChargesBrowseItem.apparatusModel | 设备型号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:759 |
| ChargesBrowseItem.recorder | 记录人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:760 |
| ChargesBrowseItem.recorderDate | 记录日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:761 |
| ChargesBrowseItem.managerConfirmDate | 区域确认日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:762 |
| ChargesBrowseItem.financeConfirmDate | 财务确认日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:763 |
| ChargesBrowseItem.note | 备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:764 |
| ChargesBrowseItem.feeSum | 费用合计 | decimal? | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:765 |
| ChargesBrowseItem.managerAdvice | 区域收费意见 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:766 |
| ChargesBrowseItem.area | 区域 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:767 |
| ChargesBrowseItem.producer | 生产厂家 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:768 |
| ChargesBrowseItem.bU | 业务单元BU | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:769 |
| ChargesBrowseItem.sApparatusId | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:770 |
| ChargesSearchOptionsResult.areaOptions | 区域候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:775 |
| ChargesSearchOptionsResult.producerOptions | 生产厂家候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:776 |
| ChargesSearchOptionsResult.workerOptions | 人员候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:777 |
| ChargesSearchOptionsResult.projectOptions | 项目候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:778 |
| ChargesSearchOptionsResult.confirmOptions | 确认分类候选 | IReadOnlyList<ChargesStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:779 |
| ChargesSearchOptionsResult.costOptions | 费用状态候选 | IReadOnlyList<ChargesStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:780 |
| ChargesSearchOptionsResult.receiptOptions | 票据张数候选 | IReadOnlyList<ChargesStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:781 |
| ChargesSearchOptionsResult.incomeOptions | 到款分类/金额依所属对象候选 | IReadOnlyList<ChargesStatusOption> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:782 |
| ChargesStatusOption.value | 字段值 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:787 |
| ChargesStatusOption.label | 字段文案 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:788 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DEFAULT_PAGE_SIZE | 20 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:10 |
| DEFAULT_OPTIONS | {"areaOptions":["All"],"producerOptions":["All"],"workerOptions":["All"],"projectOptions":["All"],"confirmOptions":[{"value":"All","label":"All"}],"costOptions":[{"value":"All","label":"All"}],"receiptOptions":[{"value":"All","label":"All"}],"incomeOptions":[{"value":"All","label":"All"}]} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:87 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| filterVisible | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:293 |
| filterEntered | false | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:294 |
| filterKeyword |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:297 |
| filterArea | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:298 |
| filterProducer | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:299 |
| filterCustomerName |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:300 |
| filterRefNo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:301 |
| filterWorker | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:302 |
| filterDateFrom |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:303 |
| filterDateTo |  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:304 |
| filterAreaConfirm | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:305 |
| filterFinanceConfirm | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:306 |
| filterProject | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:307 |
| filterCost | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:308 |
| filterReceipt | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:309 |
| filterIncome | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:310 |

### 4.2 SQL排序证据

| 服务中可定位排序 | 证据 |
| --- | --- |
| ORDER BY recoder_date DESC, ID DESC{pagingSql} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:107 |
| ORDER BY CustomerName ASC, CustomerID ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1136 |
| ORDER BY SApparatusID ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:449 |
| ORDER BY [{StdTable}].RequestDate DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:466 |
| ORDER BY [Value] ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:878 |
| ORDER BY ID ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:933 |
| ORDER BY recoder_date DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:955 |
| ORDER BY fp_date DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:977 |
| ORDER BY ID DESC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1275 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |
| ToChargesScope | var global = authority.Contains("M", StringComparison.OrdinalIgnoreCase);；return new ChargesBrowseScope；HasAreaSearch = !global && authority.Contains("AS", StringComparison.OrdinalIgnoreCase) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:958 |
| BuildBrowseConditions | var normalizedMode = string.Equals(mode, "search", StringComparison.OrdinalIgnoreCase) ? "search" : "default";；var where = new List<string> { "RefNo IS NOT NULL" };；return (where, parameters); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:117 |
| ApplyScope | where.Add("Area = @ScopeArea");；parameters.Add("ScopeArea", Normalize(scope.Area));；where.Add("(PersonInChargeSales LIKE @ScopeNameLike OR PersonInCharge LIKE @ScopeNameLike OR PersonInChargeSales08 LIKE @ScopeNameLike OR PersonInChargeSales09 LIKE @ScopeNameLike)");；parameters.Add("ScopeNameLike", Like(scope.Name)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:757 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、ShoufeidanDetailView、[{table}]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:7；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.filterVisible；this.closeFilter()；wx.navigateBack() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:17；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:831 |
| goAdd | goAdd / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | wx.navigateTo({"url":"/pages/FinanceManagement/ChargesAdd/ChargesAdd"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:39；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:815 |
| toggleSearchPanel | toggleSearchPanel / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.closeFilter() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:40；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:809 |
| [动态值] [动态值] 设备 [动态值] 费用 [动态值] 提交 [动态值] 备注 [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{idx}} | 拦截 !card；wx.navigateTo({ url: DETAIL_PAGE + '?' + query }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:75；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:819 |
| retryChargesList | retryChargesList / bindretry | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}； | this.getChargesPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:107；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:516 |
| 筛选条件 关键字 关键字查询 关键字单独查询；下方条件使用“条件查询” 正在加载筛选选项… 选项加载失败，点击重试 区域 [动态值] 设备厂家 [动态值] 用户 RefNo或收费单号 相关人 [动态值] 提交日期 从 清空 [动态值] 提交 | closeFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | this.closeDrawer(filter) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:119；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:695 |
| 筛选条件 | handleDrawerTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !this['_' + prefix + 'Dragging'] \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:121；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:779 |
| 筛选条件 | finishDrawerTouch / catchtouchend | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix；拦截 !touch \|\| (!startX && !startY)；拦截 deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2；this.closeDrawer(prefix) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:121；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:789 |
| handleDrawerTouchStart | handleDrawerTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-drawer=filter | 拦截 !prefix \|\| !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:129；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:768 |
| submitKeywordSearch | submitKeywordSearch / bindconfirm | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterKeyword | 拦截 !keyword；title=请输入关键字查询！；this.closeFilter()；this.loadChargesList({ mode: 'search', filters: { keyword: keyword } }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:154；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:644 |
| 选项加载失败，点击重试 | loadOptions / bindtap | 查询/导航/切换/关闭 | wx:elif={{optionsError}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | 拦截 self._optionsTask；拦截 self._disposed；拦截 self._disposed \|\| (error && error.discarded)；self.requestApi(/api/FinanceManagement/GetChargesSearchOptions, {}, 加载筛选条件失败) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:161；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:438 |
| clearFilterInput | clearFilterInput / catchtap | 查询/导航/切换/关闭 | wx:if={{filterCustomerName}}；wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}；data-field=filterCustomerName | 拦截 !field | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:182；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:859 |
| 默认查询 | runDefaultFilterQuery / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | self.closeFilter()；self.loadChargesList({"mode":"default","filters":{}}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:261；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:677 |
| 条件查询 | submitFilter / bindtap | 查询/导航/切换/关闭 | wx:if={{filterVisible}}；wx:if={{pageAuthMounted}}； | self.closeFilter()；self.loadChargesList({ mode: 'search', filters: filters }, {"toast":"已应用搜索条件"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:262；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:633 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:269；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.wxml:269；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetChargesBrowseList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:25 |
| /api/FinanceManagement/GetChargesSearchOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:26 |
| /api/Document/SaveUsedlog | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:403 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetChargesBrowseList | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:136 |
| GetChargesBrowseList | "query_failed", "加载收费单列表失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:148 |
| GetChargesSearchOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:155 |
| GetChargesSearchOptions | "query_failed", "加载收费单筛选条件失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:166 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| common.requestQuickApplyApi | page = /TQM/finance/ChargesBrowse.html；platform = miniprogram；width = ；height = ；mobile = ；phone = ；os = ；tablet =  | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:403 |
| common.requestQuickApplyApi | mode = query.mode === 'search' ? 'search' : 'default'；filters = query.filters \|\| {}；pageNo = request.pageNo；pageSize = request.pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:522 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - mode=default/search与keyword、area/producer/worker/project、确认/费用/开票/到款及日期联合筛选；服务端全量过滤分页，不在已加载页替代。
  - FeeSum可NULL，未知不能写成0；列表不编辑费用。旧同页新增拆独立路由，不等于新业务。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | 查询/新增/详情入口已对接。 |
| 无法确认 | 历史黄金仅作索引，本轮未复跑当前查询。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 天勤安捷医疗 | searchkeywords | input/text | 已映射：keyword：关键字搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:88 |
| 区域 | Areaselect | select | 已映射：filters.area / filterAreaIndex：区域；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:133 |
| 设备厂家 | Producerselect | select | 已映射：filters.producer：厂家；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:141 |
| 用户 | CustomerName | input/text | 已映射：filters.customerName：客户名称；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:149 |
| RefNo或收费单号 | RefNo | input/text | 已映射：filters.refNo或详情RefNo：业务号；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:155 |
| 相关人 | workerselect | select | 已映射：filters.worker：人员；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:161 |
| from | DateSignF | input/text | 已映射：filters.dateFrom：日期起；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:170 |
| to | DateSignT | input/text | 已映射：filters.dateTo：日期止；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:176 |
| 区域确认 | AreaConfirmselect | select | 已映射：filters.areaConfirm：区域确认分类；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:182 |
| 财务确认 | FinanceConfirmselect | select | 已映射：filters.financeConfirm：财务确认分类；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:192 |
| 项目 | xiangmuselect | select | 已映射：filters.project：项目；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:202 |
| 费用情况 | Costselect | select | 已映射：filters.cost：费用分类；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:210 |
| 发票情况 | Receiptselect | select | 已映射：filters.receipt：开票分类；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:221 |
| 到款情况 | Incomeselect | select | 已映射：filters.income：到款分类；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:231 |
| 输入用户关键字查询 | KeyWord | input/text | 已映射：keyword：客户/关联搜索；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:263 |
| 用户名称 | AddUserSelect | select | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:269 |
| 设备型号 | AddModelSelect | select | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:277 |
| 有无派工 | AddRefNoSelect | select | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:285 |
| 责任人 | AddWorkerSelect | select | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:293 |
| 差旅费 | AddTravel | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:315 |
| 工时费 | AddGS | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:321 |
| 其它费 | AddOther | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:327 |
| 收费总计 | AddTatol | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:333 |
| 大写(人民币) | Addhan | input/text | A1·已定位当前界面/动作：feeSumChinese（只读派生）；费用合计大写人民币，不单独落业务列。；补充源证：04 finance-charges-add:70–71（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:159,171）；[06a B029](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:339 |
| 备注 | memo | textarea | A1·已定位当前界面/动作：note → CreateCharges.note；新增SFD备注随创建保存，不是发票操作备注。；补充源证：04 finance-charges-add:70–71（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:159,171）；[06a B030](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:345 |
| 零件名称 | AddPartsName | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:356 |
| 零件型号 | AddPartsNo | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:362 |
| 管理编号 | AddPartsSN | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:368 |
| 数&nbsp;&nbsp;量 | AddAmount | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:374 |
| 单&nbsp;&nbsp;价(元) | AddPrice | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:380 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:487 |
| GetWorkerListwithGroup | /tools/Handler.ashx | A1·已定位当前界面/动作：GetChargesSearchOptions.workerOptions + GetChargesAddOptions.workerOptions；旧同页筛选相关人/新增责任人已拆台账与新增两页，不要求保留同名离散API。；补充源证：04 finance-charges-browse §3/5；04 finance-charges-add:110；[06a B031](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:538 |
| GetAreaList | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetChargesSearchOptions.areaOptions/producerOptions/xiangmuOptions；台账区域/厂家/收费项目候选合并专用选项接口；strAuthority和分段JSON不是新增业务输入。；补充源证：04 finance-charges-browse §3/5.2；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:26；[06a B032](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:580 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetChargesBrowseList；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:608 |
| GetChargesSearchCondition | /tools/HandlerU.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetChargesSearchOptions.areaOptions/producerOptions/xiangmuOptions；台账区域/厂家/收费项目候选合并专用选项接口；strAuthority和分段JSON不是新增业务输入。；补充源证：04 finance-charges-browse §3/5.2；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesBrowse/ChargesBrowse.js:26；[06a B033](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:710 |
| GetCustomerNameSelectList | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetChargesAddOptions kind=customers；新增SFD客户/设备级联候选；上游变化清下游，客户关键字分页，不是维修受理客户接口。；补充源证：04 finance-charges-add:10,95–117；[06a B034](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:884 |
| GetModelSelectList | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetChargesAddOptions kind=models；新增SFD客户/设备级联候选；上游变化清下游，客户关键字分页，不是维修受理客户接口。；补充源证：04 finance-charges-add:10,95–117；[06a B035](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:915 |
| GetSFDRefNoselect | /tools/HandlerH.ashx | 已定位：/api/FinanceManagement/GetChargesAddOptions kind=refnos；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:955 |
| GetSApparatusIDXiangmuCode | /tools/Handler.ashx | 已定位：/api/FinanceManagement/GetChargesAddOptions（项目编码）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:975 |
| GetSFDYesNoforRefNo | /tools/HandlerH.ashx | 已定位：/api/FinanceManagement/GetChargesAddOptions（已有收费检查）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:1006 |
| GetSFDNoforSFD | /tools/HandlerH.ashx | 已定位：/api/FinanceManagement/GetChargesAddOptions（生成SFD单号）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:1027 |
| ChargesAddSave | /tools/HandlerU.ashx | 已定位：/api/FinanceManagement/CreateCharges；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:1172 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
