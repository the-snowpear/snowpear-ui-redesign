# 微信小程序分包规则

本文记录本项目小程序分包的稳定做法，修改 `Senparc.Weixin.WxOpen.AppDemo/app.json` 的 `subPackages`、移动页面归属、或调整分包页面 WXSS/JS 依赖前必须先阅读。

## 官方约束
1. 主包放默认启动页、TabBar 页，以及所有分包都需要的公共 JS/资源。
2. `subPackages` 中声明的路径会打入对应分包；不在任何分包根目录下的文件会进入主包。
3. 单个主包或单个分包不能超过 2MB。
4. 整个小程序所有分包大小不能超过官方当前限制；调整前如不确定，应重新核对微信官方文档。
5. 分包根目录不能嵌套在另一个分包根目录内。
6. 分包页面不能直接引用另一个分包内的 JS、template、WXSS 或资源；只能引用主包或本分包内的文件。
7. 代码包上传白名单只有 wxs、png、jpg、jpeg、gif、svg、json、cer、mp3、aac、m4a、mp4、wav、ogg、silk、wasm、br、cert（编译类 js/wxml/wxss/json 除外）。白名单外的文件（如 webp）在开发者工具里能显示，但预览/上传时被剔除，真机才会失败；统计包体时也不应计入。`node tools/home-weather/verify-assets.cjs` 会遍历整个小程序目录检查白名单，不限天气功能；任何页面新增图片、字体等资源后都应运行。
8. 主包页面不能直接引用分包资源。确需把大资源放进分包时，把使用它的组件一起放进分包，主包页面通过分包异步化引用（`usingComponents` + `componentPlaceholder`，基础库 2.11.2 以上），可再用 `preloadRule` 预下载。

## 当前项目策略
1. `pages/index/index`、`pages/Home/Home`、登录、个人信息、示例页，以及 `pages/Apply/**` 保持在主包。
2. `pages/Apply/quickapply/common.js` 被多个业务页 `require`，因此 `pages/Apply/**` 暂时留在主包，不要轻易拆成分包。
3. 审核、派工、财务、CRM、配件、快捷入口，以及首页下较大的详情/列表页可以按业务目录拆分包。
4. 新增分包时先统计主包和每个分包体积，主包必须留出余量，不要只卡在 2MB 临界点。
5. 首页天气组件 `weather-sky` 与 31 张天气图位于 `pages/Home/WeatherSky` 分包；分包内的 `WeatherSky` 页面兼作真机验收页。`pages/Home/Home.json` 用 `componentPlaceholder` 异步引用该组件，`app.json` 的 `preloadRule` 在进入首页时预下载。图片路径由 JS 拼接，已在 `project.config.json` 的 `packOptions.include` 强制打包。纯计算模块仍在主包 `components/weather-sky/`。调整后运行 `node tools/home-weather/verify-assets.cjs`，详见 `docs/home-weather.md`。

## WXSS 共享样式策略
1. 不要让分包页面通过类似 `../../../styles/xxx.wxss` 的路径跨出分包根目录导入主包 WXSS。微信开发者工具/真机编译可能报 `path not found`。
2. 跨业务复用页面样式时，优先在每个相关分包根目录内放一份共享 WXSS 副本，例如：
   - `pages/CRM/cross-package-page-styles.wxss`
   - `pages/Dispatch/cross-package-page-styles.wxss`
   - `pages/FinanceManagement/cross-package-page-styles.wxss`
3. 分包内页面只导入本分包内的共享文件，例如 `@import '../cross-package-page-styles.wxss';` 或 `@import './cross-package-page-styles.wxss';`。
4. 如果根目录 `styles/cross-package-page-styles.wxss` 曾被编译器或历史构建清单引用，不要直接删除。即使源码导入已改为分包内路径，开发者工具仍可能报：
   - `ENOENT: no such file or directory, open '.../styles/cross-package-page-styles.wxss'`
5. 如果必须删除根目录兼容文件，先确认开发者工具已清缓存并真机编译通过；否则保留它，并重新核算主包体积。

