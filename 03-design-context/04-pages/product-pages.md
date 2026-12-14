# /pages/Other/ProductBrowse/ProductBrowse

## 1. 页面定位与用户目标

产品查询、查看/新增/编辑、首营审核、资格文件上传和更新履历共用一个注册route，详情在抽屉，不存在ProductDetail route。公司供应产品关联可直达该抽屉。权威旧PC源 `D:/Project/webdatabase/TQ/ProductBrowse.html`，一级模块“产品管理/产品查询”。当前 `createDirectoryPage('product', product-methods)`，列表API LegacyDirectory、表ProductTable。

准入正式/试用员工，查询无地区/部门/归属SQL范围；审核/删附件按department字符串而非Authority，完整规则见第5节。读取最新directory-page和LegacyDirectoryService，不把已修复产品自由文本All误列缺失。

## 2. 入口与出口

- Home“其他/产品查询”→此route无query（Home.js:725 legacy标签误写CompanyBrowse.html，但真实route正确）；公司供应产品卡→`?id={PMID}`。
- 无id初进420ms开筛选；有id初进420ms开产品抽屉，后台仍加载筛选选项但不先查列表。详情抽屉productId由路由或卡id，新增为空。
- 列表卡点击openProduct(id)，加号newProduct；关闭/取消回当前列表，不navigate。保存后若 `_applied`有条件则reload列表，并重新openProduct(result.id)。独立深链关闭抽屉后是尚未查询列表空态。
- 原Web详情/新增也是同页Modal；无需选择器返回协议，无eventChannel；系统返回优先关抽屉，保存/上传期间不关。

## 3. 信息模块与字段全量表

P0识别、P1主业务、P2补充；列表只读；详情基础字段可编辑，资格文件和履历只读。

### 列表/详情基础字段

|业务名/API键（列表原列）|类型/上限/单位|优先级|展示/编辑/必填/来源|
|---|---|---|---|
|产品编号 id/PMID|PM-yyyyMMdd-NN字符串|P0|列表顶部+fields重复；详情productId，只读，新建后生成|
|产品名称 title/productName ← ProductName|text100|P0|列表标题；详情必填|
|规格型号 subtitle/productModel ← ProductModel|text50|P0|列表副题及fields；详情必填；服务端另查varchar字节长度≤50|
|产品类别 category ← Category|select10|P1|详情必选；列表可空—；新建select占位|
|分类 classify ← Classify|select10|P1|设备/服务/配件必选；其它类别可select→NULL|
|小类 sort ← Sort|select20|P1|仅设备必选；其它类别disabled但保存保留/按select存NULL|
|生产厂家 producer ← Producer|text50|P1|可空；详情自由文本，不是筛选厂家picker|
|产品描述 description ← Description|textarea250|P1|可空，多行，不裁剪当前list字段|
|是否首营 firstSale ← FirstSale|Y/N，显示是/否|P1|新建Y，必须Y或N|
|首营状态 productStatus ← FirstSaleStatus|只读string|P1|空显示“未审核”；影响审核显示|
|备注 remarks ← Remarks|textarea200|P2|可空，多行|
|录入人 Recoder|list.fields|P2|列表可见，详情product对象未收录/未单独展示|
|录入日期 RecodDate|list.fields|P2|列表日期转yyyy-MM-dd；详情未单独展示|
|序号 ordinal|两位补0|P2|前端顺序|
|总量/已加载|totalCount/list.length|条|列表计数|

GetProductDetail返回detail含PMID/ProductName/ProductModel/Category/Classify/Sort/Description/Producer/Remarks/FirstSale/FirstSaleStatus/Recoder/RecodDate，另canAudit/canDeleteAttachment。详情初始化兼容大小写；`null/''`描述/备注为空，分类为空转select，FirstSale空转Y；这会把旧空FirstSale显示成“是”，不能记为数据本体。普通空写入Producer/Description/Remarks为NULL，Classify/Sort=select存NULL。

### 资格文件 attachments

