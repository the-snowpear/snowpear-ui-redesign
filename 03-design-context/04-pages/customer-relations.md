# 客户/公司详情关联业务卡片（非独立route）

适用route：`/pages/Other/UserDetail/UserDetail` 与 `/pages/Other/CompanyDetail/CompanyDetail` 的只读Tab。本文是两页第3/4/5/7节的包内完整展开，不替代其它组的财务/库存/派工详情采集。

证据：当前 `Services/LegacyCustomer/LegacyCustomerService.Read.cs:12-54`（最新用户改动已包含NameID库存动作）；前端 `pages/Other/customer-page.js:154-196`、`customer-detail.wxml:27-40`。旧Web客户 `D:/Project/webdatabase/TQ/CustomerDetail.html:1934-3659`、公司 `CompanyDetail.html:2211-3910`，旧数据请求实际为外部 `/tools/HandlerBasic.ashx`、`Handler.ashx`、`HandlerU.ashx`。

## 所有卡片公共字段与协议

每张卡的`id`为本集合标识，`title`为业务标题，`fields[]`元素是`{label,value}`而非原始API键；下表用“原列→中文标签”明确映射；`route`决定整卡可点，`actions[]`为独立按钮，`fileId`仅附件用。卡字段全部只读、非必填；值由LegacyCustomer.Text转字符串/日期yyyy-MM-dd，NULL/DBNull为空串、UI显示—。P0=标识和标题，P1=主要业务，P2=记录/补充。长文保留全字段返回，但个别SQL清洗详列；不能将界面占位—写回数据库。

各Tab20条/页（后端1..50），count同where，已提交多选与页码快照独立。下拉重新GetDetail后reload当前列表，reachBottom追加；失败空态/重试与公共分页一致。用户有devices，公司有products/evaluations；除此9个共享集合两种kind都有。每次真实读先校验CustomerTable存在，但CardsAsync不校验AccountIF是否仍与kind相符，详情GetDetail则校验。

## 资质文件 attachments

- 主键`id/fileId=ID`，P0标题FileName（CRLF→逗号）。表BasicAttachFileTable，where `TID=@CustomerId AND Type='Customer'`；排序UploadTime ASC,ID ASC。
- 全量7字段：`Name→文件类别`string P1；`FileType→格式`string P2；`CreatDate→创建日期`date P2；`FileDateFrom→有效开始`date P1；`FileDateTo→有效结束`date P1；`UploadTime→上传时间`date经Text仅yyyy-MM-dd P2；`Uploader→上传者`string P2。
- SQL还取Location但不通过fields直接显示；通过GetAttachmentLocation按附件ID与客户归属查真实下载地址。打开附件、危险删除、上传抽屉/日期校验及权限已在各route第5节完整说明。
- Web对照：已还原类别/有效期/创建/上传人和附件名；旧GetUploadFileSearch也把UploadTime按style23转日期，当前Text转日期与旧展示一致（已还原）；平台差异浏览器window.open→微信下载预览/转发。旧客户非“其它”必填双日期、旧公司含“许可证”必双日期，当前缺失该必填，不能写为已还原。

## 历史名称 names

- 表CustomerNameHistoryTable，where CustomerID=@Id，排序id DESC；P0 id；标题CustomerNameOld（历史名称，可逗号拼接多个名称）。
- 全量3字段：`备注→说明`string长文P1；`RecordDate→日期`date P2；`Recoder→记录人`string P2。无route/actions，点击无动作。
- 旧页GetHistorySearch只查CustomerNameOld、备注；当前新增记录ID/日期/人展示。更名写入会追加历史名称及说明，当前不复制旧handler把相同名称重复拼两次的副作用；需核对预期，不改历史。

## 操作履历 logs

- 表BasicUpdateTable，where `TID LIKE '%'+@CustomerId+'%' AND Type='Customer'`，不是精确TID；排序ID DESC。P0 id、标题action。
- 全量4字段：`UpdateItems→操作入口`string P2；`UpdateDetail→变更明细`string长文P1；`UpdateDate→日期`SQL varchar19 yyyy-MM-dd HH:mm:ss P2；`UpdateRecoder→记录人`string P2。
- UpdateDetail沿旧SQL清洗：删除LF/CR/tab/空格，反斜杠转_；无路由。旧表可排序/页码跳转，当前固定分页属平台差异。

## 安装设备 devices（仅用户）

