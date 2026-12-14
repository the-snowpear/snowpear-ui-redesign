# 本地图标缓存规范

更新：2026-09-13。文件池唯一实现为 `utils/cache/files.js`；`utils/local-icon-cache.js` 是无独立状态的兼容转发，头像通过 `utils/avatar.js` 接入。完整体系见 [cache-system.md](cache-system.md)。

## 目标
业务图标、头像等小型图片资源在第一次需要显示时下载到小程序本地文件区，后续再次使用同一个 URL 时优先读取本地文件，避免页面反复触发网络图片请求。

## 适用范围
1. 适用于后端返回的 `http` / `https` 图片资源，尤其是头像、业务图标、入口图标等小文件。
2. 不处理项目包内静态资源，例如 `/images/...`，这些资源已经随小程序包本地加载。
3. 不处理 `wxfile://`、`data:`、本地临时文件路径和空值；`wx.env.USER_DATA_PATH` 及其子路径（包括 `http://usr/...`）也属于本地文件，不得再次下载或拼接后端地址。
4. 大文件、附件预览、用户主动下载的业务文件不应复用此缓存逻辑。

## 头像 URL 归一化（`utils/avatar.js`）
1. **默认头像**保持包内路径（如 `/images/default-avatar.png`），不进入远程下载/缓存。
2. **受管头像**相对路径统一映射到后端缩略图接口：
   - 匹配：`/PersonalInfo/...`、`/Upload/PersonalInfo/...`（可带站点 PathBase）
   - 以及**相同站点**上的对应绝对 URL
   - 映射结果：`/api/UserInfo/GetAvatarThumbnail?path=...&size=256&v=1`（经 `apiBaseUrl` 拼成完整地址）
   - `path` 参数稳定为 `Upload/PersonalInfo/...` 形式（仅 `PersonalInfo/...` 时会补 `Upload/` 前缀）
3. **外部普通图片 URL**（非本站）不得改写为缩略图接口。
4. 页面应优先使用：
   - `normalizeAvatarUrl`：同步，命中本地缓存则直接返回本地路径
   - `resolveAvatarUrl`：异步，未命中时下载并写入缓存
   - `invalidateAvatarCache`：头像更换后使旧 URL 缓存失效（PersonalInfo 上传成功路径已接入）

## 业务流程
1. 页面拿到后端图片字段后，先进行 URL 归一化，得到稳定的远程地址。
2. 调用本地图标缓存工具查询本地映射：
   - 本地文件仍存在且未过期：直接返回本地路径，并更新 `lastAccessed` / 续期 `expires`。
   - 本地记录存在但文件丢失或已过期：清理该记录并重新下载。
   - 没有缓存：下载远程文件并保存到 `wx.env.USER_DATA_PATH` 下的图标缓存目录。
3. 下载成功后，保存 URL 到本地文件路径的映射，并将页面数据中的图片路径更新为本地路径。
4. 下载失败时返回原始远程地址作为兜底，不阻塞页面渲染。
5. 同一个 URL 并发请求时复用同一个下载任务，避免重复下载。

## 缓存键与文件
1. 缓存键使用归一化后的完整远程 URL（头像场景下为缩略图接口 URL）。
2. 文件名由 URL 哈希和扩展名组成，避免暴露完整 URL，也避免特殊字符导致文件路径异常。
3. 扩展名优先取 URL 路径中的图片扩展名；头像缩略图 URL 无扩展名时默认 `webp`；其它无法识别时默认 `png`。
4. 缓存元数据存储在同步 storage 键 `localIconCache:v2` 中，字段包括：
   - `localPath`：本地文件路径
   - `size`：文件字节数
   - `expires`：过期时间戳（默认自访问/写入起 30 天）
   - `lastAccessed`：最后访问时间
   - 另保留 `createdAt` / `hitCount` 便于诊断
5. 从旧键 `localIconCache:v1` 启动或首次使用时合并迁移到 v2；只有新索引保存成功才删除 v1。写失败保留唯一旧映射和文件，重启可继续恢复。
6. 首次读取后索引保留在内存；普通命中不反复同步读 Storage。访问续期采用 1 秒防抖写，并在 app.onHide 主动 flush；新增文件映射和显式失效立即尝试保存。
7. 每个下载任务使用自己的目标文件名。invalidate、clear 或环境变化后，旧任务不能重新发布索引，也不能删除新任务的目标；公开图片任务可跨账号共用，页面仍须检查自己的账号/视图凭据。

## 容量、限额与清理（v2）
1. 总容量上限 **30MB**，最多 **180** 条记录，单条默认存活 **30 天**。
2. 单文件体积门禁：
   - 普通图标默认拒绝 **> 2MB**
   - 头像缩略图（`GetAvatarThumbnail` 或 `resolveLocalIcon({ isAvatar: true })`）拒绝 **> 256KB**
3. 低频维护：首次使用 + 每 **6 小时**扫描一次（元数据键 `localIconCacheMeta:v2` 记录 `lastMaintenanceAt`）：
   - 清理过期记录与对应文件
   - 按 `lastAccessed` LRU 淘汰超限条目/超字节
   - 删除缓存目录中无元数据映射的孤儿文件
   - 删除文件已丢失的失效记录