|业务名/API原键|格式/优先级|可见/语义|
|---|---|---|
|附件ID ID|整数string P0|内部定位、wx:key，不单列显示|
|附件名称 FileName1|CRLF→逗号string P0|可见，打开文件|
|文件类别 Name|string P1|可见|
|文件类型 FileType|string P2|可见|
|有效开始 DateFrom|yyyy-MM-dd P1|空“未填写”|
|有效结束 DateTo|yyyy-MM-dd P1|空“未填写”|
|上传时间 UploadTime1|yyyy-MM-dd P2|可见|
|上传者 Uploader|string P2|可见|
|位置 Location|string P2|接口有但UI不直接显示，用安全定位API|
|创建日期 CreatDate1|yyyy-MM-dd P2|接口有但UI不显示，当前上传固定NULL|

表BasicAttachFileTable Type=Product TID=PMID；ID DESC；20条max50。上传表单类别name默认注册证（注册证/参数表/手册/其它），dateFrom/dateTo空、stagedFiles token/fileName/fileType/location/selected；可勾选，用户只看到文件名和选中状态。

### 更新履历 history

ID（P0内部键，不单列显示）、action（P1标题）、UpdateDetail（长文P1）、UpdateDate（yyyy-MM-dd HH:mm:ss P2）、UpdateRecoder（P2）。BasicUpdateTable where TID LIKE '%PMID%' AND Type=Product，ID DESC；20条max50。没有编辑历史动作。

## 4. 筛选搜索排序与Tab

筛选6项：name产品名称空、model规格型号空（自由文本LIKE，字面“All”是文字、不能当不限）、category产品类别All、classify分类All、sort小类All、producer厂家All。筛选候选前3层从ProductTable distinct（分类受category、小类受classify），厂家同表按Producer；编辑候选从ProductCategoryTable distinct（分类受editCategory、小类受editClassify），不能混为同一字典。

category改变清classify/sort，classify清sort；厂家变化不清自由文本model（最新代码已修复）。全部无条件禁止，至少文字/非All picker一项。按ProductName ASC,PMID ASC分页20；无列表Tab。产品抽屉已有id才显示基础信息base/资格文件attachments/更新履历history三Tab；新增只有base。设备类别启用分类和小类；服务/配件启用分类但禁小类；其它两者禁用。编辑保留不在候选的历史原值作临时候选；服务端只校验长度/有值，不校验属于ProductCategoryTable字典。

## 5. 交互操作清单

|操作|条件/确认/API|反馈与副作用|
|---|---|---|
|核心筛选/重置/查询|6项规则、空条件Toast；GetSearchOptions/GetBrowseList|基础通用行为见directory-shared.md，结果摘要/空态/重试|
|核心新增/查看产品|newProduct清空、默认FirstSale=Y；openProduct GetProductDetail|失败抽屉“详情暂时未加载成功/重试加载”，不伪装空产品|
|核心编辑保存|saving/productLoading阻止重复；modal标题“确认保存产品资料？”，正文“确认后将保存本次操作。”；SaveProduct含10基础键/id|后端名称+型号必填、类别联动必填、长度、Y/N、名称型号重复（仅新建/改名改型号）、varchar型号字节；新增PM日期+流水最大99，锁防冲突；成功Toast“产品资料已保存”、列表reload、详情reload；写日志|
|核心首营审核|canAudit && firstSale=Y && status空且!productDirty；department.IndexOf(M)>0或IndexOf(S)>0；modal标题“确认首营审核？”同正文；AuditProduct(id)|服务端相同角色和状态检查，更新FirstSaleStatus=已审核+日志；已审核/无需审核拒绝；列表与详情刷新|
|资格/履历切Tab|已有id；首次分页加载，scrolltolower追加；重试|GetProductAttachments/GetProductHistory；不会把GetDetail测试嵌套数组当真实列表来源|
|上传文件|file-upload-picker；30MB以内非空；UploadProductAttachment multipart参数为id、会话标识、originalName、file|暂存票据绑定产品和账号；依次上传默认选中；失败Toast，原staged成功项保留|
|勾选/保存附件|类别、有效开始/结束、token选中；modal“确认保存所选附件？”同正文；SaveProductAttachments|类别白名单、日期格式/from<=to；至少1token、归属；去重location；写BasicAttachFileTable Type=Product、CreatDate=NULL +日志；清staged，附件列表reload|
|危险删除附件|canDeleteAttachment=department含M或S（>=0）；modal“确认删除此附件关联？”同正文；DeleteProductAttachment(id,attachmentId)|限定TID/Type当前产品；删关联+日志，物理文件不删；刷新附件|
|打开附件|GetProductAttachmentLocation(id,attachmentId)|图片URL直previewImage（png/jpg/jpeg/gif/bmp/webp）；其它下载后openDocument；不支持modal“暂不能预览此格式/可以复制附件链接后在浏览器打开。”确认“复制链接”，只有用户确认才写剪贴板|
|取消/关闭/返回|saving或uploading不关；其它closeSheet|没有dirty离开确认，未保存productDirty可被关闭丢弃；dirty仅阻止审核|