- 表SapparatusQry，where `SApparatusID LIKE @CustomerId+'%'`；排序SApparatusID ASC；P0 id=SApparatusID、title=ApparatusModel。
- 全量11字段：`SApparatusID→设备编号`string P0；`BU→BU`string P1；`SeriesNo→序列号`string P1；`Producer→生产商`string P1；`天勤区域→授权`string P1；`PersonInCharge→责任工程师`string P1；`PersonInChargeSales→业务员`string P1；`PersonInChargeSales08→关联人员`string P1；`ToDate→安装日期`date P1（实际是安装结束，不是FromDate）；`InstallationCompleteDate→验收日期`date P1；`StatusInUse→设备状态`string P1。
- 核心整卡→`/pages/Other/DeviceDetail/DeviceDetail?id={SApparatusID}`。新增安装设备另进同页`?customerId=`。无设备型号维护独立route。
- Web对照已还原旧GetCustomerModelList字段和安装医院关联；当前新增稳定排序及分页；该卡“授权”不是actor负责区域。

## 派工履历 dispatch

- 表DispatchAllBrowseView，where `AppID LIKE @CustomerId+'%'`；DispatchDate DESC,RefNo DESC；id/title=RefNo。
- 全量13字段：`Modele→型号`string P1；`AppID→设备编号`string P0；`DispatchDate→派工日期`date P1；`ServiceType→服务类型`string P1；`Description→故障描述`长文P1；`RequesterBy→工程师`string P1；`结果→结果`string P1；`出发→出发`string P1；`到达→到达`string P1；`TIME→工时`数字转string P1（源码未明确小时单位，不擅加）；`CloseDate→关闭日期`date P1；`DsipatchStatus→状态`string P1（旧拼写保留）；`Producer→厂家`string P2。
- Description删除LF/CR/tab/空格/双引号、反斜杠转_；这与编辑原文不同。
- 核心整卡→`/pages/Home/DispatchDetail/DispatchDetail?refNo=`。5种多选规则已在客户/公司第4节；初始全选，全不选不附加类型条件。
- Web已还原RefNo前缀分类、派工/工时/出发到达及状态；旧GetSearchListServer表格分页/可排序列→当前20条固定排序属平台差异。

## 部品履历/借用 parts

- 表PartsDeliver_DetailView，where SApparatusID LIKE @CustomerId+'%'；发货日期 DESC,ID DESC；id=ID、title=PartsName。
- 全量14字段：`发货号码→发货号码`string P0；`RefNo→派工编号`string P1；`Engineer1→工程师`string P1；`PartsNo→部品编号`string P1；`NameID→库存编号`string P0；`Qty→数量`数值string P1（未给单位）；`消账类型→消账类型`string P1；`发货日期→发货日期`date P1；`客户签收时间→签收日期`date P1；`使用状态确认日期→使用确认`date P1；`分站返回_接收日期→返回接收`date P1；`消账日期→消账日期`date P1；`ApparatusModel→型号`string P1；`SApparatusID→设备编号`string P0。
- 无整卡route；独立动作：NameID非空显示“库存详情”→`/pages/PartManagement/PartStockBrowse/PartStockBrowse?nameId={NameID}`；RefNo非空且不含大小写敏感“SFD”显示“关联派工”→`/pages/Home/DispatchDetail/DispatchDetail?refNo=`。接口id是交付明细ID，不是NameID。
- 销售/返回/DOA多选按消账类型LIKE，初始全不选=全部。Web已还原按NameID开的库存链接与RefNo派工，不沿用旧审查“链接缺失”；库存页操作不在本组。

## 收费履历 charges

- 表ShoufeidanDetailView，where SApparatusID LIKE @CustomerId+'%'；recoder_date DESC,ID DESC；id=ID、title=RefNo。
- 全量12字段：`recoder→提交人`string P1；`ApparatusModel→设备型号`string P1；`SApparatusID→设备编号`string P0；`recoder_date→提交日期`date P1；`Finance_confirm_date→财务确认`date P1；`Manager_confirm_date→经理确认`date P1；`FeeSUM→费用`decimal(18,2) 元P1；`fpsum→开票`decimal(18,2) 元P1；`daokuan→到款`decimal(18,2) 元P1；`Manager_advice→费用状态`string P1；`Note→备注`长文P2；`Producer→厂家`string P2。
- Note删除CR/LF/tab/空格并反斜杠转_；全卡→`/pages/FinanceManagement/ChargesDetail/ChargesDetail?id={ID}`。附RefNo非空且不含SFD的“关联派工”动作。footer“费用/开票/到款”按当前加载行Number相加.toFixed(2)，不是本客户全部金额。
- Web已还原费用/开票/到款及确认状态；详情跳转由原窗口替为小程序route；旧footer按当前页→当前已加载行，合计范围明确不同。

