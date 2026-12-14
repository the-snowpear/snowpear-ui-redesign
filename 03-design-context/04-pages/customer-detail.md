# /pages/Other/UserDetail/UserDetail

## 1. 页面定位与用户目标

现有医院/用户档案的查看、资料维护与同客户业务记录入口；无id时是新增档案。读取 `customer-page('user')` + `customer-detail.wxml`，后端 `/api/LegacyCustomer/*`，主表CustomerTable。旧完整源 `D:/Project/webdatabase/TQ/CustomerDetail.html`，新增表单原在CustomerBrowse.html；一级模块PC“用户管理”。不是员工个人资料。所有正式/试用员工可查，无区域/部门/本人SQL范围；按钮细权限不等于整页范围。

证据 `Services/LegacyCustomer/LegacyCustomerService.cs:22-95`、最新 `LegacyCustomerService.Read.cs`、`LegacyCustomerService.Write.cs`；不是旧审查结论。

## 2. 入口与出口

- `/pages/Other/UserDetail/UserDetail?id={8位CustomerID}`；onLoad对id最多3层URL解码。无id新增；不接section/query切Tab，初始basic。
- 列表和新增入口见 [用户查询](customer-browse.md)；转供应商成功 `redirectTo /pages/Other/CompanyDetail/CompanyDetail?id={原id}`，不是新客户号。
- 安装设备→`/pages/Other/DeviceDetail/DeviceDetail?id={SApparatusID}`；“新增安装设备”→同route `?customerId={id}`，无id。
- 派工→`/pages/Home/DispatchDetail/DispatchDetail?refNo=`；收费→`/pages/FinanceManagement/ChargesDetail/ChargesDetail?id=`；合同→`/pages/FinanceManagement/ContractDetail/ContractDetail?id=`；发票→`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail?id=`；部品库存→`/pages/PartManagement/PartStockBrowse/PartStockBrowse?nameId={NameID}`，不能拿交付明细ID替代库存编号。关联动作详细协议在 [客户关联业务卡片](customer-relations.md)。
- 本详情没有onShow刷新钩子：从上述子详情返回不会自动重载当前栏目，需要下拉；列表父页的返回刷新是另一机制。无选择器事件返回。返回按钮事件有navigateBack→Home兜底，原生返回由页面壳处理；打开抽屉优先关抽屉。

## 3. 信息模块与字段全量表

P0识别/核心，P1业务主信息，P2补充。除标只读，其余在对应可编辑栏目直接输入；新增/编辑字段集相同，TQCode按权限变只读；全部文字为API字符串，空串经服务端FieldValue映射NULL，值首尾trim。

### 基本资料（27字段）

|业务名/API键（同数据库列）|类型/最大字符/单位|优先级|展示、编辑、必填、候选|
|---|---|---|---|
|用户名称 CustomerName|text500|P0|必填；全库CustomerTable精确同名检查|
|简称 CustomerAbbName|text40|P1|必填；旧提示“不超过8个字”当前上限40|
|英文名称 ECustomerName|text150|P2|可空|
|区域 Area|text10|P1|可编辑；地理选择后回填，不锁定本人区域|
|省份 Region|地理选择20|P1|三联选择器；新增须选区县，编辑可保留历史|
|城市 City|地理选择100|P1|随省份加载|
|区县 District|地理选择100|P1|随城市加载|
|地址 StreetApt|text200|P1|可空|
|英文地址 StreetApt_Eng|text150|P2|可空|
|邮政编码 PostCode|text10|P2|字符串保留0|
|用户分类 VIPLevel|select200|P1|Luminary 医院、国家级重点医院、区域级重点医院、一般用户|
|电话 Telephone|text100|P1|不是拨号按钮，无电话格式校验|
|传真 Fax|text100|P2|可空|
|建院日期 建院日期|date，yyyy-MM-dd|P2|可选可清空|
|员工数量 员工数量|integer|P2|非负int；无单位推断|
|经度 Longitude|number；度|P1|必填；double有限值，无坐标区间/区县偏差校验|
|纬度 Latitude|number；度|P1|必填；double有限值，无坐标区间/区县偏差校验|
|院长姓名 院长名称|text40|P1|可空|
|院长电话 院长电话|text50|P1|可空|
|主任姓名 主任名称|text40|P1|可空|
|主任电话 主任电话|text50|P1|可空|
|设备科长 设备科长名称|text40|P1|可空|
|设备科长电话 设备科长电话|text50|P1|可空|
|军队医院 军队医院|bool|P1|switch；True/False，新增False|
|天勤编码 TQCode|text10|P1|FD或源码指定例外login可改，其余只读；无生成入口|
|是否首营 FirstSale|Y/N|P1|switch；新增Y|
|备注 Remarks|textarea4000|P2|保留多行；UI原文本，非列表清洗版|

隐藏提交键 `DistrictId`：仅新建从ok_geo区县value取得6位数字，不直接展示；客户编号由“区县ID+两位流水”后端生成（最多99）。`id/section/kind/values/original`是保存请求，original为首次读取快照用于并发比较。