4. 图片文件保存因配额失败时：激进清理后**重试一次**。索引写失败则保留本次运行内的文件映射并报告 `persisted:false`，后续 flush 再尝试；不把“本次可用”声称为“重启可恢复”。
5. 清理只删除本工具创建的缓存文件和对应元数据，不影响项目包内图片和用户选择的本地文件。

## 公开 API（`utils/local-icon-cache.js`）
兼容旧接口并扩展：

| API | 说明 |
| --- | --- |
| `isRemoteIcon` / `normalizeRemoteUrl` | 判断/提取 http(s) URL |
| `isLocalIconPath(value)` | 识别本地文件路径，包含当前 `USER_DATA_PATH` 下的文件 |
| `getCachedIconPath(url)` | 同步读缓存，可选 touch |
| `resolveLocalIcon(url, options?)` | 异步解析；`options.maxBytes` / `isAvatar` / `fallbackToSource` |
| `primeLocalIcon(url)` | 预热缓存 |
| `clearLocalIconCache()` | 清空全部缓存文件与元数据 |
| `invalidateLocalIcon(url\|urls)` / `invalidate` | 使指定 URL 失效 |
| `pruneLocalIconCache` / `prune` | 强制执行维护扫描 |
| `getCacheStats` / `stats` | 返回 count / totalSize / 上限等 |
| `runMaintenance({ force, aggressive })` | 显式触发维护 |
| `flush()` | 提交待写的访问续期或失败索引 |

**不要**在页面内自行调用 `wx.downloadFile` 做图标/头像缓存；一律复用本工具或 `utils/avatar.js`。

## 接入要求
1. 新页面如果展示后端返回的小图标或头像，应优先复用 `utils/local-icon-cache.js`，不要在页面里重复写 `downloadFile` / `saveFile`。
2. 已通过 `utils/avatar.js` 归一化的头像，应使用头像工具暴露的异步解析方法，让首屏数据尽量直接拿到本地路径。
3. 只在数据进入 `setData` 前或后台刷新回写时替换图片路径，不在 WXML 中拼接缓存逻辑。
4. 失败兜底必须保留原始远程地址，避免缓存异常导致图片完全不可见。
5. 用户更换头像（如 PersonalInfo 上传成功）后，必须先 `invalidateAvatarCache(旧URL)`，再使用新的 `avatarUrl` / `photoFile` 做 `resolveAvatarUrl` / `normalizeAvatarUrl`。
6. `profileCache.syncAvatarToCache` / 本地 profile 同步时，`photoFile` 必须保留后端返回的**原始相对路径**，禁止把 `GetAvatarThumbnail` URL 写入 `photoFile`；展示层再单独做缩略图归一化。
7. 不引入前端 mock / test-card 分支；测试卡由后端 BusinessTestMode 负责。

## 验证要求
1. 修改缓存工具或接入页面后，至少运行 `node --check` 检查所有被修改的 JS 文件。
2. 对修改过的 JS / WXML / WXSS 文件执行 BOM、危险字面量和 `U+FFFD` 检查。
3. 如修改了展示中文的页面文件，需检查改动行没有乱码；本缓存逻辑本身应尽量保持 ASCII 代码。
4. 运行 `node tools/avatar-cache/verify-chain.cjs`，验证真实头像/缓存模块及通讯录、实时出差两个页面的重复加载、运行时重建、同图并发、过期与文件丢失场景。出差页另覆盖姓名首字兜底、图片旧错误事件、下载期间卸载及换号，不能仅以公共缓存或其它页面通过替代本页验证。
5. 运行 `npm run test:cache` 和 `npm run check:cache-boundaries`，补查迁移写失败、文件容量、旧请求回写和统一入口。这些检查模拟微信宿主 API，不替代真机网络/编译验证。

## 2026-09-13 实时出差页头像链路恢复

此前记录将并行删除头像相关代码当作“出差页取消头像”保留，但复查发现 WXML 始终保留头像节点和图片错误绑定。实际缺失的是后端 PhotoFile 字段/查询及前端异步解析/错误回退，不能视为完整的功能调整。

现已恢复：GetTravelList 从员工档案补充 PhotoFile → TravelList 复用 avatar.resolveAvatarUrl 下载或读取本地头像 → 图片显示失败时退回姓名首字。档案仍按卡片人员姓名匹配，重名或无照片时留空，不增加列表行数；头像完成后的列表提交继续检查账号上下文与页面是否卸载。

真实出差页在三种本地路径形式下通过下载、复用、失败恢复、旧错误事件及卸载/换号回归；缓存 83/83、登录态 51/51 和缓存边界检查通过。后端构建 0 错误，保留既有编译警告；未连接真实数据库或微信开发者工具，后端尚未部署。

编辑前备份：`backup/2026-09-13_005016_travel-avatar-restore/files/`。本轮保留列表字段、筛选、排序及其它并行改动。
