# 目录组公共契约（源码采集基线）

采集日期：2026-11-29。仅静态源码；未连接数据库、未启动服务、未调用微信开发者工具。本文供客户、公司、设备、产品页面引用，不是新增 route。本文及本组文档不采集样式。

## 来源与范围

- 小程序根：`Senparc.Weixin.WxOpen.AppDemo/`；后端根：`Senparc.Weixin.Sample.WxOpen/`。下文 `pages/`、`utils/` 相对此小程序根，`Controllers/`、`Services/` 相对此后端根。
- 客户/医院、安装设备、供应代理商、产品的权威旧来源是 `D:/Project/webdatabase/TQ/CustomerBrowse.html`、`CustomerDetail.html`、`SaledApparatusBrowse.html`、`SaledApparatusDetail.html`、`CompanyBrowse.html`、`CompanyDetail.html`、`ProductBrowse.html`。映射见 `docs/legacy-page-source-map.json:3-9`。这些 PC 页面 `/tools/*.ashx` 实际对应 `D:/Project/webdatabase/tools/`，不拿仓库同名 handler 替代。
- CRM与员工通讯录来源为仓库 `待移植/TQM/crm/`、`待移植/TQM/home/Directories.html`、`PersonalInfo.html` 及仓库 `待移植/tools/`。外部 TQM 不能代替仓库版本。
- `Other/directory-page.js` 工厂只有 `user/company/device/product` 四种；员工 `quickapply/Directories` 是独立实现。供应商没有另一条独立 route。公司是 `CustomerTable.AccountIF='Y'`，客户是 `NULL` 或空串，不是登录员工。

## 公共准入与请求

- 实体7条 route 的页面包装均调用 `withPageAuth`，WXML只有 `pageAuthMounted` 成立才挂业务正文。首次检查显示 auth-state；同账号复查冻结事件但保留正文；换号拆卸/重建页面。状态包括 checking、authenticated、unauthenticated及后端授权失败；失败可点 auth-state 重试，未登录转员工绑定并保留 route/query。证据 `utils/page-auth.js:7-180`、`utils/auth.js`。
- `requestQuickApplyApi` 自动补 `sessionId`，JSON POST，15秒超时；服务地址或会话空直接报错；HTTP非2xx、HTML错误页、字符串/数组响应均拒绝；账号/环境缓存上下文改变的回包标 `discarded`。业务 `success=false` 由各页面包装继续处理。证据 `pages/Apply/quickapply/common.js:138-193`。
- LegacyDirectory/Customer/Device控制器都重新校验 BusinessSession，然后从 HRPersonalInfoTable取员工。实体 service仅允许在职状态“正式/试用”；不能把“所有微信登录者”写成页面可用人群。Directory返回 employee_ineligible，Customer/Device返回 permission_denied；参数错误 validation_failed；服务不可用503。证据各 Controller.RunAsync、各 Service.ActorAsync。
- 列表卡片的空值（null/DBNull→空串）通常显示“—”；未命名标题显示“未填写名称”；客服资料标题空则“新增用户/新增供应商”。`LegacyCustomer.Text`去首尾空白，日期转 yyyy-MM-dd；Directory卡片数字转字符串，DateTime转 yyyy-MM-dd。详情数据本体和展示占位符不能混作可提交值。
- 测试模式真实查询后首屏加入TEST卡；TEST详情是后端完整测试数据；所有写/上传拒绝TEST。本文不把测试字典或测试机型当真实业务枚举。

## 公共目录列表行为

适用 `customer-browse.md`、`company-browse.md`、`equipment-browse.md`、`product-pages.md`。

- `createDirectoryPage` onLoad建立分页器、同步筛选、加载候选、异步记录使用日志；onReady延迟420ms自动打开筛选。产品有 `?id=` 时改为打开产品详情抽屉，不自动查询列表。
- 筛选草稿与 `_applied` 已提交快照分离；重新打开回填已提交条件；重置只重置草稿，不立即查询。查询提交后关闭抽屉并重载第1页。公司允许无条件查；客户/设备/产品无有效条件提示“请选择条件查询！”。设备默认状态“使用中”本身已算条件。
- 所有自由文本筛选WXML maxlength=200。候选失败提示“筛选选项加载失败，点击重试”；候选Loading不禁止提交；字典暂缺时保留已选历史值。区域改变清省市县；省份清城市区县；城市清区县；类别清分类和小类；分类清小类；BU清设备型号；厂家仅在设备kind清型号，不清产品自由文本型号。证据 `directory-page.js:80-110`。
- 默认固定后端排序，无前端列排序切换。前端pageSize20，后端夹1..50；总数/hasMore来自后端同where计数；上拉追加，下拉重载已提交查询；抽屉开着时不加载更多/不下拉查询。追加失败保留现有卡片并可重试，首次/整页失败清列表显示重试；无更多显示“当前查询已全部呈现”。证据 `utils/pagination.js:8-147`、`directory-common.js:89-92`。
- 点击实体卡→`/pages/Other/{UserDetail|CompanyDetail|DeviceDetail}/{同名}?id=`（encodeURIComponent）；新增→同一详情route无id。两种进入都先 `_returnRefresh=true`，onShow只有已有 `_applied` 才重载；未查询过的列表不会因返回自动查询。没有 eventChannel选择返回协议，不作为医院/员工选择器使用。
- 抽屉可遮罩、关闭、系统返回优先关闭；保存/上传时 `closeSheet`返回false，保持当前面板；列表有滚动>400的返回顶部行为（是否WXML渲染由各页决定，通用list模板未渲染此按钮）。证据 `directory-common.js:37-86`。

## 公共文件入口

`components/file-upload-picker/file-upload-picker` 统一 `bindselect` 返回 `{source,files}`；业务页再上传。点击按钮首先ActionSheet四个完整选项：“打开手机摄像头”（source=camera、wx.chooseImage compressed）、“打开本地相册”（album、wx.chooseImage compressed）、“打开本地文件”（localFile、wx.chooseFile type=all）、“从聊天记录选取文件”（messageFile、wx.chooseMessageFile type=file）。默认每次最多9项，无extensions过滤；各业务页未覆盖count/extensions。能力不存在分别提示当前微信环境不支持选择图片/打开本地文件/从聊天记录选取文件；取消选择静默，其它失败Toast并触发fail。normalized file含id/path/tempFilePath/name/size/type/source，缺名自动camera-N.jpg/image-N.jpg/file-N.ext，过滤无path项。disabled时不开选项。证据 `components/file-upload-picker/file-upload-picker.js:1-171`。文件最终保存由“已上传+勾选+确认”完成（设备主附件保存例外无二次确认），上传成功本身不是业务附件关联成功。

客户/产品文件名上限200、非空、每个≤30MB、扩展名1..10位英数；设备文件名100、扩展名≤10、每个≤30MB，设备落盘.bin而业务保留原名/类型。暂存票据绑定实体/账号，设备还绑定kind及childId；过期/不归属/路径错误均拒绝，重复token去重；保存按location去重，不重复关联。删除动作删除数据库关联，不证明物理文件删除。各页区别见对应文档的第5节。
