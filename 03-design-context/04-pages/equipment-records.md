# 安装设备关联和厂家资料（非独立route）

本文件展开 `/pages/Other/DeviceDetail/DeviceDetail` 第3/4/5/7节所有厂家和关联集合。证据为当前 `Services/LegacyDevice/LegacyDeviceQueries.cs:8-61`、`LegacyDeviceCollections.cs:11-85`；旧权威源 `D:/Project/webdatabase/TQ/SaledApparatusDetail.html:3007-6132` 与外部 `D:/Project/webdatabase/tools/` handler。未查DB，不编机型/样例。

## 厂家显示条件与公共字段语义

- Producer完全等于数坤→shukun；PHILIPS且BU=US→philipsUS，否则PHILIPS→philips；HOLOGIC→hologic；UNITED IMAGING→united；Lumenis→lumenis；GE→ge。其它厂家没有专属表分组（包括CANON/SIMENS），只通用设备/安装资料。测试模式全厂家不能用作真实条件。
- 每组`kind/title/records[]`，记录`id`为组内序号、`title`厂家名、`subtitle`空；`fields[]`为key/label/value。下表“显示名—API key/源列”每项均当前实际字段，英文未翻译列保留旧英文，不虚构中文正式定义。
- 厂家全部P1、只读、非必填，无分页/筛选/编辑；值类型全部API字符串。NULL/DBNull→空串→—；DateTime→yyyy-MM-dd HH:mm:ss；其它InvariantCulture转文字trim。金额已知元者单列，未明确单位保留原文，不能由列名猜数据库DDL。
- SQL一律SApparatusID=@Id精确匹配；无记录“暂无{厂家}相关资料”，无分组“暂无厂家资料”。

### 数坤 shukun / ShuKunCustomerTable

|显示中文/旧英文|API key/源列|补充|
|---|---|---|
|ID|ID|源表记录键|
|Account ID|AccountID|原文|
|业务机会ID|FunnelID|原文|
|机会名称|Funnel|原文|
|PO号|PONo|原文|
|SO号|SONo|原文|
|合营批量编号|JointlyNo|原文|
|大区|Area|原文|
|区域|Zone|原文|
|Province|Province|原文|
|销售|HOwner|原文|
|Hospital|Hospital|原文|
|医院等级|HLevel|原文|
|医院性质|Attribute|原文|
|业务类型|BusinessType|控制模块字典|
|Opportunity Step|OpportunityStep|原文|
|产品线|ProductLine|原文|
|保修年限|Warranty|未另附单位转换|
|合营PO单时间|JointlyPODate|日期/原文|
|实际回款时间|PaybackDate|日期/原文|
|签收时间|SigningDate|日期/原文|
|实际验收时间|ReceptionDate|日期/原文|
|订单来源|OrderSource|原文|
|渠道|Channel|原文|
|合营合同编号|JointlyContractNo|原文|
|服务器类型|ServerType|原文|
|硬件配置|Hardware|原文|
|显卡&内存条|DisMem|原文|
|合营最终合同金额（元）|ContractAmount|元，API字符串|
|装机时间|InstallationDate|日期/原文|
|WarrantyDuration|WarrantyDuration|未解释单位|
|到保日期|WarrantyEnd|日期/原文|
|保修状态|WarrantyStatus|原值不编枚举|
|功能模块与配置|Configuration|原始逗号CODE保留|
|Recoder|Recoder|记录人原列|
|RecoderDate|RecoderDate|记录日期原列|

额外逐模块字段：`Configuration:{CODE}`，label为“{NAME}（{CODE}）”，value“已配置/未配置”。BusinessType含“合营”→ShuKunFunctionsTable TYPE LIKE %合营%，否则%自营%，按ID；历史未知代码额外“未知模块（CODE）已配置”。不删原Configuration。这里只采设备厂家信息，束坤工单页面不属本组。

### HOLOGIC hologic / HOLOGICCustomerTable

