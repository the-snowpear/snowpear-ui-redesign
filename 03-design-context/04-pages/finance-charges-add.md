# /pages/FinanceManagement/ChargesAdd/ChargesAdd

> 新增收费单 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

创建独立SFD，先客户设备，再关联派工、费用、责任人；来源旧台账新增弹层。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 客户/设备/关联派工/财务项目均调用GetChargesAddOptions，以kind=customers/models/refnos等区分；客户搜索400ms防抖且20条分页（ChargesAdd.js:404–421），不是ApplicationAcceptance/SearchCustomers。换上游清下游；无派工原值NO，不是任意空RefNo。
- 费用与责任人/备注、parts{partsName,partsNo,partsSN,amount,price}；数量整数，名称型号管理号最长50；CreateCharges返回ID/RefNo后失效charges-list并回台账。
- 不把此页部品增删当库存出入库；校验和非零条件见实际handler/服务端拒绝文案。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:268）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateBack | 无参数 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:765 |
| wx.redirectTo | /pages/FinanceManagement/ChargesBrowse/ChargesBrowse | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:767 |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:811 |
| wx.redirectTo | /pages/FinanceManagement/ChargesBrowse/ChargesBrowse | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:814 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:817 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 请输入用户关键字 | customerKeyword | input | 核心 | 输入/选择 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:45 |
| 用户名称 | customerIndex < 0 ? 0 : customerIndex | picker | 核心 | 输入/选择 | 候选={{customerOptions}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:53 |
| 集合条目数 | customerOptions.length | 接口值/派生值 | 核心 | 只读 | wx:if={{customerHasLoaded && customerOptions.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:59 |
| 客户候选总数 | customerTotalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{customerHasLoaded && customerOptions.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:59 |
| 设备型号 | modelIndex < 0 ? 0 : modelIndex | picker | 详情/编辑 | 输入/选择 | 候选={{modelOptions}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:66 |
| 有无派工 | refNoIndex < 0 ? 0 : refNoIndex | picker | 核心 | 输入/选择 | 候选={{refNoOptions}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:75 |
| 责任人 | workerIndex < 0 ? 0 : workerIndex | picker | 详情/编辑 | 输入/选择 | 候选={{workerOptions}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:84 |
| 财务项目名称 | xiangmuText \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:93 |
| 收费单编号 | sfdNo \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:97 |
| 部品金额 | partsFeeText | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:111 |
| 姓名 | item.name | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{partItems.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:117 |
| 业务号码 | item.no \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{partItems.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:118 |
| 序列号/管理号 | item.sn \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{partItems.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:118 |
| 总额 | item.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{partItems.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:120 |
| 数量 | item.qty | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{partItems.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:123 |
| 单价 | item.price | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:if={{partItems.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:124 |
| 差旅费 | travelFee | input/digit | 详情/编辑 | 输入/选择 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:143 |
| 工时费 | manHourFee | input/digit | 详情/编辑 | 输入/选择 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:147 |
| 其它费 | otherFee | input/digit | 详情/编辑 | 输入/选择 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:151 |
| 费用合计 | feeSum | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:155 |
| 费用大写 | feeSumChinese | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:159 |
| 请输入备注 | note | textarea | 详情/编辑 | 输入/选择 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:171 |
| 子表标题 | sheetTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:188 |
| 子表说明 | sheetSubtitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:189 |
| 零件名称 | partDraft.name | input | 详情/编辑 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:204 |
| 零件型号 | partDraft.no | input | 详情/编辑 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:208 |
| 管理编号 | partDraft.sn | input | 详情/编辑 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:213 |
| 数量 | partDraft.qty | input/digit | 详情/编辑 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:217 |
| 单价(元) | partDraft.price | input/digit | 详情/编辑 | 输入/选择 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:223 |
| 总额 | partDraft.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:227 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| FinanceManagementSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7 |
| ChargesPartSaveItem.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:59 |
| ChargesPartSaveItem.partsName | 部品名称 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:60 |
| ChargesPartSaveItem.partsNo | 部品型号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:61 |
| ChargesPartSaveItem.partsSN | 部品管理号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:62 |
| ChargesPartSaveItem.amount | 部品数量 | decimal | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:63 |
| ChargesPartSaveItem.amountText | 原始数量文本 | string? | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:65 |
| ChargesPartSaveItem.price | 单价 | decimal | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:66 |
| ChargesAddOptionsRequest.kind | 集合类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:72 |
| ChargesAddOptionsRequest.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:73 |
| ChargesAddOptionsRequest.customerId | 客户编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:74 |
| ChargesAddOptionsRequest.sApparatusId | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:75 |
| ChargesAddOptionsRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:76 |
| ChargesAddOptionsRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:77 |
| ChargesAddOptionsRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:78 |
| ChargesAddCustomerItem.customerId | 客户编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:83 |
| ChargesAddCustomerItem.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:84 |
| ChargesAddCustomerItem.code | 用户编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:85 |
| ChargesAddCustomerItem.accountIF | 供应商/代理商标记（Y公司，否则用户） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:86 |
| ChargesAddModelItem.sApparatusId | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:91 |
| ChargesAddModelItem.apparatusModel | 设备型号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:92 |
| ChargesAddRefNoItem.refNo | 业务号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:97 |
| ChargesAddRefNoItem.requestDate | 申请日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:98 |
| ChargesAddOptionsResult.workerOptions | 人员候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:103 |
| ChargesAddOptionsResult.customers | 客户候选集合 | IReadOnlyList<ChargesAddCustomerItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:104 |
| ChargesAddOptionsResult.models | 设备型号候选 | IReadOnlyList<ChargesAddModelItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:105 |
| ChargesAddOptionsResult.refNos | 关联业务号候选 | IReadOnlyList<ChargesAddRefNoItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:106 |
| ChargesAddOptionsResult.xiangmuCode | 项目编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:107 |
| ChargesAddOptionsResult.xiangmuName | 项目名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:108 |
| ChargesAddOptionsResult.sfdNo | 收费单编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:109 |
| ChargesAddOptionsResult.refNoExists | 业务号是否已存在 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:110 |
| ChargesAddOptionsResult.totalCount | 总条数 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:112 |
| ChargesAddOptionsResult.pageNo | 页码 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:113 |
| ChargesAddOptionsResult.pageSize | 每页条数 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:114 |
| ChargesAddOptionsResult.hasMore | 是否有下一页 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:115 |
| ChargesCreateRequest.sApparatusId | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:120 |
| ChargesCreateRequest.personInCharge | 责任人 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:121 |
| ChargesCreateRequest.xiangmu | 财务项目 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:122 |
| ChargesCreateRequest.xiangmuCode | 项目编码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:123 |
| ChargesCreateRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:124 |
| ChargesCreateRequest.note | 请输入备注 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:125 |
| ChargesCreateRequest.manHourFee | 工时费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:126 |
| ChargesCreateRequest.travelFee | 差旅费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:127 |
| ChargesCreateRequest.otherFee | 其它费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:128 |
| ChargesCreateRequest.parts | 部品集合 | IReadOnlyList<ChargesPartSaveItem> | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:129 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

本页未发现该类启用项。

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

本页未发现该类启用项。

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
| ORDER BY department ASC, name ASC | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:117 |

### 4.3 服务端精确条件/排序/匹配字段

表达式仅保留业务查询条件，动态候选列不证明真实库存在。

| 函数 | 条件/匹配字段/排序 | 证据 |
| --- | --- | --- |
| ResolveScopeAsync | private async Task<(bool Ok, IActionResult? Error, FinanceBrowseScope? Scope)> ResolveScopeAsync(string? sessionId)；{；if (string.IsNullOrWhiteSpace(sessionId))；return (false, Ok(BuildError("session_invalid", "\u767b\u5f55\u72b6\u6001\u5931\u6548\uff0csessionId \u4e0d\u80fd\u4e3a\u7a7a")), null);；}；；var sessionState = await ResolveSessionAsync(sessionId);；if (!sessionState.Success)；return (false, Ok(BuildError(sessionState.ResultType, sessionState.Message)), null);；var context = await LoadAuthorityContextAsync(sessionState.Login!);；if (context == null)；return (false, Ok(BuildError("user_not_found", "\u672a\u67e5\u8be2\u5230\u5458\u5de5\u4fe1\u606f")), null);；return (true, null, BuildScope(context)); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:852 |
| BuildScope | authority.IndexOf("M", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("GS", StringComparison.OrdinalIgnoreCase) >= 0 \|\|；authority.IndexOf("FD", StringComparison.OrdinalIgnoreCase) >= 0;；var hasAreaSearch = !hasGlobalSearch && authority.IndexOf("AS", StringComparison.OrdinalIgnoreCase) >= 0;；return new FinanceBrowseScope | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:934 |
| ToChargesScope | var global = authority.Contains("M", StringComparison.OrdinalIgnoreCase);；return new ChargesBrowseScope；HasAreaSearch = !global && authority.Contains("AS", StringComparison.OrdinalIgnoreCase) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:958 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、ShouFeiDanTable、ShouFeiDanPartTable、CustomerTable、SaledApparatusTable、Servicetable、STD_Table、CallCenterReceiptlistView、Receipt_ProjectTable、SendMessageTable；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.sheetVisible；拦截 Array.isArray(pages) && pages.length > 1；this.closeActiveSheet()；wx.navigateBack({"delta":1})；wx.redirectTo({ url: BROWSE_PAGE, fail: () => { wx.reLaunch({ url: HOME_PAGE }); } })；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:804 |
| onCustomerSearch | onCustomerSearch / bindconfirm | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:45；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:368 |
| 加载更多用户 | loadMoreCustomers / bindtap | 查询/导航/切换/关闭 | wx:if={{customerCanLoadMore}}；wx:if={{pageAuthMounted}}； | this.getCustomerPagination().loadMore() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:61；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:439 |
| retryCustomers | retryCustomers / bindretry | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | this.getCustomerPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:62；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:443 |
| 添加部品 | openPartSheet / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:107；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:589 |
| [动态值] | onSaveTap / bindtap | 业务/危险动作 | wx:if={{pageAuthMounted}}； | 拦截 this.data.isSaving；拦截 !model；拦截 !worker；拦截 !normalizeString(this.data.sfdNo)；title=请选择设备型号；title=请选择责任人；title=没有生成收费单号，请检查；title=新增收费单；content=确实新增收费单吗？ | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:175；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:702 |
| [动态值] [动态值] 零件名称 零件型号 管理编号 数量 单价(元) 小计 [动态值] 元 删除 取消 确定 | closeActiveSheet / catchtap | 查询/导航/切换/关闭 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:182；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:793 |
| 删除 | deletePartDraft / bindtap | 业务/危险动作 | wx:if={{partEditingIndex >= 0}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.partEditingIndex < 0；拦截 !res.confirm；title=确定；content=确实要移出该明细吗？；this.closeActiveSheet() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:234；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:655 |
| 确定 | savePartDraft / bindtap | 业务/危险动作 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !normalizeString(draft.name) \|\| !normalizeString(draft.price)；拦截 !isValidPartQuantity(draft.qty)；title=部品名称,单价必须填写！；title=部品数量必须是 int 范围内的整数；this.closeActiveSheet() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:240；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:623 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:249；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.wxml:249；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetChargesAddOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:27 |
| /api/FinanceManagement/CreateCharges | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:28 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetChargesAddOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:211 |
| GetChargesAddOptions | "query_failed", "加载收费单新增选项失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:222 |
| CreateCharges | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:229 |
| CreateCharges | "save_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:240 |
| CreateCharges | "save_failed", "保存收费单失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:245 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |
| CreateChargeAsync | "请选择设备型号；" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:317 |
| CreateChargeAsync | "请选择责任人；" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:318 |
| CreateChargeAsync | "没有生成收费单号，请检查；" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:319 |
| CreateChargeAsync | "收费单正在提交，请稍后重试。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:338 |
| CreateChargeAsync | "该派工单号已经提交收费单，请确认！" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:342 |
| CalculateCreatePartsFee | "部品数量必须是 int 范围内的整数" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:390 |
| CalculateCreatePartsFee | "部品数量原文与数值不一致，或不是有效整数" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:398 |
| BuildChargeManagerSql | "未找到区域经理的区域或权限字段。" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:591 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| this.requestApi | kind = init | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:342 |
| this.requestApi | kind = customers；keyword = request.query.keyword；pageNo = request.pageNo；pageSize = request.pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:405 |
| this.requestApi | kind = models；customerId = customerId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:472 |
| this.requestApi | kind = refnos；sApparatusId = sApparatusId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:508 |
| this.requestApi | kind = sfdno | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:555 |
| this.requestApi | kind = refnocheck；refNo = refNo | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:568 |
| payload | sApparatusId = normalizeString(model && model.sApparatusId)；personInCharge = normalizeString(worker)；xiangmu = normalizeString(this.data.xiangmuName)；xiangmuCode = normalizeString(this.data.xiangmuCode)；refNo = normalizeString(this.data.sfdNo)；note = normalizeString(this.data.note)；manHourFee = toMoneyNumber(this.data.manHourFee)；travelFee = toMoneyNumber(this.data.travelFee)；otherFee = toMoneyNumber(this.data.otherFee)；parts = this.data.partItems.map((item) => ({ partsName: normalizeString(item.name), partsNo: normalizeString(item.no), partsSN: normalizeString(item.sn), amount: toMoneyNumber(item.qty), amountText: String(item.qty == null ? '' : item.qty), price: toMoneyNumber(item.price) })) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesAdd/ChargesAdd.js:731 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 客户/设备/关联派工/财务项目均调用GetChargesAddOptions，以kind=customers/models/refnos等区分；客户搜索400ms防抖且20条分页（ChargesAdd.js:404–421），不是ApplicationAcceptance/SearchCustomers。换上游清下游；无派工原值NO，不是任意空RefNo。
  - 不把此页部品增删当库存出入库；校验和非零条件见实际handler/服务端拒绝文案。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 平台差异/需确认替代方案 | 旧同页新增拆独立路由，保存仍对应ChargesAddSave。 |
| 无法确认 | 真实编号/并发非空样本未执行。 |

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
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesBrowse.html:608 |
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