无删除产品主档、批量、导入/导出、编辑/删除历史操作。API会话/员工/TEST拒绝均后端再次执行。

## 6. 状态与边界场景

列表公共加载/空/失败重试、候选失败；详情独立loading/productError；附件/履历独立loading/empty/retry/more。canAudit无角色不显示；有未保存productDirty显示提示并禁止审核。保存/审核/附件操作先锁saving再确认，captureProduct含产品ID/sequence/session/page可见性，迟到返回不覆盖新产品；下载也绑定sheet状态。后端空日期先转换再ISNULL，不伪造1900日期；产品不存在拒绝。深链id可只开详情，无列表查询。测试值不允许写/上传。未接DB，不能推定真实字节容量、附件历史路径是否存在。

## 7. Web端对照说明

|分类|旧内容 vs 当前|证据/需确认|
|---|---|---|
|已还原|6筛选、名称型号自由文本（含字面All）、查询/编辑两套分类字典、9编辑业务字段+只读审核状态、资格和更新履历|PC ProductBrowse:531-818、928-1207；当前directory-page/product-methods/Service.Product|
|已还原|首营按department且IndexOf>0、删除按department M/S，非Authority；当前后端二次验证|旧ProductBrowse:1295-1324、附件删除事件；新Product.cs:13-15、LegacyProductFiles:76-84|
|新增|新建/改名重复验证和序号锁、型号varchar字节检查、TEST只读、附件票据|旧ModelBlur:1102-1127只前端重复查询；新SaveProductAsync:44-67|
|部分还原/无法确认旧保存|旧第四Tab“生产厂家信息”有6输入：单位名称Tax_name、纳税人识别号Tax_registration、地址Receipt_add、电话Receipt_phone、开户行Bank_deposit、银行账户Bank_account；当前无该Tab/6字段/厂家信息保存|旧ProductBrowse:392-418、912-916；保存EditorNew=PM分支:1223-1287调用外部HandlerBasic.SaveCustomerTax，但本页没有CustomerID及Tax_Name_old等变量定义/加载，正常保存可能先报未定义；新WXML:7只有三Tab，后端无产品厂家税务契约。前端字段入口未迁移事实明确，旧可成功保存与产品如何绑定厂商无法确认，需真实旧业务契约而非编厂家关系|
|平台差异|旧列表Remarks1列引用未在SELECT生成，当前正确显示Remarks；旧客户端10/25/50与排序→20条上拉固定排序|旧:701、808-809；新ProductFields；记录修正事实，不恢复旧空列|
|平台差异|浏览器附件window.open→微信预览及复制链接替代，当前无浏览器打印/导出入口|具体替代见第5节|
|无法确认|ProductCategoryTable实际候选值/层级、历史未知firstSale/类别数据、IIS/session额外鉴权|未查DB，不编示例产品|
