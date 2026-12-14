# /pages/PartManagement/PartsRepairDetail/PartsRepairDetail — 部品维修详情

> 业务快照：2026-11-29，静态贯通当前WXML/JS、共用维修逻辑、Controller、Contracts、Service/SQL及旧页面/handler，未运行或写数据库。

## 1. 定位、用户目标与一秒核心信息

- 一级模块“部品管理”，由维修部品查询进入的直接耦合详情。目标是查看、补充维修前四类记录并连续记录每次维修，不是库存入库/消账界面。
- 一秒信息：具体部品、SN/防伪、当前维修状态；接着阅读外观、故障、测试、分析以及维修过程结果。
- 页面有效会话即可看/改四类基础正文、可新增过程；已有维修过程只有其`worker`与当前登录员工`name`完全相等才可改。没有基于GM/经理角色的覆盖权限。
- 请求前缀`/api/PartsRepair/`。详情`GetDetail`，过程`GetProcessList/GetProcessDetail`，日志`GetHistoryList`，保存`SaveRepair`，图片`UploadRepairImage`；`PartsRepairService`查询`PartsRepairInfoView`、`PartsRepairProcess_Table`、`PartsStock_DetailTable`，写`PartsRepairBaseInfo_Table/PartsRepairProcess_Table`。
- 主证据：页面JS:25-186、WXML:8-42、`repair-common.js:10-44,52-106`、`repair-rich-content.js:11-46`、`PartsRepairService.cs:84-208`。

## 2. 入口、出口、参数、返回与刷新

- 正常入口 `/pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse`卡片进入本route，query `ID=<pddId>&name_id=<nameId>`；页面decodeRouteValue后转请求`{nameId,pddId}`。两个正整数共同锁定详情，后台单行查询不按仅name_id猜记录。
- 详情响应另带`id`（维修档案主键），保存同时提交`id/nameId/pddId`，修改过程再带`processId`，服务端事务中核对三重身份。
- 本页原生导航返回，无业务跳出route或选择回传。上游查询跳进前已设_returnRefresh，返回onShow无条件刷新最后查询，不需本页回传标记。
- 下拉只刷新当前Tab；信息重新GetDetail，过程/日志reload相应分页；编辑面板开时拒绝下拉。切换过程/日志每次重查；触底只对当前相关列表追加。
- 保存成功关闭编辑，toast“已成功保存”，重载详情；过程保存另重载过程列表。没有自动重载上游，直到返回。
- 进入后可申请gcj02定位并保存位置、解析地址，失败静默，不阻断维修；不是要求用户录入维修坐标。日志`SaveUsedlog`失败静默。

