# /pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse — Philips价格

> 2026-11-29静态快照；只采业务，不采旧样式。权威移动源`待移植/TQM/crm/PhilipsPriceBrowse.html`；不能因同为价格页复制联影/SIMENS的筛选或权限。

## 1. 定位、用户目标与核心信息

- Home一级模块CRM中的“Philips价格”。查询CSA+Program与Strategic Parts+option两套价格，核对服务、产品线/类别、12NC/UG、型号、人民币含税价、折扣、折后价和保养次数。
- 一秒核心：型号描述、产品类别/代码、服务、原价与折后价；这里不是库存或可借件数，没有价格编辑、报价单提交。
- 有效会话且能读出员工档案即可，无地区/本人/GM价格分档，无隐藏金额权限。数据链当前页面→`/api/CRM/GetPhilipsPriceSearchOptions/GetPhilipsPriceBrowseList`→`CRMController.PhilipsPrice.cs`，DTO在`Contracts/CRMContracts.cs:135-181`；SQL在Controller而非独立Service。
- 表选择：category=CSA→PhilipsCSAProgramTable；PARTS→PhilipsStrategicPartsoptionTable。读取sys/INFORMATION_SCHEMA探表探列，不创建表；字段缺列部分回空，表不存在not_supported。

## 2. 入口、出口、参数与刷新

- Home.js:619导航完整route，无query。初次默认CSA，只加载选项和访问日志，420ms自动打开筛选；未提交就关闭显示“请先设置条件查询”。
- 切分类清旧结果/分页/全部条件，再加载该分类选项，不自动查询、不保留前分类结果。Tab显示当前总数，另一个`—`。
- 卡片点击只是本地详情弹层，复用当前项，不请求详情API、不跳route；关闭/遮罩/返回先关详情，接着筛选，再navigateBack。没有选择回传。
- 触底筛选/详情关闭时追加；无onPullDownRefresh实现。重新开筛选恢复最后成功条件，BU变更重置依赖项。选项加载失败不自动改成另一厂家数据。

## 3. 全量字段表

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 展示/编辑/必填 | 来源与空值/超长语义 |
| --- | --- | --- | --- | --- | --- |
| 记录编号 | `id` | string | 详情 | 隐藏行键 | ID；空用全局序号兜底 |
| 服务类型 | `fuWu` | string | 核心 | 卡片合并/详情只读 | FuWu；空`—`，卡片与折扣、保养次数拼文本 |
| 产品线 | `chanPin` | string | 次要 | 详情只读 | ChanPin；空字符串原样显示 |
| 产品类别 | `leiBie` | string | 核心 | 卡片/详情只读 | LeiBie；作为BU筛选语义，非另一张BU表 |
| 产品代码 | `cpCode` | string | 次要 | 卡片meta/详情非空 | CPCode；筛选仅CSA显示，PARTS字段可输出但不筛 |
| 12NC/UG | `ncugCode` | string | 核心 | 非空卡片/详情 | NCUGCode；列表/详情保留完整值，筛选候选截20字符 |
| 型号描述 | `model` | string | 核心 | 卡片标题/详情 | Model；空标题`—`；选项截20字符 |
| 人民币含税价格 | `price1` | string，由DECIMAL(18,2)转 | 核心 | 卡片/详情只读 | Price；前端非空加“元”，空`—`，字符串`0.00`仍显示 |
| 折扣(off) | `cutOff` | string系数 | 核心 | 卡片服务文本/详情 | 首选CutOff列，缺时回退CutOff1；不转换百分数 |
| 折后价 | `price2` | string，DECIMAL(18,2)，元 | 核心 | 非空卡片/详情 | Price*CutOff，**不是Price*(1-CutOff)**；空隐藏该行 |
| 保养次数 | `baoYang` | string，次/年 | 次要 | 卡片服务文本/详情非空 | BaoYang；不强制整数解析 |
| 分类 | 请求`category` | CSA/PARTS | 核心 | Tab/必需上下文 | 默认CSA，未知归CSA；含PART/Strategic归PARTS |
| 产品类别BU | `filters.bu` | string | 核心 | picker/可选 | distinct LeiBie，全表，默认All |
| 产品代码筛选 | `filters.cpCode` | string | 次要 | CSA picker/可选 | CPCode，PARTS忽略 |
| 12NC/UG筛选 | `filters.ncugCode` | string | 核心 | picker/可选 | distinct LEFT(trim(NCUGCode),20) |
| 服务筛选 | `filters.fuWu` | string | 核心 | picker/可选 | distinct FuWu |
| 型号描述筛选 | `filters.model` | string | 核心 | picker/可选 | distinct LEFT(trim(Model),20) |

响应分页`list,totalCount,pageNo,pageSize,hasMore,warnMany,resultLimit`；前端自己用总数>100控制提示，warnMany/resultLimit不形成截断。没有API独有金额字段未展示；没有库存、序列号、批次、附件、条码或仓位。

## 4. 搜索、过滤、默认、排序、分页与Tab

