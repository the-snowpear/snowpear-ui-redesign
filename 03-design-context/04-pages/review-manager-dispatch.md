# /pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch

> 维修派工 · 业务设计上下文，2026-11-29。依据当前工作区（含未提交改动），不记录非Home视觉。本轮未连接DB、未调用业务API、未运行旧页、未启动服务。

## 1. 页面定位、使用者与核心信息

识别待维修派工的客户、型号、CCNo并决定处理结果及区域/工程师；一秒核心是客户、型号、受付时间。

- 角色以实际条件为准，没有频次遥测，不宣称动作高频。
- 动作资格M或TP；代码是权限子串判断，不把它扩写成正式角色字典。处理结果完整值：正常派工、延迟派工、收购设备、部品销售(不派工)、订购部品(暂不派工)、保修赠送(不派工)、不派工。需要RefNo的分支先生成号码，延迟/不派工不当作正式任务。
- 标准工时standardWorkHours、专家建议工时onlineWorkHours仅从detailInfo对应值经formatFieldValue派生展示；WXML:186/190的input均disabled且无bindinput，不能因input形态称可编辑。仅经理建议工时formData.AdviceWorkHours在WXML:194绑定onAdviceHoursInput可改（JS:1315–1316、1617–1619）。
- formData.DispatchResult、DispatchDate、DispatchArea、DispatchWorker、DispatchWorker_login、AdviceWorkHours、DispatchRemarks、xmCode、RefNo是本页输入/隐藏上下文。buildSavePayload还带CCNo、SApparatusID、Area、BU、OriRefNo、ModelSeries、RepairSource。变更结果清RefNo；变更区域清工程师姓名/login并重取人员；ValidateWorkerOpenDispatch检查未关闭单数，提交前再验。
- validateBeforeSubmit实际要求结果、需要时的RefNo、派工日期、有效建议工时、项目代码、区域、工程师姓名/login；不要假定延迟分支无需其他字段。保存中防重，SaveManagerDispatch服务端写锁再核状态。
- 详情Tab派工/履历/费用/邻近；费用行可跳ChargesDetail?id=其主ID。成功关闭弹层并loadList，无栈返回Home。

### 证据入口

| 节点 | 准确路径 |
| --- | --- |
| WXML | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:1 |
| JS/共用定义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1 |
| Controller | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationAuditService.WriteLock.cs:1 |
| Service/SQL | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ReviewConfirmation/ReviewConfirmationSqlHelper.cs:1 |
| 真实旧源 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:1 |

## 2. 入口、出口、参数与返回刷新

- 首页精确route入口：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js:104–113、598、636–643。完整发票还从客户/公司/安装设备详情进入；报销从Home/DispatchDetail按业务RefNo进入。
- onLoad读取：无显式业务query，详情由选中卡片上下文打开（D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:837）。

| 方法 | 目标route/query或返回层数 | 证据 |
| --- | --- | --- |
| wx.navigateTo | `${VISIT_PLAN_DETAIL_PAGE}?${query}` | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1428 |
| wx.navigateTo | `${REPORT_DETAIL_PAGE}?mode=view&refNo=${encodeURIComponent(item.refNo)}` | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1435 |
| wx.navigateTo | `${CHARGES_DETAIL_PAGE}?id=${encodeURIComponent(item.id)}` | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1445 |
| wx.navigateTo | `${MAINTAIN_DETAIL_PAGE}?refNo=${encodeURIComponent(item.refNo)}` | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1455 |
| wx.navigateBack | delta=1 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1813 |
| wx.reLaunch | /pages/Home/Home | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1816 |

成功刷新/失败留页按第5节事件实际回执列出。不存在业务保存API的查询页不添加写按钮。

## 3. 全量字段、表单、接口补充

### 3.1 页面启用字段

优先级核心=客户/业务号/金额/当前状态，表单/履历=详情，其余次要。空值按实际--/—/0/隐藏，不能把未知金额统一为0。maxlength是前端输入上限，不替代真实列容量。

