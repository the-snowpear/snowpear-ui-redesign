# /pages/FinanceManagement/ChargesDetail/ChargesDetail

> 收费单详情 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

核对收费/部品/确认，按权修改、关联或申请发票；核心客户RefNo/总费/确认状态。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- GetChargesDetail返回canEdit/canInvoice/canRelate、partSource/partNotWrittenOffCount/partsLoaded/sectionErrors；主信息成功子区失败必须分开。未加载部品不能当空数组保存。
- SFD部品可增删，维修领用部品只能改售价、不能增删。费用更改清经理财务/STD确认，使新金额重审；售价数量用实际calcPartTotal不统一空0。
- 关联HT合同与收费目标，保留RelationID/Type；发票申请ChargesReceiptApply?id=收费主ID&source=SF。附件按图片/Office/PDF或复制链接降级，错误应有反馈。
- 费用确认不是财务核销，当前不提供PartsDeliver.verify_price金额核销。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ContractDetail.cs:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.ChargesReceipt.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：query.id、query.ID、query.refNo、query.RefNo、query.refno、query.sApparatusId、query.SApparatusId、query.SApparatusID（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:744）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateTo | INVOICE_PAGE + '?id=' + encodeURIComponent(this._id) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1047 |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1366 |
| wx.redirectTo | /pages/FinanceManagement/ChargesBrowse/ChargesBrowse | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1369 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1372 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 用户 | customer | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:354 |
| 设备 | model | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:355 |
| RefNo | refNo | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:356 |
| 设备编号 | apparatusId | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:357 |
| 区域 | area | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:358 |
| BU | bu | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:359 |
| 设备厂家 | producer | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:360 |
| 保修类型 | contractType | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:361 |
| 关联号码 | relation | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:362 |
| 部品费 | partsFee | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:389 |
| 工时费 | manHourFee | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:390 |
| 差旅费 | travelFee | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:391 |
| 其它费 | otherFee | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:392 |
| 费用合计 | feeSum | 金额/元；可空与0区别，精度按本页金额规则 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:393 |
| 费用情况 | feeStatus | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:394 |
| 大写人民币 | amountChinese | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:395 |
| 开票金额 | fpsum | 金额/元；可空与0区别，精度按本页金额规则 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:396 |
| 到款金额 | daokuan | 金额/元；可空与0区别，精度按本页金额规则 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:397 |
| 收费项目 | xiangmu | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:403 |
| 项目编码 | xiangmuCode | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:404 |
| 责任人 | personInCharge | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:405 |
| SWO | swo | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:406 |
| 备注 | note | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:407 |
| 提交人 | recorder | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:413 |
| 提交日期 | recorderDate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:414 |
| 区域确认 | managerConfirm | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:415 |
| 财务确认 | financeConfirm | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:416 |
| 收费履历 | chargeHistory | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:526 |
| 发票履历 | receiptHistory | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:527 |
| 用户名称 | header.customerName | 接口值/派生值 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:46 |
| 设备型号 | header.apparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:47 |
| 业务号 | header.refNo | 接口值/派生值 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:50 |
| 费用合计文案 | header.feeSumText | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:56 |
| 收费状态 | header.feeStatus | 接口值/派生值 | 核心 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:58 |
| 核心信息摘要 | heroMetaText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{heroMetaText}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:60 |
| 加载错误 | loadError | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{loadError}}；wx:if={{loadError \|\| sectionErrors.length}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:64 |
| 反馈消息 | item.message | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{loadError \|\| sectionErrors.length}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:65 |
| 条数 | item.count | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:90 |
| 部品费 | editForm.partsFee | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:147 |
| 工时费 | editForm.manHourFee | input | 详情/编辑 | 输入/选择 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:151 |
| 差旅费 | editForm.travelFee | input | 详情/编辑 | 输入/选择 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:155 |
| 其它费 | editForm.otherFee | input | 详情/编辑 | 输入/选择 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:159 |
| 费用合计 | editForm.feeSum | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:163 |
| 费用情况 | editStatusIndex < 0 ? 0 : editStatusIndex | picker | 核心 | 输入/选择 | 候选={{statusOptions}}；wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:167 |
| 费用大写 | editForm.feeSumChinese | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:176 |
| 未库存消账数量 | sectionErrorMessages.partNotWrittenOff | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sectionErrorMessages.partNotWrittenOff}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:199 |
| 姓名 | item.name | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{partItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:208 |
| 业务号码 | item.no | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{partItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:209 |
| 序列号/管理号 | item.sn | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{partItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:209 |
| 总额 | item.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:elif={{partItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:211 |
| 数量 | item.qty | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{partItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:214 |
| 单价 | item.price | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:elif={{partItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:215 |
| 财务项目 | editForm.xiangmu \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:234 |
| 项目编码 | editForm.xiangmuCode \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:238 |
| 责任人 | editWorkerIndex | picker | 详情/编辑 | 输入/选择 | 候选={{editWorkerOptions}}；wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:242 |
| 厂家派单号 | editForm.swo \|\| texts.emptyValue | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:251 |
| 备注 | editForm.note | textarea | 详情/编辑 | 输入/选择 | 最长100；wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:255 |
| 附件集合 | sectionErrorMessages.attachments | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sectionErrorMessages.attachments}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:292 |
| 变更内容 | updateDetail | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:316 |
| 收费履历集合 | sectionErrorMessages.chargesHistory | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sectionErrorMessages.chargesHistory}}；wx:elif={{activeTab === 'chargeHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:329 |
| 业务号 | item.refNo | 接口值/派生值 | 核心 | 只读 | wx:elif={{chargeHistory.length}}；wx:elif={{activeTab === 'chargeHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:344 |
| 费用合计 | item.feeSum | 金额/元；可空与0区别，精度按本页金额规则 | 次要或详情 | 只读 | wx:elif={{chargeHistory.length}}；wx:elif={{activeTab === 'chargeHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:346 |
| 明细名称 | receiptSummary.summary | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{!sectionErrorMessages.receiptHistory}}；wx:elif={{activeTab === 'receiptHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:373 |
| 到款分类/金额依所属对象 | receiptSummary.income | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{!sectionErrorMessages.receiptHistory}}；wx:elif={{activeTab === 'receiptHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:377 |
| 未到款 | receiptSummary.unpaid | 接口值/派生值 | 核心 | 只读 | wx:if={{!sectionErrorMessages.receiptHistory}}；wx:elif={{activeTab === 'receiptHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:381 |
| 发票履历集合 | sectionErrorMessages.receiptHistory | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sectionErrorMessages.receiptHistory}}；wx:elif={{activeTab === 'receiptHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:385 |
| 状态文案 | item.statusText | 接口值/派生值 | 核心 | 只读 | wx:elif={{receiptHistory.length}}；wx:elif={{activeTab === 'receiptHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:392 |
| 加载错误 | loadError \|\| texts.emptyTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:413 |
| 子表标题 | sheetTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:429 |
| 子表说明 | sheetSubtitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:430 |
| 商品名称 | partDraft.name | input | 详情/编辑 | 输入/选择 | 最长50；disabled={{partSource === 'WX'}}；wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:445 |
| 规格型号 | partDraft.no | input | 详情/编辑 | 输入/选择 | 最长50；disabled={{partSource === 'WX'}}；wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:450 |
| 编号SN | partDraft.sn | input | 详情/编辑 | 输入/选择 | 最长50；disabled={{partSource === 'WX'}}；wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:454 |
| 数量 | partDraft.qty | input/number | 详情/编辑 | 输入/选择 | disabled={{partSource === 'WX'}}；wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:460 |
| 单价 | partDraft.price | 金额/元；可空与0区别，精度按本页金额规则 | 详情/编辑 | 输入/选择 | wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:464 |
| 总额 | partDraft.total | 金额/元；可空与0区别，精度按本页金额规则 | 核心 | 只读 | wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:469 |
| 类型文案 | item.typeText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{relationItemsDraft.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:476 |
| 关联号 | item.relationNo | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{relationItemsDraft.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:476 |
| 关联类别 | relationTypeIndex | picker | 详情/编辑 | 输入/选择 | 候选={{relationTypeOptions}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:483 |
| 字段文案 | relationTypeOptions[relationTypeIndex].label | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:485 |
| 关键字 | relationDraft.keyword | input | 详情/编辑 | 输入/选择 | wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:492 |
| 用户名称 | relationCustomerIndex | picker | 核心 | 输入/选择 | 候选={{relationCustomers}}；wx:if={{relationCustomers.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:497 |
| 字段文案 | relationCustomers[relationCustomerIndex].label | 接口值/派生值 | 核心 | 只读 | wx:if={{relationCustomers.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:499 |
| 关联选择 | relationRefIndex | picker | 详情/编辑 | 输入/选择 | 候选={{relationRefs}}；wx:if={{relationRefs.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:506 |
| 字段文案 | relationRefs[relationRefIndex].label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{relationRefs.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:508 |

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
| ChargesReceiptForm.courier | 快递方式 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:23 |
| ChargesReceiptForm.recipient | 收件人 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:24 |
| ChargesReceiptForm.phone | 联系电话 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:25 |
| ChargesReceiptForm.address | 邮寄地址 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:26 |
| ChargesReceiptForm.memo | 备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:27 |
| ChargesReceiptForm.receiptName | 发票抬头 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:28 |
| ChargesReceiptForm.taxRegistration | 税号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:29 |
| ChargesReceiptForm.receiptAddress | 开票地址 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:30 |
| ChargesReceiptForm.receiptPhone | 开票电话 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:31 |
| ChargesReceiptForm.bankDeposit | 开户行 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:32 |
| ChargesReceiptForm.bankAccount | 银行账户 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:33 |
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
| ChargesReceiptApplyDetail.refNo | RefNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:54 |
| ChargesReceiptApplyDetail.sApparatusId | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:55 |
| ChargesReceiptApplyDetail.customerId | 客户编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:56 |
| ChargesReceiptApplyDetail.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:57 |
| ChargesReceiptApplyDetail.tQCode | 用户编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:58 |
| ChargesReceiptApplyDetail.projectName | 项目名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:59 |
| ChargesReceiptApplyDetail.projectCode | 项目编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:60 |
| ChargesReceiptApplyDetail.manHourFee | 工时费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:61 |
| ChargesReceiptApplyDetail.travelFee | 差旅费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:62 |
| ChargesReceiptApplyDetail.otherFee | 其它费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:63 |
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
| ChargesDetailRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:26 |
| ChargesDetailRequest.refNo | RefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:27 |
| ChargesDetailRequest.sApparatusId | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:28 |
| ChargesEditOptionsRequest.keyword | 搜索关键字 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:33 |
| ChargesEditOptionsRequest.customerId | 客户编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:34 |
| ChargesEditOptionsRequest.relationType | 关联类别 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:35 |
| ChargesSaveRequest.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:40 |
| ChargesSaveRequest.refNo | RefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:41 |
| ChargesSaveRequest.partSource | 部品来源 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:42 |
| ChargesSaveRequest.personInCharge | 责任人 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:43 |
| ChargesSaveRequest.xiangmu | 收费项目 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:44 |
| ChargesSaveRequest.xiangmuCode | 项目编码 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:45 |
| ChargesSaveRequest.feeStatus | 费用情况 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:46 |
| ChargesSaveRequest.sWO | SWO | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:47 |
| ChargesSaveRequest.note | 备注 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:48 |
| ChargesSaveRequest.partsFee | 部品费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:49 |
| ChargesSaveRequest.manHourFee | 工时费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:50 |
| ChargesSaveRequest.travelFee | 差旅费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:51 |
| ChargesSaveRequest.otherFee | 其它费 | decimal | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:52 |
| ChargesSaveRequest.partsLoaded | 部品是否完整加载 | bool | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:53 |
| ChargesSaveRequest.parts | 部品集合 | IReadOnlyList<ChargesPartSaveItem> | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:54 |
| ChargesPartSaveItem.id | 主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:59 |
| ChargesPartSaveItem.partsName | 部品名称 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:60 |
| ChargesPartSaveItem.partsNo | 部品型号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:61 |
| ChargesPartSaveItem.partsSN | 部品管理号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:62 |
| ChargesPartSaveItem.amount | 部品数量 | decimal | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:63 |
| ChargesPartSaveItem.amountText | 原始数量文本 | string? | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:65 |
| ChargesPartSaveItem.price | 单价 | decimal | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:66 |
| ChargesRelationSaveRequest.sourceId | 来源主键 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:134 |
| ChargesRelationSaveRequest.sourceNo | 来源号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:135 |
| ChargesRelationSaveRequest.relations | 关联集合 | IReadOnlyList<ChargesRelationItem> | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:136 |
| ChargesBrowseItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:756 |
| ChargesBrowseItem.refNo | RefNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:757 |
| ChargesBrowseItem.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:758 |
| ChargesBrowseItem.apparatusModel | 设备型号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:759 |
| ChargesBrowseItem.recorder | 提交人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:760 |
| ChargesBrowseItem.recorderDate | 提交日期 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:761 |
| ChargesBrowseItem.managerConfirmDate | 区域确认日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:762 |
| ChargesBrowseItem.financeConfirmDate | 财务确认日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:763 |
| ChargesBrowseItem.note | 备注 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:764 |
| ChargesBrowseItem.feeSum | 费用合计 | decimal? | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:765 |
| ChargesBrowseItem.managerAdvice | 区域收费意见 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:766 |
| ChargesBrowseItem.area | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:767 |
| ChargesBrowseItem.producer | 设备厂家 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:768 |
| ChargesBrowseItem.bU | BU | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:769 |
| ChargesBrowseItem.sApparatusId | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:770 |
| ChargesDetailResult.detail | 详情对象 | ChargesDetailItem | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:793 |
| ChargesDetailResult.parts | 部品集合 | IReadOnlyList<ChargesPartItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:794 |
| ChargesDetailResult.chargesHistory | 收费履历集合 | IReadOnlyList<ChargesHistoryItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:795 |
| ChargesDetailResult.receiptHistory | 发票履历 | IReadOnlyList<ChargesReceiptItem> | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:796 |
| ChargesDetailResult.attachments | 附件集合 | IReadOnlyList<ChargesAttachmentItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:797 |
| ChargesDetailResult.relations | 关联集合 | IReadOnlyList<ChargesRelationItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:798 |
| ChargesDetailResult.currentUserName | 当前用户姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:799 |
| ChargesDetailResult.currentAuthority | 当前权限代码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:800 |
| ChargesDetailResult.partSource | 部品来源 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:801 |
| ChargesDetailResult.partNotWrittenOffCount | 未库存消账数量 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:802 |
| ChargesDetailResult.canEdit | 是否可编辑 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:803 |
| ChargesDetailResult.canInvoice | 是否可申请发票 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:804 |
| ChargesDetailResult.canRelate | 是否可关联 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:805 |
| ChargesDetailResult.partsLoaded | 部品是否完整加载 | bool | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:806 |
| ChargesDetailResult.sectionErrors | 子区错误集合 | IReadOnlyList<ChargesSectionError> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:807 |
| ChargesDetailItem.personInChargeSales | 销售负责人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:818 |
| ChargesDetailItem.xiangmu | 收费项目 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:819 |
| ChargesDetailItem.xiangmuCode | 项目编码 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:820 |
| ChargesDetailItem.personInCharge | 责任人 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:821 |
| ChargesDetailItem.daokuan | 到款金额 | decimal? | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:822 |
| ChargesDetailItem.fpsum | 开票金额 | decimal? | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:823 |
| ChargesDetailItem.manHourFee | 工时费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:824 |
| ChargesDetailItem.travelFee | 差旅费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:825 |
| ChargesDetailItem.otherFee | 其它费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:826 |
| ChargesDetailItem.managerConfirm | 区域确认 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:827 |
| ChargesDetailItem.financeConfirm | 财务确认 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:828 |
| ChargesDetailItem.updateDetail | 变更内容 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:829 |
| ChargesDetailItem.feeStatus | 费用情况 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:830 |
| ChargesDetailItem.sWO | SWO | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:831 |
| ChargesDetailItem.contractType | 保修类型 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:832 |
| ChargesDetailItem.partsFee | 部品费 | decimal | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:833 |
| ChargesDetailItem.relationType | 关联类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:834 |
| ChargesDetailItem.relationID | 关联ID | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:835 |
| ChargesDetailItem.relationNo | 关联号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:836 |
| ChargesPartItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:841 |
| ChargesPartItem.partsName | 部品名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:842 |
| ChargesPartItem.partsNo | 部品型号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:843 |
| ChargesPartItem.partsSN | 部品管理号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:844 |
| ChargesPartItem.amount | 部品数量 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:845 |
| ChargesPartItem.price | 单价 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:846 |
| ChargesPartItem.source | 来源类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:847 |
| ChargesPartItem.notWrittenOffCount | 未库存消账数量 | int | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:848 |
| ChargesHistoryItem.fpsum | 开票金额 | decimal? | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:853 |
| ChargesHistoryItem.daokuan | 到款金额 | decimal? | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:854 |
| ChargesReceiptItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:859 |
| ChargesReceiptItem.refNo | RefNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:860 |
| ChargesReceiptItem.fpDanwei | 开票单位 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:861 |
| ChargesReceiptItem.fpNeirong | 开票内容 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:862 |
| ChargesReceiptItem.fpDate | 发票申请日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:863 |
| ChargesReceiptItem.fpWorker | 发票申请人 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:864 |
| ChargesReceiptItem.fpKaipiaoDate | 开票日期 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:865 |
| ChargesReceiptItem.fpNo | 发票号码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:866 |
| ChargesReceiptItem.fpMemo | 发票备注 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:867 |
| ChargesReceiptItem.summary | 明细名称 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:868 |
| ChargesReceiptItem.incomeAmount | 到款金额 | decimal | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:869 |
| ChargesAttachmentItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:874 |
| ChargesAttachmentItem.fileName | 文件名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:875 |
| ChargesAttachmentItem.location | 文件位置（隐藏） | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:876 |
| ChargesRelationItem.relationType | 关联类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:881 |
| ChargesRelationItem.relationID | 关联ID | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:882 |
| ChargesRelationItem.relationNo | 关联号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:883 |
| ChargesEditOptionsResult.workerOptions | 人员候选 | IReadOnlyList<string> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:888 |
| ChargesEditOptionsResult.relationCustomers | 关联客户候选 | IReadOnlyList<ChargesRelationCustomerItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:889 |
| ChargesEditOptionsResult.relationRefs | 关联号候选 | IReadOnlyList<ChargesRelationRefItem> | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:890 |
| ChargesRelationCustomerItem.customerId | 客户编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:895 |
| ChargesRelationCustomerItem.customerName | 用户名称 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:896 |
| ChargesRelationRefItem.id | 主键 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:901 |
| ChargesRelationRefItem.refNo | RefNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:902 |
| ChargesRelationRefItem.relationType | 关联类别 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:903 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| STATUS_OPTIONS | [{"value":"SF","label":"正常收费"},{"value":"DD","label":"费用待定"},{"value":"JS","label":"厂家结算"},{"value":"WS","label":"不收费"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:123 |
| RELATION_TYPE_OPTIONS | [{"value":"HT","label":"合同"},{"value":"SF","label":"收费单"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:130 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| statusOptions | [{"value":"SF","label":"正常收费"},{"value":"DD","label":"费用待定"},{"value":"JS","label":"厂家结算"},{"value":"WS","label":"不收费"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:665 |
| activeTab | detail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:683 |
| activeTabIndex | 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:684 |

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
| CanEdit | private static bool CanEdit(ChargesBrowseScope scope, string recorder)；{；return IsRecorder(scope, recorder)；\|\| HasAuthority(scope, "M")；\|\| HasAuthority(scope, "S")；\|\| HasAuthority(scope, "FD");；} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1297 |
| CanRelate | private static bool CanRelate(ChargesBrowseScope scope, string recorder)；{；return IsRecorder(scope, recorder)；\|\| HasAuthority(scope, "M")；\|\| HasAuthority(scope, "AS")；\|\| HasAuthority(scope, "FD");；} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1305 |
| HasAuthority | private static bool HasAuthority(ChargesBrowseScope scope, string authority)；{；return Normalize(scope.Authority).IndexOf(authority, StringComparison.OrdinalIgnoreCase) >= 0;；} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1319 |

- 追到的数据对象引用：WeChatUserInfo、HRPersonalInfoTable、ShoufeidanDetailView、ShouFeiDanTable、ShouFeiDanPartTable、PartsDeliver_DetailTable、ReceiptApplyBrowView、Contract_AttachFileTable、保修合同、PartsDeliver_DetailListView、ContractRalationTable、[ShouFeiDanPartTable]、CustomerTable；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 this.data.sheetVisible；拦截 Array.isArray(pages) && pages.length > 1；this.closeActiveSheet()；wx.navigateBack({"delta":1})；wx.redirectTo({ url: BROWSE_PAGE, fail: () => { wx.reLaunch({ url: HOME_PAGE }); } })；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1359 |
| [动态值] | retryDetailSections / bindtap | 查询/导航/切换/关闭 | wx:if={{loadError \|\| sectionErrors.length}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isLoading \|\| this.data.isSaving \|\| this.data.isRelationSaving；拦截 this.data.isEditing \|\| this.data.sheetVisible；title=请先保存或取消编辑并关闭弹层；this.loadPageData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:66；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:851 |
| [动态值] [动态值] | onTabTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{detail}}；wx:if={{pageAuthMounted}}；data-key={{item.key}} | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:71；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:873 |
| 编辑 | beginEdit / bindtap | 查询/导航/切换/关闭 | wx:if={{!isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isLoading \|\| this.data.isSaving；拦截 !this.data.partsLoaded；拦截 !this.data.canEdit；title=部品明细未加载完整，请重试；title=只有提交者本人、经理、文员及财务有权限；this.loadEditOptions({"silent":true}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:103；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:906 |
| 取消 | cancelEdit / bindtap | 查询/导航/切换/关闭 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:106；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:925 |
| 保存 | saveDetail / bindtap | 业务/危险动作 | wx:if={{isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isSaving \|\| this.data.isLoading \|\| !this.data.isEditing \|\| !this.data.canEdit；拦截 this.data.optionsLoading \|\| !this.data.editOptionsReady；拦截 ['manHourFee', 'travelFee', 'otherFee'].some(key => !validAmount(this.data.editForm[key]))；拦截 !result \|\| result.success === false；title=请等待人员选项加载完成；加载失败时请取消后重新编辑；title=费用必须是有效数字；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；requestQuickApplyApi(/api/FinanceManagement/SaveChargesDetail, this.buildSavePayload())；cache.invalidateTags(["charges-list"])；this.loadPageData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:109；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:936 |
| 开票 | openInvoice / bindtap | 查询/导航/切换/关闭 | wx:if={{!isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isLoading \|\| this.data.isSaving；拦截 !this.data.partsLoaded；拦截 !this.data.canInvoice；title=部品明细未加载完整，请重试；title=this.data.canEdit ? '收费单金额为0，不能开票，请修改金额后再申请发票' : '只有提交者本人、经理、文员及财务有权限'；wx.navigateTo({ url: INVOICE_PAGE + '?id=' + encodeURIComponent(this._id) }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:112；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1036 |
| 关联号码 | openRelationSheet / bindtap | 查询/导航/切换/关闭 | wx:if={{!isEditing}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isLoading \|\| this.data.isSaving \|\| this.data.isEditing；拦截 this.data.sectionErrorMessages.relations；拦截 !this.data.canRelate；title=关联号码未加载完整，请重试；title=只有提交者本人、经理、文员及财务有权限；this.loadEditOptions({ customerId, relationType: 'HT', updateCustomers: false, force: true }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:115；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1193 |
| 新增部品 | openPartSheet / bindtap | 查询/导航/切换/关闭 | wx:if={{isEditing && partSource === 'SFD'}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isEditing；拦截 this.data.partSource === 'WX' && !item | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:194；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1106 |
| [动态值] 点击打开附件 | openAttachment / bindtap | 查询/导航/切换/关闭 | wx:elif={{attachmentItems.length}}；wx:if={{activeTab === 'detail'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}；data-location={{item.location}}；data-name={{item.title}} | 拦截 !location；拦截 this._openingAttachment；title=附件暂无链接 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:294；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:890 |
| [动态值] [动态值] [动态值] [动态值] | onChargeHistoryTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{chargeHistory.length}}；wx:elif={{activeTab === 'chargeHistory'}}；wx:elif={{detail}}；wx:if={{pageAuthMounted}}；data-id={{item.id}}；data-refno={{item.rawRefNo}}；data-sapparatusid={{item.sApparatusId}} | 拦截 this.data.isLoading \|\| this.data.isSaving \|\| this.data.isEditing；title=请先保存或取消当前编辑；this.loadPageData({"resetTab":true}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:331；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:877 |
| [动态值] [动态值] 商品名称 规格型号 编号SN 数量 单价 金额 [动态值] 元 [动态值] / [动态值] 解除关联 关联类别 [动态值] 关键字 用户名称 [动态值] 关联选择 [动态值] 正在加载可关联号码… 删除 取消 确定  | closeActiveSheet / catchtap | 查询/导航/切换/关闭 | wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isRelationSaving | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:423；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1342 |
| 解除关联 | removeRelationDraft / bindtap | 业务/危险动作 | wx:if={{relationItemsDraft.length}}；wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !Number.isInteger(index) \|\| this.data.isRelationSaving；拦截 !result.confirm；title=解除关联；content=确实要解除该号码的关联吗？还需按下方保存键完成操作。 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:477；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1277 |
| searchRelationOptions | searchRelationOptions / bindconfirm | 查询/导航/切换/关闭 | wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}；data-field=relationDraft.keyword | 拦截 !keyword；this.loadEditOptions({ keyword, relationType: this.data.relationDraft.relationType, force: true }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:492；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1233 |
| 删除 | deletePartDraft / bindtap | 业务/危险动作 | wx:if={{activeSheet === 'part' && partEditingIndex >= 0 && partSource === 'SFD'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.partSource === 'WX' \|\| this.data.partEditingIndex < 0；拦截 !result.confirm；title=删除部品；content=确实要移出该明细吗？保存收费单后生效。；this.closeActiveSheet() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:518；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1177 |
| 确定 | savePartDraft / bindtap | 业务/危险动作 | wx:if={{activeSheet === 'part'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !validAmount(draft.qty) \|\| !validAmount(draft.price)；拦截 this.data.partSource !== 'WX' && !cleanValue(draft.name) && (!previous \|\| cleanValue(previous.name))；拦截 !Number.isInteger(toMoneyNumber(draft.qty))；title=数量和单价必须是有效数字；title=请填写部品名称；title=部品数量必须为整数；this.closeActiveSheet() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:524；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1141 |
| [动态值] | saveRelation / bindtap | 业务/危险动作 | wx:elif={{activeSheet === 'relation'}}；wx:if={{sheetVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isRelationSaving \|\| this.data.optionsLoading \|\| !this.data.canRelate；拦截 key(this.data.relationItemsDraft) === key(this.data.relations)；拦截 !confirmed \|\| this.data.isRelationSaving；拦截 !result \|\| result.success === false；title=关联号码没有改变；title=保存关联；content=确实要保存关联操作吗？；title=result.msg \|\| TEXTS.relationSaved；requestQuickApplyApi(/api/FinanceManagement/SaveChargesRelation, { sourceId: this._id, sourceNo: this._refNo, relations: this.data.relationItemsDraft.map(item => ({ relationType: item.type, relationID: item.relationId, relationNo: cleanValue(item.relationNo) })) })；cache.invalidateTags(["charges-list"])；this.closeActiveSheet()；this.loadPageData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:527；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1291 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:536；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.wxml:536；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/FinanceManagement/GetChargesDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:29 |
| /api/FinanceManagement/SaveChargesDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:30 |
| /api/FinanceManagement/SaveChargesRelation | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:31 |
| /api/FinanceManagement/GetChargesEditOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:32 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetChargesDetail | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:173 |
| GetChargesDetail | "not_found", "未查询到收费单详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:180 |
| GetChargesDetail | "query_failed", "加载收费单详情失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:186 |
| GetChargesEditOptions | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:193 |
| GetChargesEditOptions | "query_failed", "加载收费单编辑选项失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:204 |
| SaveChargesDetail | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:252 |
| SaveChargesDetail | "permission_denied", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:263 |
| SaveChargesDetail | "validation_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:267 |
| SaveChargesDetail | "save_failed", "保存收费单失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:272 |
| SaveChargesRelation | "session_invalid", "请求为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:279 |
| SaveChargesRelation | "permission_denied", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:290 |
| SaveChargesRelation | "validation_failed", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:294 |
| SaveChargesRelation | "save_failed", "保存关联号码失败", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:299 |
| ResolveScopeAsync | "session_invalid", "登录状态失效，sessionId 不能为空")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:856 |
| ResolveScopeAsync | sessionState.ResultType, sessionState.Message)), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:862 |
| ResolveScopeAsync | "user_not_found", "未查询到员工信息")), null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:868 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/FinanceManagementController.cs:981 |
| SaveDetailAsync | "部品明细未加载，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:614 |
| SaveDetailAsync | "未查到收费单详情" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:624 |
| SaveDetailAsync | "没有编辑收费单的权限" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:628 |
| SaveDetailAsync | "部品来源已改变，请刷新收费单" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:633 |
| SaveDetailAsync | "备注不能超过100个字符" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:638 |
| SaveDetailAsync | "请选择正确的费用情况" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:640 |
| SaveRelationsAsync | "请选择有效的关联号码" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:707 |
| SaveRelationsAsync | "缺少收费单ID" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:712 |
| SaveRelationsAsync | "未查到收费单详情" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:722 |
| SaveRelationsAsync | "没有关联号码权限" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:726 |
| SaveRelationsAsync | "关联类别只能为收费单或合同" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:737 |
| UpdateWxPartsAsync | "部品明细已改变，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1123 |
| ResolveRelationIdsAsync | "关联号码不存在或已改变，请重新选择" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.cs:1247 |
| RejectTestWrite | "测试数据不能提交保存" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:28 |
| ValidateDetailParts | "部品明细未加载，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:40 |
| ValidateDetailParts | "维修领用部品不能新增或删除，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:46 |
| ValidateDetailParts | "维修领用部品只能修改售价" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:53 |
| ValidateDetailParts | "请填写部品名称" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:62 |
| ValidateDetailParts | "部品数量必须为整数" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:64 |
| ValidateDetailParts | "部品名称、型号和管理编号不能超过50个字符" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:66 |
| ValidateDetailParts | "部品数量超出可保存范围" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:68 |
| BuildPartChangeSummary | "部品明细重复，请刷新后重试" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:93 |
| ValidateDetailWorkerAsync | "责任人姓名超过数据库允许长度" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:126 |
| ValidateDetailWorkerAsync | "请从人员列表选择责任人" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ChargesBrowseService.Detail.cs:129 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | id = this._id；refNo = this._refNo；sApparatusId = this._sApparatusId | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:822 |
| requestQuickApplyApi | sourceId = this._id；sourceNo = this._refNo；relations = this.data.relationItemsDraft.map(item => ({ relationType: item.type, relationID: item.relationId, relationNo: cleanValue(item.relationNo) })) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:1304 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - GetChargesDetail返回canEdit/canInvoice/canRelate、partSource/partNotWrittenOffCount/partsLoaded/sectionErrors；主信息成功子区失败必须分开。未加载部品不能当空数组保存。
  - SFD部品可增删，维修领用部品只能改售价、不能增删。费用更改清经理财务/STD确认，使新金额重审；售价数量用实际calcPartTotal不统一空0。
  - 关联HT合同与收费目标，保留RelationID/Type；发票申请ChargesReceiptApply?id=收费主ID&source=SF。附件按图片/Office/PDF或复制链接降级，错误应有反馈。
  - 费用确认不是财务核销，当前不提供PartsDeliver.verify_price金额核销。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | 旧详情、部品、履历、关系分支已对接。 |
| 平台差异/需确认替代方案 | 浏览器附件改小程序预览/链接，不擅自删字段。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 部品费 | Partsjine | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:144 |
| 差旅费 | AddTravel | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:155 |
| 工时费 | AddGS | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:166 |
| 其它费 | AddOther | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:177 |
| 收费项目 | xiangmu | input/text | 已定位当前字段：xiangmu、xiangmuCode、editForm.xiangmu \|\| texts.emptyValue、editForm.xiangmuCode \|\| texts.emptyValue；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:189 |
| 费用合计 | AddTatol | input/text | 平台拆分：该旧新增字段由/pages/FinanceManagement/ChargesAdd/ChargesAdd承接；不是收费Browse缺字段 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:197 |
| 大写(人民币) | Addhan | input/text | A1·已定位当前界面/动作：amounts.feeSumChinese / amountChinese；收费费用合计大写，只读派生。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:395,407；04 finance-charges-detail §1/3；[06a B036](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:208 |
| 厂家结算 | SFstatus | input/radio | 已映射：feeStatus：SF/DD/JS/WS；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:218 |
| 关联号码 | Relation | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:226 |
| 开票金额 | fpsum | input/text | 已定位当前字段：fpsum；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:234 |
| 到款金额 | daokuan | input/text | 已定位当前字段：daokuan；完整行为差异见7.1，不据同名证明SQL等价 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:245 |
| 责任人 | selectWorker | select | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:255 |
| SWO（厂家结算码） | SWO | input/text | 已映射：swo：厂家派单号；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:263 |
| 备注 | memo | textarea | A1·已定位当前界面/动作：detail.note / 编辑note；收费备注随有权费用保存提交，费用更改会清确认重审。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:395,407；04 finance-charges-detail §1/3；[06a B037](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:269 |
| 商品名称 | PartaddName | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:355 |
| 规格型号 | PartaddNo | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:361 |
| 编号SN | PartaddSN | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:367 |
| 价格（元） | PartaddPrice | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:373 |
| 数量 | PartaddQty | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:379 |
| 关&nbsp;&nbsp;键&nbsp;&nbsp;字: | RelationKeyWord | input/text | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:408 |
| 用户名称: | RelationUserSelect | select | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:415 |
| 关联类别: | RelationType | input/radio | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:424 |
| 关联选择: | RelationRefNo | select | 已映射：部品编辑/责任人/关系表单，具体parts及relation payload见5.3；维修来源不得增删 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:430 |
| 单价： | PartFee | input/text | 已映射：parts[].price：部品单价；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:1006 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| GetAuthority | /tools/Handler.ashx | 平台差异：由BusinessSessionService+HRPersonalInfoTable解析认证身份，页面withPageAuth准入，不沿用localStorage信任 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:510 |
| GetWorkerListwithGroup | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetChargesEditOptions.workerOptions；收费详情责任人或关联客户选项，保留keyword/customerId上下文，不增加另一套同义字段。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:32,1051–1076,1203–1236；04 finance-charges-detail §3；[06a B038](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:555 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/FinanceManagement/GetChargesDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:1358 |
| GetCustomerNameSelectList | /tools/Handler.ashx | A1·已定位当前界面/动作：/api/FinanceManagement/GetChargesEditOptions.relationCustomers；收费详情责任人或关联客户选项，保留keyword/customerId上下文，不增加另一套同义字段。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/FinanceManagement/ChargesDetail/ChargesDetail.js:32,1051–1076,1203–1236；04 finance-charges-detail §3；[06a B039](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:770 |
| SaveRelation | /tools/HandlerH.ashx | 已定位：/api/FinanceManagement/SaveChargesRelation；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:901 |
| GetSFDPartsList | /tools/HandlerH.ashx | 已定位：/api/FinanceManagement/GetChargesDetail / ReviewConfirmation/GetChargesAuditParts（按源页面）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/finance/ChargesDetail.html:950 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