- 没有自由关键字输入。筛选全部All允许查询整套价格表；不是CANON必须至少一项条件。
- BU=LeiBie与服务FuWu**精确匹配**；产品代码、12NC/UG、型号描述`LIKE %值%`。筛选候选有意截20字符，对应多个长值时会命中同前缀多项。
- 所有候选默认前置All（空/All/全部均不限），去空、大小写去重、排序；BU候选不受已选BU限制，其余候选按选中LeiBie精确过滤。
- BU变更清cpCode/ncugCode/fuWu/model；其他项改变不级联请求。CSA有5筛选，PARTS无cpCode，共4筛选。
- Tab code/label：CSA=`CSA + Program`；PARTS=`Strategic Parts + option`。列表ID非null，ID ASC稳定分页；20/页，服务上限100。无用户排序、批量或日期筛选。
- 总数>100提示“查询到记录数超 100 个，为更好浏览，请选择合适条件查询！”，仍可分页取全量；**恰100没有当前告警**。

## 5. 动作、弹层、确认与反馈

- 打开筛选/关闭筛选：搜索按钮、遮罩、关闭、系统返回；没有拖动关闭handler，不因存在拖柄外观假定可拖。
- 重置：清选择并加载全候选，不自动查、不清现有已展示列表；查询：收集5键，标已提交、关闭筛选、GetPhilipsPriceBrowseList，成功“已应用搜索条件”。
- 分类Tab切换：丢弃旧分页实例与进行中结果，清列表，不发列表请求。
- 卡片详情：完整服务/产品线/类别/代码/12NC/型号/原价/折扣/折后/保养次数；关闭不返回数据。只读、无确认modal。
- 重试首屏/底部失败、触底追加、返回；访问日志SaveUsedlog由后台session解析员工，失败静默。
- 当前没有ActionSheet、增改删、报价提交、折扣修改、导出打印、附件、批量、作废或撤销。

## 6. 状态、权限、错误与边界

- withPageAuth+auth-state先确认身份；后台CRM ResolveSession有SessionId/Login/LastLoginTime14天校验，再LoadAuthorityContext确认员工存在，但不使用scope对价格加where。
- HTTP超时15秒；缺API地址、缺session、HTTP非2xx、HTML/非对象响应、success=false各自错误。Philips请求会保留error.result，识别auth失败并统一处理；选项初始化silent失败可能只保留All、不展示单独重试块，重新开筛选重试选项。
- 首次等待筛选用骨架；首次取消显示待查询；成功空“暂无价格记录”；reload失败清空结果、有重试刷新；追加失败保留旧项、底部重试。切号由公共guard重建，不跨身份用结果。
- 空价不显示0；0.00字符串显示0.00元；price2空隐藏，cutOff无额外范围0..1校验。非数值数据库价格在CONVERT时可能使整次查询失败，前端不修正。
- 选项转换NVARCHAR(200)，再LEFT20；列表字符串只trim，不人为截20。真实超长字段可在详情读；候选名称不能当完整唯一ID。
- 无库存/在途/剩余数，不能根据Strategic Parts名称补借还业务。100是查询数量提醒，不是价格/权限阈值。

## 7. Web对照与待确认

权威旧移动页 `待移植/TQM/crm/PhilipsPriceBrowse.html`，真正路径是前端拼SQL→`/tools/HandlerU.ashx t=GetUIPriceCondition`（透传）；BU选项**另调用**`/tools/Handler.ashx t=GetPhilipsPriceleibieselect`，switch进入`GetPhilipsPriceleibie`（旧页426-433、仓库Handler.ashx:99-100,932）。旧页378-577级联、602-636 where与Price*CutOff、641-679数量门槛；仓库HandlerU的`GetUIPriceCondition:2523`。

| 能力/差异 | 状态 | 具体旧与新 |
| --- | --- | --- |
| 两表、五/四项筛选、精确与包含差别 | 已还原 | 当前不是通用BU/Model两筛选；保留CSA独有产品代码、两类共有FuWu精确匹配 |
| 截20候选、完整详情 | 已还原 | 旧left(NCUGCode,20)/left(Model,20)，当前明确保留此候选语义；不是接口截断全部字段 |
| 折后算法 | 已还原 | 旧页面Price*CutOff，当前相同，缺CutOff列时才回退CutOff1，不以未调用另一handler路径倒置算法 |
| 记录数量门槛 | 平台差异/需确认替代方案 | 旧**只有tatol<100才展示**，≥100alert并不展示；当前全量分页且>100常驻提醒，100条时当前可显示无提醒；不能声称阈值完全相同 |
| 切Tab保留旧结果 | 部分还原 | 旧双Tab DOM可常驻；当前切分类清结果和条件，返回需重查，未保留两类独立缓存 |
| 详情访问 | 已还原 | 旧DetailClick从行数据填modal，当前亦本地详情，无独立详情API |
| 价格权限 | 无法确认 | 两端源码未见区域/角色价隐藏；旧IIS附加授权未验证；不能按业务常识新加限制 |

旧页未运行，当前实际列缺失回退、CutOff数据语义与真实价格样本由统一字典资料补证。