## 3. 字段全量表

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 展示/编辑/必填 | 来源、空值、超长语义 |
| --- | --- | --- | --- | --- | --- |
| 维修档案ID | `id` | string正整数 | 核心 | 隐藏保存身份/必需 | BaseInfo.id，不能由另一记录替换 |
| 库存件ID | `nameId` | string正整数 | 核心 | 隐藏/必需 | 路由name_id |
| 出库明细ID | `pddId` | string正整数 | 核心 | 隐藏/必需 | 路由ID |
| 部品名称 | `partsName` | string | 核心 | 头部只读 | 空“未填写部品名称” |
| 部品编号 | `partsNo` | string | 核心 | 头部只读 | 空`—` |
| 序列号 | `seriesNo` | string | 核心 | 头部只读/可选取文字 | 空`—` |
| 防伪号 | `captcha` | string | 核心 | 头部只读/可选取文字 | 空`—` |
| 当前状态 | `status` | string | 核心 | 头部只读 | 修复/未修复/维修中/待修映射；未知原文；空“未标注状态” |
| 备注 | `memos` | string长文本 | 次要 | 非空只读 | 数据原文，不在此编辑 |
| 维修结果 | `partResult` | string | 详情 | API有、详情模板不展示 | part_result，不能当status同步改 |
| 维修人员 | `worker` | string | 详情 | API有、详情模板不展示 | 与过程worker是不同记录字段 |
| 开始日期 | `startDate` | yyyy-MM-dd | 详情 | API有、详情模板不展示 | 四类正文首次保存时服务端填startDate |
| 结束日期 | `endDate` | yyyy-MM-dd | 详情 | API有、详情模板不展示 | 保存过程不更新 |
| 录入人 | `recoder` | string | 次要 | 信息Tab只读 | 空`—` |
| 录入时间 | `recodeDate` | yyyy-MM-dd HH:mm:ss | 次要 | 信息Tab只读 | 空`—` |
| 外观 | `appearance` | HTML string | 核心 | 信息阅读/编辑 | part_appearance；空“尚未录入，点击编辑补充记录” |
| 故障现象描述 | `fault` | HTML string | 核心 | 信息阅读/编辑 | part_fault |
| 现场测试过程及结果 | `test` | HTML string | 核心 | 信息阅读/编辑 | part_test |
| 故障前期分析 | `analysis` | HTML string | 核心 | 信息阅读/编辑 | part_analysis |
| 过程ID | `processList[].id` | string正整数 | 核心 | 隐藏选择/保存 | PartsRepairProcess_Table.ID |
| 维修结果 | `processList[].result`/保存`result` | enum string | 核心 | 卡片/过程编辑必选 | 维修中、修复、未修复；新增默认维修中 |
| 维修人 | `processList[].worker` | string | 核心 | 卡片只读 | 服务端登录员工姓名，决定canEdit |
| 维修日期 | `processList[].repairDate`/保存`repairDate` | yyyy-MM-dd | 核心 | 卡片/过程编辑必填 | 新增默认空，不限定今天/未来 |
| 过程录入时间 | `processList[].recodeDate` | yyyy-MM-dd HH:mm:ss | 次要 | 卡片只读 | GETDATE；修改不更新原录入时间 |
| 过程正文 | `GetProcessDetail.detail`/保存`html` | HTML string | 核心 | 点击后阅读/编辑/非空 | 列表不传大正文，按ID+PRID按需读取 |
| 可编辑 | `processList[].canEdit` | bool | 核心 | 控制只读和保存按钮 | worker===actor，非本人仍可看 |
| 日志ID | `historyList[].id` | string | 详情 | 隐藏行键 | PartsStock_DetailTable.ID |
| 出库主单ID | `historyList[].deliverId` | string | 详情 | API有、模板不展示 | DeliverID |
| 受付号 | `historyList[].refNo` | string | 次要 | 日志只读/可选取 | 空`—` |
| 经手人 | `historyList[].worker` | string | 详情 | API有、模板不展示 | worker |
| 日期 | `historyList[].date` | yyyy-MM-dd | 次要 | 日志只读 | rq |
| 单据 | `historyList[].documentType` | string | 次要 | 日志只读 | zl，空`—` |
| 单号 | `historyList[].documentNo` | string | 次要 | 日志只读 | hs，空`—` |
| 摘要 | `historyList[].summary` | string | 详情 | API有、模板不展示 | zy |
| 说明 | `historyList[].memo` | string长文本 | 次要 | 非空日志显示 | memo |
| 来源单位 | `historyList[].provider` | string | 详情 | API有、模板不展示 | provider |
| 操作 | `historyList[].action` | string | 次要 | 日志只读 | 空“部品记录” |
| 责任人 | `historyList[].responsible` | string | 次要 | 日志只读 | zrr，空`—` |

保存隐藏字段：`field`白名单appearance/fault/test/analysis/process；`processId`新建为空、修改为过程ID；`id/nameId/pddId`同传；`sessionId`由共用请求补。基础正文保存也提交当前repairDate/result，但服务端仅process分支采用。

## 4. 搜索、过滤、默认、排序、分页与Tab

- 默认`info=维修信息`，另有`process=维修过程`、`history=部品日志`；计数在对应列表加载后显示。
- 没有搜索、筛选、批量或用户排序。过程`PRID=档案id ORDER BY ID ASC`；日志`name_id=库存件id ORDER BY rq DESC,ID DESC`，日志跨全部库存历史，不局限此PDDID。
- 两个列表独立共享分页器，20条/页，后端1..50，首屏失败清空、追加失败保留；切Tab重新第一页，不能互相拼接。
- 过程卡片不显示正文，点击才GetProcessDetail；大正文保留在实例，不经过列表setData。

## 5. 全部操作、编辑面板、确认与反馈

