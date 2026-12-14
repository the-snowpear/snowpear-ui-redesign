# 手册、FSM、维修报告与公司文献业务输入包

> 2026-11-29采集；不读取WXSS/CSS，不写视觉建议。仅读当前页面、共用工具、Controller/Contracts/Service/SQL和权威旧HTML/handler，未下载真实资料。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0核心识别、P1主要、P2支撑/隐藏。

<a id="library-common"></a>
## 包内公共业务边界

- 四route都显式withPageAuth；有效绑定员工才能进入，后端业务接口校验WeChatUserInfo/HRPersonalInfoTable及14天会话。未追加区域/BU/个人负责设备数据范围；不编“维修工程师”专属角色。
- 页面访问日志POST `/api/Document/SaveUsedlog`，输入page/platform/width/height/mobile/phone/os/tablet，Name/Login/RecodeDate由服务端生成，写UsedlogTable。资料页是只读内容，但访问/报告附件阅览会产生日志副作用；本采集未执行。
- 文件源可为路径或URL；页面拼成服务器资源URL后下载。PDF/Office通常openDocument(showMenu=true)，不能把“可在微信打开”写成已验证所有格式；静态文件物理存在/授权策略未运行验证。四页没有通用文件上传、重命名、分类维护、删除文件的入口。
- 查询页公共分页 `list,totalCount,pageNo,pageSize,hasMore,warnMany,mode,resultTitle,resultLimit`；只页统计总数，不是业务KPI。测试模式后端真实第1页前置测试资料卡、同步count/hasMore；选项不注入，写接口拒TEST/test-card-debug。手册静态树不是业务卡片测试工厂。

## /pages/Document/ManualBrowse/ManualBrowse

### 1. 页面定位、目标、谁用与一秒信息

- 按品牌/设备/分类查找维修手册与培训资料，打开文件。只有目录与阅读，不是维修工单或设备台账详情。
- 核心：目标型号/文档标题及其所在目录。来源是包内 `manual-tree-data.js`，版本1.2.250811.01，注释明确从权威旧 `待移植/TQM/document/ManualBrowse.html`提取；无手册列表API/业务SQL。
- 准入为有效员工；每次打开文件前再次ensureReady验证会话。文件URL本体未携业务session，不能据此宣称每次文件下载都有服务器资源权限校验。

### 2. 入口出口与刷新

- Home资料文档“手册”→完整route，无query；深链同守卫。没有每份手册子route；目录节点展开与文件打开都本页行为。
- 返回navigateBack1，栈为空reLaunch Home。onLoad/onShow检查会话并保留本页目录展开/滚动；账号变化重记访问日志；无下拉刷新/服务端同步目录按钮。
- 文件打开后的微信原生文档/分享页返回此页，不重建树；onUnload中止下载并清计时器。证据ManualBrowse.js:467-548,1051-1149。

### 3. 全量字段与静态目录

|中文/准确键|类型/格式单位|优先级|展示/编辑/必填|来源、空/长文本|
|---|---|---|---|---|
|节点ID `tree[].id`|string|P2|隐藏，节点操作必需|包内唯一ID|
|节点名称 `title`|string|P0|只读|品牌、设备、分类或文件标题，完整绑定不做JS截断|
|类型 `type`|brand/modality/model/category/file|P1|结构条件|file或非空path视文件|
|路径 `path`|原始路径string|P0|隐藏、打开必需|文件逐目录段encodeURIComponent，保护空格/&/#；目录空|
|扩展 `fileType`|pdf/xlsx/csv/xls/zip/txt/pptx/doc|P1|只读文件种类|来自静态树，不推断所有类型可原生打开|
|子项 `children[]`|节点数组|P1|展开/收起|目录结构；无子项不可展开|
|图标来源 `iconKey`|string|P2|静态元数据|当前页面另由type/fileType生成iconKind，非业务字段|
|文件数 `fileCount`/摘要summaryText|int份|P1|只读|递归计path文件，不是直接子项数|
|直接子数 `childCount`|int项|P2|隐藏|与递归文件数不同|
|选定品牌 `activeBrandId`|string|P1|交互状态|点击同品牌取消选择|
|搜索 `keyword`/`_appliedKeyword`|string|P0|输入非必填|trim首尾，忽略大小写；输入草稿与提交区分|
|展开 `_expandedMap`/`expanded`|id→bool|P2|交互|默认仅显示3个根品牌折叠|
|下载中 `activeDownloadId`|string|P1|显示“打开中…”|全页只允许一个下载|

