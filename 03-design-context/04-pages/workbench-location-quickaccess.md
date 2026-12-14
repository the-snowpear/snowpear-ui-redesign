# 我的位置、办事处与使用帮助业务输入包

> 2026-11-29仅读源码；未获取用户实际位置、未调用地图服务、未下载资料。只描述业务信息，不含布局/配色。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0核心、P1主要、P2隐藏/支撑。

## /pages/Home/MyLocation/MyLocation

### 1. 定位、目标、谁用与一秒信息

- 当前员工查看本人手机位置并同步服务器，支持重新定位与系统地图打开。它不是签到出勤列表、考勤补录/请假或他人轨迹监控；没有签到/签退时间段、地点白名单/距离考核规则。
- withPageAuth + ensureEmployeeSession；自动定位取得后就保存，不等待“提交位置”确认。核心为当前经纬度/地址和“是否已经保存服务端”，定位成功与上传成功不同。
- 链路：wx.getLocation gcj02→`utils/location.js`→POST `/api/WeChatLogin/SaveLocation`→LocationTable；地址另POST ResolveLocationAddress→LocationAddressService读取本人记录→天地图逆地理→UPDATE同记录。`WeChatLoginController.cs:773-896,904-1018`。

### 2. 入口出口、query与刷新

- Home“我的位置”完整route，无query；深链同员工准入。
- onLoad先展示账号隔离的5分钟新鲜定位缓存，然后自动重新获取/上传；onShow只同步页面，不自动再定位；“重新定位”与下拉都触发同逻辑，正在获取时忽略重复。
- 返回navigateBack1，栈空reLaunch Home。打开系统地图是微信原生wx.openLocation，不跳业务route；返回不补录或重新写考勤。
- 同页新一轮locate与账号cache token、locationGeneration隔离，旧保存/地址响应不回填新位置。地址仅在缓存locationId仍等于本次id时回填。

### 3. 全字段与精确保存契约

|中文/准确键|类型/格式/单位|优先级|展示/编辑/必填|来源、空/长文行为|
|---|---|---|---|---|
|纬度 `latitude` → latitudeText|number，度，显示6位小数|P0|只读，保存必需|wx.getLocation，范围-90至90；空--，0合法|
|经度 `longitude` → longitudeText|number，度，显示6位小数|P0|只读，保存必需|范围-180至180；空--|
|地址 `address` → currentAddress|string|P0|只读|逆地理结果；空显示MY LOCATION辅助文字，不伪造地址|
|上传状态 `uploadStateText`|string|P0|只读|等待定位/获取位置/保存当前/已保存/等待同步/未登录/未开启定位/定位超时/定位失败/保存失败|
|记录ID `id`|number|P2|隐藏|SaveLocation返回，不是签到ID|
|精度 `accuracy`|number米|P1|不单列文字；地图圈半径|radius clamp20至240；缺省60；不存到本页LocationTable精度列|
|水平精度 `horizontalAccuracy`|number米可空|P2|隐藏上传|请求DTO保留，目前旧表不独立存|
|垂直精度 `verticalAccuracy`|number米可空|P2|隐藏上传|同水平精度|
|速度 `speed`|number可空|P2|隐藏上传|无页面单位标签，DTO保留未存|
|坐标系 `coordinateType`|gcj02 string|P2|隐藏|保存请求；本页LocationTable无独立列|
|坐标偏移 `isConverted`|boolean|P2|隐藏|wx回值解析，缺失false；本页不展示/存列|
|页面来源 `pageRoute`|`Wechat/pages/Home/MyLocation/MyLocation`|P2|隐藏必填业务分流|route规范前缀Wechat/，服务以路由决定表|
|触发源 `source`|myLocationPage|string/P2|隐藏|DTO保留未单独存|
|采集时间 `updatedAt`|epoch毫秒|P2|隐藏缓存|客户端Date.now，未来/失效时间不算新鲜|
|服务时间 `serverTime` → locationTime|yyyy-MM-dd HH:mm:ss|P2|隐藏|响应成功时间，不在当前WXML显示|
|上传凭据 `sessionId`|string|P2|隐藏必需|当前session；UI不可改login|
|缓存关联 `uploadedSessionId/uploadingSessionId/uploadedAt`|string/string/epoch|P2|隐藏|区分上传状态，账号切换清|
|地图 `mapLatitude/mapLongitude/mapScale/markers/circles`|number/数组|P1|只读|由坐标/精度生成，不是后端业务字段|