- 四个“编辑”入口分别加载对应HTML到同一个编辑面板；始终可编辑，无额外角色条件。
- “记录一次维修/新增过程”打开空HTML、空日期、默认“维修中”；点击既有过程重新读取完整正文和canEdit；非本人显示“此过程由其他维修人录入，可查看内容；你可以新增一条维修过程”，隐藏保存和工具。
- 编辑工具：加粗、斜体、插入图片；本地editor提供图片尺寸/工具栏/调整能力。图片picker每次1张，ActionSheet完整选项为“打开手机摄像头”“打开本地相册”“打开本地文件”“从聊天记录选取文件”；图片扩展限制jpg/jpeg/png/gif/webp/bmp，本地文件需wx.chooseFile可用，否则明示不支持；取消选择静默。
- 图片调用UploadRepairImage `{sessionId,nameId,pddId,file}`，返回data URI，插入正文，尚未写业务表。保存前将本地临时图片路径还原原data URI；历史相对Upload图按旧站URL解析，不错指新API。
- “保存记录”前要求过程日期非空、正文有文字或图片；空提示“内容为空，无需保存”。无额外确认modal。提交SaveRepair，成功toast并关闭/重查；失败在面板显示error，保留输入。
- “关闭”、遮罩、系统返回、拖柄下拉可关编辑；saving/uploading期间禁止关闭、编辑与重复保存。未保存内容关闭即丢弃，无“放弃修改”确认。
- 重试详情、过程/日志重试、下拉刷新、触底追加、scrollTop>400回顶部均存在；无删除过程、删除日志、撤回修复、作废、整单关闭或导出。

## 6. 加载、空、权限、失败与边界

- auth-state公共准入与14天服务端会话；首次加载骨架，详情失败显示原始错误与“重试刷新”；无详情不展示业务；过程/日志各有加载、空、失败、底部重试。
- 后端已有过程修改二次核对owner；报“不是本人不能修改，可以新增一条维修过程”；基础正文更新开始日期`COALESCE(startDate,GETDATE())`；过程保存只写主档Status，不改part_result、worker、endDate，不承诺“修复”会结束档案。
- SaveRepair HTTP请求30MiB，HTML字符长度上限20*1024*1024，超限“内容过大，请减少图片数量”。图片请求12MiB，单文件>0且≤10MiB，检验PNG/JPEG/GIF/WEBP/BMP魔数，其他拒绝；HTML内嵌图片与原旧模式一致，无独立附件删除/下载列表。
- 正整数id/nameId/pddId/processId；测试TEST/test-card-debug写入拒绝。日期必须yyyy-MM-dd；没有维修金额、单位、小数、库存、剩余数量、50/100条告警阈值。
- 保存使用saving/uploading互斥，无持久请求幂等号、无乐观版本字段；网络失败不代表数据库未保存，新建过程重试前应查实际过程记录。页面未提供专门“提交结果未知”确认流程，不把重复过程自动合并。
- 富文本图片落本地临时文件显示，离页删除；历史远程图是否可用、微信editor是否完整保留旧HTML格式未真机验证，不能承诺与wangEditor每个格式完全一致。

## 7. Web对照、差异与待确认

旧源`待移植/TQM/part/PartsRepairDetail.html`，查询`/tools/HandlerU.ashx GetQueryResult`；保存真正调用`/tools/Temp.ashx RepairInfoSave/RepairProcessSave`，对应`待移植/tools/Temp.ashx:3975-4021`，不能用较旧外部Temp替代。

| 能力 | 状态 | 旧与新明确对照 |
| --- | --- | --- |
| 四类维修前HTML、过程、日志 | 已还原 | 旧GetPartsWorkFlow592、getRepairProcess730、getPartsLOG829对应当前三个Tab；日志展示旧RefNo/日期/单据/单号/操作/责任人/说明 |
| 过程归属与日期/结果 | 已还原 | 旧673-704前端仅本人改、可另新增；当前前后端都按worker/姓名核验，同三结果与日期要求 |
| 开始时间与当前状态副作用 | 已还原 | 旧基础首次保存填startDate，过程只更新Status；当前不额外更新结束日/part_result |
| 图片编辑 | 平台差异/需确认替代方案 | 旧wangEditor内嵌图片；当前wx.editor、data URI临时转本地再还原，仅显式工具加粗/斜体/图片；旧全部富文本格式往返保真未确认 |
| 分页/按需正文 | 新增功能 | 旧一次查全部过程、点击再查正文；当前过程/日志20条分页，正文依旧按需读取，顺序稳定 |
| 进入位置记录 | 平台差异/需确认替代方案 | 旧高德网页定位记录；当前wx.getLocation+服务端保存解析，失败不阻断；未验证权限拒绝后的设备表现 |
| 重复过程/并发改写 | 无法确认 | 两端没有持久幂等协议；当前事务核身份但无版本冲突提示。真实业务是否允许重复过程、并发最后覆盖需业务决定，资料不替用户舍弃 |

无行业推定“修复后必须出库”“待修只能某角色”，实际源码没有这些规则。
