# 公告通知列表、详情与发布业务输入包

> 2026-11-29静态采集，未运行接口或发送微信/邮件。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0核心、P1主要、P2支撑/隐藏。三route共用 `pages/Home/Announcement/common.js`（15秒超时、员工会话、账号上下文隔离、文件打开），不涉及视觉。

## /pages/Home/Announcement/List/List

### 1. 页面定位、使用者、目标与一秒信息

- 查看发给当前员工的公告/提醒/私信，按阅读状态筛选，再进入详情确认阅读；具备代码发布权限的人可新建。不是全公司全部信息管理台、消息聊天或任务评论。
- 有效绑定员工准入；列表 `notification n INNER JOIN notification_user mine ON notification_id=n.ID AND mine.login=当前Login`，无任何用户可借收信人筛选扩成他人全量收件箱。发布权限 `Authority.Contains(M,忽略大小写)`，包含GM/AM/PM的子串也可能命中，不能画成正式角色枚举。
- 一秒核心：标题/类型、本人已阅未阅、发布者/时间；列表已读进度是全体该信息收件人的readCount/recipientCount，不是当前用户阅读率。
- 数据链：POST `/api/HomeAnnouncement/GetAnnouncementList/GetAnnouncementOptions`→HomeAnnouncementController→HomeAnnouncementService；表notification、notification_user、HRPersonalInfoTable、WeChatUserInfo。SQL证据Service145-205、583-639。

### 2. 入口出口、query与返回刷新

- Home公告通知入口及摘要→完整route，无query；任意深链接走withPageAuth。
- 点击卡片→`/pages/Home/Announcement/Detail/Detail?id=<encodeURIComponent(id)>`；发布→`/pages/Home/Announcement/Publish/Publish`，无query。
- 返回navigateBack1，失败reLaunch `/pages/Home/Home`。详情确认已读或发布成功invalidate announcements tag，列表onShow检测变化重载“已应用查询”；下拉刷新保持快照，不把草稿过滤项误当已提交条件。
- 首次取options后加载默认未读；选项失败提示但仍loadList；触底仅hasMore且不loading时追加。证据List.js105-126、199-209、312-324。

### 3. 全量字段表

