import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire('C:/Users/the_snowpear/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const manifest=JSON.parse(fs.readFileSync(path.join(here,'atlas-manifest.json'),'utf8'));
const browser=await chromium.launch({channel:'chrome',headless:true});
const page=await browser.newPage();
const failures=[];
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
const target=pathToFileURL(path.join(here,'index.html')).href;
const viewports=[{width:1440,height:900},{width:1600,height:1000},{width:1920,height:1080},{width:2048,height:1320},{width:390,height:844}];
const measurements=[];
try {
  for(const viewport of viewports){
    await page.setViewportSize(viewport);
    await page.goto(target,{waitUntil:'load'});
    await page.frameLocator('#diagram').locator('svg').first().waitFor({state:'attached'});
    const m=await page.evaluate(()=>({width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,heading:document.querySelector('h1').textContent}));
    measurements.push(m);
    if(m.scrollWidth>m.width) failures.push(`Horizontal overflow ${m.width}`);
    await page.screenshot({path:path.join(here,`receipts/viewer-${viewport.width}.png`),fullPage:false});
  }
  await page.setViewportSize(viewports[0]);
  await page.goto(target,{waitUntil:'load'});
  for(const chapter of manifest.chapters){
    await page.evaluate(id=>{location.hash=id;},chapter.id);
    await page.getByRole('heading',{name:chapter.title,exact:true}).waitFor();
    await page.getByRole('tab',{name:'页面链路',exact:true}).click();
    const count=await page.locator('#pageMap tbody tr').count();
    if(count!==chapter.steps.length) failures.push(`${chapter.id}: page rows ${count}`);
    await page.getByRole('tab',{name:'业务规则与证据',exact:true}).click();
    if(await page.locator('#rules .rule').count()!==chapter.rules.length) failures.push(`${chapter.id}: missing rules`);
  }
  await page.getByRole('tab',{name:'全部页面',exact:true}).click();
  if(await page.locator('#catalog tbody tr').count()!==87) failures.push('Page inventory count');
  await page.getByRole('searchbox',{name:'搜索旧页面'}).fill('PartsDeliver');
  if(await page.locator('#catalog tbody tr').count()!==2) failures.push('Page search filter');
  await page.locator('#catalog [data-open-chapter]').first().click();
  if(await page.getByRole('tab',{name:'页面链路',exact:true}).getAttribute('aria-selected')!=='true') failures.push('Page to flow navigation');
  await page.screenshot({path:path.join(here,'receipts/viewer-page-chain.png'),fullPage:false});
  await page.getByRole('tab',{name:'流程图',exact:true}).click();
  await page.frameLocator('#diagram').locator('svg').first().waitFor();
  await page.setViewportSize({width:390,height:844});
  await page.locator('#mobileSelect').selectOption('14-leave');
  await page.getByRole('heading',{name:'休假申请、审核与日历',exact:true}).waitFor();
  await page.getByRole('tab',{name:'页面链路',exact:true}).click();
  if(!(await page.locator('#pageMap').textContent()).includes('calander.html')) failures.push('Leave calendar destination');
  await page.screenshot({path:path.join(here,'receipts/viewer-mobile-pages.png'),fullPage:false});
} finally {await browser.close();}
const sha256=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
for(const c of manifest.chapters){
  const receipt=JSON.parse(fs.readFileSync(path.join(here,`receipts/${c.id}.delivery.json`),'utf8'));
  if(sha256(path.join(here,c.spec))!==receipt.specification.sha256||sha256(path.join(here,c.html))!==receipt.artifact.sha256) failures.push(`${c.id}: artifact receipt mismatch`);
}
const result={status:failures.length||errors.length?'fail':'pass',artifact:{path:'index.html',sha256:sha256(path.join(here,'index.html'))},viewports:measurements,flowsChecked:manifest.chapters.length,pageNodesChecked:manifest.chapters.reduce((n,c)=>n+c.steps.length,0),legacyPages:manifest.pageCount,checks:['desktop/mobile horizontal containment','25 page-chain and rules views','catalog search','page to flow navigation','mobile selector','leave to calendar destination','all specification/artifact hashes'],failures,errors};
fs.writeFileSync(path.join(here,'receipts/viewer-check.json'),JSON.stringify(result,null,2)+'\n','utf8');
console.log(JSON.stringify(result));
if(result.status!=='pass') process.exitCode=1;