## 修改流程
1. 修改前按 `AGENTS.md` 要求备份 `app.json` 和所有会编辑的 WXSS/JS/WXML。
2. 先决定页面归属，再更新 `app.json`。不要同时做无关页面重构。
3. 检查所有路由对应的 `.js/.json/.wxml/.wxss` 是否存在。
4. 检查分包根目录是否互相嵌套。
5. 检查是否存在分包到另一个分包的相对引用。
6. 检查所有 WXSS `@import` 是否能按小程序路径规则解析。
7. 重新统计主包和每个分包体积。
8. 对 touched 的 `.wxss/.wxml/.js/.json/.md` 做 BOM、`U+FFFD`、escaped CRLF text token、危险 `\\.` 检查。
9. 最后用微信开发者工具重新编译/真机调试；本项目默认不自动连接开发者工具，除非用户明确要求。

## 推荐检查脚本

### 路由存在性
```powershell
@'
const fs = require('fs');
const path = require('path');
const root = path.resolve('Senparc.Weixin.WxOpen.AppDemo');
const config = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
const routes = new Set(config.pages || []);
for (const pkg of config.subPackages || []) {
  for (const page of pkg.pages || []) routes.add(pkg.root + '/' + page);
}
const missing = [];
for (const route of routes) {
  for (const ext of ['.js', '.json', '.wxml', '.wxss']) {
    if (!fs.existsSync(path.join(root, route + ext))) missing.push(route + ext);
  }
}
if (missing.length) {
  console.error(missing.join('\n'));
  process.exit(1);
}
console.log('APP_CONFIG_OK routes=' + routes.size);
'@ | node -
```

### WXSS import 路径
```powershell
@'
const fs = require('fs');
const path = require('path');
const root = path.resolve('Senparc.Weixin.WxOpen.AppDemo');
function walk(dir, out = []) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full, out);
    else if (item.name.endsWith('.wxss')) out.push(full);
  }
  return out;
}
const missing = [];
for (const file of walk(root)) {
  const text = fs.readFileSync(file, 'utf8');
  const re = /@import\s+['"]([^'"]+)['"]/g;
  let m;
  while ((m = re.exec(text))) {
    const spec = m[1];
    const target = spec.startsWith('/') ? path.join(root, spec.slice(1)) : path.resolve(path.dirname(file), spec);
    const candidates = [target, target + '.wxss'];
    if (!candidates.some(fs.existsSync)) missing.push(`${path.relative(root, file)} -> ${spec}`);
  }
}
if (missing.length) {
  console.error(missing.join('\n'));
  process.exit(1);
}
console.log('WXSS_IMPORTS_RESOLVE_OK');
'@ | node -
```

### 主包和分包体积
```powershell
$root = Resolve-Path 'Senparc.Weixin.WxOpen.AppDemo'
$config = Get-Content -LiteralPath (Join-Path $root 'app.json') -Raw | ConvertFrom-Json
$subRootFull = @($config.subPackages | ForEach-Object { Join-Path $root $_.root })
$mainSize = 0
Get-ChildItem -LiteralPath $root -Recurse -File | ForEach-Object {
  $full = $_.FullName
  $inSub = $false
  foreach ($sr in $subRootFull) {
    if ($full.StartsWith($sr + [System.IO.Path]::DirectorySeparatorChar)) {
      $inSub = $true
      break
    }
  }
  if (-not $inSub) { $script:mainSize += $_.Length }
}
$rows = @([PSCustomObject]@{Package='main'; KB=[Math]::Round($mainSize/1KB,1); MB=[Math]::Round($mainSize/1MB,3)})
foreach ($pkg in $config.subPackages) {
  $bytes = (Get-ChildItem -LiteralPath (Join-Path $root $pkg.root) -Recurse -File | Measure-Object Length -Sum).Sum
  $rows += [PSCustomObject]@{Package=$pkg.root; KB=[Math]::Round($bytes/1KB,1); MB=[Math]::Round($bytes/1MB,3)}
}
$rows | Sort-Object KB -Descending | Format-Table -AutoSize
```