### 医院特征（9字段）

|业务名/API键|类型/上限/单位|优先级|展示编辑必填/枚举|
|---|---|---|---|
|医院等级 医院级别|select10|P1|可空；未定级/三甲/三乙/三级/二甲/二乙/二级/一甲/一级|
|医院属性 医院属性|select100|P1|可空；公立/民营|
|床位数 床位数量|非负int|P1|可空；张的业务含义在CRM页明确，本页未附单位|
|年收入 年收入|非负int|P1|本页无单位；不能自行换算元|
|门诊量 TotalCilnic|非负int|P1|本页无周期/单位，原拼写Cilnic保留|
|影像年收入 TotalImages|非负int|P1|本页无单位|
|医院特色 tese|textarea150|P2|可空，多行|
|医院规划 guihua|textarea150|P2|可空，多行|
|其它信息 detail|textarea200|P2|可空，多行|

### 税务资料（6字段）

|业务名/API键|类型/上限|优先级|校验/空值|
|---|---|---|---|
|单位名称 Tax_Name|text100|P1|与税号至少一项；保存去全部空白|
|纳税人识别号 Tax_registration|text50|P1|与单位名称至少一项；去全部空白|
|开票地址 Receipt_add|text200|P1|保存去全部空白|
|开票电话 Receipt_phone|text20|P1|可空|
|开户行 Bank_deposit|text100|P1|可空|
|银行账户 Bank_account|text30|P1|字符串不转数值|

### 只读栏目与接口未显示字段

资质文件、安装设备、派工履历、部品履历、收费履历、发票履历、合同履历、历史名称、操作履历的每个卡片字段、来源和动作已在 [客户关联业务卡片](customer-relations.md)逐项展开；这些属于本route的Tab，不是独立route。

标题为CustomerName，顶部id/栏目名、FirstSaleStatus（空显示“未审核”）、类型“用户档案”。服务端 `values`来自SELECT *，会带 `AccountIF/ID/Recoder/RecordDate` 和CustomerTable其它原列；页面仅按上述fields渲染，未声明列不伪造完整清单。FirstSaleStatus只读。capabilities四键控制转换、审核、删除文件、生成编码，user生成恒false。数据库SELECT*实际额外列未查DB，需确认不能用字段表冒充schema全量。

## 4. 筛选搜索排序与Tab

- 12个Tab按序：basic基本资料、feature医院特征、tax税务资料、attachments资质文件、devices安装设备、dispatch派工履历、parts部品履历、charges收费履历、receipts发票履历、contracts合同履历、names历史名称、logs操作履历。
- 新建仅basic可使用，点其它Tab Toast“请先保存基本资料”。保存中禁止切Tab；有未保存可编辑字段切Tab确认“尚有未保存的修改，确认切换栏目？”。
- 地理抽屉：省ok_geo deep=0按name；城市/区县pid按id；选区县后调用GetOptions group=area：内蒙古Region按City匹配AreaIndexTable.City，其他省匹配Region，取最后一条AreaName。`geo`候选带坐标但当前未写入Longitude/Latitude；“重新选择”回省级。
- 派工5项多选初始全选：维修repair（TQA/TQC/TQP/TQU/TQX）、点检maintenance（TQD）、安装install（TQI）、巡访visit（TQV）、其它other（TQR）；多选OR；全不选不加类型条件。
- 部品销售sell（消账类型含售）、返回return（含原返/良返）、DOA doa（含DOA）；本页初始全部不选=不加条件。无其它搜索；分页20，max50，各Tab固定排序见关联卡片文档。
- 费用/发票/合同footer只对已加载行求和、两位小数；不等于全库总额。

## 5. 交互操作清单