|显示名|API key/源列|
|---|---|
|售前大区|Area|
|省份|Region|
|ID|ID|
|设备序列号|SN|
|安装日期|InstallDate|
|验收日期|FinishDate|
|保修结束日期|WarrantyEndDate|
|Dealer|Dealer|
|售后区域|Zone|
|FE|FE|
|2023年6月30日后状态|Status|
|维修合同开始日期|ServiceContractStart|
|维修合同结束日期|ServiceContractEnd|
|Tomo|Tomo|
|Affirm|Affirm|
|CAD|CAD|
|Quantra|Quantra|
|C_View|C_View|
|I_View|I_View|

### 联影 united / UnitedImagingCustomerTable

|显示名|API key/源列|
|---|---|
|设备序列号|序列号|
|system id|system_id|
|设备订单号|设备订单号|
|售后销售|售后销售|
|区域经理|区域经理|
|大区|大区|
|区域|区域|
|省份|省份|
|城市|城市|
|区县|区县|
|医院名称|医院名称|
|客户分类|客户分类|
|医院等级|医院等级|
|设备类型|设备类型|
|设备型号|设备型号|
|设备名称|设备名称|
|设备使用状态|设备使用状态|
|安装开始日期|安装开始日期|
|安装结束日期|安装结束日期|
|累计系统曝光秒|Slice|
|授权状态|shouquan|
|质保开始时间|warranty开始时间|
|质保结束时间|warranty结束时间|
|保修合同开始时间|保修合同开始时间|
|保修合同结束时间|保修合同结束时间|
|售后订单号|售后订单号|
|订单保修类型|订单保修类型|
|订单状态|订单状态|
|当前保修状态|保修状态|
|客户集团名称|客户集团|

### Lumenis lumenis / LumenisIBTable

|显示名|API key/源列|
|---|---|
|Installed Product ID|InstalledProducID|
|SApparatusID|SApparatusID|
|Account Name|AccounNam|
|Location: Location Name|LocationName|
|Status|Status|
|ISB under:|ISBunder|
|Service Team|ServiceTeam|
|Preferred Technician: Member Name|PreferredTechnician|
|Service Sales|ServiceSales|
|Preferred Service Sales Representative: Full Name|PreferredServiceSalesRepresentative|
|Model|Model|
|Service Covered By|ServiceCoveredBy|
|SAP Division|SAPDivision|
|Material Group|MaterialGroup|
|Date of Acceptance|DateofAcceptance|
|StartDate|StartDate|
|End Date|EndDate|
|Warranty Terms: Template Name|WarrantyTerms|
|Covered Product Start Date|CoveredProducStartDate|
|Covered Product End Date|CoveredProductEndDate|
|Service Plan|ServicePlan|
|Date Shipped|DateShipped|
|Created Date|CreatedDate|
|SAP ID|SAPID|
|Product: Product Name|Product|
|Ownership|Ownership|
|Parent Account: Account Name|ParentAccount|
|Billing State/Province|BillingStateProvince|
|Billing City|BillingCity|
|Billing Street|BillingStreet|
|Installation Notes|InstallationNotes1 ← InstallationNotes|
|Installed Product ID|InstalledProductID1|
|AccountID|AccountID|

InstallationNotes1 SQL删除CR/LF/tab/空格。当前标签字典是LumenisAccountID但实际SQL为AccountID，故显示原key，不虚构“已正确汉化”。字典还有销售更新/Opportunity/InternalNotes但SQL未取，不是当前可见字段。

### PHILIPS philips / PhilipsTQIBTable

