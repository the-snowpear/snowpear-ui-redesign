# /pages/Other/CompanyDetail/CompanyDetail

## 1. 页面定位与用户目标

供应商/代理商CustomerTable档案维护，含注册、税务、资质、供应产品、合作评价和业务履历；无id新建。当前 `customer-page('company')`，`/api/LegacyCustomer/*`；原完整PC源 `D:/Project/webdatabase/TQ/CompanyDetail.html`，新增原CompanyBrowse弹窗，一级模块“供应代理商”。详情必须AccountIF=Y，否则提示已转用户；不按地区/部门/负责人员加数据范围。准入详见 [目录公共契约](directory-shared.md#公共准入与请求)。

## 2. 入口与出口

CompanyBrowse卡片 `?id={8位CustomerID}`；无id新增；用户转换后redirect到本route原id。初始basic，不读query section。危险转用户→`/pages/Other/UserDetail/UserDetail?id={原id}`（redirectTo）。供应产品卡→`/pages/Other/ProductBrowse/ProductBrowse?id={PMID}`，关联行id和产品PMID不能混用。派工/收费/合同/发票/库存参数完整见 [客户关联业务卡片](customer-relations.md)。子页返回本详情没有onShow自动刷新，需下拉；CompanyBrowse父页则 `_returnRefresh && _applied`重查。无选择器回传。

## 3. 信息模块与字段全量表

P0识别、P1主要业务、P2补充；字段全部API values原键与数据库列同名，字符串首尾trim，普通空串保存NULL，date格式yyyy-MM-dd、可清；无独立单位时不推定。以下逐项注明新建N/编辑E必填差异，已按当前用户改动读取。

### 基本资料（29字段）

|业务名/API键|类型/最大字符|优先级|可编辑/必填/候选|
|---|---|---|---|
|公司名称 CustomerName|text500|P0|N/E必填；精确同名校验|
|简称 CustomerAbbName|text40|P1|N必填，E可空|
|英文名称 ECustomerName|text150|P2|可空|
|区域 Area|text10|P1|可编辑，地理选择回填|
|省份 Region|geo20|P1|N必填，E可保留/变更|
|城市 City|geo100|P1|N必填，E可保留/变更|
|区县 District|geo100|P1|当前N生成客户编号还需隐藏DistrictId，尽管本字段无required标|
|地址 StreetApt|text200|P1|可空|
|英文地址 StreetApt_Eng|text150|P2|可空|
|公司分类 VIPLevel|select200|P1|N/E必填；供应商/代理商/供应商+代理商|
|电话 Telephone|text100|P1|可空，无格式验证|
|传真 Fax|text100|P2|可空；旧公司新增固定Fax空，当前允许录入|
|成立日期 建院日期|date|P2|可空|
|员工数量 员工数量|非负int|P2|可空|
|法人姓名 院长名称|text40|P1|可空|
|法人电话 院长电话|text50|P1|可空|
|联系人1姓名 主任名称|text40|P1|N必填，E可空|
|联系人1电话 主任电话|text50|P1|N必填，E可空|
|联系人2姓名 设备科长名称|text40|P2|可空|
|联系人2电话 设备科长电话|text50|P2|可空|
|天勤编码 TQCode|text10|P1|当前始终只读；FD且值空显示“生成天勤编码”动作|
|是否首营 FirstSale|Y/N switch|P1|新增Y；当前E也可改|
|备注 Remarks|textarea4000|P2|可多行|
|我司对接人 SCRegion|select20|P1|N/E必填；HR非离职/退休且部门有正式员工，按部门姓名取姓名候选|
|主营产品 MainProducts|multi100|P1|N/E必填；设备/服务/配件/药品/耗材/其它；逗号去重|
|公司分级 医院级别|select10|P1|N/E必填；A/B/C/D|
|专业范围 guihua|textarea150|P1|N/E必填|
|经营范围 tese|textarea150|P1|N/E必填|
|过往合作 detail|textarea200|P1|E必填，N可空|

公司不展示用户的PostCode、军队医院、Longitude、Latitude。`DistrictId`只在新建提交，6位ok_geo真实区县；编号是区县+两位流水，当前没有旧公司只选城市时GenerateCustomerIDofCity的fallback。

### 注册资料（25个可编辑+7个只读）

|业务名/API键|类型/上限|优先级|必填/候选/语义|
|---|---|---|---|
|企业注册地址 Address|text500|P1|必填|
|企业类型 Type|select100|P1|可空；股份合作企业/有限责任公司/股份有限公司/其它企业|
|企业法人 Legal|text100|P1|必填|
|注册资本 Capital|text100|P1|必填；原文，不能假设元/万元|
|统一社会信用代码 USCI|text100|P1|必填，无校验位算法|
|营业期限 Term|date|P1|必填；不接受“长期”新输入|
|供应商类型 Class|select200|P1|必填；生产企业/经营企业/生产兼经营企业/其它/医院/注册人/备案人（最后是完整候选“注册人/备案人”）|
|经营许可证 BusinessLicense|text200|P1|可空|
|经营有效期 DateBusinessExp|date|P1|可空|
|生产许可证 ProduceLicense|text200|P1|可空|
|生产有效期 DateProduceExp|date|P1|可空|
|质量保证协议 WarrantyAgreement|text200|P1|可空|
|协议有效期 DateWarrantExp|date|P1|可空|
|合同编号 ContractNumber|text200|P1|可空|
|合同有效期 DateContractExp|date|P1|可空|
|授权委托书 Attorney|text200|P1|可空|
|委托有效期 DateAttorneyExp|date|P1|可空|
|货主采购员 Buyer|select10|P1|必填；HR姓名候选同对接人|
|结款方式 PaymentMethod|select200|P1|必填；现款/月结/30天账期/45天账期/月销实结/其它/待确认/寄售|
|联系人 Contactor|text200|P1|可空|
|联系电话 PhoneNumber|text200|P1|可空|
|传真 FaxNumber|text200|P2|可空|
|仓储联系人 StoreContactor|text200|P1|可空|
|仓储电话 StorePhone|text200|P1|可空|
|仓储地址 StoreAddress|text500|P1|可空|
|经营范围 BusinessScope|textarea4000只读|P1|与基本资料tese不是同列；不能提交修改|
|一级审核 Audit1|只读text|P2|人员/原文|
|一级审核时间 AuditDate1|只读date|P2|空—|
|二级审核 Audit2|只读text|P2|原文|
|二级审核时间 AuditDate2|只读date|P2|空—|
|三级审核 Audit3|只读text|P2|原文|
|三级审核时间 AuditDate3|只读date|P2|空—|

Type/Class/PaymentMethod加“请选择”占位；未知历史值仍文字显示但不加入固定候选。服务端从锁定原行判断未知历史选项可原值保存，不信任客户端original伪造；新输入必须固定候选。Buyer/SCRegion未知历史姓名没有该特殊豁免。证据Fields/DetailAsync及Write.RegistrationValue。

### 税务与关联集合

税务6字段完整定义见 [客户详情的税务资料表](customer-detail.md#税务资料6字段)，本页相同API键、上限、单位名/税号至少一项规则，字段未被省略。资质7字段、供应产品11字段、合作评价4字段、派工13、部品14、合同13、收费12、发票13、历史名称3、操作日志4的来源和路由均在 [客户关联业务卡片](customer-relations.md)逐字段展开，属于本route信息模块。

接口values SELECT *还带数据库未显字段；顶部只显示title/id/firstSaleStatus，capabilities控制4能力。未查DB不列臆测其它列。

## 4. 筛选搜索排序与Tab

13Tab顺序：basic基本资料、registration注册资料、tax税务资料、attachments资质文件、products供应产品、evaluations合作评价、dispatch派工履历、parts部品借用、contracts合同履历、charges收费单、receipts发票履历、names历史名称、logs操作履历。新建先保存basic后可进其它Tab；dirty切Tab确认“尚有未保存的修改，确认切换栏目？”。

省市县/区域来自ok_geo与AreaIndexTable，内蒙古按城市映射，见 [客户详情第4节](customer-detail.md#4-筛选搜索排序与tab)。公司产品选择抽屉：category→classify→sort，父变清下游；候选源ProductCategoryTable，不是ProductTable自身distinct；可搜索keyword对ProductName/ProductModel OR LIKE；选择结果value=PMID、label=ProductName+' · '+ProductModel；20条分页；全部类别/分类/小类为空时不限。派工/部品多选、排序/金额合计完整见customer-relations.md，派工初始全选、部品全不选。

## 5. 交互操作清单

|操作|条件、表单、确认与接口|结果|
|---|---|---|
|核心保存基本/注册/税务|按第3节N/E必填；确认“确认保存当前资料？”；SaveDetail(kind=company,section,values,original)|事务CustomerTable或CompanyRegisteTable+BasicUpdateTable；更名历史；读取刷新；并发原值不符拒绝|
|生成天勤编码|FD且TQCode为空；GenerateTQCode filters.region|省份前两字查前缀映射，CustomerTable MAX(TQCode)+1；五位补0；河北额外<03900；蒙古映北京、老挝映上海、港澳映广东；首个编码无结果拒绝联系财务；仅回填，仍需点保存|
|危险转用户|Authority含M或S；确认“确认转换为医院用户？”；ConvertCustomer|AccountIF=''，日志，redirect UserDetail同id|
|核心首营审核|canAudit=Authority.IndexOf(M)>0或IndexOf(S)>0；basic有id；确认“确认进行首营审核？”；AuditFirstSale|FirstSaleStatus=已审核；日志；当前按钮不检查FirstSale或已审核，可能重复审核，请如实保留事实|
|添加供应产品|products Tab→“添加供应产品”抽屉；类别/分类/小类、keyword、候选选择、备注productRemark100字|必须选PMID；确认“确认添加所选产品？”；SaveCompanyProduct values{PMID,Remark}；验证真实ProductTable存在，不去重关联；CompanyProductTable新增+日志，刷新|
|打开产品|点击供应产品卡|ProductBrowse?id=PMID详情抽屉；不触发旧CPDelete未完成功能|
|新增合作评价|信誉Credit 默认10：优10/良8/中4/差0；技术Tec默认0：0什么都不会、1原理操作、2电话处理、3指导后维修、4一般故障、5多数故障、6指导难题、7解决难题、8一般技术支持、9技术支持、10培训讲解；价格默认5：很贵1/偏贵3/适中5/优惠8/廉价10；备注255|确认“确认保存合作评价？”；SaveEvaluation；先查Price列，不存在明确拒绝；存在才验证Credit集合、Tec/Price0..10、Remarks长度并新增+日志|
|上传资质|文件类别营业执照/备案凭证/经营许可证/辐射安全许可证/其它，默认营业执照；创建日期、有效开始、有效结束默认空；file-upload-picker上传/勾选|UploadAttachment暂存；确认“确认保存选中的资质文件？”；SaveAttachments；30MB、日期格式/from<=to、token归属；没有旧许可证日期必填替代验证|
|危险删除资质|Authority含AM或GM；确认“确认删除该资质附件？”；DeleteAttachment|当前客户Type=Customer限定，删除关联+日志|
|打开资质文件|GetAttachmentLocation下载|图片预览、Office/PDF文档、其它转发或不支持；完整分支见客户详情第5节|
|关联记录、刷新、更多、重试、取消|按各卡路由；栏目分页20，抽屉save/upload期间不可关|无删除公司主档、删除供应关系、编辑评价、批量/导出动作|

## 6. 状态与边界场景

loading/error/empty/登录失效、换号丢弃、保存/上传/确认重复防护继承customer-page。评价Tab固定显示价格兼容提示；有Price列仍不在列表展示Price（只Credit/Tec/备注/日期）。新建从区县流水锁定生成8位号；区县+99用尽拒绝，旧公司城市fallback未保留。公司TQCode字段只读但FD生成值作为values补交，服务端CanChangeCode再校验；非FD不能伪造编码变更。FirstSaleStatus空显示未审核，并非“审核被拒绝”。

## 7. Web端对照说明

|分类|旧条件/操作 vs 当前|准确证据与替代验证|
|---|---|---|
|已还原|公司新增与编辑必填不同，当前已分别实现；不要按用户页同一必填集合评价|旧CompanyBrowse:1093-1142，CompanyDetail:1503-1540；新LegacyCustomerService.cs:49-64、Write.cs:33-40|
|已还原|注册25字段、审核3组只读、8项必填；新增/编辑分别写CompanyRegisteTable|旧CompanyDetail:1719-2059；外部HandlerBasic:3048-3146；新Fields、SaveAsync|
|部分还原|旧公司可只选省/市，District未选时GenerateCustomerIDofCity按城市编码分配；当前所有新Customer都强制6位DistrictId|旧CompanyBrowse:920-948、1058-1061、1093-1097；新Write.cs:46-50；是否继续城市fallback为产品决策|
|部分还原|旧公司资质类别含“许可证”才强制双有效期；当前两端均不实现该必填，只验证可空日期/from<=to|旧CompanyDetail:2459-2479；外部HandlerBasic:1178-1224将空日期存NULL；新customer-page.js:267及LegacyCustomerFiles.cs:56-68；不能据此推定DB触发器是否兜底|
|部分还原|旧合作评价列表取Price，当前SQL省略Price，且新建先探Price列；价格评分仍可填但可能被明确阻止|旧CompanyDetail:2833-2836、外部HandlerBasic:2977-3045；新Read.cs:17、Write.cs:108-117；数据库Price是否存在需获准后核验，不让用户猜代码|
|新增|CompanyDetail本身无首营按钮/FirstSale字段（源码搜索无匹配），旧CompanyBrowse有btn_adult事件和SaveCustomerFirstSale；当前详情新增可用审核入口并显示是否首营|旧CompanyBrowse:1019-1049；外部HandlerBasic:1404-1412；新customer-detail.wxml:25、CanAudit/AuditFirstSale；需确认入口合并意图，不断言全是旧详情还原|
|新增|供应产品当前可进入产品详情；旧CPDetail/CPDelete只alert“完善中”，不是已开放编辑删除|旧CompanyDetail:2571-2577；当前Read.cs:16、customer-page.openCard|
|平台差异|浏览器新窗/表格页码/Export→独立route、抽屉及上拉；当前无Excel导出替代|按旧表具体配置核对；是否需导出交产品决定|
|无法确认|实际CompanyRegiste.Term列是否允许长期、历史未知候选分布、数据库约束与IIS会话附加准入|本次不查DB，代码新输入Term仅日期事实已确认|
