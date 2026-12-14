# /pages/PartManagement/PartsDoaDetail/PartsDoaDetail — DOA不良部品报告

> 快照2026-11-29。PC权威源按source-map读取`D:/Project/webdatabase/TQ/PartsDOABrowse.html`，并检查它真实引用的外部`D:/Project/webdatabase/tools/HandlerU.ashx`；不以仓库移动版或同名handler替代。仅静态采集，未运行旧页/小程序/数据库。

## 1. 定位、用户目标与一秒核心信息

- 一级模块“部品管理→DOA部品→报告”。对指定库存件的DOA出库记录填写故障、鉴定、原因、原到货、更换五区块，并附资料或导出当前填写报告。
- 一秒核心：医院、工单/零件领用单、部品名称/号/数量、是否首次填写。报告主定位`Doa_ID`是库存件name_id，不是出库单主键。
- 当前不按角色、区域、价格权限或金额分档。所有五区块始终提供，“由CMC承担的5万元以上部品鉴定结果”只是字段文案，没有金额数据、`>50000`条件或强制鉴定阈值。
- 数据链 `/api/PartsDoa/GetDetail/SaveSection/UploadAttachment/GetReport` → `PartsDoaService` → `PartsDoa_Table`，初始化查`未返库部品View`；附件`PartsDeliver_AttachFileTable 文件种类=Doafj`，存`Upload/DeliverFile/`。
- 证据：页面JS:8-116、WXML:4-26；`PartsDoaService.cs:14-177`；`PartsDoaController.cs:28-59`；`PartsDoaReportService.cs:19-152`。

## 2. 入口、出口、query、返回与刷新

- 上游DOA索引进入 `/pages/PartManagement/PartsDoaDetail/PartsDoaDetail?id=<库存nameId>&deliveryNo=<出库单号>&appDetailId=<申请明细ID>`；query.id保留string，appDetailId转number或null，不接旧sessionStorage。
- 所有接口带`id,deliveryNo,appDetailId`；服务器先按Doa_ID读报告。没有报告才按库存ID+精确DOA+可选单号/申请明细唯一定位真实出库行，最多取2行用于歧义检查。
- 如果已存在报告的领用单与传入deliveryNo不同，拒绝，不无声复用；同Doa_ID多份报告拒绝。只有旧参数id、没有单号也可能读既有报告，但新建源行仍须唯一。
- 下拉刷新重载详情，但saving/uploading/exporting时不执行；退出原生返回，无显式回传。上游没有onShow自动刷新，本页也未通过eventChannel通知。
- 区块保存只更新该区块form中的服务端返回字段，避免覆盖别区尚未保存草稿；没有全表单自动保存/本机草稿。导出后仍停本页，卸载清理私有临时报告文件并abort上传。

## 3. 字段全量表

31个报告字段，17个可编辑字段。以下键是`data.values`字典/保存`values`的准确原中文或大小写键；不是前端翻译名。所有基础字段由服务器关联，不允许客户端提交改写。优先级“详情”表示展开后需要，不代表可以删掉。