|显示名|API key/源列|
|---|---|
|Equipment|Equipment|
|PlPl|PlPl|
|Material|Material|
|District|District|
|Team|Team|
|Modality|Modality|
|IGT Category|IGT_Category|
|Category|Category|
|CV XR|CV_XR|
|EOL|EOL|
|Segment|Segment|
|CS Customer Seg|CS_Customer_Seg|
|Business Model|Business_Model|
|Philips Sales ID|Philips_Sales_ID|
|Philips Sales name|Philips_Sales_name|
|分销代理商ID|分销代理商ID|
|分销代理商全称|分销代理商全称|
|分销代理商英文名|分销代理商英文名|
|End cus|End_cus|
|FL|FL|
|Functional Loc|Functional_Loc|
|List name|List_name|
|User Status|UserStatus|
|Serial Number|Serial_Number|
|Created on|Created_on|
|Type|Type|
|NO CSA|NO_CSA|
|Under Install|Under_Install|
|ZCSP CC|ZCSP_CC|
|ZCSP NC|ZCSP_NC|
|ZCSS CC|ZCSS_CC|
|ZCSS NC|ZCSS_NC|
|ZCSW|ZCSW|
|CSA|CSA|
|CSA Type|CSA_Type|
|Start Date|Start_Date|
|End Date|End_Date|
|Newest ZCSS Contract start|Newest_ZCSS_Contract_start|
|Newest ZCSS Contract End|Newest_ZCSS_Contract_End|
|NO CSA IB Last CSA|NO_CSA_IB_Last_CSA|
|NO CSA IB Last Type|NO_CSA_IB_Last_Type|
|NO CSA IB Last CSA Type|NO_CSA_IB_Last_CSA_Type|
|NO CSA IB Last CSA Start|NO_CSA_IB_Last_CSA_Start|
|NO CSA IB Last CSA End|NO_CSA_IB_Last_CSA_End|
|Expired Warranty NO|Expired_Warranty_NO|
|Expired Warranty Start|Expired_Warranty_Start|
|Expired Warranty End|Expired_Warranty_End|
|Expired ZCSW|Expired_ZCSW|
|Expired CSA CC|Expired_CSA_CC|
|已经进单POS CC|已经进单POS_CC|
|Excludev|Exclude|
|FL Customer|FL_Customer|
|Account ID|Account_ID|
|集团名称|集团名称|
|售前客户等级|售前客户等级|
|客户字典 202012|客户字典_202012|
|2018~2020 Direct Sales by IB|Direct_Sales_by_IB2018_2020|
|2018~2020 Direct Sales by Customer|Direct_Sales_by_Customer2018_2020|
|2020 IS新增设备是否包含POS|IS_新增设备是否包含POS2020|
|设备授权商|设备授权商|
|Spot Dealer|Spot_Dealer|
|托管 入单公司|托管_入单公司|
|Sales CSA|Sales_CSA|
|Sales EW|Sales_EW|
|Sales T&M|Sales_TM|
|Sales Tube|Sales_Tube|
|Sales UPG|Sales_UPG|
|Total Sales(KLC)|Total_SalesKLC|
|2020 Total OIT|Total_OIT2020|
|Solidbase EW|Solidbase_EW|
|Solidbase CSA|Solidbase_CSA|
|Total Solidbase(KLC)|Total_SolidbaseKLC|
|OIT业务机会|OIT业务机会|
|CC合同占比by医院level|CC合同占比by医院level|
|2021 SSD CustomerSeg1|SSD_CustomerSeg12021|
|2021 SSD CustomerSeg|SSD_CustomerSeg2021|
|2021 SSD Business Model|SSD_Business_Model2021|
|2021分销代理商全称|分销代理商全称2021|
|调整经销商理由|调整理由|
|需求|需求|
|原因|原因|
|售前代理商|售前代理商|
|备注：CSA及Funnel情况|备注|

### PHILIPS US philipsUS / PhilipsTQIBUSTable

当前SQL与旧页均SELECT *，真实所有列逐项变field，无法由源码证明实际列集合；以下是当前显示字典与旧绑定可确认45键，不宣称为完整物理schema。实际额外列/键标无法确认，需获准只读DB列核验。

