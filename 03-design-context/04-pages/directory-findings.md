# 客户/设备/公司/产品/CRM/员工目录组交付索引与差异

采集范围16个当前注册route，正文每route独立完整标题+固定7节。共18份本组Markdown（本索引、13份route载体、4份字段/公共契约扩展）；只读当前业务源码、双根权威Web及实际handler，未改业务代码/用户改动，未查DB、未部署、未起服务、未写Git、未生成HTML/UI、未读旧design-previews。

## Route映射、字段槽位与交互计数

字段槽位口径：按一个固定表单/一张卡片/一个响应对象结构计，集合不乘记录行数，跨表面重复字段明确分列不合并；包括说明中单列的接口隐藏键。交互数口径：WXML中去重的tap/input/change/confirm/select/retry/scrolltolower/error业务方法名，去noop/鉴权/拖动和布局方法、生命周期；工厂按kind移除不可达公司或用户专属块、删除旧不可达receipt抽屉；并非服务端API数。上传公共ActionSheet四个来源选择另在公共契约详列，不重复加每页计数。此口径可重复静态核对，不把装饰节点当业务按钮。

|完整route|文档|字段槽位（分表面）|交互绑定数|
|---|---|---|---:|
|/pages/Other/UserBrowse/UserBrowse|[customer-browse.md](customer-browse.md)|列表12，筛选7|10|
|/pages/Other/UserDetail/UserDetail|[customer-detail.md](customer-detail.md) + [customer-relations.md](customer-relations.md)|资料42可编辑；9个集合卡共106业务字段槽位|27|
|/pages/Other/DeviceBrowse/DeviceBrowse|[equipment-browse.md](equipment-browse.md)|列表15，筛选17|11|
|/pages/Other/DeviceDetail/DeviceDetail|[equipment-detail.md](equipment-detail.md) + [equipment-records.md](equipment-records.md)|头部10/基本12/安装23/新增13/子Device10/子Parts11/10集合103；厂家6显式组243列，PHILIPS US已知45标签键+实际SELECT*额外列无法确认；数坤动态模块另计|28|
|/pages/Other/CompanyBrowse/CompanyBrowse|[company-browse.md](company-browse.md)|列表25（其中经纬度2项因SQL未选恒空），筛选7|10|
|/pages/Other/CompanyDetail/CompanyDetail|[company-detail.md](company-detail.md) + [customer-relations.md](customer-relations.md)|基本29/注册32/税务6=67（59普通可改、注册7只读、TQCode1只读但FD可点生成回填）；10集合卡113槽位；产品候选/评价/附件表单在正文展开|38|
|/pages/Other/ProductBrowse/ProductBrowse|[product-pages.md](product-pages.md)|列表13/基础编辑9/附件10API键/历史5API键，筛选6|25|
|/pages/Apply/quickapply/Directories/Directories|[directory-employees.md](directory-employees.md)|基础响应10键；关键词/排序/方向3请求字段|9|
|/pages/Apply/quickapply/DirectoryProfile/DirectoryProfile|[directory-employees.md](directory-employees.md)|头部3/账户11/个人15=29展示槽位|3|
|/pages/CRM/CRMBrowse/CRMBrowse|[crm-browse.md](crm-browse.md)|列表响应19键，13筛选|22|
|/pages/CRM/CRMDetail/CRMDetail|[crm-detail.md](crm-detail.md) + [crm-detail-fields.md](crm-detail-fields.md)|9个根业务对象合计129固定键槽位（19/16/17/29/7/6/5/19/11）；新增记录11提交键（8可见+3隐藏）|42|
|/pages/CRM/VisitPlanBrowse/VisitPlanBrowse|[crm-visit-plans.md](crm-visit-plans.md)|响应19键、14筛选|24|
|/pages/CRM/FunnelBrowse/FunnelBrowse|[crm-funnel.md](crm-funnel.md)|响应20业务键，13筛选|22|
|/pages/CRM/FunnelDetail/FunnelDetail|[crm-funnel.md](crm-funnel.md)|详情28键（14只读+14表单），履历19业务键|12|
|/pages/Other/WechatVerify/WechatVerify|[directory-reserved.md](directory-reserved.md)|0业务数据，4静态文案/按钮|1|
|/pages/Other/MessageBoard/MessageBoard|[directory-reserved.md](directory-reserved.md)|0业务数据，4静态文案/按钮|1|