| 中文名 | API键 | 类型/格式/长度/单位 | 优先级 | 展示/编辑/必填 | 来源、空值/特殊语义 |
| --- | --- | --- | --- | --- | --- |
| DOA编号 | `编号` | text≤20 | 次要 | 只读 | 既有报告值；当前首次创建不生成，空`—` |
| 受付号 | `受付号` | text≤30 | 次要 | 只读 | 既有报告值，与RefNo不同；首次为空 |
| 使用医院 | `使用医院` | text≤50 | 核心 | 只读 | 新建从真实出库CustomerName |
| 部品零件号 | `部品零件号` | text≤50 | 核心 | 只读 | PartsNo |
| 部品名称 | `部品名称` | text≤50 | 核心 | 只读 | PartsName |
| 数量 | `部品数量` | number展示，原Qty整数，件 | 核心 | 只读 | 当前新建取原出库Qty，不在表单校正数量 |
| 工单号 | `RefNo` | text≤20 | 核心 | 只读 | 出库RefNo |
| 零件领用申请单号 | `零件领用申请单号` | text≤20 | 核心 | 只读 | 出库单号，不是申请主单ID |
| 中文故障描述 | `中文故障描述` | textarea≤20000 | 核心 | 编辑/可空 | fault区，trim保存，无内容非空校验 |
| 英文故障描述 | `英文故障描述` | textarea≤20000 | 核心 | 编辑/可空 | fault区，不提供翻译自动生成 |
| 故障确认人 | `英文故障描述确认人` | text≤20 | 次要 | 只读 | fault保存自动取登录员工姓名 |
| 故障确认日 | `英文故障描述确认日期` | yyyy-MM-dd | 次要 | 只读 | fault保存GETDATE，显示日精度 |
| CMC高价值部品鉴定结果 | `由CMC承担的5w以上部品北京工程师测试鉴定结果` | textarea≤20000 | 核心 | 编辑/可空 | test区；5w不是执行条件 |
| 鉴定确认人 | `鉴定结果确认人` | text≤20 | 详情 | 编辑/可空 | 用户输入，不自动替换当前人 |
| 鉴定确认日 | `鉴定结果确认日期` | yyyy-MM-dd | 详情 | 只读 | test保存自动日期 |
| 原因类型 | `现象发生原因由相关部门专家或厂家填写` | select≤80 | 核心 | 编辑/可空 | 产品原因、客户使用不当、其他；未选空，不是code=select |
| 改进措施详细说明 | `改进措施及防止再发生` | textarea≤200 | 核心 | 编辑/可空 | reason区，不是20000 |
| 原因确认人 | `现象发生原因确认人` | text≤20 | 详情 | 编辑/可空 | reason区用户输入 |
| 原因确认日 | `现象发生原因确认日期` | yyyy-MM-dd | 详情 | 只读 | reason保存自动 |
| 原到货日期 | `DOA部品到货日期` | yyyy-MM-dd或空 | 核心 | 编辑/可清除 | arrival区；有效日期年≥1753，空保存NULL |
| 原PROPERTY NO | `propertyNO` | text≤50 | 详情 | 编辑/可空 | 不强制序列号格式 |
| 原到货REF NO | `DOA部品原到货refNO` | text≤50 | 详情 | 编辑/可空 | 独立于工单号 |
| INVOICE NO | `invoiceNO` | text≤50 | 详情 | 编辑/可空 | 文本，不是财务开票动作 |
| 部品确认人 | `部品确认人` | text≤50 | 详情 | 编辑/可空 | arrival确认人，与fault20字限制不同 |
| 部品确认日 | `部品确认日期` | yyyy-MM-dd | 详情 | 只读 | arrival保存自动 |
| 佳能免费更换或CMC承担 | `此DOA部品属佳能免费更换或者CMC承担` | text≤50 | 核心 | 编辑/可空 | replacement区自由文本，无二选一枚举 |
| 是否已申请免费更换 | `是否已向佳能申请免费更换` | text≤20 | 详情 | 编辑/可空 | 自由文本，不是bool开关 |
| 更换申请REF NO | `向佳能申请免费更换部品的refNO` | text≤50 | 详情 | 编辑/可空 | 无联网查单 |
| 更换申请PROPERTY NO | `向佳能申请免费更换部品的propertyNO` | text≤50 | 详情 | 编辑/可空 | 无条码扫描 |
| 情报确认人 | `情报确认人` | text≤50 | 详情 | 编辑/可空 | replacement区输入 |
| 情报确认日 | `情报确认日期` | yyyy-MM-dd | 详情 | 只读 | replacement保存自动 |

附属契约全量：`id:string`、`isNew:bool`、`sections[]`含`key,title,fields[]`；field含`key,label,type,maxLength,readOnly,options`。附件`attachments[].id/fileName/url/isImage`全部只读，页面显示名称、查看入口，不展示上传人/时间。报告响应`fileName,fileType,contentBase64`；上传额外`file,originalName`；区块保存`section`取fault/test/reason/arrival/replacement。

接口有而模板无：GetDetail读取PartsDoa_Table的`SELECT *`保留字典额外列，但只有上述31字段进入渲染和可提交白名单；未知列不构成设计字段。没有本页金额、价格、库存、批次或仓位。

## 4. 搜索、筛选、默认、排序、分页与Tab

- 没有查询面板、排序、分页、Tab或批量；五区块依次独立保存。
- 默认GetDetail。不存在报告时`isNew=true`并从真实出库行填6项基础数据，其余设空。首次必须先保存fault才能保存其他区块/上传附件。
- 附件按UploadTime DESC,id DESC；范围是同领用单`文件种类=Doafj`，不是单个Doa_ID独享附件。一个出库单的多个DOA部品会看到同单附件。
- 原因选项只有产品原因/客户使用不当/其他与空，空可清除；日期也有清除。不存在“已审核/已通过”状态。

## 5. 全部动作、确认、附件与导出

- 每区“保存+区块名”打开modal，标题“保存{section.title}”，正文原文“确认保存此区块的内容？”；取消不保存。只收集当前区非readOnly字段，提交SaveSection；成功“已保存{section.title}”，失败优先msg，网络“保存未完成，请稍后重试”。保存期间所有写动作禁用。
- 新建fault在Serializable事务中初始化报告关联，再UPDATE该区；故障确认人自动actor，其他四区确认人仍是用户输入；每次保存区块日期GETDATE。没有删除、撤销确认人、作废、重开、审批、统一提交。
- “添加附件”复用file-upload-picker默认9文件，ActionSheet四项完整为“打开手机摄像头”“打开本地相册”“打开本地文件”“从聊天记录选取文件”；相机/相册为压缩图，本地wx.chooseFile能力不足明示“不支持打开本地文件”，取消静默。
- 附件逐文件UploadAttachment并立即关联数据库，成功前置到列表；本页没有先暂存后勾选保存，也没有取消勾选、重命名或删除附件按钮。首次未保存fault后端“请先保存故障描述，再上传附件”。
- “查看”图像wx.previewImage；非图下载后PDF/Office用openDocument(showMenu)，其他优先shareFileMessage，否则复制URL。打开失败“附件打开失败，请重试”。非图片无需伪装成图片。
- “导出/打印报告”发送GetReport，携带全部当前可编辑草稿，服务器只读关联与现存附件，**不自动保存**。生成私有docx，打开菜单后可保存/发送/使用支持应用打印；不是微信内直接调用打印机。导出期间互斥，提示“正在生成报告”；内容无效/打开失败可重试。
- 报告若首次/草稿与数据库不同，正文标“填写预览：本报告包含尚未保存的内容，导出不会改变业务记录”。图片只嵌合规本地缩略预览；其他附件列名称，不打包原件。

