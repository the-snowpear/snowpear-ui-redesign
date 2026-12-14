# 小程序登录态检测与页面准入

接口与接入规范。逐页旧网页依据和接入方式以 [接入清单](page-auth-manifest.json) 为准，阶段验证见 [接入验收记录](page-auth-rollout.md)。清单仍随页面迁移更新，不再把早期的 70 页统计当作当前覆盖范围。

## 业务规则与旧网页依据

- 对照来源是 `待移植/tools/checkLogin.js`、`待移植/TQM/page-login.html` 和 `待移植/tools/tqaj.ashx`，不是旧版小程序。
- 旧网页进入检查只检查本地 login/loginDate，并更新活动时间；其 4 小时期限按用户选择在小程序中保留为 **14 天无活动**。
- 会话恢复不新增在职状态复查。账号密码登录仍沿用现有 HRPersonalInfoTable 中“正式/试用”的条件。
- 服务器是会话、员工账号和有效期的判断来源。旧 employeeLogin 镜像、本地 auth_last_active_at、设备时钟都不能决定是否放行。
- 明确失效才清理登录态并显示登录页。网络、HTTP 503、异常响应保留凭据并提供重试。
- 登录完成返回原业务路径与参数；没有合法目标时返回 Home。业务权限继续由业务接口校验。

```mermaid
flowchart TD
  A[点击进入或已接入页面准入] --> B[公共检测]
  B -->|有效| C[一次进入目标页]
  B -->|无会话或明确失效| D[员工登录]
  D -->|登录成功| C
  B -->|网络或服务异常| E[原页保留底壳与重试]
  E --> B
```

## 后端接口

`POST /api/WeChatLogin/CheckSession`，JSON 请求：

```json
{ "sessionId": "当前会话凭据" }
```

HTTP 200 成功响应：

```json
{
  "success": true,
  "resultType": "success",
  "msg": "登录状态有效，已续期",
  "data": {
    "login": "服务器确认的员工账号",
    "serverTime": 1789185600000,
    "expiresAt": 1790395200000
  }
}
```

`serverTime`、`expiresAt` 都是 Unix 毫秒，示例值只说明格式。

| 情况 | HTTP / resultType | 客户端行为 |
| --- | --- | --- |
| 会话有效且绑定员工 | 200 / success | 提交服务器身份，放行 |
| 缺失、不存在、缺少有效活动时间、超过 14 天或续期时映射变化 | 200 / session_invalid | 清理登录态，去登录 |
| 会话没有绑定员工账号 | 200 / bind_required | 清理登录态，去登录 |
| 数据库读取/续期异常 | 503 / service_unavailable | 保留凭据，原页重试 |

错误响应包含 `success: false`、`resultType`、`msg`，`data` 为 null。

`BusinessSessionService` 使用服务器时间解释既有 `WeChatUserInfo.LastLoginTime`；恰好 14 天有效，超过后不再续期。`BusinessSessionRepository` 更新时同时限定 SessionId、原 OpenId、原 Login 和活动时间范围，只认 UPDATE OUTPUT 返回的当前映射。更新没有命中不能继续放行；数据库异常也不能改写为会话失效。

`ValidateSession` 和 `TouchSession` 委托同一服务。前者保持只验证，并保留 `data.openId/login`；后者验证后续期，保留旧的字符串 `data.serverTime`。新的毫秒时间契约仅用于 CheckSession 和 EmployeeLogin 的新增字段。

员工登录成功响应保留原字段，并增加 `serverTime/expiresAt`，供客户端立即建立已确认身份。后端检测不会创建/修改表结构，不查询 HR 在职状态，也不加载看板、权限、头像或定位。

## 前端接口与状态

入口为 `Senparc.Weixin.WxOpen.AppDemo/utils/auth.js`。

| 方法 | 契约 |
| --- | --- |
| `checkSession({ force = false })` | `Promise<AuthResult>`；检测与续期，不导航 |
| `getReusableSessionResult()` | 同步只读本次运行内尚在 60 秒有效期的服务器成功结果；没有则返回 null |
| `ensureAuthorizedPage({ route, query, onStateChange, isCurrent, force })` | `Promise<boolean>`；明确失效时保存目标并去登录；异常返回 false 并通知状态 |
| `enterPage(returnTo, options)` | 入口先准入，再 navigateTo 目标；页面负责点击锁 |
| `resumeAfterLogin(returnTo, { isCurrent })` | reLaunch 返回目标；内部无效目标导航失败后回 Home |
| `handleUnauthorized({ route, query, context, message, isCurrent })` | 清理并统一跳转；旧上下文/已失效页面不会触发清理 |
| `captureSessionContext()` / `isCurrentSession(context)` | 给业务请求保存发起时的身份资格，并检查迟到响应 |
| `getForegroundVersion()` | 页面协调器用于区分前后台轮次，避免复用上一轮尚未完成的初始化任务 |

`AuthResult.status` 为 `authenticated`、`unauthenticated`、`unavailable`、`discarded`，另带 `success/resultType/msg/data/context`。`context` 仅用于资格检查，不进入业务缓存、诊断日志或页面参数。

只有需要联网时，`onStateChange` 才先收到 `checking`；命中本次运行的 60 秒成功结果直接收到 `authenticated`，避免条件渲染闪动。可将状态传给主包组件 `components/auth-state/auth-state`，监听 `retry` 重新准入。`isCurrent` 返回页面仍有效与否，用于阻止卸载、隐藏或已被新一轮检测取代的页面继续操作。