合计16route、285个上述口径交互绑定（输入/选择也计）。不对重叠表单/卡片槽位求虚假的全系统唯一字段总数。辅助公共契约为[directory-shared.md](directory-shared.md)，不是第17条route。

## 权威源Web页与一级模块

|当前route组|权威旧页|一级模块/handler|
|---|---|---|
|客户查询/详情|D:/Project/webdatabase/TQ/CustomerBrowse.html、CustomerDetail.html|PC用户管理；外部Handler/HandlerBasic/HandlerU/FilesUpload|
|安装设备查询/详情|D:/Project/webdatabase/TQ/SaledApparatusBrowse.html、SaledApparatusDetail.html|PC安装设备；外部Handler/HandlerBasic/HandlerU/FilesUpload|
|公司查询/详情|D:/Project/webdatabase/TQ/CompanyBrowse.html、CompanyDetail.html|PC供应代理商；外部Handler/HandlerBasic/HandlerU/FilesUpload|
|产品单route|D:/Project/webdatabase/TQ/ProductBrowse.html|PC产品管理；外部HandlerTemp.GetSearchList、HandlerBasic、HandlerU、FilesUpload|
|CRM5route|仓库待移植/TQM/crm/CRMBrowse.html、CRMDetail.html、VisitPlanBrowse.html、FunnelBrowse.html、FunnelDetail.html|CRM；仓库Handler/HandlerU/HandlerT；FunnelDetail保存指向HandlerTemp但缺planFPsave分支|
|员工2route|仓库待移植/TQM/home/Directories.html、PersonalInfo.html|首页快捷/其他；仓库HandlerU.GetQueryResult、头像旧HandlerR/PaymentUpload|
|微信认证|D:/Project/webdatabase/TQ/index.html:77→/Building.html|PC微信认证管理，已确认保留未开放|
|留言本|仓库待移植/TQM/index.html:247-251,816-823|首页/其他无href/onclick占位，已确认保留未开放|

实际来源差别：Other/User不是员工，Device不是机型字典，Company不是CompanyInfoTable本公司资料，Product不是价格表。Home原legacy字符串用户/设备错误移动别名及产品指CompanyBrowse不能替代source-map。真正7个PC实体页都按source-map追外部/tools。

### 读取版本指纹（SHA256前16位）

2026-11-29本地只读核对，非服务器发布版本。

|实际PC外部/tools文件|外部指纹|仓库待移植同名指纹|相同|
|---|---|---|---|
|Handler.ashx|87c67d8e808fad17|5acaf9f5e9251aff|否|
|HandlerBasic.ashx|6e17aa8c0b3dd484|db6f28df71a75d8c|否|
|HandlerU.ashx|647922d93c7b0eb6|2e8b7cc7fb153ddf|否|
|HandlerTemp.ashx|12130be6b0ffab45|07ce7a63075b2150|否|
|FilesUpload.ashx|dd2bc4682def2809|dd2bc4682def2809|是|

## 静态已确证的迁移差异（不推断数据库一定接受错误值）