| 中文名/标签 | 准确键/兼容别名 | 类型/格式/单位 | 优先级 | 展示/编辑 | 候选/长度/空值/条件 | 证据 |
| --- | --- | --- | --- | --- | --- | --- |
| 邻近 | near | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:56 |
| 维修 | repair | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:59 |
| 点检 | maintenance | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:60 |
| 安装 | install | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:61 |
| 巡访 | visit | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:62 |
| 其它 | other | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:63 |
| 用户 | CustomerName | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:156 |
| CCNo | CCNo | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:157 |
| 设备型号 | ApparatusModel | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:158 |
| 受付人 | 受付人 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:206 |
| 受付时间 | 受付时间1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:201 |
| 联系人姓名 | 联系人姓名 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:161 |
| 联系人职务 | 联系人职务 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:225 |
| 联系人电话 | 联系人电话 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:226 |
| 区域 | Area | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:164 |
| BU | BU | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:165 |
| 机型系列 | ModelSeries | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:166 |
| Region | Region | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:167 |
| City | City | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:168 |
| 营业担当 | PersonInChargeSales | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:169 |
| SWO | SWO | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:170 |
| 派单日期 | 派单日期1 | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:230 |
| 保修类型 | 保修类型 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:172 |
| faultdate | faultdate | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:173 |
| 故障级别 | 故障级别 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:205 |
| 故障大类 | 故障大类 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:208 |
| 故障小类 | 故障小类 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:209 |
| 处理结果 | 处理结果 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:213 |
| 受付专家 | 受付专家 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:178 |
| faultproperties | faultproperties | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:179 |
| 案件性质 | 案件性质 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:217 |
| 标准工时 | 标准工时 | 工时显示文本，空值按原formatFieldValue | 次要或详情 | 只读派生展示 | 从详情标准工时/在线专家建议标准工时格式化；input disabled且无bindinput，不参与经理建议工时输入 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:181 |
| 在线专家建议标准工时 | 在线专家建议标准工时 | 工时显示文本，空值按原formatFieldValue | 次要或详情 | 只读派生展示 | 从详情标准工时/在线专家建议标准工时格式化；input disabled且无bindinput，不参与经理建议工时输入 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:182 |
| 报修工程师 | 报修工程师 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:183 |
| OriRefNo | OriRefNo | 文本 | 核心 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:184 |
| 故障描述 | faultdescribe | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:210 |
| 专家建议 | expertadvice | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:211 |
| 备注 | remarks | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:189 |
| 维修类型 | 保修类型 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:193 |
| 业务员 | PersonInChargeSales | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:194 |
| 省份 | Region | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:197 |
| 城市 | City | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:198 |
| 故障日期 | faultdate | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:202 |
| 在线专家 | 受付专家 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:214 |
| 故障性质 | faultproperties | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:218 |
| 报修来源 | 报修工程师 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:221 |
| 联系人 | 联系人姓名 | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:222 |
| Philips SWO | SWO | 文本 | 详情/编辑 | 字段/表单定义 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:229 |
| 维修状态 | ServiceType / serviceType | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:651 |
| 提交 | JdeImportPerson / JDEImportPerson / JdeImportDate / JDEImportDate | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:654 |
| 确认 | ConfirmDate / 确认日期 / FinanceConfirmDate / Finance_confirm_date | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:656 |
| 确认 | ConfirmDate / 确认日期 | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:659 |
| 用户 | CustomerName / customerName | 接口原值经页面格式化 | 核心 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:688 |
| 设备 | ApparatusModel / apparatusModel | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:689 |
| 计划 | ReceiveDate1 / ReceiveDate / TimeSpan / timeSpan | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:690 |
| 派工 | 派工工程师 / DispatchWorker / 派工时间1 / DispatchTime | 接口原值经页面格式化 | 次要或详情 | 只读映射 | 空值按formatFieldValue/原绑定；长文保留原语义 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:691 |
| 总条数 | totalCount | 接口值/派生值 | 核心 | 只读 | wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:35 |
| 用户名称 | item.customerName | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:64 |
| 受付号 | item.ccNo | 接口值/派生值 | 核心 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:79 |
| 设备型号 | item.apparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:71 |
| 受付时间 | item.acceptTime | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:75 |
| 弹层业务标题 | popupCaseTitle \|\| texts.popupTitle | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:109 |
| 弹层客户名 | popupCustomerName | 接口值/派生值 | 核心 | 只读 | wx:if={{popupCustomerName}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:111 |
| 弹层设备型号 | popupApparatusModel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{popupApparatusModel}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:112 |
| 最近费用信息 | lastChargesText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{lastChargesText}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:113 |
| 按动态字段定义取值 | detailTabBadges[item.key] | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.key !== 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:143 |
| 处理结果 | resultIndex | picker | 详情/编辑 | 输入/选择 | 候选={{resultOptions}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:168 |
| 处理结果 | formData.DispatchResult \|\| texts.resultLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:170 |
| 业务号 | formData.RefNo \|\| texts.emptyValue | 接口值/派生值 | 核心 | 只读 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:178 |
| 标准工时 | standardWorkHours | 工时显示文本，空值按原formatFieldValue | 次要或详情 | 只读派生展示 | disabled={{true}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；从详情标准工时/在线专家建议标准工时格式化；input disabled且无bindinput，不参与经理建议工时输入 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:186 |
| 专家建议工时 | onlineWorkHours | 工时显示文本，空值按原formatFieldValue | 次要或详情 | 只读派生展示 | disabled={{true}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；从详情标准工时/在线专家建议标准工时格式化；input disabled且无bindinput，不参与经理建议工时输入 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:190 |
| 经理建议工时 | formData.AdviceWorkHours | input | 详情/编辑 | 输入/选择 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:194 |
| 派工日期 | formData.DispatchDate | picker/date | 详情/编辑 | 输入/选择 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:201 |
| 派工日期 | formData.DispatchDate \|\| texts.dispatchDateLabel | 日期/时间字符串，YYYY-MM-DD或YYYY-MM-DD HH:mm:ss；空保留 | 次要或详情 | 只读 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:203 |
| 动态字段 | financeProjectIndex | picker | 详情/编辑 | 输入/选择 | 候选={{financeProjectOptions}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:213 |
| 已选财务项目名称 | selectedFinanceProjectLabel \|\| texts.xmCodePlaceholder | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:215 |
| 区域 | departmentIndex | picker | 详情/编辑 | 输入/选择 | 候选={{departmentOptions}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:226 |
| 派工区域 | formData.DispatchArea \|\| texts.departmentLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:228 |
| 工程师 | workerIndex | picker | 详情/编辑 | 输入/选择 | 候选={{workerOptions}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:235 |
| 派工工程师 | formData.DispatchWorker \|\| texts.workerLabel | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:237 |
| 工程师派工校验提示 | workerNotice | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{workerNotice}}；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:241 |
| 派工备注 | formData.DispatchRemarks | textarea | 详情/编辑 | 输入/选择 | 最长300；wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:247 |
| 辅助信息 | item.metaText | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{item.metaText}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:334 |
| 字段文案 | row.label | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:338 |
| 字段值 | row.value | 接口值/派生值 | 次要或详情 | 只读 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}} | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:339 |

### 3.2 DTO全部属性及页面未直接展示项

camelCase为通常JSON键，JsonPropertyName优先；decimal?允许NULL，string空串不等同SQL NULL。兼容意见别名不画多个输入；隐藏ID、步骤、版本保留提交。

| 类型.键 | 中文含义 | 后端类型 | 用途 | 页面引用状态 | 证据 |
| --- | --- | --- | --- | --- | --- |
| ManagerDispatchSessionRequest.sessionId | 会话（不采真实值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:8 |
| ManagerDispatchListRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:13 |
| ManagerDispatchListRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:14 |
| ManagerDispatchDetailRequest.cCNo | CCNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:19 |
| ManagerDispatchDetailRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:20 |
| CreateManagerDispatchRefNoRequest.dispatchResult | 处理结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:25 |
| CreateManagerDispatchRefNoRequest.bU | BU | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:26 |
| CreateManagerDispatchRefNoRequest.oriRefNo | OriRefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:27 |
| CreateManagerDispatchRefNoRequest.repairSource | 受付来源 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:28 |
| CreateManagerDispatchRefNoRequest.modelType | 机型系列 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:29 |
| GetWorkersByAreaRequest.area | 区域 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:34 |
| ValidateWorkerDispatchRequest.login | 登录标识（不采值） | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:52 |
| ManagerDispatchRelatedRequest.dispatchTypes | 派工类型筛选 | List<string>? | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:57 |
| ManagerDispatchRelatedRequest.pageNo | 页码 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:58 |
| ManagerDispatchRelatedRequest.pageSize | 每页条数 | int | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:59 |
| ManagerDispatchRelatedRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:60 |
| ManagerDispatchRelatedRequest.region | Region | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:61 |
| SaveManagerDispatchRequest.refNo | 业务号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:66 |
| SaveManagerDispatchRequest.cCNo | CCNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:67 |
| SaveManagerDispatchRequest.sApparatusID | 安装设备编号 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:68 |
| SaveManagerDispatchRequest.area | 区域 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:69 |
| SaveManagerDispatchRequest.bU | BU | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:70 |
| SaveManagerDispatchRequest.oriRefNo | OriRefNo | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:71 |
| SaveManagerDispatchRequest.modelSeries | 机型系列 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:72 |
| SaveManagerDispatchRequest.repairSource | 受付来源 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:73 |
| SaveManagerDispatchRequest.xmCode | 财务项目编码 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:74 |
| SaveManagerDispatchRequest.dispatchResult | 处理结果 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:75 |
| SaveManagerDispatchRequest.dispatchDate | 派工日期 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:76 |
| SaveManagerDispatchRequest.adviceWorkHours | 建议工时 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:77 |
| SaveManagerDispatchRequest.dispatchWorker | 派工 | string | 请求/隐藏上下文 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:78 |
| SaveManagerDispatchRequest.dispatchRemarks | 派工备注 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:79 |
| SaveManagerDispatchRequest.dispatchWorker_login | 派工工程师登录标识 | string | 请求/隐藏上下文 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:80 |
| ManagerDispatchListItem.cCNo | CCNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:85 |
| ManagerDispatchListItem.customerName | 用户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:86 |
| ManagerDispatchListItem.apparatusModel | 设备型号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:87 |
| ManagerDispatchListItem.sApparatusID | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:89 |
| ManagerDispatchDetailItem.cCNo | CCNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:94 |
| ManagerDispatchDetailItem.sApparatusID | 安装设备编号 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:95 |
| ManagerDispatchDetailItem.area | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:96 |
| ManagerDispatchDetailItem.bU | BU | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:97 |
| ManagerDispatchDetailItem.oriRefNo | OriRefNo | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:98 |
| ManagerDispatchDetailItem.modelSeries | 机型系列 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:99 |
| ManagerDispatchDetailItem.customerName | 用户 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:100 |
| ManagerDispatchDetailItem.apparatusModel | 设备型号 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:101 |
| ManagerDispatchDetailItem.faultdescribe | 故障描述 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:106 |
| ManagerDispatchDetailItem.expertadvice | 专家建议 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:107 |
| ManagerDispatchDetailItem.remarks | 备注 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:108 |
| ManagerDispatchDetailItem.repairSource | 受付来源 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:109 |
| ManagerDispatchDetailItem.region | Region | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:114 |
| ManagerDispatchDetailItem.city | City | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:115 |
| ManagerDispatchDetailItem.personInChargeSales | 营业担当 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:116 |
| ManagerDispatchDetailItem.personInChargeSales_login | 销售负责人登录标识 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:117 |
| ManagerDispatchDetailItem.sWO | SWO | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:118 |
| ManagerDispatchDetailItem.faultdate | faultdate | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:120 |
| ManagerDispatchDetailItem.faultproperties | faultproperties | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:126 |
| ManagerDispatchDetailItem.xmCode | 财务项目编码 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:129 |
| DepartmentOptionItem.area | 区域 | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:134 |
| DepartmentOptionItem.department | 部门 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:135 |
| DepartmentOptionItem.bU | BU | string | 响应 | 本页绑定/映射引用 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:136 |
| WorkerOptionItem.login1 | 人员登录标识 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:141 |
| WorkerOptionItem.name | 人员姓名 | string | 响应 | 接口提供，静态绑定未直接确认；不能自动增加展示 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:144 |

### 3.3 Tab、候选与字段配置

这是仓库静态候选，不是本轮真实数据库distinct；动态API选项只认对应来源。

| 定义 | 完整候选/配置 | 证据 |
| --- | --- | --- |
| DETAIL_TABS | [{"key":"dispatch","label":"派工"},{"key":"history","label":"履历"},{"key":"charges","label":"费用"},{"key":"near","label":"邻近"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:52 |
| RESULT_OPTIONS | ["请选择","正常派工","延迟派工","收购设备","部品销售(不派工)","订购部品(暂不派工)","保修赠送(不派工)","不派工"] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:65 |
| DETAIL_FIELDS | [{"label":"用户","key":"CustomerName"},{"label":"CCNo","key":"CCNo"},{"label":"设备型号","key":"ApparatusModel"},{"label":"受付人","key":"受付人"},{"label":"受付时间","key":"受付时间1"},{"label":"联系人姓名","key":"联系人姓名"},{"label":"联系人职务","key":"联系人职务"},{"label":"联系人电话","key":"联系人电话"},{"label":"区域","key":"Area"},{"label":"BU","key":"BU"},{"label":"机型系列","key":"ModelSeries"},{"label":"Region","key":"Region"},{"label":"City","key":"City"},{"label":"营业担当","key":"PersonInChargeSales"},{"label":"SWO","key":"SWO"},{"label":"派单日期","key":"派单日期1"},{"label":"保修类型","key":"保修类型"},{"label":"faultdate","key":"faultdate"},{"label":"故障级别","key":"故障级别"},{"label":"故障大类","key":"故障大类"},{"label":"故障小类","key":"故障小类"},{"label":"处理结果","key":"处理结果"},{"label":"受付专家","key":"受付专家"},{"label":"faultproperties","key":"faultproperties"},{"label":"案件性质","key":"案件性质"},{"label":"标准工时","key":"标准工时"},{"label":"在线专家建议标准工时","key":"在线专家建议标准工时"},{"label":"报修工程师","key":"报修工程师"},{"label":"OriRefNo","key":"OriRefNo"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:155 |
| LONG_TEXT_FIELDS | [{"label":"故障描述","key":"faultdescribe"},{"label":"专家建议","key":"expertadvice"},{"label":"备注","key":"remarks"}] | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:186 |

## 4. 搜索筛选、默认、排序分页

- 实际Filters/Request全部键已在3.2列出，静态候选在3.3；未出现的筛选不补造。createPagination按reload/more分错、retry原请求、generation丢迟到响应，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js:8–147。
- 审批history-pagination每key独立快照、默认50条、关闭/换单/卸载销毁；业务ID可重复不去重，渲染key用连续行号，见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/history-pagination.js:7–88。

### 4.1 进页实际默认值

| 状态/筛选键 | 初始值（JS原表达式） | 证据 |
| --- | --- | --- |
| formData | buildInitialFormData() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:834 |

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
| BuildManagerDispatchListWhereSql | clauses.Add($"[{dispatchAreaColumn}] IS NULL");；clauses.Add($"LTRIM(RTRIM(CAST(ISNULL([{resultColumn}], N'') AS NVARCHAR(100)))) IN (N'提交区域处理', N'800派工', N'购买部品', N'用户要求点检')");；clauses.Add($"ISDATE(CONVERT(NVARCHAR(50), [{dateColumn}], 120)) = 1 AND CONVERT(DATETIME, CONVERT(NVARCHAR(50), [{dateColumn}], 120)) > @DashboardScopeStartDate");；return clauses.Count == 0；? string.Empty；: "WHERE " + string.Join(Environment.NewLine + "  AND ", clauses); | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:2206 |
| BuildManagerDispatchScopeParameters | parameters.Add("DashboardScopeStartDate", DashboardScopeStartDate);；parameters.Add("Offset", (pageNo - 1) * pageSize);；parameters.Add("PageSize", pageSize);；return parameters; | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:2232 |

- 追到的数据对象引用：SearchOnlineSupportView、HRPersonalInfoTable、DispatchDetailAllView、DispatchChargesView、保修合同点检StatusView、WeChatUserInfo、CallCenter_OnlineSupportDetailView、CallCenterReceiptlistView、Receipt_ProjectTable、[serviceTypeView]、[INFORMATION_SCHEMA]、[STD_Table]、[OnlineSupport_ServiceTable]、OnlineSupport_区域派工履历、[ServiceTable]、[SendMessageTable]；均为源码依赖，未声称本轮已查实存在。

## 5. 所有按钮、手势、弹层选项、校验与回执

### 5.1 启用WXML事件

不计注释死入口；输入选择事件在3.1列出。本表保留每个实际handler/data参数/条件；核心写入与危险动作需确认，查询关闭不赋写语义。

| 入口文案 | handler/事件 | 性质 | 显隐/禁用/隐藏参数 | 校验/确认原文/API/成功刷新/失败 | 证据 |
| --- | --- | --- | --- | --- | --- |
| retryPageAuth | retryPageAuth / bind:retry | 查询/导航/切换/关闭 | 正文挂载后； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:8；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1 |
| goBack | goBack / bindtap | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 拦截 Array.isArray(pages) && pages.length > 1；wx.navigateBack({"delta":1})；wx.reLaunch({"url":"/pages/Home/Home"}) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:18；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1810 |
| [动态值] [动态值] 设备 [动态值] 受付时间 [动态值] CCNo [动态值] | onCardTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{listData.length}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !canUseManagerDispatch()；拦截 !activeCard；title=你没有派工的权限！；this.loadDetail(activeCard) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:59；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1231 |
| [动态值] | retryList / bindtap | 查询/导航/切换/关闭 | wx:if={{hasListError}}；wx:elif={{hasLoaded}}；wx:if={{pageAuthMounted}}； | 拦截 this._disposed \|\| this.data.isLoading \|\| this.data.isLoadingMore；this.getListPagination().retry() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:93；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1127 |
| [动态值] 请确认案件信息后完成派工 [动态值] [动态值] [动态值] [动态值] [动态值] [动态值] [动态值] 详情加载中… 派工表单 处理结果 [动态值] 派工单号 [动态值] 标准工时 专家建议工时 经理建议工时 派工日期 [ | closePopup / catchtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this.data.isPopupVisible \|\| this._popupCloseTimer | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:101；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1708 |
| [动态值] 请确认案件信息后完成派工 [动态值] [动态值] [动态值] | handlePopupTouchMove / catchtouchmove | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !this._popupDragging；拦截 !touch \|\| (!startX && !startY)；拦截 Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:103；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1746 |
| [动态值] 请确认案件信息后完成派工 [动态值] [动态值] [动态值] | handlePopupTouchEnd / catchtouchend | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:103；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1802 |
| [动态值] 请确认案件信息后完成派工 [动态值] [动态值] [动态值] | handlePopupTouchCancel / catchtouchcancel | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:103；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1806 |
| handlePopupTouchStart | handlePopupTouchStart / catchtouchstart | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 !touch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:104；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1733 |
| [动态值] [动态值] | onDetailTabTap / bindtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-tab={{item.key}} | 拦截 !nextTab \|\| nextTab === this.data.detailTab；拦截 nextIndex < 0 | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:127；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1379 |
| 派工表单 处理结果 [动态值] 派工单号 [动态值] 标准工时 专家建议工时 经理建议工时 派工日期 [动态值] 财务项目 查看说明 [动态值] [动态值] 区域 [动态值] 工程师 [动态值] [动态值] 派工备注 报修信息 [动态值]  | onPopupScrollToLower / bindscrolltolower | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | historyPaging.loadMoreHistory(this, this.data.detailTab) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:158；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1377 |
| 查看说明 | showFinanceProjectHelp / catchtap | 查询/导航/切换/关闭 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | title=财务项目说明；content=FINANCE_PROJECT_HELP_TEXT | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:211；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1608 |
| [动态值] | toggleDispatchTypeFilter / bindtap | 查询/导航/切换/关闭 | wx:elif={{detailTab === 'history'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-key={{item.key}} | this.loadDispatchHistory() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:273；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1405 |
| [动态值] [动态值] [动态值] [动态值] | onHistoryItemTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{detailTab === 'history'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !item；拦截 item.typeKey === 'visit'；拦截 !item.refNo；wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?${query}` })；wx.navigateTo({ url: `${REPORT_DETAIL_PAGE}?mode=view&refNo=${encodeURIComponent(item.refNo)}` }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:279；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1417 |
| retryHistory | retryHistory / bindretry | 查询/导航/切换/关闭 | wx:elif={{detailTab === 'history'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-key=history | historyPaging.retryHistory(this, event) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:296；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1376 |
| [动态值] [动态值] [动态值] [动态值] | onChargeItemTap / bindtap | 查询/导航/切换/关闭 | wx:elif={{detailTab === 'charges'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !item \|\| !item.id；wx.navigateTo({ url: `${CHARGES_DETAIL_PAGE}?id=${encodeURIComponent(item.id)}` }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:305；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1438 |
| retryHistory | retryHistory / bindretry | 查询/导航/切换/关闭 | wx:elif={{detailTab === 'charges'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-key=charges | historyPaging.retryHistory(this, event) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:322；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1376 |
| [动态值] [动态值] [动态值] [动态值] | onNearItemTap / bindtap | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-index={{index}} | 拦截 !item \|\| !item.refNo；wx.navigateTo({ url: `${MAINTAIN_DETAIL_PAGE}?refNo=${encodeURIComponent(item.refNo)}` }) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:331；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1448 |
| retryHistory | retryHistory / bindretry | 查询/导航/切换/关闭 | wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}；data-key=near | historyPaging.retryHistory(this, event) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:348；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1376 |
| [动态值] | submitDispatch / bindtap | 业务/危险动作 | wx:if={{detailTab === 'dispatch'}}；wx:if={{isPopupVisible}}；wx:if={{pageAuthMounted}}； | 拦截 this.data.isSubmitting；拦截 validationMessage；拦截 !confirmed；拦截 !workerOk；拦截 !result；title=validationMessage；title=确认保存；content=确实要保存吗？；title=result.msg \|\| TEXTS.saveSuccess；title=(error && error.message) \|\| TEXTS.saveFailed；this.requestApi(/api/ReviewConfirmation/SaveManagerDispatch, payload)；this.closePopup()；this.loadList() | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:360；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1657 |
| onOverlayBackBeforeLeave | onOverlayBackBeforeLeave / bind:beforeleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:369；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1 |
| onOverlayBackAfterLeave | onOverlayBackAfterLeave / bind:afterleave | 查询/导航/切换/关闭 | wx:if={{pageAuthMounted}}； | 处理本地状态，未见直接业务写API | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.wxml:369；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1 |

### 5.2 API与服务拒绝条件

请求共用requestQuickApplyApi捕获session/cache上下文；失效账号迟到响应丢弃，上传wx.uploadFile另传formData。

| 准确路径 | 调用证据 |
| --- | --- |
| /api/ReviewConfirmation/GetManagerDispatchList | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:40 |
| /api/ReviewConfirmation/GetManagerDispatchDetail | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:41 |
| /api/ReviewConfirmation/GetManagerDispatchHistory | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:42 |
| /api/ReviewConfirmation/GetManagerDispatchChargesHistory | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:43 |
| /api/ReviewConfirmation/GetManagerDispatchNearMaintains | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:44 |
| /api/ReviewConfirmation/CreateDispatchRefNo | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:45 |
| /api/ReviewConfirmation/GetDepartments | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:46 |
| /api/ReviewConfirmation/GetWorkersByArea | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:47 |
| /api/ReviewConfirmation/ValidateWorkerOpenDispatch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:48 |
| /api/ReviewConfirmation/GetReviewFinanceProjectOptions | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:49 |
| /api/ReviewConfirmation/SaveManagerDispatch | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:50 |

| 服务函数 | 错误/拒绝消息（实际分支） | 证据 |
| --- | --- | --- |
| GetManagerDispatchList | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:50 |
| GetManagerDispatchList | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:58 |
| GetManagerDispatchList | "query_failed", "加载维修派工列表失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:90 |
| GetManagerDispatchDetail | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:99 |
| GetManagerDispatchDetail | "ccno_invalid", "CCNo 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:105 |
| GetManagerDispatchDetail | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:113 |
| GetManagerDispatchDetail | "forbidden", "你没有派工的权限") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:118 |
| GetManagerDispatchDetail | "not_found", "未查询到派工详情") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:140 |
| GetManagerDispatchDetail | "query_failed", "加载派工详情失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:151 |
| CreateDispatchRefNo | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:160 |
| CreateDispatchRefNo | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:168 |
| CreateDispatchRefNo | "forbidden", "你没有派工的权限") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:173 |
| CreateDispatchRefNo | "query_failed", "生成派工单号失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:210 |
| GetDepartments | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:219 |
| GetDepartments | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:227 |
| GetDepartments | "query_failed", "加载部门列表失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:261 |
| GetWorkersByArea | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:270 |
| GetWorkersByArea | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:284 |
| GetWorkersByArea | "forbidden", "你没有派工的权限") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:289 |
| GetWorkersByArea | "query_failed", "加载工程师列表失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:331 |
| ValidateWorkerOpenDispatch | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:410 |
| ValidateWorkerOpenDispatch | "worker_invalid", "工程师登录名不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:416 |
| ValidateWorkerOpenDispatch | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:424 |
| ValidateWorkerOpenDispatch | "forbidden", "你没有派工的权限") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:429 |
| ValidateWorkerOpenDispatch | "query_failed", "校验工程师派工状态失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:449 |
| SaveManagerDispatch | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:610 |
| SaveManagerDispatch | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:618 |
| SaveManagerDispatch | "forbidden", "你没有派工的权限") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:623 |
| SaveManagerDispatch | "validation_failed", validationMessage) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:630 |
| SaveManagerDispatch | "not_found", "未查询到可保存的派工案件") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:639 |
| SaveManagerDispatch | "validation_failed", "未匹配到项目代码，暂不能提交") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:649 |
| SaveManagerDispatch | "validation_failed", $"该工程师当前仍有 {openDispatchCount} 单未关闭派工，暂不能继续派工") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:655 |
| SaveManagerDispatch | "validation_failed", "派工单号已存在，请重新生成后再提交") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:663 |
| SaveManagerDispatch | "schema_mismatch", ex.Message) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:691 |
| SaveManagerDispatch | "save_failed", "提交派工失败，请稍后重试", ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:702 |
| GetReviewFinanceProjectOptions | contextResult.resultType, contextResult.msg | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:1597 |
| InsertDispatchHistoryAsync | $"{HistoryTableName} 缺少旧系统履历核心列：{string.Join(", ", missingColumns)}" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:2640 |
| ExecuteApiAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3316 |
| ExecuteManagerDispatchRelatedAsync | "session_invalid", "登录状态失效，sessionId 不能为空") | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3330 |
| ExecuteManagerDispatchRelatedAsync | contextResult.resultType, contextResult.msg) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3338 |
| ExecuteManagerDispatchRelatedAsync | "query_failed", failureMessage, ex) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3353 |
| ValidateReviewRequest | "session_invalid", "登录状态失效，sessionId 不能为空" | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3360 |
| BuildError | string resultType, string message, Exception? ex = null | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/ReviewConfirmationController.cs:3398 |

### 5.3 隐藏载荷、查询快照与准确提交键

这些是业务键，不是额外可编辑字段。payload中的账号/当前审核人由服务端重验，不接受以UI选择冒充身份。

| 构造位置 | 逐键赋值/来源 | 证据 |
| --- | --- | --- |
| requestQuickApplyApi | pageNo = pageNo；pageSize = pageSize | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1135 |
| this.requestApi | CCNo = normalizeString(card.ccNo)；SApparatusID = normalizeString(card.apparatusId) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1277 |
| query | SApparatusID = normalizeString(detail.SApparatusID)；Region = normalizeString(detail.Region) | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1356 |
| this.requestApi | Area = normalizedArea | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1475 |
| this.requestApi | DispatchResult = normalizedDispatchResult；BU = detailFields.bu；OriRefNo = detailFields.oriRefNo；RepairSource = detailFields.repairSource；ModelType = detailFields.modelSeries | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1518 |
| this.requestApi | login = login | D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1570 |

## 6. 加载、空值、登录权限、精度和状态边界

- withPageAuth身份确认前不执行业务生命周期；同账号复查冻结交互，换号完整重建；旧请求不写新身份，auth-state提供重试，参见D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/utils/page-auth.js:7–179。服务端session仍为准，隐藏按钮不等于鉴权。
- 身份checking/unauthenticated/error与业务loading/empty/error分开，session_invalid不显示成空记录；列表reload/更多失败原条件重试。实际saving/confirming/序号保护见5.1，没有防重guard不宣称已保证幂等。
- 字符容量、金额NULL/0、小数/元/天/张、日期上下界与附件限制按本页特别规则及服务拒绝表，不据行业编造报修校准结单流程。
- 本页特殊业务边界：
  - 动作资格M或TP；代码是权限子串判断，不把它扩写成正式角色字典。处理结果完整值：正常派工、延迟派工、收购设备、部品销售(不派工)、订购部品(暂不派工)、保修赠送(不派工)、不派工。需要RefNo的分支先生成号码，延迟/不派工不当作正式任务。
  - validateBeforeSubmit实际要求结果、需要时的RefNo、派工日期、有效建议工时、项目代码、区域、工程师姓名/login；不要假定延迟分支无需其他字段。保存中防重，SaveManagerDispatch服务端写锁再核状态。

### 样例可信度

- 本轮真实脱敏业务行：未采；数据库由字典组唯一尝试且认证前连接拒绝，本组不重复。历史golden-master聚合/生产目录是带日期证据，不是可展示的真实人员/金额样例。
- 仓库TestMode：BusinessTestMode:Enabled；TEST/test-card-debug只读测试标识；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.cs:10–173及强类型分部。首屏真实查询后注入，选项/统计/写不注入；写TEST拒绝。
- 结构一致合成必须明确标合成，不得称真实字典/角色/历史业务值；不输出个人身份或凭据。

## 7. Web逐项对照、差异与未决

### 7.1 已核实对照

| 状态 | 具体差异/约束 |
| --- | --- |
| 已还原 | 旧处理结果/生成单号/工程师校验/正式保存分别有API，不是通用同意拒绝。 |
| 无法确认 | 当前库枚举分布、真实角色代表与消息实际送达未查；仅有写通知队列事实。 |

### 7.2 原页业务控件对照

仅采业务标签/键/类型，不记录旧视觉。已按类型、旧实体及完整source逐项核对；A1当前界面/动作、A2仅响应/隐藏、A3独立入口、B1程序包装、C1缺同等入口、C2旧接线/持久化边界、C3平台替代、C4明确暂停、D1旧有效值链未证。逐项业务语义及源证已写入下表，[06a](../06a-legacy-field-action-map.md)保留冻结输入编号；不因同名或查询集合存在承诺旧写能力。

| 旧中文名 | 旧键 | 类型 | 当前定位与还原状态 | 证据 |
| --- | --- | --- | --- | --- |
| 处理结果 | DispatchResult | select | 已映射：formData.DispatchResult：七种处理结果；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:145 |
| 经理建议工时 | AdviceWorkHours | input/text | 已映射：formData.AdviceWorkHours：建议工时；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:173 |
| 派工日期 | DispatchDate | input/text | 已映射：formData.DispatchDate：派工日期；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:179 |
| 财务项目选择 | XMselect | select | 已映射：financeProjectOptions / xmCode：财务项目；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:203 |
| 区域 | DispatchArea | select | 已映射：formData.DispatchArea：区域；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:213 |
| 工程师 | DispatchWorker | select | 已映射：formData.DispatchWorker及DispatchWorker_login：姓名/login；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:221 |
| 备注 | DispatchRemarks | textarea | 已映射：formData.DispatchRemarks：备注；显示及校验按第3–6节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:229 |
| 派工履历类别勾选 | DispatchTypeCheckbox1 | input/checkbox | 已映射：dispatchTypes履历类别多选，完整候选见当前配置；仅影响子履历 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:380 |
| 派工履历类别勾选 | DispatchTypeCheckbox2 | input/checkbox | 已映射：dispatchTypes履历类别多选，完整候选见当前配置；仅影响子履历 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:383 |
| 派工履历类别勾选 | DispatchTypeCheckbox3 | input/checkbox | 已映射：dispatchTypes履历类别多选，完整候选见当前配置；仅影响子履历 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:386 |
| 派工履历类别勾选 | DispatchTypeCheckbox4 | input/checkbox | 已映射：dispatchTypes履历类别多选，完整候选见当前配置；仅影响子履历 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:389 |
| 派工履历类别勾选 | DispatchTypeCheckbox5 | input/checkbox | 已映射：dispatchTypes履历类别多选，完整候选见当前配置；仅影响子履历 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:392 |
| 故障大类: | gzdl | input/text | A3·由独立入口承接：履历行 → ReportDetail(mode=view,refNo).reportDetail.faultType；历史报告的故障大类usabstract，不是本次在线受理同名分类。旧弹窗改独立报告详情，当前不在派工详情编辑。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:1077–1096；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1417–1435；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/BlackboardPending/ReportDetail/ReportDetail.js:110–139；04 dispatch-report:23–25；[06a B001](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:435 |
| 故障小类: | gzxl | input/text | A3·由独立入口承接：履历行 → ReportDetail(mode=view,refNo).reportDetail.faultSubType；历史报告的故障小类detail，不是本次在线受理同名分类。旧弹窗改独立报告详情，当前不在派工详情编辑。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:1077–1096；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1417–1435；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/BlackboardPending/ReportDetail/ReportDetail.js:110–139；04 dispatch-report:23–25；[06a B002](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:441 |
| 设备状态: | ModelStatus | select | A3·由独立入口承接：履历行 → ReportDetail(mode=view,refNo).reportDetail.modelStatus；历史报告的设备状态D/A/B/C，不是本次在线受理同名分类。旧弹窗改独立报告详情，当前不在派工详情编辑。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:1077–1096；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:1417–1435；D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/Home/BlackboardPending/ReportDetail/ReportDetail.js:110–139；04 dispatch-report:23–25；[06a B003](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:447 |

### 7.3 原页请求动作对照

GetQueryResult/execstrSQL的条件在旧页面，不能只看handler名字。PC页必须读D:/Project/webdatabase/tools版本；仓库移动页读待移植/tools。两根同名文件12个内容不同，不互换填补旧缺动作。

| 旧动作 | 实际请求handler | 当前定位/状态 | 证据 |
| --- | --- | --- | --- |
| Getfp_xiangmu | /tools/HandlerF.ashx | 已定位：/api/ReviewConfirmation/GetReviewFinanceProjectOptions（财务项目）；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:551 |
| GetBUDispatchList | /tools/HandlerU.ashx | A1·已定位当前界面/动作：/api/ReviewConfirmation/GetManagerDispatchList；维修待派清单，不再收客户端SQL片段；范围和错误边界按当前正文，不以改名证明旧新查询逐值相同。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:40–42,1417–1435；04 review-manager-dispatch §5.2；[06a B004](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:595 |
| GetOnlineSupportDetail | /tools/HandlerU.ashx | A1·已定位当前界面/动作：/api/ReviewConfirmation/GetManagerDispatchDetail；以CCNo取维修受理/派工详情，不是RefNo历史报告；范围和错误边界按当前正文，不以改名证明旧新查询逐值相同。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:40–42,1417–1435；04 review-manager-dispatch §5.2；[06a B005](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:651 |
| CreateRefNoforDispatchResult | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/CreateDispatchRefNo；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:731 |
| GetDepartment | /tools/Handler.ashx | 已定位：/api/ReviewConfirmation/GetDepartments；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:752 |
| GetworkerforArea | /tools/Handler.ashx | 已定位：/api/ReviewConfirmation/GetWorkersByArea；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:775 |
| GetQueryResult | /tools/HandlerU.ashx | 平台差异：旧前端拼SQL改本页固定查询API：/api/ReviewConfirmation/GetManagerDispatchList、/api/ReviewConfirmation/GetManagerDispatchDetail；字段/匹配/默认/排序见3–4节 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:1280 |
| ServiceDispatchSave | /tools/HandlerU.ashx | 已定位：/api/ReviewConfirmation/SaveManagerDispatch；权限/状态/保留限制按本页1–6节，不承诺全量SQL逐字相同 | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:861 |
| GetDispatchList | /tools/HandlerU.ashx | A1·已定位当前界面/动作：/api/ReviewConfirmation/GetManagerDispatchHistory；所选设备派工履历，非巡访可打开RefNo独立报告；范围和错误边界按当前正文，不以改名证明旧新查询逐值相同。；补充源证：D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch.js:40–42,1417–1435；04 review-manager-dispatch §5.2；[06a B006](../06a-legacy-field-action-map.md) | D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/audit/BUManagerDispatch.html:909 |

### 7.4 未决与数据门禁

- 实库元数据/视图/字典distinct/真实角色组合/非空关联及文件部署本轮未验；源码与TestMode不替代。旧报告只作索引，D:/Project/Senparc.Weixin.Sample.WxOpen/docs/README.md:28–35与D:/Project/Senparc.Weixin.Sample.WxOpen/docs/archive/README.md:3–7明确版本边界；用户保留差异以D:/Project/Senparc.Weixin.Sample.WxOpen/docs/待确认/迁移保留差异与待确认记录.md:11起定位，再对当前源码。
- 库存消账≠财务核销；Contract Verify=1复核≠核销。本组25route无UpdateStockForFinanceOff/UpdateStockForFinanceComfire；旧PartsDeliverDetail.financeOffAddSumbit/GetPartsUsedList/verify_price未由本组承接。DOA外部请求动作缺定义只能列旧运行链无法确认，非直接判迁移错误。
- DB只读按需，先TQ/版本/兼容、明确字段和TOP(20)、不导身份凭据；DML/DDL/迁移先说明SQL/影响/恢复并获用户确认，部署授权不含改库。见D:/Project/Senparc.Weixin.Sample.WxOpen/docs/server-operations.md:12–22；本组未连接/未改隧道。