|操作|触发条件/确认/接口|反馈、副作用|
|---|---|---|
|核心：加载/重试/下拉|GetDetail(kind=user,id,section)|显示字段及能力；列表Tab再GetCards；保留当前section|
|核心：输入及保存当前资料|可编辑字段required非空且不为select/请选择；确认“确认保存当前资料？”；SaveDetail含values+original|服务端长度/枚举/日期/数字/同名/并发检查；成功“资料已保存”及重新读取；同值“内容没有变化！”；cache.invalidateTags customer-directory|
|省市县选择|openGeo/chooseGeo，见第4节|末级回填Region/City/District/DistrictId/Area；不自动清空经纬度|
|危险：转为供应商|Authority含M或S才显示；确认“确认转换为供应商、代理商？”；ConvertCustomer|AccountIF=Y；记录BasicUpdateTable；redirect到CompanyDetail原ID|
|首营审核|basic且id存在始终显示；FirstSale=Y时disabled|user仅Toast“旧用户首营审核入口未接通，请联系管理员”；后端AuditFirstSale同样拒绝user，不能记成可审核|
|核心：关联详情/关联派工/库存/发票|按卡route/actions|完整参数在customer-relations.md；财务/库存动作只记录出入口，不代写其页面|
|新增安装设备|devices Tab/id存在|导航DeviceDetail?customerId；无回传自动刷新|
|上传资质文件|attachments Tab；抽屉字段：文件类别、有效开始、有效结束，files勾选|默认类别营业执照，日期空；类别营业执照/医疗机构执业许可证/辐射安全许可证/其它|
|暂存上传|file-upload-picker；逐个UploadAttachment multipart sessionId,id,originalName,file|行状态“上传中/上传完成/上传失败，请重选”；失败行不可选；最多30MB|
|核心：保存附件|须至少1已上传token且勾选；确认“确认保存选中的资质文件？”；SaveAttachments(name,dateFrom,dateTo,tokens,createdDate='')|服务端日期格式、from<=to、类别、token归属；BasicAttachFileTable Type=Customer；保存后关闭并reload|
|危险：删除资质附件|capabilities.canDeleteFile=Authority含AM或GM；确认“确认删除该资质附件？”；DeleteAttachment(attachmentId)|仅删当前客户Type=Customer关联，日志；不删物理文件|
|打开附件|GetAttachmentLocation(attachmentId)，下载中Loading|jpg/jpeg/png/gif/webp预览；pdf/doc/docx/xls/xlsx/ppt/pptx openDocument带菜单；其它有shareFileMessage则转发，否则不支持提示；下载/打开失败可重试|
|取消/返回|抽屉保存/上传期间拒绝关闭；其它时候关抽屉|未保存草稿直接丢弃；仅切Tab有脏检查，离页无统一脏确认|

用户页不显示company产品候选/合作评价抽屉，即使共享JS存在这些函数也不是此kind已开放功能。资料保存事务写CustomerTable与BasicUpdateTable；更名还更新CustomerNameHistoryTable。税务至少一项规则错误文案“发票单位名称和纳税人识别号不能为空！”实际逻辑不是两项均必填。

## 6. 状态与边界场景

首次加载骨架；加载失败显示“加载失败+error+重试”；列表空态分“正在加载…/加载失败/暂无记录”，more失败可重试。ID须8位英数；不存在、已转换类别、员工不合格、换号/卸载回包均有拒绝或丢弃。保存前确认锁 `_confirming`，保存锁saving，上传锁uploading；页/抽屉版本防确认后切换实体串写。后台modified快照不符拒绝“资料已被其他人修改，请刷新后重试”；记录同名拒绝。区县流水>99拒绝；TEST只读。

日期精确yyyy-MM-dd；整数使用无符号int解析；数字只有限数，无经纬度[-180,180]/[-90,90]限制。普通选项不在白名单会拒绝（仅company注册的原历史未知候选有特殊豁免）。表单未填写选项有时UI显示首候选但values仍空，应区分显示index与提交值。资质上传日期现可全空，见Web差异。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|定位/需确认|
|---|---|---|
|已还原|基础资料、医院特征、税务6项、历史名称、安装设备及派工/部品/费用/发票/合同/日志均有Tab；详列字段不以名称推断|PC CustomerDetail:911-1075、1692-1860、2241-3660；新Fields/Sections/Query|
|已还原|转换Authority M/S、资质删除AM/GM、TQCode FD及指定login编辑；user首营旧按钮未接通不是成功审核|旧:960、1660-1689、2020-2050；当前CanConvert/CanDeleteFile/CanChangeCode、auditFirstSale|
|未还原|旧地理选区县会检查坐标偏差，并在经纬度失焦做±1度验证；当前没有偏差规则|旧:1313-1414；新chooseGeo:208-216、FieldValue:12-24；需用户决策是否恢复|
|部分还原|旧用户附件类别非“其它”必须有效开始/结束；当前日期均可空，仅有from<=to|旧:2177-2203；新LegacyCustomerFiles.SaveFilesAsync:56-68；许可证可被保存无有效期|
|部分还原/旧实现缺陷|旧用户TQCode失焦执行count查询并在data.tatol!=0时警告、回退旧值；当前没有失焦检查，后端只校验编码修改权限和长度、名称同名不等于编码唯一性|旧CustomerDetail:268,1112-1137；外部HandlerU.ashx:4995-5005中tatol是结果行数而非COUNT值，正常COUNT查询1行会误警告，不能当有效唯一性规则；新customer-page.js onFieldInput/saveDetail、Write.cs:64-67无替代编码去重。数据库唯一约束/触发器未核；若要有效唯一性需产品明确，不能机械恢复旧误报|
|新增|保存original并发冲突检测、区县编号锁/99上限、防伪造kind、受控文件票据|后端当前源码事实，不自行裁定合理性|
|新增|客户部品履历按NameID进入库存；收费/部品关联派工、完整发票详情入口已接入|最新Read.cs:43-51；不得沿用旧审查称“库存未连通”|
|平台差异|旧弹窗/新窗口和可排序表格→独立页/Tab/上拉，导出/打印等若旧表配置存在当前无替代|旧各bootstrapTable配置；具体缺项以customer-relations.md为准；是否保留需用户决定|
|无法确认|视图内派生状态、实际列容量/财务单位及私有IIS身份限制|未查DB；特别年收入/门诊量本页无单位，不推定样本|