|编号/分类|旧具体条件或入口|当前具体条件/替代验证|证据与后续性质|
|---|---|---|---|
|DIR-01 未还原|用户新增“提取”按地址：/电话：/坐标：填地址电话经纬度|UserDetail无提取框/按钮/事件，可手工录入|旧PC CustomerBrowse:240-245,1033-1058；新customer-page及customer-detail.wxml；是否恢复为产品取舍|
|DIR-02 未还原|旧区县geo与经纬度±1度nearRange验证、变区县偏差警告|当前chooseGeo只回填地名/DistrictId/Area；FieldValue仅非空、有限数字、长度，没有geo偏差/坐标区间替代|旧PC CustomerBrowse:920-1011，CustomerDetail:1313-1414；新customer-page:208-216、LegacyCustomerService.Write:12-24；DB约束未查。是否保留旧容差需产品决定|
|DIR-03 部分还原|用户资质Name!='其它'强制有效开始/结束|两端允许日期全空，只在有日期时格式/from<=to；无其它前端必填|旧PC CustomerDetail:2177-2203；外部HandlerBasic:1178-1224空日期NULL；新customer-page:267、LegacyCustomerFiles:56-68；DB兜底未证。需决定恢复旧必填|
|DIR-04 部分还原|公司资质Name含“许可证”强制双有效期|当前相同可空日期流程，无按许可证类别分支|旧PC CompanyDetail:2459-2479；新前后端同DIR-03；需决定恢复旧类别条件|
|DIR-05 部分还原/旧缺陷|用户TQCode失焦COUNT查询，data.tatol!=0警告并回退；tatol实际是结果行数，COUNT正常恒1，存在误报|当前无失焦/编码去重；有FD/特例权限、长度及CustomerName同名验证，不等价编码唯一|旧PC CustomerDetail:268,1112-1137、外部HandlerU:4995-5005；新customer-page:108-133、Write:64-67；不能盲恢旧误报。若要求有效唯一性须明确产品规则并核DB约束|
|DIR-06 部分还原|公司新增可只选省市，未选District时按城市编码GenerateCustomerIDofCity|当前新用户/公司都要求真实6位DistrictId，城市fallback无实现|旧PC CompanyBrowse:920-948,1058-1061,1093-1097；新Write:46-50；是否继续城市fallback为取舍|
|DIR-07 部分还原/源链不明|产品“生产厂家信息”Tab含单位名/税号/地址/电话/开户行/银行账户及保存，旧代码所用CustomerID和Tax_Name_old等未定义|当前仅基础/资格/履历三Tab，6字段/保存均无；无厂家税务替代API|旧PC ProductBrowse:392-418,912-916,1223-1287；新Product WXML:7、LegacyDirectoryContracts；先需旧产品→厂家关联真实契约，不能直接补猜关系|
|DIR-08 部分还原/数据待核|公司评价列表SELECT Price，新增写Price|当前列表未选Price；新增仍可填Price但服务端先查Price列，不存在明确拒绝，存在才写|旧PC CompanyDetail:2833-2836、外部HandlerBasic:2977-3045；新Read:17、Write:108-117；列存在/正式评分口径应获准查证，不要求用户猜代码|
|DIR-09 部分还原|CRM/Funnel型号editableSelect允许自由关键字（旧结构提交实际上未拼型号where）|当前仅picker，但后端结构查询型号LIKE生效；顶部综合关键词可匹配型号，属于OR多字段不是等价结构化筛选|旧仓库CRMBrowse:510-535,799-859，FunnelBrowse:505-530,737-801；新两WXML型号picker/Controllers；是否补独立自由文本需决定|
|DIR-10 平台差异|CRM更新日、Visit申请/计划日旧>起/<止；Visit截止还误看ApplyDateF|当前CRM/Visit按date>=/<=含全天；Funnel提交>=/<=00:00；无统一新旧等价边界|旧三SearchSumbit；新CRMController:1316-1332,1663-1679、Funnel:510-527；是否沿用新日期含义需产品决定|
|DIR-11 部分还原|Funnel ready keywords=50，旧GetFunnelList TOP50|当前default无50上限，全scope分页，标题仍最近新增|旧FunnelBrowse:293-301、仓库HandlerU:2502-2504；新FunnelController:271-274；需确认扩展默认列表|
|DIR-12 未还原/新增并存|旧员工关键词可搜个人电话/性别/生日/身份证/婚姻/民族，固定login排序|当前不选/不搜这些敏感列，新增姓名拼音/邮箱/4种排序|旧Directories:163-168；新QuickApply:1682-1697,1937-2036；是否恢复敏感字段搜索需产品取舍|
|DIR-13 部分还原|旧员工详情“区域”实际department、工作电话phone|当前area与部门分开、工作电话优先携带电话|旧PersonalInfo:390-396；新QuickApply:1707,1712；字段口径需确认|
|DIR-14 此route未还原|旧员工详情头像可点modal上传并保存|当前DirectoryProfile只读头像；本人Profile页不属本组，不能断言全系统头像丢失|旧PersonalInfo:69-74,258-277,436-505；新DirectoryProfile WXML；由本人资料页采集组确认覆盖，是否允许改别人头像另需明确|
|DIR-15 平台差异|旧员工状态<>离职 AND <>挂会排NULL|当前ISNULL空后NOT IN离职/挂，纳入NULL；两端均不排退休|旧Directories:163；新QuickApply:1882-1890；是否存在NULL行未查DB，先数据事实核验再讨论取舍|
|DIR-16 标签差异|公司SCRegion旧列表“对接人”|当前列表“责任区域”，详情“我司对接人”|旧PC CompanyBrowse:593-598；新LegacyDirectoryService:35/LegacyCustomerService:57；同值不同标签事实，无需用户猜代码|