|显示名|API key/源列|
|---|---|
|Equipment|Equipment|
|Plant|Plant|
|Product|Product|
|Product Description|Product_Description|
|Contrct Type|Contrct_Type|
|Contract Material|Contract_Material|
|Contract Start Date|Contract_Start_Date|
|Contract End Date|Contract_End_Date|
|EOL Overall|EOL_Overall|
|Current User Status|Current_User_Status|
|Current EOS Date|Current_EOS_Date|
|Segment|Segment|
|Province|Province|
|Zone|Zone|
|District|District|
|DSL|DSL|
|Sales|Sales|
|BP|BP|
|医院|医院|
|CC Expired (202309~202408)|CC_Expired_202309_202408|
|Convert&Renew Status|Convert_Renew_Status|
|Expired Contract Type|Expired_Contract_Type|
|Expired Contract Material|Expired_Contract_Material|
|Expired Contract No.|Expired_Contract_No|
|Expired Contract No. Item|Expired_Contract_No_Item|
|Expired Cont.start|Expired_Cont_start|
|Expired Contr.end|Expired_Contr_end|
|The Latest Contract Type|The_Latest_Contract_Type|
|The Latest Contract Material|The_Latest_Contract_Material|
|The Latest Contract No.|The_Latest_Contract_No|
|The Latest Contract No. Item|The_Latest_Contract_No_Item|
|The Latest Cont.start|The_Latest_Cont_start|
|The Latest Contr.end|The_Latest_Contr_end|
|The Latest Contr. Create ON|The_Latest_Contr_Create_ON|
|Contrct Type(CCP)|Contrct_Type_CCP|
|Category|Category|
|IB Type|IB_Type|
|未来6个月出保|未来6个月出保|
|未来12个月出保|未来12个月出保|
|Win back|Win_back|
|过去6个月CC未转化|过去6个月CC未转化|
|Product Segment|Product_Segment|
|IB priority(in Scope)|IB_priority_inScope|
|IB priority|IB_priority|
|US Program|US_Program|

### GE ge / GECustomer20240424

|显示名|API key/源列|
|---|---|
|Business|Business|
|systemid|systemid|
|ibstatus|ibstatus|
|serviceable_ib|serviceable_ib|
|c_modality|c_modality|
|family_name|family_name|
|IB Type|IB_Type|
|Status|Status|
|Sales Order #|Sales_Order|
|SVC Region|SVC_Region|
|Account Segment-2nd Level|AS_2nd|
|Enterprise 1st Level|E_1st|
|Region|Region|
|机构大类|jgdl|
|Region Mgr|Region_Mgr|
|Region Mgr SSO|Region_Mgr_SSO|
|Zone Mgr|Zone_Mgr|
|Zone Mgr SSO|Zone_Mgr_SSO|
|SVC_Sales_name|SVC_Sales_name|
|Sales SSO|Sales_SSO|
|Key Product|Key_Product|
|EQ Segment|EQ_Segment|
|Tube M|Tube|
|Warranty End Date|Warranty_End_Date|
|C-End|C_End|
|5Q convt/renew最新值|convt_renew|
|installdate|installdate|
|shippeddate|shippeddate|
|warrantystartdate|warrantystartdate|
|warrantyenddate|warrantyenddate|
|Convert Month|ConvertMonth|
|OW +90天Month for Convert Opp|OW|
|contractstartdate|contractstartdate|
|contractenddate|contractenddate|
|Renew Month|RenewMonth|
|OC +90天Month for Renew Opp|OC|
|Site ID|SiteID|
|设备所在科室|Department|
|设备所在位置|Position|
|Installed Date and Time|InstalledDate|
|Warranty Start Date Override (Local)|Warranty_Start_Date|
|C-Start (MDY)|C_Start|

标签字典的Sales_name没有命中实际SVC_Sales_name，故该列label回退英文key。当前查询列与旧SaledApparatusDetail.GetGEDetailforAppID一致，不替换来源为别的年份表。

## 关联集合字段、排序与动作

全部fields仍`{key,label,value,type,maxLength}`，只读，非必填；P0为主键/关联编号，P1为业务数据，P2记录人/时间；DateTime默认yyyy-MM-dd HH:mm:ss，明确SQL日期alias为yyyy-MM-dd；NULL→空→—。以下每个分号项是一个独立可见字段，不是隐藏摘要。卡id/title字段会在fields重复显示。

### Device List / devices