兼容方法 `ensureEmployeeSession` 返回异步准入布尔值；`validateSession` 和 `touchSession` 返回公共检测结果。它们都通过同一个 CheckSession 协调器执行，不再串联两次请求。

成功结果仅在本次运行内复用 60 秒；force 绕过成功复用，同一轮在途请求仍合并。App.onShow 递增前台轮次使旧在途请求失效，但保留尚未过期的成功结果，不改原 checkedAt；没有有效结果或已超过 60 秒才重新联网。显式 invalidateSessionCheck() 仍强制撤销复用资格。已保存的凭据在内存中保持可用，Storage 临时故障不会使一个正在检测的会话凭空丢失。

普通复查同一账号和会话不递增身份代次。会话轮换、真正重新登录、退出或身份变化会撤销旧任务资格；业务缓存的抓取时间不会因登录态复查延长。

## 页面接入示例

普通业务页显式使用主包的公共接入器。保留原来的 Page 定义、业务请求、分页器和权限判断，只在注册时包装。

```javascript
const { withPageAuth } = require('../../../utils/page-auth');
Page(withPageAuth({
  data: { /* 原页面数据 */ },
  onLoad(query) { /* 原初始化，身份确认后才执行 */ },
  onShow() { /* 原返回刷新逻辑 */ },
  onReady() { /* 正文挂载后再测量和打开初始搜索面板 */ },
  onUnload() { /* 原分页器、定时器和下载清理 */ }
}, { title: '页面名称', customNavigation: true }));
```

JSON 注册 `"auth-state": "/components/auth-state/auth-state"`。保留顶层 page-meta、wxs、template 定义，在正文前放：

```xml
<auth-state page-mode="{{true}}" state="{{pageAuthState}}" message="{{pageAuthMessage}}"
  mounted="{{pageAuthMounted}}" title="{{pageAuthTitle}}"
  custom-navigation="{{pageAuthCustomNavigation}}" bind:retry="retryPageAuth" />
<block wx:if="{{pageAuthMounted}}">
  <!-- 原页面正文，原样保留 -->
</block>
```

- 鉴权组件不提供骨架，避免“鉴权骨架 → 业务骨架”两次切换。冷启动待确认期间仅保留标题/返回底壳；确认后使用页面自己的加载结构。
- onLoad/onShow 共用进入任务；异步 onLoad 完成后才调用原 onShow。业务请求不再等待 setData 渲染回调，仅 onReady 等正文提交完成，避免测量底壳或提前弹出搜索抽屉。
- 同账号复查：正文保持挂载，筛选值和滚动位置保留；透明遮罩冻结交互，失败时显示重试，返回按钮仍可用。
- 命中成功结果：同步开始原 onLoad，不发额外请求，不发布 checking 中间状态；成功状态和正文挂载合并一次 setData，相同状态不重复提交。
- 明确失效：移除正文，统一跳登录并保留完整路径/参数。隐藏或卸载后旧进入任务不得继续初始化或导航。
- 换号：重建目标页面，避免复用旧页面闭包/分页器。旧会话的 setData 和用户事件均被拦截。
- 不替换全局 Page/wx.request，不把业务权限放到前端判断；API 仍负责最终权限校验。
- 原页面里已有的 ensureReady/ensureAuthorization 可继续保留，复用同一次会话成功结果。Home 保留已有专用协调器与天气时序，移除新增的鉴权骨架；index 和登录页维持公共入口职责。

业务请求仍应携带请求发起时的会话上下文，在返回后检查是否仍为当前账号；统一通过 handleUnauthorized 处理明确失效。page-cache 继续先确认身份，再访问账号缓存。

本轮优化渲染与进入时序，未把 CheckSession 合并到 GetDashboard。后者包含权限、待办、模块计数和实时统计查询；合并会让身份确认等待全部统计完成。若后续拆出足够轻的首屏业务响应，再独立评估合并。

## 接入与维护

新增页面按上述接口接入，并同步 `page-auth-manifest.json`；阶段接入记录保留在 `page-auth-rollout.md`。2026-09-12 的早期覆盖范围见 [历史验收](archive/login/login-state-acceptance.md)，不能代替当前清单。

既有失效处理的回归入口为 `tools/auth-session/handlers.test.cjs`，通用页面准入检查为 `tools/auth-session/verify-page-auth.cjs`。

Home 的窗口、page-meta、根 page 和业务底壳统一为 #EEF1F5。确认后仅挂载一次内容，setData 回调与 nextTick 协调单次入场；天气继续在原有 settle 时序中延后激活。登录表单与装饰只在明确未登录时挂载，成功取消固定 1800ms 等待。

## 验证和发布

- `npm run test:auth`：真实 App、页面、auth、缓存模块及既有失效处理，仅替换微信宿主边界。
- `npm run test:auth:backend`：真实服务与 Controller，使用离线仓储与可控时钟，不写真实数据库。
- 缓存、头像/天气、分页及源码检查结果见 [登录态验收记录](archive/login/login-state-acceptance.md)。
- 先发布后端 CheckSession，再发布小程序。旧后端没有此接口时，客户端按暂时不可用处理，不回退到旧的登录页中转流程。
- 部署和真机验证状态应记录在对应交付中；历史验收不证明当前线上版本已更新，模拟中的状态、路由与挂载次数不能证明某一物理帧的底色。