位置请求完整键为sessionId、latitude、longitude、accuracy、horizontalAccuracy、verticalAccuracy、speed、coordinateType、isConverted、pageRoute、source，已有address则再带address。地址请求键sessionId、locationId、pageRoute。只有经纬度/地址/保存状态3类显性业务信息；11项位置测量/来源键另明确列出。

本页SQL插入LocationTable：页面只放行员工，login由有效OpenId绑定员工解析；但SaveLocation自身调用requireEmployee=false的会话解析，未绑定有效微信会话会回退OpenId作为login，这一服务边界不同于页面准入。RefNo=''、loca_lon=longitude不变区域性文本、loca_lat=latitude、location_result='0'、Location_Discription=address或'no position'、Localtion_type='myPositiongaode'、location_time=服务器Now。响应id/status同记录ID、address空、serverTime。地址补写按ID+login防越权。没有写SC_CalendarTable，也没有签到状态转换。

### 4. 搜索、筛选、默认、分页

搜索无、筛选无、Tab无、排序无、分页无。默认地图中心是源码固定公共城市坐标，仅占位（此包不抄具体位置），没有有效坐标时markers为空，不能解读为已定位到公司。
- location.device账号域缓存freshMs5分钟，retain24小时但allowStale=false，readCachedLocation只返回fresh；退出/换账号清理。上传状态另账号域location.upload，不能把上一账号已上传作为当前成功。

### 5. 所有操作、授权与反馈

动作族5项：自动获取并保存、重新定位、下拉重新定位、系统地图、返回（加统一认证重试）。
- **核心/隐私敏感自动定位保存**：wx.getLocation `{type:'gcj02',isHighAccuracy:true,highAccuracyExpireTime:15000}`；app.json声明scope.userLocation与requiredPrivateInfos getLocation。取得坐标后立即POST保存，15秒请求超时；初始不再弹额外业务确认，也没有授权设置引导按钮。
- 保存成功“已上传·当前位置已保存”，再静默补地址（30秒超时）。地址失败不把已上传改成保存失败，用户仍见经纬度已存；未解析地址不是未上报。
- 定位授权拒绝→“未上传·未开启定位”，超时→“未上传·定位超时”，其他→“未上传·定位失败”；有fresh缓存则保留地图但标本次失败，无缓存保留占位；网络/服务保存错→“未上传·保存失败”，位置本地仍可见。
- 打开系统地图无marker→“暂无可用位置”；有则wx.openLocation `{latitude,longitude,scale:18,name:地址或我的位置,address}`，失败“打开地图失败”。无定位清除、历史位置删除、导出/轨迹、补录/请假/签到提交。

### 6. 边界、重复提交与测试

- _locating互斥，从定位到保存结束才释放；重复按钮不会并行写多条本轮位置。新定位每次本身仍可新增记录，不按天去重。
- 只有当前cache owner、真实范围数字、非未来updatedAt才写缓存/上传；过期或旧账号skip。MyLocation页面失败不直接展示未经解析的服务器异常，状态按定位/保存拆分。
- 自动保存接口内部可能EnsureTablesInitialized含DDL，这只是源码能力，本采集未调用、不执行建表；不能把此页预览当纯无副作用检查。
- TEST/test-card-debug全局API写保护适用；本页没有后端测试坐标卡或前端假定位，默认地图不是测试个人位置。未验证微信GPS、天地图返回、服务端实际表列/运行环境。