- SoldDeviceListView，where SApparatusID=@Id，SaledDeviceID ASC；卡id=SaledDeviceID，title=DeviceNo，subtitle=Status。
- 全量14字段：部件编号SaledDeviceID（string P0）；部件型号DeviceNo（string P1）；序列号SeriesNo（string P0）；状态Status（string P1）；安装日期InstallDate（date P1）；备注Remark（长文P2）；说明Description（长文P1）；DeviceNum（数字string P1，视图派生含义需确认）；起始曝光次数SliceCountBegin（整数string P1）；结束曝光次数SliceCountEnd（整数string P1）；停用日期BrokenDate（date P1）；关联单号RefNo（string P0）；记录人Recoder（string P2）；日期RecordDate（date P2）。
- DeviceNo/SeriesNo/Remark/Description列表删除CR/LF/tab/空格、反斜杠→_。点击卡GetChild读取原表，编辑不使用清洗版；新增GetNextChildId。编辑10字段与附件操作在equipment-detail.md第3/5节。状态Running/Reserve/Broken/Others。

### Parts List / parts

- SaledApparatusPartsTable，where LEFT(ApparatusPartsID,11)=@Id，ApparatusPartsID ASC；卡id=ApparatusPartsID，title=PartsName，subtitle=Status。
- 全量14字段：部品编号ApparatusPartsID（string P0）；部品名称PartsName（string P1）；部品编号PartsNo（string P0）；序列号SeriesNo（string P0）；防伪号CAPTCHA（string P1）；Unit（string P1，单位）；安装日期InstallDate（date P1）；备注Remark（长文P2）；状态Status（string P1）；更换日期RemoveDate（date P1）；RemoveReason（长文P1，更换原因，当前label未汉化）；关联单号RefNo（string P0）；记录人Recoder（string P2）；日期RecordDate（date P2）。
- 点击GetChild可编辑11字段，子附件按SADID/Class=Parts查；状态Running/Reserve/Removed/Others。无独立删除部品按钮。

### 相关附件 / files

- Install_AttachFileTable，SApparatusID=@Id，UploadTime ASC,ID ASC；id=ID，title=FileName。
- 全量6字段：ID（string P0）；日期UploadTime（date P2）；附件名称FileName（string P1）；附件位置Location（string P2，内部路径当前直接显示）；记录人UpLoader（string P2）；fileType（string P2，格式，当前label未汉化）。
- 整卡打开GetFileLocation；Authority含M/S显示危险删除确认；完整上传/微信ActionSheet见设备详情第5节。

### 派工履历 / dispatch

- DispatchAllBrowseView，AppID=@Id，DispatchDate DESC,RefNo DESC；id/title=RefNo。
- 全量11字段：关联单号RefNo（string P0）；DispatchDate（date P1，派工日期）；ServiceType（string P1，服务类型）；说明Description1（长文P1，由Description清洗空白/反斜杠/双引号）；RequesterBy（string P1，工程师）；结果（string P1）；出发（string P1）；到达（string P1）；TIME（数字string P1，工时单位未明确）；CloseDate（date P1，关闭）；DsipatchStatus（string P1，状态，拼写保留）。部分label当前直接英文键。
- 整卡派工refNo；5类型多选初始全选，全不选不限。

### 部品借用 / partsUsed

- PartsDeliver_DetailView，SApparatusID=@Id，发货日期 DESC,ID DESC；id=ID，title=PartsName。
- 全量14字段：ID（string P0）；发货号码（string P0）；关联单号RefNo（string P0）；Engineer1（string P1，工程师）；部品名称PartsName（string P1）；部品编号PartsNo（string P0）；NameID（string P0，库存编号）；Qty（数值string P1，数量、无显式单位）；消账类型（string P1）；发货日期（date P1）；客户签收时间（date P1）；使用状态确认日期（date P1）；分站返回_接收日期（date P1）；消账日期（date P1）。
- 整卡、PartsName和NameID字段按NameID打开库存。初始销售/原返良返/DOA全选，全取消不限。没有新增/编辑借用入口。

### 收费单 / charges