|中文/准确键|类型/格式/单位|优先级|展示/编辑/必填|来源/空/长文本行为|
|---|---|---|---|---|
|信息ID `id`|string化int|P2|隐藏导航必需|notification.ID|
|标题 `title`|string|P0|只读|空“未命名信息”，列表不做JS截断|
|正文 `contents` → contentsPreview|长string|P1|只读摘要|前92字符+…；空“暂无正文内容”；详情保留完整|
|类别 `type`|公告/提醒/私信|string/P0|只读与筛选|空“信息”|
|提醒方式 `noticeType`|No/WX/Mail/WXMail|P2|响应有，列表不显示|空No，不代表已成功送达外部平台|
|发布账号 `senderLogin`|string|P2|隐藏|notification.sender_login|
|发布姓名 `senderName`|string|P1|只读|空--；姓名首字senderInitial派生|
|发布时间 `createdAtText`|yyyy-MM-dd HH:mm|P1|只读|空--，服务器时间|
|本人已读 `isRead`|bool|P0|已阅/未阅|notification_user.is_read，null视0|
|本人阅读时间 `readTimeText`|yyyy-MM-dd HH:mm|P2|响应有，列表不单列|未阅空|
|接收人数 `recipientCount`|int人|P1|进度分母|所有notification_user该ID行COUNT|
|已读人数 `readCount`|int人|P1|进度分子|同ID is_read=1行COUNT；0分母“接收状态待同步”|
|发布许可 `canPublish`|bool|P1|发布按钮条件|options和list响应可更新|
|结果总数 `totalCount`|int条|P1|结果摘要|COUNT DISTINCT notification.ID，不是通知收件行数|
|关键词 `filters.keyword`|string|P1|输入非必填|标题/正文/发布姓名OR，转义%、_、[为字面匹配|
|标题筛选 `filters.title`|string|P1|输入非必填|title包含|
|内容筛选 `filters.contents`|string|P1|输入非必填|contents包含|
|类别筛选 `filters.type`|All/公告/提醒/私信|P1|picker|默认All，精确值|
|阅读筛选 `filters.readStatus`|unread/read/all|P0|picker|默认unread；显示未阅/已阅/全部|
|收信人 `filters.recipientLogin`|All/登录名|P1|picker|options为非离职/退休HR人员；默认All，仅附EXISTS共同收件关系|
|日期 `filters.dateFrom/dateTo`|两个yyyy-MM-dd|P1|picker可空|created_at > from零点、< to零点，严格边界|
|凭据/分页 `sessionId,pageNo,pageSize,hasMore,warnMany`|string/int/bool|P2|隐藏|默认20/页，服务最大50，>100软提示|

条目12键，过滤8键（不等于filters草稿对象的5个输入键）；canPublish与totalCount为外层控制/统计，不新增业务对象。

### 4. 所有搜索筛选、默认、排序分页

- 顶部keyword与展开组合条件同一次buildFilters提交；不是keyword覆盖其余条件。输入只改草稿，搜索按钮/键盘confirm/组合查询才请求。
- 组合项：类别、阅读状态、收信人、标题、内容、发布日期从/到；全部为AND，关键词三列OR。收信人指定某账号，只筛当前员工已可见信息中同时发给该人的项目。
- 默认“查看发给我的未读信息”，All类型、All收件人、空文字/日期。重置立即查询默认；查询合上过滤区。无业务Tab、无排序控件；服务created_at DESC、ID DESC；20分页、触底、失败页重试。

### 5. 所有操作、反馈与危险性

动作族10项：筛选展开/收起、文字输入、3picker选择、日期选择、关键词搜索、重置立即查、组合查询、卡片详情、发布入口、返回/下拉/触底/重试（恢复归一族）。
- 核心列表POST `{sessionId,filters:{keyword,type,readStatus,title,contents,recipientLogin,dateFrom,dateTo},pageNo,pageSize}`；发布按钮仅canPublish可见，事件仍检查，无权限“只有经理权限人员可以发布”。
- 没有本页确认已读、批量标读、转发、删除、编辑、上传、导出或任务评论。打开详情本身不自动标读。
- >100提示“结果超过 100 条，建议增加筛选条件”，继续分页，不硬阻断；重置/新查询重置提示标志。

### 6. 边界与测试

- 初载骨架；空“当前条件下没有信息/可以调整筛选条件，或下拉页面重新加载”；失败“加载失败/请重试刷新”加重试按钮；追加失败保留现列表。
- 服务端只按本人的mine关系可见，发布者如果没有把自己选为收件人，刚发布的项目不会出现在本人列表，但可凭ID访问自己的详情。这是列表与详情范围不同，不可假设发布后列表一定见新条。
- 选项列出全公司在职人员不等于开放他人信息；收件人列表、详情附件有业务鉴权，静态文件直链额外权限尚未运行验证。
- 真实第1页后端可加测试项；详情合成先验证session；mark/create/upload写API拒TEST/test-card-debug。前端不按测试标识本地造数据。

### 7. Web逐项对照

旧移动权威 `待移植/TQM/home/Announcement.html:442-478,565-618,935-986`→HandlerU.GetQueryResult执行notificationView查询。一级模块其他/公告通知。

|旧功能|当前|分类/证据|
|---|---|---|
|默认login=本人且is_read=0，created_at倒序；标题/正文/发布者/时间|同等核心字段，按notification+recipient关系服务端查询|已还原；新增加type、进度外显|
|旧顶部btnsearchclick只取keyword/改标题，不调用GetList也不进SQL|当前keyword有效三列搜索|新增/修复，不称旧有效搜索已还原|
|旧组合读取Worker却未用于SQL；且改成Area/Detail/Recodedate等notificationView不确定列|新收信人EXISTS有效，title/contents/created_at固定列，仍只本人可见|部分还原/旧契约不明确；需只读查看notificationView定义确认旧区域查询是否可执行，不能把旧控件当真实范围|
|发布按钮Authority含M|同服务端/前端条件|已还原；子串不是岗位字典|
|旧>100 alert后继续渲染，无分页|新>100提示，20分页|平台差异/新增|

## /pages/Home/Announcement/Detail/Detail

### 1. 定位、目标、使用者与核心信息

- 阅读完整消息、收件人阅读进度与附件，收件人本人显式确认已读。核心是正文及“是否还需本人确认”。
- 鉴权：GetDetail按ID取notification，只有当前是收件人或sender_login=本人可访问；不因Authority含M获得任意消息读取权。GetDetail不会改is_read。服务返回整份收件人名单及每人的已读时间，属于当前真实信息可见范围。

### 2. 入口出口与刷新

列表卡片携`?id=<编码>`，支持同参数深链；id空立即“公告 ID 不能为空”，无业务请求。返回navigateBack1，失败reLaunch公告List。下拉重载同id；没有前后信息切换或编辑跳转。mark成功invalidate announcements tag，返回列表自动刷新既有查询。

### 3. 全字段

|中文/准确键|类型/优先级|显示/编辑/必填|来源与空值|
|---|---|---|---|
|路由 `id`|string/P2|隐藏、必填|服务仅正整数，否则“公告 ID 不正确”|
|详情 `detail.id/title/contents/type/noticeType/senderLogin/senderName/createdAtText/isRead/readTimeText/recipientCount/readCount`|12键；string/bool/int|标题/正文/类别/发布者/时间/已读状态/进度可见，账号和noticeType隐藏|字段含义与List独立完整：title空未命名信息、contents空暂无正文内容、type空信息、senderName/时间空--、noticeType空No；readCount与recipientCount全体收件行计数；长正文无JS裁剪|
|收件行ID `recipients[].id`|string/P2|隐藏|notification_user.id|
|收件账号 `recipients[].login`|string/P2|隐藏|notification_user.login|
|收件人 `recipients[].name`|string/P1|只读|空回login再--|
|已读 `recipients[].isRead`|bool/P1|只读状态|已阅读/未阅读|
|阅读时刻 `recipients[].readTimeText`|yyyy-MM-dd HH:mm/P1|有值显示，否则stateText|未读空|
|本人 `recipients[].isCurrentUser`|bool/P1|“本人”标签|与session.login比较，不按同姓名|
|附件ID `attachments[].id`|string/P2|隐藏|BugSuggestionAttachTable.ID|
|附件名 `attachments[].fileName`|string/P1|可点只读|空“附件N”|
|类型 `attachments[].fileType`|扩展string/P2|派生fileBadge|前5字符大写，空从文件扩展推断|
|原路径 `attachments[].location`|string/P2|API字段|前端优先resourcePath|
|资源路径 `attachments[].resourcePath`|路径string/P2|隐藏打开键|绝对/相对路径规范化，不是授权票据|
|上传时间 `attachments[].uploadTimeText`|yyyy-MM-dd HH:mm/P2|只读|空“时间未知”|
|上传人 `attachments[].uploader`|string/P2|只读|空--|
|可确认 `canMarkRead`|bool/P0|按钮条件|当前是收件人且尚未读|
|确认中 `isMarking`|bool/P0|动作锁/文案|确认中…|

条目12、收件人6、附件7、权限1个；initial/readStateText/fileBadge/stateText是前端派生，不重复计业务源字段。无编辑输入。

### 4. 搜索、筛选、排序分页

搜索无、筛选无、Tab无、分页无。收件人按login ASC；附件bscode匹配`Anm<id>`或旧`notifi<id>`，按UploadTime DESC、ID DESC。进度包括所有收件行；无按部门/已读筛选。

### 5. 全部操作

动作族5项：返回、下拉重新加载、附件打开、确认已读、认证重试。
- **核心写入确认已读**：canMarkRead且非isMarking才弹“确认已读”，正文“确认已阅读这条公告通知吗？”，confirmText“确认阅读”。POST `/api/HomeAnnouncement/MarkAnnouncementRead` `{sessionId,id}`，服务只UPDATE notification_user WHERE notification_id=id AND login=当前员工；非收件人拒绝“只有信息接收人本人可以确认已读”。成功“已确认阅读”，按钮消失、本人的row更新、readCount最多recipientCount，tag失效。
- 附件图片jpg/jpeg/png/gif/bmp/webp→previewImage；其他downloadFile后openDocument(showMenu=true)，空地址“附件地址为空”，下载非200或网络错“附件下载失败”。没有复制链接fallback、附件删除、编辑/续传入口。
- 没有阅读者代签、全体标读、消息删除、回复评论；只打开正文或文件不自动完成阅读确认。

### 6. 边界

- 首次骨架；错误清detail/recipients/attachments并Toast，页面“信息加载失败/请下拉页面重新加载，或返回列表后重试”，无专用重试按钮。
- 并发detail请求由seq和cache token隔离；换账号丢旧响应。isMarking锁重复确认，但网络重试是幂等UPDATE且会重写read_time；界面只让未读确认，服务本身不检查原is_read=0。
- 测试detail由后端给完整recipients/attachments；Mark写拒测试标识；不能让测试确认改真实notification_user。静态附件URL保护/文档格式兼容性未实测。

### 7. Web对照

旧 `Announcement.html:621-731` → Temp.getNotificationDetail/readNotification(3556-3583)。旧原文/发布姓名时间、全体收件人状态/时间、附件名/类型/上传人时间均有当前字段，已还原。旧点本人姓名直接写notification_user行ID，新独立确认弹窗并用notification_id+当前login写入，平台差异/加强接口身份边界。旧详情附件只查notifi而旧发布写Anm，新两种均支持，是新增兼容修正。旧详情展示“删除”且onclick=DeleteSumbit，但本HTML/实际脚本未定义DeleteSumbit，当前没有删除能力；列为旧未接线入口/无法确认，不断言有效旧删除丢失。

## /pages/Home/Announcement/Publish/Publish

### 1. 定位、目标、谁使用与核心信息

- 向明确多选员工发布公告/提醒/私信，可选择不发送、微信、邮件或双提醒，附文件。核心是完整标题/正文、对象人数与发送方式，不是群聊天。
- 有效员工+Authority含M；页面加载options无权限提示“没有发布权限/旧系统仅允许 Authority 包含 M 的人员发布公告通知。”后返回；后台Create重复检查。附件必须本人是发布人且仍有发布权。
- 创建写notification/notification_user；可选写SendMessageTable、SendMailTable是排队记录，不保证外部通知即时送达。邮件收件地址由代码企业规则派生，不在此复制真实地址或个人名单。

### 2. 入口出口与刷新

列表发布按钮→完整route无query；直接深链也取options与验证。取消/返回navigateBack1，失败reLaunch List；保存中goBack阻断。创建成功依次传附件，全成功Toast“发布成功”，约800ms自动返回；部分附件失败弹“信息已发布/公告已保存，但以下附件上传失败：文件名。”确认“返回列表”。成功tag使List刷新。没有编辑现有公告query，也没有草稿持久化。

### 3. 全字段与隐藏提交

|中文/准确键|类型格式单位|优先级|显示/编辑/必填|来源、枚举、空值/长文|
|---|---|---|---|---|
|标题 `title`|string max500字符|P0|输入必填|计数title.length；提交trim|
|正文 `contents`|长string|P0|textarea必填|maxlength=-1，换行保留，服务trim与CRLF→LF|
|类别 `type`|公告/提醒/私信|P0|picker必选|options.types，默认第1项公告|
|提醒方式 `noticeType`|No/WX/Mail/WXMail|P0|picker必选|不发送/微信通知/邮件通知/微信+邮件通知，默认No|
|收件账号 `recipientLogins[]`|string数组|P0|多选至少1|本地Set去重，后端忽略大小写distinct，再验证仍非离职/退休|
|人员组 `workerGroups[].department`|string|P1|展开/收起|HR.department，空未分组|
|人员 `workers[].login/name`|string各一|P1|勾选|名字空回login，按部门/name/login来源顺序|
|人员搜索 `workerQuery`|string|P1|输入非必填|本地姓名/登录名不区分大小写包含，不向服务器查询|
|已选人数 `selectedCount`|int人|P0|只读|Set.size，跨搜索保留|
|待传附件 `attachments[].id/path/tempFilePath/name/size/type/source/displaySize`|8键|P1|名称/大小可见，可移除|源file-upload-picker；size未知“大小未知”，B/KB/MB格式|
|创建回执 `data.id/message`|string两键|P2|id隐藏|ID用于后续multipart；缺id提示服务未返回公告 ID|
|会话 `sessionId`|string|P2|所有提交隐藏必填|不得采用输入员工身份|
|上传字段 `file` 与formData.id|文件/string|P2|隐藏必填|一文件一请求；后端关联bscode=Anm+id|

用户正文表单5类（标题、正文、类别、提醒、人员），人员搜索1；附件8个前端元数据键。发布无区域字段、审批人、定时发送时间或有效日期输入，不能增加隐藏必填。

### 4. 搜索、默认、排序、分页

- 无正文搜索、业务筛选、排序、Tab、分页。人员搜索只本地names/login，按department组，首组默认展开；过滤保留非可见已选账号。
- 全选当前结果只加所有visibleWorkers；清空已选清整个Set；某组checkbox事件仅修改该组当前可见员工，不清隐藏搜索结果。
- 附件默认0，最多9由前端slice；每个≤20MB，未知size先放行交服务校验。后端只有单文件20MB及请求21MB上限，未限制同公告总附件9。

### 5. 操作、确认、上传与反馈

动作族12项：标题输入、正文输入、类别选择、提醒选择、人员搜索、组开关、勾选人员、全选当前结果、清空已选、选择/移除附件、确认发布、取消/返回。
- **核心/危险发布**：前端isSaving或_announcementCreated禁止再建；五类值缺失“请完整填写标题、内容、类别和接收人员”。弹窗“确认发布”，内容 `将向 N 人发布“标题”，确实要继续吗？`，确认“确认发布”。POST `/api/HomeAnnouncement/CreateAnnouncement` `{sessionId,title,contents,type,noticeType,recipientLogins}`。
- 服务title≤500、allowedTypes/noticeTypes白名单、收件人全量仍有效；失效一人即事务回滚并返回“部分接收人员已失效，请刷新人员列表后重试”。成功notification+每人独立is_read=0，同事务写可用通知表。消息表不存在时可跳过该提醒，不能在设计验收中把“已发布”写成“已送达”。
- 选择附件ActionSheet完整四来源：“打开手机摄像头”“打开本地相册”“打开本地文件”“从聊天记录选取文件”。camera/album用compressed chooseImage；本地wx.chooseFile能力检测，无能力提示，不冒充聊天；取消静默。
- 超20MB前端忽略并“已忽略超过 20MB 的附件”；超9截前9并“最多选择 9 个附件”；移除只删未上传本地列表，无确认，saving不允许。发布前不上传。
- 创建完成后设置_announcementCreated，再按当前附件顺序wx.uploadFile `/api/HomeAnnouncement/UploadAnnouncementAttachment`，`name:'file',formData:{sessionId,id}`。服务原名Path.GetFileName、随机文件名、`Upload/Help/Announcement/yyyyMMdd`，写BugSuggestionAttachTable(bscode=Anm+id,FileType,FileName,Location,UploadTime,UpLoader)，存失败删除本次物理文件。
- 附件失败不回滚已创建公告；给出确切失败文件名再返回列表，无当前页重传入口/已发布详情续传入口。确认回调再次互斥，防多个确认框重复建。

### 6. 边界与TEST

- 首次配置骨架，业务失败Toast，canPublish未true时显示“当前账号不能发布”；配置网络失败可造成与无权限同一空态，不能当服务器明确forbidden。无发布配置重试按钮，重进可重新加载。
- 发布中有遮罩/isSaving锁、完成实体后_announcementCreated永久阻重复建；即使附件失败也不会第二次建实体。发布成功但缺返回ID会停在已创建锁态，不能认为没有副作用。
- 用户发送权限、通知方式不是微信订阅授权（本页不调用requestSubscribeMessage）。微信/邮件仅队列表写，发送器结果不在本route。
- 全局写保护拒TEST/test-card-debug请求；文件上传20MB服务端复核，9数是客户端限制不是权限策略。内容无敏感词过滤/富文本编辑/撤回，不能补画。

### 7. Web逐项对照

旧 `Announcement.html:743-932,989-1056`→实际 `待移植/tools/Temp.ashx:3481-3553`、FilesUpload.ashx。一级模块其他/公告通知。

|旧字段/操作|当前|状态|
|---|---|---|
|Title/Detail/Type/Notice、按部门双列表选人、全选/移回、附件|标题/正文/类别/提醒+分组勾选/当前全选/清空+附件|已还原核心；双击/箭头移动变微信选择操作|
|旧正文base64再handler解码|新JSON长文本保留换行|平台差异，业务内容仍完整|
|旧“确实要保存公告通知吗？”/取消“你已取消保存！！”|新显示对象人数与标题确认；取消无额外Toast|确认文案差异，不隐去|
|旧上传先暂存、关联路径参数随主请求保存|新先建公告再上传各附件|部分还原/新原子性边界；失败可能已发布无附件，须明确验收|
|旧每人notification_user行、WX/Mail排队|同表同来源语义|已还原；新Mail写未含旧SendType=定时字段，需查看生产发送器读取条件再确认是否影响投递|
|旧Anm附件写、详情只notifi读|新Anm写、双前缀读|新增兼容修正|
|旧经理M子串判断|同且后台检查|已还原；不编正式角色|
|旧详情“删除”缺DeleteSumbit定义|当前无删除/修改已发消息|无法确认有效旧能力；不能为恢复缺函数入口而自行开放删除|

## 本包问题（需用户决定或运行确认）

- ANN-Q1：组合搜索旧区域/列名是否真实可执行、是否应允许管理查看他人收件箱；旧942-980与当前始终mine约束确证不同。确认方法：获准只读查看notificationView定义与旧运行查询结果；产品明确收件可见范围，不能直接放开。
- ANN-Q2：创建与附件分两阶段，失败仍可发无附件，当前无续传；这是否可接受须用户决定。只读源码可确证，不执行试发。
- ANN-Q3：邮件队列新少SendType，提醒表缺失可跳过，发布成功不是发送成功；需总控检视实际发送器字段条件/日志，只读确认是否使用默认值，不在本轮发送消息或写队列。
- ANN-Q4：旧删除/附件attachClick函数未在本HTML定义，有入口但业务不可证；若用户称实际可用，应提供真实脚本来源再追，不根据同名HandlerU.AnnouncementSave替换实际Temp实现。