### 7. Web逐项对照

权威旧 `待移植/TQM/home/getlocation.html:127-220`→实际Handler.ashx/myworksPositionSave(1628-1648)，一级模块我的位置。
- 已还原：高精定位、坐标/地址、地图、自动保存到LocationTable，myPositiongaode语义、服务端当前时间。
- 差异：旧先插no position，又逆地理后再次调用同insert，可能两条；新一条坐标记录后UPDATE地址，属于新增修正，不能宣称写入次数一致。
- 差异：旧请求未传login/RefNo却handler照收，新服务以员工session写login，RefNo空；真实归属来源从旧空/未传改为认证本人，需明确业务接受。
- 部分还原：旧显定位类别、精度、偏移与失败排查原文；新accuracy只地图圈、type/偏移不外显，错误改状态文字。新系统地图打开、重新定位按钮、账号缓存为新增/平台差异。
- 平台差异：高德Web定位/逆地理→微信GPS+天地图后端地址；不把位置页升级成出勤考核。

## /pages/QuickAccess/OfficeLocations/OfficeLocations

### 1. 定位、目标、权限与核心信息

- 查看办事处名称、经理、号码、邮编和地址；有效员工准入，无区域筛选限制。核心是准确办事处名称与联系方式/地址，不构造个人样例。
- POST `/api/QuickApply/GetOfficeLocations`→QuickApplyController101-131→QuickApplyLookupRepository15-34→TQUnitTable，无写该业务表。

### 2. 入口出口与刷新

Home办事处快捷入口→完整route，无query；深链withPageAuth。onLoad请求全量、访问日志page用旧 `/TQM/home/DiligentiaOfficeAddress.html`；onShow不重复读列表；下拉重载。返回navigateBack1，栈空Home。没有详情route、电话跳转或系统地图跳转。

### 3. 全字段

|中文/准确接口键 → 前端键|类型格式/优先级|展示/编辑/必填|源与空行为|
|---|---|---|---|
|记录ID `ID` → id|int转string/P2|隐藏只读|TQUnitTable.ID|
|序号 `IndexNo` → badgeText|int?/P2|前端辅助，当前WXML不显示序号|为空回数组序号，不是业务编号|
|办事处 `UnitName` → unitName|string/P0|只读|trim，空--|
|经理 `Manager` → manager|string/P1|只读|空--，不是登录当前经理|
|电话 `Telephone` → telephone|string/P1|只读不可拨号|原文字，不数字化|
|免费电话 `OtherNo` → otherNo|string/P1|只读|空--|
|传真 `Fax` → fax|string/P1|只读|空--|
|邮编 `Postcode` → postcode|string/P1|只读|准确6位数字才拆digits，其他原文，空--|
|地址 `Address` → address|长string/P0|只读|完整绑定无JS截断|
|总数 `totalCount` → officeCount|int个/P1|只读|全量rows.Count，缺回offices.length|
|凭据 `sessionId`|string/P2|隐藏必需|POST JSON|

9源字段（含ID与IndexNo），7个实际业务文字。stampKey只是根据名称城市词匹配的本地资源，不作为真实地理信息额外录入。

### 4. 搜索、默认、排序与分页

搜索无、筛选无、Tab无、分页无；全表按IndexNo ASC、ID ASC。不是按当前位置附近排序，也不是只看所在区域。

### 5. 全部操作与反馈

动作族3项：返回、下拉刷新、认证重试；自动加载是生命周期请求。WXML电话/传真/地址均纯text，无bindtap，因此当前无拨号/复制/打开地图。无ActionSheet、表单/提交确认、上传/删除。
- 初载骨架，失败Toast具体原因后offices=[]；空与失败共用“暂无办事处信息/请稍后下拉重新加载”，没有单独重试按钮。加载中阻重复刷新，finally结束下拉。

### 6. 边界与TEST