- ShoufeidanDetailView，SApparatusID=@Id，recoder_date DESC,ID DESC；id=ID，title=RefNo。
- 全量11字段：ID（string P0）；关联单号RefNo（string P0）；记录人recoder（string P2）；recoder_date（date P1，提交）；Finance_confirm_date（date P1，财务确认）；Manager_confirm_date（date P1，经理确认）；备注Note1（长文P2，Note清洗空白反斜杠）；费用合计FeeSUM1（decimal18,2转string 元P1，原FeeSUM）；开票金额fpsum1（decimal18,2 元P1）；到款金额daokuan1（decimal18,2 元P1）；SFstatus（string P1，费用状态，原Manager_advice）。
- 整卡收费详情id；RefNo字段另派工，无SFD排除。当前本页无金额合计footer。

### 发票履历 / receipts

- ReceiptApplyBrowView，SApparatusID=@Id，fp_date DESC,ID DESC；id=ID，title=fp_no1。
- 全量11字段：ID（string P0）；关联单号RefNo（string P0）；fp_danwei（string P1，开票单位）；fp_neirong（长文P1，开票内容）；fp_date（date P1，申请）；fp_worker（string P1，申请人）；fp_kaipiao_date（date P1，开票）；发票号码fp_no1（string P0，fp_no清洗）；备注fp_memo1（长文P2，fp_memo清洗）；发票金额SUMMARY1（decimal18,2 元P1）；认领金额IncomeAmount1（decimal18,2 元P1）。
- 整卡完整发票详情id；RefNo另派工。未返回fp_source/fp_source_ID，故没有客户票据Tab的关联合同按钮；不以API未返回的数据编入口。

### 合同履历 / contracts

- 表保修合同（不是保修合同ListView），SApparatusID LIKE '%'+@Id+'%'，SignDate DESC,ID DESC；id=ID，title=ContractID。
- 全量11字段：ID（string P0）；合同编号ContractID（string P0）；Class（string P1，类别）；Type（string P1，类型）；Status（string P1，状态）；PersonInChargeSales（string P1，销售）；SignDate1（yyyy-MM-dd P1，签订）；BeginDate1（yyyy-MM-dd P1，开始）；EndDate1（yyyy-MM-dd P1，结束）；合同金额ContractAmount1（decimal18,2 元P1）；备注Memo1（长文P2，CRLF→逗号、反斜杠→/）。
- 整卡合同详情id；没有到款/开票金额列或合计footer。

### 曝光次数 / slices

- TubeSliceCountTable，SApparatusID=@Id，recoderdate DESC,SliceID DESC；id=SliceID，title=RefNo。
- 全量6字段：SliceID（string P0）；曝光次数slicecount（数字string P1，不自动换单位）；关联单号RefNo（string P0）；记录人recoder（string P2）；日期recoderdate（date P2）；备注Note（长文P2，由Remark清洗空白/反斜杠）。
- 纯只读无增改；当前RefNo不是链接，整卡openRelatedRecord没有slices route，点击无动作。

### 系统日志 / logs

- BasicUpdateTable，TID LIKE '%'+@Id+'%' AND Type='SApparatus'，ID ASC；id=ID，title=action。
- 全量5字段：ID（string P0）；操作action（string P1）；更新内容UpdateDetail1（长文P1，UpdateDetail清洗空白/反斜杠）；日期UpdateDate（date P2）；记录人UpdateRecoder（string P2）。无详情/编辑/导出。

## 接口有但未显示的字段及Web对照边界

- GetChild values为SELECT *原表，只有Device10/Parts11编辑字段回formValues；其它实际列未查schema不臆列。attachments响应6键ID/FileName/FileType/Location/UploadTime/Uploader；existingFiles只显示FileName和打开，其它定位元数据不作为可见字段。
- GetDeviceOptions的units未绑定UI，Parts Unit仍文本；GetDeviceLookup customers SQL取AccountIF但mapper不返回，候选不区分医院/供应商。
- 已还原：显式厂家列、子配置、曝光日志、设备号关联、NameID库存链接；平台差异：旧表页码/列排序/部分金额footer改卡片；新增：票据下载与明确转发/复制替代。不自行裁定取舍。
- PHILIPS US SELECT*实际额外列无法确认；上表列数以逐键表为准，不把注释中的估数当schema。Lumenis/GE label键错位按实际英文显示。