## 源码无法确认与无需询问用户的事实

- **需补证据Q-DIR-01**：仓库FunnelDetail保存t=planFPsave → HandlerTemp，仓库整个待移植/tools无该分支/方法；旧读/前端校验可确认，旧SQL写副作用不能确认。需要真实旧运行版本对应handler，不采用外部不同版替代。
- **受本次禁DB约束Q-DIR-02**：PHILIPS US SELECT*真实额外列、视图定义/隐式权限/数据重复、CustomerEvaluate.Price列、数据库唯一约束/触发器和实际长度未核验；不是数据库连不上，也不把SQL交用户运行。将来获准后按项目只读流程核验。
- **源代码事实，不列待用户猜测**：Other/User是客户不是员工；Company/Device/Product无地区/部门数据scope；CRM详情与列表范围分开；公司创建/编辑必填已经恢复；产品文字All已修复；客户/设备部品库存NameID链接已恢复；FirstSale/附件角色子串及department奇特规则是原规则，未擅改。
- **源代码事实，不误报**：旧Parts真正if检查PartsName/PartsNo/Status（SaledApparatusDetail:4724），只是错误提示写SeriesNo；新规则一致。旧资质UploadTime也按style23日期，新不是丢时分秒。旧CRM/Funnel普通select无multiple，不能因handler支持逗号就虚构旧多选。
- **正常边界，不直接判迁移遗漏**：CRM目标只改状态不更新旧/新一致；清空目标取消handler分支被双方前端必填挡住；当前主医院保存/新增记录确认后才置busy，其它弹层confirmSave提前互斥；本次未做运行并发测试。
- WechatVerify/MessageBoard用户已决定暂未开放，不再要求就同一决定复议。

## 自检与文件边界

已核对app.json16route各出现且各自1..7节、文档链接、UTF-8无BOM、无U+FFFD、尾换行、禁用含糊措辞、厂家243显式查询列和PHILIPS US45字典键均有具体内容。自检纠正了旧Parts提示误导、旧员工/CRM阈值混用、旧UploadTime格式和产品厂家Tab误判。现有业务源码没有被修改；文档新建后校正前按根AGENTS备份到对应时间戳backup/files/design-context/04-pages。

未执行构建、服务/微信/浏览器实测、HTTP调用、黄金主同库对比、SQL、部署和Git操作。本文提供迁移与设计上下文，不代表已通过生产行为验收。