非2xx、HTML、非对象响应明确错，业务success=false也会呈现空；不能把失败空卡当数据库无办事处。后台测试模式可前置覆盖9源字段的测试办事处，数据走普通列表；没有本页写接口。号码/地址真实值属于公司信息，本包不复制。未运行真实列表/拨号/地图。

### 7. Web对照

旧 `待移植/TQM/home/DiligentiaOfficeAddress.html:171-206`→实际HandlerU.GetDiligentiaOfficeAddress(739-747)→TQUnitTable同9列、IndexNo排序。一级模块Home快捷信息。
- 已还原：名称/经理/电话/免费/传真/邮编/地址7类文字；旧也纯文字，不误报缺拨号。
- 新增：ID次序、全量计数、下拉/加载状态；平台差异员工session代替localStorage守卫。无旧有效编辑/删除/地图能力可恢复。

## /pages/QuickAccess/HelpCenter/HelpCenter

### 1. 定位、目标、权限与核心信息

- 查询系统操作说明图片/PDF，按主题查看，不是在线客服/工单/FAQ搜索。有效员工准入，GetHelpResources仅验证会话，无区域或岗位分档。
- 核心为帮助主题+资源标题/文件种类，不能用“资料整理中”空组编造已上线内容。
- POST `/api/QuickApply/GetHelpResources`，后端QuickApplyController134-168、BuildHelpResourceCategories2362-2409，本地固定元数据不是DB资源目录；只会话表读取与访问日志写UsedlogTable。

### 2. 入口出口与刷新

Home使用帮助快捷入口→完整route，无query；深链守卫。onLoad全量请求、记录旧page `/TQM/home/Help.html` 访问日志；onShow不重新取；下拉重载。返回navigateBack1，栈空Home。文件/图片在微信原生页打开，不进入本系统子route。

### 3. 全字段与完整分类资源

|中文/准确键（响应兼容Pascal/camel）|类型/格式|优先级|展示/编辑/必填|来源、空值与长文|
|---|---|---|---|---|
|组键 `key`|string|P2|隐藏|静态home/apply/audit/dispatch/crm/finance/parts/document/other|
|组标题 `title/name`|string|P0|只读|空GROUP N|
|组说明 `subtitle`|string|P1|只读|空“该模块资料正在整理中”|
|资源数 `itemCount`|int份|P1|只读|静态Items.Count；无合法数回items.length|
|资源集 `items[]`|数组|P1|只读|空组仍展示标题与说明|
|资源ID `id`|string|P2|隐藏|空help-item-N|
|资源标题 `title/name`|string|P0|可点只读|空FILE N|
|资源路径 `resourcePath/path`|string|P0|隐藏，打开必需|/Upload/Help/原文件名|
|扩展 `extension`|string|P1|种类/动作推断|由路径补取，小写|
|种类 `fileType`|image/pdf/file|P1|查看/打开动作|png/jpg/jpeg/gif/bmp/webp按image；pdf按pdf|
|打开说明 `metaText/actionText`|string|P1|派生|点击可预览图片/点击下载后打开 PDF/点击打开 EXT；查看或打开|
|总分组 `totalCount` → categoryCount|int|P2|响应/页面状态，当前WXML未单列|固定9组|
|总资源 `resourceCount`|int|P2|响应/页面状态，当前WXML未单列|当前8份|
|下载中 `activeDownloadId`|string|P1|状态“打开中”|同项防重|
|凭据 `sessionId`|string|P2|POST隐藏必需|auth|

源分组契约6键：key、title、name、subtitle、itemCount、items；源资源契约7键：id、title、name、path、resourcePath、extension、fileType，包含同义别名。UI派生不新增DB字段。完整资源枚举