业务源6键（id/title/type/path/fileType/children），iconKey是辅助。静态330个文件、75个非文件节点；文件扩展完整为pdf/xlsx/csv/xls/zip/txt/pptx/doc。2026-11-29用Node仅解析静态JS和旧HTML href核对：旧330路径、新330路径，missing=[]、newOnly=[]（大小写原样保留，包含旧小写/upload路径）。未请求文件本体。

自包含目录范围（数字为递归文件数，不是统计业务指标）

- CANON 284：CT264，XR20。
  - CT/Alexion Access17：Training10、Manual6、Note1。
  - CT/Alexion Advance39：Training34（System3、Gantry2、Couch1、X-ray4、DASDetectorDCA19，其中Offset and output samples14、Console3、Operation_Software2）；Manual5。
  - CT/AquilionCXL20：Training9、Manual11。
  - CT/Aquilion PRIME30：Training12、Service Manual12、Operation Manual6。
  - CT/Aquilion Lightning59：TSX-035A47（Training35：System5/Gantry8/Couch1/X-ray5/DASDetectorDCA9/Data transmission unit2/Console1/Operation_Software4；Manual12）；TSX-036A12（Training5、Manual7）。
  - CT/Aquilion ONE99：Training95（Aquilion ONE Vision TSX-301C55：System8/Gantry4/Couch1/X-ray2/DASDetectorDCA28，其中Output and offset samples24/Data transfer1/Console2/Operation_Software9；Aquilion ONE TSX-301C-6~8共31：System3/DetectorDASDCA3/Data transfer1/Console3/Operation_Software21，其中Samples from TSX-301C-6CA15X2064共15；Original Engineering notes backup9）；Manual4。
  - XR/IME-100L11、INFX8000-9000共9。
- UNITED IMAGING40：CT27（uCT510五份、uCT512五份、uCT530十份、uCT760七份）；XR6；MRI7。
- HOLOGIC6：操作手册1、维修手册4、培训手册1。

以上是全部目录/分类能力；330个文件是资料记录，不作为330个新增表单/路由。

### 4. 搜索、筛选、默认、排序分页

- 搜索title或path的小写包含；匹配文件保留祖先，匹配目录标题但子文件无命中时保留其完整原子树。自动展开匹配祖先与品牌根。空搜索恢复原目录、全部折叠。
- 品牌快捷选项完整3个：CANON、UNITED IMAGING（标签联影）、HOLOGIC；点品牌清搜索、收其他品牌、展开目标并滚入；再点同品牌收起。
- 无后端筛选、分页、业务Tab、排序控件；按静态树原序。总数为当前过滤树文件数，没搜为330，非网络返回条数。

### 5. 所有操作、文件打开与反馈

动作族9项：搜索展开/收起、输入草稿、搜索按钮/回车、清空、品牌选择/取消、目录开/关、文件打开、认证重试、返回。
- 核心文件打开前确认session；路径空“文件地址暂不可用”、无服务地址“未配置服务地址”；下载45秒。pdf/doc/docx/xls/xlsx/ppt/pptx用openDocument显式fileType；本树其余csv/zip/txt用wx.shareFileMessage(可用时)分享下载临时文件，保留原文件名。
- 原生分享用户cancel静默，不覆盖剪贴板；不支持/下载失败/打开失败复制链接并提示“无法直接打开，已复制链接”或“文件分享失败，已复制链接”。剪贴板失败“打开文件失败”。
- 无上传/替换手册/删除/批量下载/导出/审批确认；没有操作确认弹窗。

### 6. 边界

首次目录数据本地立即可用，认证过程与网络文件下载是不同状态。空搜索结果“未找到匹配手册/请调整关键字后重试”；下载单互斥；页面卸载abort。动画中的树点击阻断不改变业务范围。手册目录静态，服务器增文件不会自动出现，需要源目录提取更新；本轮只验证路径集合，无文件可下载性证明。TEST不是本地伪造目录数据，也无测试文件写入。

### 7. Web逐项对照

旧 `待移植/TQM/document/ManualBrowse.html`直接品牌/设备/分类折叠及330个Upload文件链接，部分经pdfjs viewer，部分直链；无业务查询handler，Uselog是独立日志。一级模块资料文档。
- 已还原：330路径逐项静态匹配0遗漏，目录分类完整；新继续原文件路径，不根据扩展名删除zip/csv/txt。
- 新增：本地title/path搜索、品牌快速定位、递归计数、认证重试。
- 平台差异：浏览器pdfjs/直链→微信openDocument；无法原生打开→临时文件分享/复制链接。不能承诺等价内嵌预览zip。
- 无旧上传/分类维护/删除接口可恢复；不得把实际只读目录扩成文件管理系统。