## 6. 状态、权限、数量日期附件与重复边界

- withPageAuth/auth-state统一准入；后端BusinessSessionService有效员工、OpenId、14天。没有5万元权限门槛或专家角色验证；确认人仅故障区自动填。
- 首次加载标题“首次填写·请先保存基础信息”；失败有“重新加载”。重载不会先清sections，曾成功载入后的失败可能仍保留旧字段；不能把错误提示当作已清空表单。
- `_confirming/saving/uploading/exporting`阻止重复确认与并行写/导出；上下文变化不应用旧响应，离页abort上传。无持久幂等token或乐观版本，区块重复保存会刷新确认日期；同一区并发仍可能后保存覆盖。
- 正整数Doa_ID；报告数>1拒绝；新源0行报“未找到对应领用单的DOA部品”，>1报“同一部品有多条DOA出库记录，请从对应单据进入”；已有单号不符拒绝。测试ID只读展示，保存/上传拒绝。
- 输入按各字段maxlength与服务端长度白名单；全部trim。原因非空必须三选项；可编辑到货日期为yyyy-MM-dd且年≥1753。日期确认值服务端自动，不允许隐藏字段篡改；当前只有只读数量，不接受用户小数或负数修改。
- 附件0<size≤20MiB，HTTP21MiB；名称≤30字符，扩展≤10且只ASCII字母数字（空扩展当前也通过ext校验），无业务格式白名单；物理文件日目录+GUID，写失败清文件。图扩展jpg/jpeg/png/gif/bmp/webp。
- 报告嵌图：仅`/Upload/DeliverFile/`本地路径，不抓远程URL；源≤20MiB、像素≤2400万、最长边1200，总嵌图PNG≤8MiB，超过跳过并在报告提示未嵌入；缺图不阻断文字报告。
- 没有低库存、负库存、部分归还、价格权限或数量告警；“5w”字段不能当代码告警阈值。

## 7. 旧Web对照、已证实差异与不能确认项

| 项目 | 状态 | 旧字段/能力与当前对照 |
| --- | --- | --- |
| 五区块字段与独立保存 | 已还原 | PC源438-633分别故障中英文、鉴定、原因三选、原到货、更换；当前对应31字段，并补显原JS读但页面无节点的编号/受付号 |
| 厂家文字 | 部分还原 | 旧UI写“东芝免费更换OR TMC承担”，JS保存/数据列却是“佳能…CMC”；当前按实际数据库列显示佳能/CMC。命名混杂需业务确认，不擅自统一厂家业务含义 |
| 附件关联范围 | 已还原 | 旧参数以领用单strID保存Doafj，当前也按领用单查；不声明库存件级独立附件 |
| 附件选择保存 | 平台差异/需确认替代方案 | 旧先传文件→缩略图勾选→点击保存关联；当前选择即逐个上传关联，无勾选撤回或删除；误选文件需要处理途径由用户决定 |
| 打印 | 平台差异/需确认替代方案 | 旧window.print当前DOM；当前导出包含未保存草稿的docx，可系统菜单分享/外部应用打印，非原页直接打印；未验证真机打印应用 |
| 基础身份可信来源 | 新增功能 | 旧报告页756-785从sessionStorage读取partsno/name/qty/refno/deliverno；但实际PC调用页PartsDeliverDetail.html:1848-1857写的是localStorage，二者不一致，不能以静态代码断言旧参数总能传到。当前用服务器真实DOA出库行补基础，并拒歧义/跨单 |
| 保存真实旧后台 | 无法确认 | PC页886/916查询、978附件、1227/1268/1307/1353/1400保存都请求`/tools/HandlerU.ashx`。实际外部HandlerU有GetQueryResult，却没有GetDoafjImages/五保存/Doa附件动作；外部HandlerPart:134-153只发现switch引用，未找到方法体。不能把新保存宣称与一个未找到实现的旧handler逐条件等价 |
| 先保存再上传 | 已还原 | 旧文案“请先保存故障描述再上传图片”，当前后台强制；其他区首次也需先fault |
| 组合DOA标签初始化 | 部分还原 | 上游列表LIKE %DOA%，新初始化`消账类型='DOA'`，组合标签可能列得出却无法初填。需核实际数据与业务预期 |
| 确认人真实性/旧额外权限 | 无法确认 | 旧前端读localStorage身份且GetAuthority未调用，当前fault自动actor、其他确认人可手输；未确认旧IIS有无额外授权或签章要求 |

以上没有自行决定舍弃任何旧字段。后续设计需保留歧义、首次保存顺序、跨单附件范围、打印替代说明，不把表单当成普通独立CRUD。