|组键/标题|说明|资源标题→路径及类型|
|---|---|---|
|home / Home|首页与基础信息|登入页面→/Upload/Help/登入页面.png；主页→/Upload/Help/主页.png；工作日历→/Upload/Help/工作日历.jpg；通讯录个人信息→/Upload/Help/通讯录个人信息.png（4图片）|
|apply / 受付申请|申请流程与提交说明|受付申请→/Upload/Help/受付申请.pdf（1PDF）|
|audit / 审核确认|审核与派工确认流程|在线受付→/Upload/Help/在线受付.jpg；维修派工→/Upload/Help/维修派工.jpg（2图片）|
|dispatch / 派工管理|派工执行流程说明|派工流程→/Upload/Help/派工流程.jpg（1图片）|
|crm / CRM|相关帮助资料整理中|无资源|
|finance / 台账管理|相关帮助资料整理中|无资源|
|parts / 部品管理|相关帮助资料整理中|无资源|
|document / 资料文档|相关帮助资料整理中|无资源|
|other / 其他|相关帮助资料整理中|无资源|

### 4. 搜索、筛选、默认与分页

搜索无、筛选无、Tab无、排序控件无、分页无；按上表9组固定次序与组内原序。不按人员权限隐藏空组。资源标题不是通向相应业务页面，而是说明文件。

### 5. 所有操作、反馈与跨端

动作族4项：打开资料、下拉刷新、返回、认证重试。无写表单、确认弹窗、上传来源、删除或批量。
- 图片当前资源wx.previewImage，urls含同组所有图片，可在原生预览内左右换图片；无业务跳转。资源空“资料地址暂不可用”。
- PDF/其他先downloadFile 15秒，2xx且有临时路径才openDocument(showMenu=true，pdf指定fileType)，失败“打开资料失败”；没有复制URL/shareFileMessage fallback。仅同activeDownloadId重复点阻断，不是全页下载互斥。
- 初载骨架；空“暂无使用帮助/请稍后下拉重新加载”，失败Toast后空，缺少专用重试按钮。

### 6. 边界与测试

- business success=false时当前loadHelpResources的return分支未触发triggerContentEnter，与catch失败不同，可能首屏已加载空但未进入可见状态；真实源码差异 `HelpCenter.js:329-337`，不把它画成已验证空态。
- 没有对文件实体存在或格式做服务器查询；静态8链接可返回404，元数据成功不能证明资料可打开。用户取消预览/文档由微信处理。isSaving/重复提交不适用（无业务写），只有文件下载状态。
- TEST由后端专用 `BusinessTestModeDataFactory.cs:352-355,717-761` 为GetHelpResources首个分类items前置测试项，并增itemCount/resourceCount；若分类全空，先建测试分类。它是后端注入而非本地测试工厂。固定9组8文件为真实静态元数据口径，开启测试展示后份数会变化。未执行HTTP文件验证。

### 7. Web逐项对照

权威旧 `待移植/TQM/home/Help.html:91-144`静态9组8链接，无资源查询handler，Uselog独立日志；一级模块Home使用帮助。
- 已还原：9标题、8原文件名/路径，5空组；旧空列表现在附“整理中”说明为新增状态文案，不称原有内容。
- 平台差异：浏览器图片/文件直开→图片分组预览与PDF下载打开；新增loading/空、会话检测/下拉。无搜索/上传/在线客服旧业务缺失可证。

## 本包问题与确认方法

- LOC-Q1 位置页一条后补地址取代旧两次insert、session身份取代旧未传login，属于业务写入契约变化；确认方法：静态SQL已充分，需业务确认是否接受。若做端到端验证必须先允许位置记录写入，不能为只读采集自动执行。
- LOC-Q2 位置测量类型/精度/偏移旧显新隐藏，是否仍要求面向用户可见需决定；本包保留数据字段，不补视觉。
- QA-Q1 Help业务失败未进入空态与下载无复制fallback是已知实现事实；若修需独立授权，本轮仅记录。
- QA-Q2 办事处/帮助真实内容与文件可达性未实测；可后续获准只读读取TQUnitTable、校对资源路径，不复制个人/公司地址样本。