## /pages/Document/FSMBrowse/FSMBrowse

### 1. 定位、目标与核心信息

查询FSM技术文档并打开原件。有效员工不按区域限制；核心FSM_No、颁发日期、subject、Model、category。GetFsmSearchOptions/GetFsmBrowseList→FsmBrowseService→FSMCT_Table；无修改/上传接口。

### 2. 入口出口与刷新

Home资料文档FSM完整route无query，深链接同准入；默认mode=default加载，不自动开搜索。卡片直接下载文档，无详情route。返回先关搜索再navigateBack，无空栈Home兜底。onShow不重载已初始化列表，session变化重新reLaunch；下拉按default或search已用条件，触底50；搜索成功关抽屉，失败保持。

### 3. 全字段表

|中文/准确键|类型/格式|优先级|展示/编辑/必填|来源/空行为|
|---|---|---|---|---|
|ID `id`|string|P2|隐藏|FSMCT_Table.ID|
|文献号 `fsmNo`|string|P0|标题只读|FSM_No，空—|
|主题 `subject`|string|P1|恒显只读|subject，空-|
|型号 `model`|string|P1|恒显只读|model，空-|
|类别 `category`|string|P1|恒显只读|category，空-|
|路径 `location`|string|P2|隐藏，打开必需|原路径/URL，不是业务route|
|颁发日期 `issueDate`|yyyy-MM-dd|P1|非空显示|issue_date|
|相关部件 `partsnum`|string|P1|非空显示|partsnum，长文本无JS截断|
|筛选 `filters.fsmNo/model/subject/dateFrom/dateTo/category/partsnum`|7键string|P1|可输入/选择非必填|model/category为数据库distinct+All，默认All，其余空|
|模式 `mode`|default/search|P2|隐藏|页面默认default，提交search|
|凭据 `sessionId`、分页|string/int/bool|P2|隐藏|50/页，最大100|

业务条目8键，筛选7键；无编辑表单。选项不是固定的行业机型清单。

### 4. 所有搜索、默认、排序分页

default无where全表按issue_date DESC；search先ID>0，fsmNo/model/subject/category/partsnum均LIKE包含并AND，日期CONVERT yyyy-MM-dd严格>dateFrom、<dateTo（端点整日排除）。model/category跳过All。重置只回All/空，不自动查。无Tab/排序控件；50/页、>100软提示；同日没有ID稳定次排序，不能假定稳定页边界。

### 5. 所有操作

动作族9项：搜索开/关/拖拽/遮罩/系统返回、7字段编辑/选择、文本/日期单项清空、重置、查询、卡片打开、返回、下拉/触底、失败重试。
- POST GetFsmBrowseList `{sessionId,mode,pageNo,pageSize,filters:{fsmNo,model,subject,dateFrom,dateTo,category,partsnum}}`；options仅sessionId。
- 文件下载45秒，PDF/Office显式type打开，其他交openDocument尝试；失败复制URL“无法直接打开，已复制链接”，空“文件地址暂不可用”。无上传来源、业务写表单/确认弹窗。

### 6. 边界