## 发票履历 receipts

- 表ReceiptApplyBrowView，where SApparatusID LIKE @CustomerId+'%'；fp_date DESC,ID DESC；id=ID、title=fp_no（清洗后）。
- 全量13字段：`RefNo→关联号码`string P0；`ApparatusModel→设备型号`string P1；`SApparatusID→设备编号`string P0；`fp_danwei→开票单位`string P1；`fp_neirong→开票内容`长文P1；`fp_date→申请日期`date P1；`fp_worker→申请人`string P1；`fp_kaipiao_date→开票日期`date P1；`fp_source→来源`string P1；`fp_source_ID→来源编号`string P0；`SUMMARY→开票金额`decimal(18,2) 元P1；`IncomeAmount→到款金额`decimal(18,2) 元P1；`fp_memo→备注`长文P2。
- fp_no/fp_memo删除CR/LF/tab/空格并反斜杠转_。无整卡route；“发票资料”→`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail?id={ID}`；`fp_source=='HT'`另显示“关联合同”→ContractDetail?id={fp_source_ID}。旧摘要抽屉函数openReceiptInfo仍存在，但当前actions实际走完整发票详情；不能记为双入口都可触发。
- footer已加载“开票金额/到款金额”；Web平台差异与收费相同。当前完整发票详情源是PC FinanceReceiptDetail，由财务组采集。

## 合同履历 contracts

- 表保修合同ListView，where `(CustomerID=@Id OR EndCustomerID=@Id)`；SignDate DESC,ID DESC；id=ID、title=ContractID。
- 全量13字段：`Class→类别`string P1；`Type→类型`string P1；`Status→状态`string P1；`ApparatusModel→设备型号`string P1；`PersonInChargeSales→业务员`string P1；`SignDate→签订日期`date P1；`BeginDate→开始日期`date P1；`EndDate→结束日期`date P1；`ContractAmount→合同金额`decimal(18,2) 元P1；`daokuan→到款金额`decimal(18,2) 元P1；`fpsum→开票金额`decimal(18,2) 元P1；`Maintenance→维护内容`长文P1；`Memo→备注`长文P2。
- Maintenance/Memo CRLF变逗号、反斜杠变/；整卡→`/pages/FinanceManagement/ContractDetail/ContractDetail?id={ID}`；footer已加载合同金额/到款金额/开票金额。Web已还原签约客户或最终用户两种关联，不只是设备前缀。

## 供应产品 products（仅公司）

- 表CompanyProductsView，where CustomerID=@Id，PMID ASC,id ASC；id为关联行id，title=ProductName。
- 全量11字段：`PMID→产品编号`string P0；`ProductModel→型号`string P1；`Category→类别`string P1；`Classify→分类`string P1；`Sort→小类`string P1；`Description→说明`长文P1；`Producer→厂家`string P1；`Remark→供应备注`string P1；`Remarks→产品备注`string P2；`Recoder→记录人`string P2；`RecodDate→日期`date P2。
- 核心整卡→`/pages/Other/ProductBrowse/ProductBrowse?id={PMID}`直接开详情抽屉，关联行id不是PMID。添加产品表单/候选来源/联动在 [公司详情第5节](company-detail.md)。旧CPDetail/CPDelete仅alert“完善中”；当前产品查看是新增连通，不存在可删除供应关联操作。

## 合作评价 evaluations（仅公司）

- 表CustomerEvaluateTable，where CustomerID=@Id；ID DESC；id=ID、title=Recoder。
- 全量4字段：`Credit→信誉评分`整数string P1；`Tec→技术评分`整数string P1；`Remarks→评价备注`string P1；`RecodeDate→日期`date P2。无route/actions。
- SQL未取Price，当前列表不展示价格评分；WXML固定提示“原评价价格字段尚未兼容，现有评价可查阅；新评价需先确认价格口径”。旧SELECT包括Price，属于部分还原而非已还原。
- 新增抽屉仍可填信誉/技术/价格/备注，但SaveEvaluation仅在sys.columns确认有Price列时才允许保存；没有该列会拒绝，真实库是否有列本次不查。精确候选和请求见公司详情。