[公共边界](#library-common)。初载/追加失败均可重试，WXML当前空态文案仍“未查询到相关记录”，即使hasListError为true也靠重试按钮区别；不能把空态绝对解读为数据零。选项初载失败静默，已知仅All可继续；身份错误单独处理。测试资料卡只读，打开文件无业务保存，不为测试绕过网络格式限制。

### 7. Web逐项对照

旧 `待移植/TQM/document/FSMBrowse.html:244-245,336-460`→HandlerU.GetQueryResult。一级模块资料文档。
- 已还原：8字段、两个distinct选项、7筛选、日期严格> / <、issue_date倒序、相关部件条件显示、点文件。
- 差异：旧默认TOP20，新全表分页（50/页）；旧搜索先count，>50只alert且不FSMdisplay，新>100只提示继续出结果。明确属部分还原/范围扩展，不能写“旧也只是软提示”。
- 平台差异：pdfjs viewer→下载/openDocument/复制。新增分页重试，是否接受放宽搜索阈值须业务确认。

## /pages/Document/ReportBrowse/ReportBrowse

### 1. 定位、目标、范围与核心信息

跨记录查阅维修报告、只读看内容与附件；不是报告编辑提交页。有效员工全可查、不追加区域/关联设备限制；不根据名称编职业。核心RefNo、RequesterBy、报告日期、用户/设备/故障。
- 链路GetReportSearchOptions/GetReportBrowseList/GetReportDetail/MarkReportAttachRead→DocumentController、ReportBrowseService；列表ServiceReportView、详情service_report、附件ServiceReport_AttachFileTable、阅览ServiceReport_ReadTable。

### 2. 入口出口、参数与刷新

Home资料文档维修报告完整route，无业务query；其他业务报告详情route不属于本页。卡片以refNo开本页只读抽屉，POST GetReportDetail `{refNo}`，不是navigateTo报告详情route。
- 返回先关详情再搜索，最后navigateBack无Home兜底。下拉保持当前mode/filters；触底50；详情带page-cache，seq校验防换记录回填。成功新查询才关搜索，失败保持；关详情不写报告、不刷新列表。

### 3. 全字段

|中文/准确键|类型/格式/单位|优先级|展示/编辑/必填|来源与空/长文|
|---|---|---|---|---|
|列表ID `id`|string|P2|隐藏|服务RefNo-日期-index合成|
|派工号 `refNo`|string|P0|标题/详情关联|空—，无值不打开|
|RequesterBy `requesterBy`|string|P1|非空副标题|ServiceReportView.RequesterBy，按原字段不编其岗位|
|报告日期 `date`|yyyy-MM-dd|P1|非空|recorddate|
|用户 `cusName`|string|P1|恒显，空-|ServiceReportView.CusName|
|BU `bu`、型号 `model`|两个string|P1|组合deviceText|有值用----连接，两者无-|
|故障摘要 `description`|string|P1|卡片|SQL去回车/换行/Tab/空格，反斜线变_；前端再去HTML压空白|
|故障大类 `usabstract`、小类 `detail`|两个string|P2|列表API有、mapCard未保留；详情另查|列同名|
|详情 `refNo/usabstract/detail/modelStatus/modelStatusText/description/solution/memo`|8键string|P0/P1|只读完整6行正文|空-；status D正常/A主要功能正常/B部分功能正常/C停机，空“请选择”|
|详情附件 `attachments[].id/fileName/fileType/location`|4string键|P1|打开只读|空文件名“未命名附件”；fileType来源文件种类|
|条件 `filters.keyword/refNo/requesterBy/customerName/bu/model/big/small/subject/dateFrom/dateTo`|11string键|P1|非必填|下拉All，其余空；日期yyyy-MM-dd|
|阅览写入 `articleId`、`refNo`、`sessionId`|三个string|P2|隐藏；附件ID及会话必填|Reader由session姓名取，时间服务到分钟，Abstract固定mobile/ReportBrowse|

条目10键；详情8+附件4；筛选11。描述/解决方法/memo是旧富文本经后端与前端去标签后纯文本、保留段落换行，脚本/style移除，内嵌图片不随正文呈现；附件图片单独预览，不混为富文本已完整恢复。

### 4. 搜索、默认、排序分页

- default全表按recorddate DESC；search refno IS NOT NULL，再组合：RefNo、RequesterBy、CusName、BU、Model、usabstract、detail、description LIKE AND；keyword在refno/usabstract/detail/description/CusName/Model/solution/RequesterBy八列OR，与其他AND。
- 日期recorddate格式日期严格>from、<to，非包含边界。五动态列表BU/大类/小类/Model/RequesterBy一次同源读取后去重升序，保留前后空格区分；页面请求前又normalizeString会trim，空格边界未实测。
- 默认所有picker All、空keyword/文本/日期；重置只改草稿。50/页、最大100，>100提示，旧后端无过滤排序控件。附件按FileName ASC。

### 5. 所有操作与副作用

动作族11项：搜索开/关/拖拽/遮罩/系统返回、文本输入/清空、5picker选择、两日期、重置、查询、卡片详情、详情关闭、附件打开、返回、下拉/触底/错误重试。
- 核心列表POST `{sessionId,mode,pageNo,pageSize,filters}`；详情POST `{sessionId,refNo}`，没有可改输入/保存按钮。
- **附件阅读会写日志**：先POST `/api/Document/MarkReportAttachRead` `{sessionId,articleId,refNo}`，成功才下载/预览。失败提示“记录附件阅览失败，暂无法打开”或后端错误，不绕过日志。
- 图片类型/扩展→下载后wx.previewImage临时文件；PDF/Office→openDocument(showMenu)，下载/打开失败复制链接。日志ArticleID来自附件id、Reader来自当前姓名、ReadTime服务端分钟、Abstract=mobile/ReportBrowse；只是阅读日志，不改变工单/报告状态。
- 无上传、删除、编辑报告、导出、打印、批量、评论或审核。无确认弹窗。

### 6. 边界与测试

- 列表加载、空/失败重试、追加重试；详情请求失败正文清空/Toast，详情抽屉无独立重试按钮，需关闭重开；接口没找到service_report行也可返回空正文+该RefNo附件，不等于报告内容完整。
- TEST详情后端给完整示例与测试附件；MarkReportAttachRead明确拒TEST/test-card-debug→“测试卡片不允许写入阅览日志”，因此测试附件按正常前端链会被拒读。这是只读拒写分支，不允许为了预览跳过Mark。
- 服务MarkAttachRead只校验articleId非空并写入，不在该函数核验附件归属refNo；refNo当前主要用于测试拒写而不是SQLwhere。不能宣称已有按RefNo强关联日志校验。
- 文件API权限和静态下载链接是两层；未验证生产文件与隐私授权、富文本内嵌图实际存量。

### 7. Web逐项对照

旧 `待移植/TQM/document/ReportBrowse.html:334-337,495-623,627-739`→HandlerU.GetQueryResult/execstrSQL。一级模块资料文档。
- 已还原：RefNo/人员/日期/用户/BU/型号/摘要；故障大类/小类/设备状态/描述/解决方法/备注与4个附件键；11项搜索、8列keyword、日期严格> / <、先阅览日志成功才打开。
- 差异：旧默认TOP10，新全表50分页；旧keyword单独查询且不与高级条件AND，新同抽屉组合AND；属于范围/组合逻辑差异，需确认。
- 平台差异：旧描述/solution/memo用`.html`可呈现富文本，新纯文本丢内嵌图片/链接/结构，只保留文字换行；不得称视觉差异而忽略功能性图片/可点链接丢失。
- 已还原旧>100警告仍显示结果；新增分页/重试；旧PDF viewer/new window转微信预览/打开/复制。

## /pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse

### 1. 页面定位、目标、使用者与一秒信息

公司文献检索/打开，不是公司主体维护。有效员工无区域分档；核心编号+文件名称、类别/状态、颁布/生效日期。GetCompanyDocumentBrowseList→DocumentController.cs:532+→CompanyDocumentBrowseService→DocumentView，后台以固定白名单参数化SQL。不开放文献维护。

### 2. 入口出口与刷新

Home资料文档公司文献完整route无query；默认最近更新10条，不自动搜索；卡片直开文献，无详情route。返回先关搜索再navigateBack无Home兜底。onShow仅同步页面，不自动刷新数据；触底只search模式hasMore时续页；无onPullDownRefresh业务。新查询成功关搜索，失败保持。

### 3. 全字段表

|中文/准确键|类型/格式|优先级|展示/编辑/必填|来源、空值与长文|
|---|---|---|---|---|
|记录ID `id`|string|P2|隐藏|DocumentView.id|
|文件编号 `fileId`|string|P0|标题|FileID|
|文献类别 `fileType`|Rule/ISO/Law/Sample/Other或库值|P1|卡片|显示规章制度/质量认证/法律法规/单据样本/其它；未知值原文，空—|
|原文件名 `fileName`|string|P1|名称fallback|FileName|
|显示名称 `displayName`|string|P0|与fileId用--组成标题|文件名称，空回fileName，整体空—|
|路径 `location`|string|P2|打开必需隐藏|Location|
|描述 `detail`|长string|P1|非空显示|Detail，无JS截断|
|录入日 `uploadTime`|yyyy-MM-dd|P2|接口有、当前前端丢弃|UploadTime，仍可作日期筛选|
|上传人 `uploader`|string|P2|接口有、WXML不展示|Uploader|
|备注 `remark`|长string|P1|非空显示|备注|
|颁布日 `issueDate`|yyyy-MM-dd|P1|恒显，空-|颁布日期|
|生效日 `effectiveDate`|yyyy-MM-dd|P1|恒显，空-|生效日期|
|失效日 `expiryDate`|yyyy-MM-dd|P2|接口有、当前前端丢弃|失效日期|
|失效原因 `expiryReason`|string|P2|接口有、当前前端丢弃|失效原因，可keyword匹配|
|所属公司 `company`|string|P1|非空显示|Company|
|状态 `status`|Normal/Lose/Cancel|P0|卡片只读|strStatus；空默认Normal正常，Lose失效、Cancel作废；未知原文|
|条件 `filters.name/type/status/dateField/dateFrom/dateTo/keywords`|7string|P1|非必填输入/选择|下一节枚举|
|模式/凭据/分页|mode,sessionId,pageNo,pageSize|P2|隐藏|default=TOP10结果；search20/页最大100|

接口条目16键，当前卡片可见内容10类（编号、名称、类型、状态、颁布、生效、公司、描述、备注及可用文件路径动作）；4个接口补充字段未呈现，不能编详情抽屉。

### 4. 所有筛选、默认、排序分页

- name在FileName/文件名称OR LIKE；type精确：All全部、Rule规章制度、ISO质量认证、Law法律法规、Sample单据样本、Other其它。
- status All/Normal正常/Lose失效/Cancel作废，搜索默认Normal；Normal匹配Normal/空/NULL，Lose/Cancel精确；default最近10本身不加Normal过滤，可能包含失效/作废。
- dateField四项issueDate颁布、effectiveDate生效、expiryDate失效、uploadTime录入；默认issueDate；所选列转yyyy-MM-dd >=from且<=to，含边界。后端可选列缺失时日期条件不加入，须实际列存在才保证生效。
- keywords八列OR：FileName/FileID/FileType/Detail/备注/文件名称/失效原因/Company；与其余AND；保留LIKE通配符语义。默认空文字/日期，All类型；reset回默认草稿不查询。
- default UploadTime DESC、id DESC，固定返回最多10且totalCount=min(真实总数,10)、hasMore=false；search id DESC，20/页，>100软提示。无Tab/排序控件。

### 5. 所有操作

动作族8项：搜索开/关/遮罩/拖拽/系统返回、文字输入/清空、3picker选择、两日期、重置、查询、卡片打开、返回/触底/错误重试。POST `{sessionId,mode,pageNo,pageSize,filters}`，无options API（枚举本地常量）。
- 文件下载45秒，Office/PDF显式type打开（docx映doc、xlsx映xls、pptx映ppt），其余openDocument尝试；失败复制URL。无上传/修改类别/失效/作废/删除按钮，状态筛选不是可改状态动作，无确认文案。

### 6. 边界与TEST

[公共边界](#library-common)。空和失败明确不同标题/重试，追加不丢数据。默认10不是全库数量；设计不能拿它当企业文献总量。未知状态原文保留；空按正常。TEST后端完整字段+测试路径，按普通卡片打开；无写本体。物理文件鉴权/失效文献是否可下载只据当前链路未额外阻断，不能自定失效就禁用。

### 7. Web逐项对照

旧权威 `待移植/TQM/document/DocumentBrowse.html:245,257-395`→实际HandlerU.GetQueryResult；一级模块资料文档。
- 已还原：旧SELECT16字段全部在接口；旧卡片实际呈现的编号/文件名称/类型/状态/颁布/生效/公司/描述/备注与打开路径均存在；上传人/录入日/失效日/原因旧也未在卡片展示，不能误报当前单方面删除。
- 已还原：默认TOP10、搜索7键、Normal含空/NULL、关键字八列、搜索id倒序。旧count函数GetDocumentList有>100阻断，但SearchSumbit实际直接调用Documentdisplay，当前同样不硬阻；不以死函数冒充旧实际行为。
- 日期差异：旧直接datetime列<=结束日零点，新CONVERT日期<=整日，可能包含旧结束日白天记录；需日期时间样本确认是否为预期平台替代。
- 平台差异/新增：search20分页、软提示/重试、文件直链→下载openDocument/复制链接。旧无公司文献上传/删除业务入口，当前不应补造。

## 本包逻辑差异、未明确契约与确认方法

- LIB-Q1 FSM默认20→全表、搜索>50阻断→>100软提示；维修报告默认10→全表。证据旧TOP与实际搜索分支、新ServiceSQL已给。需要业务决定是否保留放宽，不替用户定范围。
- LIB-Q2 维修报告纯文本替代旧`.html`，若有内嵌图片/链接会缺功能内容；确认方法只读取含img/a/table的真实报告样本并比较文字、附件与内联图片是否同源，不能一概归视觉。
- LIB-Q3 公司文献日期结束日口径与旧datetime直比差异；指定有时间的日期样本只读比对两个条件再确认。
- LIB-Q4 手册330路径静态完全覆盖不代表文件部署完整；可后续经允许对目标清单做只读存在/HTTP检查，但本轮没有下载或外网请求。当前不新增上传/删除/分享给群功能。
