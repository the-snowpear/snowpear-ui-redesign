import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {chapters, boundaries} from './atlas-data.mjs';
import {surfaces, branchSurfaces} from './page-surfaces.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const legacy = path.join(root, '待移植/TQM');
const cli = process.env.ARCHIFY_CLI || 'C:/Users/the_snowpear/.agents/skills/archify/bin/archify.mjs';
const flags = new Set(process.argv.slice(2));
const only = process.env.ATLAS_ONLY;
const write = (name, value) => fs.writeFileSync(path.join(here, name), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', 'utf8');
const run = (args) => {
  const result = spawnSync(process.execPath, [cli, ...args, '--json'], {encoding:'utf8', maxBuffer:16*1024*1024, timeout:60000});
  let receipt;
  try { receipt = JSON.parse(result.stdout); } catch { receipt = {error:result.stderr || result.error?.message || result.stdout}; }
  return {code:result.status, receipt};
};
for (const d of ['specs','diagrams','receipts']) fs.mkdirSync(path.join(here,d), {recursive:true});
const legend = {entries:Object.fromEntries(Object.entries({frontend:'业务页面',backend:'业务处理',security:'条件与审批',database:'业务数据',messagebus:'通知消息',external:'关联结果',cloud:'外部资料'}).map(([key,label])=>[key,{label}]))};
const receipts = [];
const failures = [];
for (const chapter of chapters) {
  const original = chapter.existing ? JSON.parse(fs.readFileSync(path.join(here, 'specs/01-service.workflow.json'),'utf8')) : {
    schema_version:2,diagram_type:'workflow',meta:{title:chapter.title,locale:'zh-CN',quality_profile:'showcase'},
    lanes:[{id:'start',label:'入口与内容'},{id:'work',label:'业务处理'},{id:'end',label:'结果与接续'}],
    nodes:chapter.flow.nodes,edges:chapter.flow.edges,mainPath:chapter.flow.mainPath,
    cards:[{dot:'emerald',title:'业务关联键',items:chapter.keys.slice(0,2)},{dot:'amber',title:'链路边界',items:[chapter.id==='24-parts-finance'?'后台方法已确认；按钮接线待确认':'页面文件标在节点；后台动作无独立页面','多页面与保存后去向见图集的页面链路表']}]
  };
  const spec = structuredClone(original);
  spec.meta.legend = legend;
  chapter.steps = spec.nodes.map((node,i)=>({...node,meaning:node.sublabel,surface:surfaces[chapter.id][i]}));
  if (chapter.flow?.branches.length) {
    for (const [i,b] of chapter.flow.branches.entries()) {
      const [from,label,sublabel,type,edgeLabel] = b;
      const node = {id:`b${i}`,lane:from===1?'start':'work',col:from===1?2:0,type,label,sublabel,width:172};
      spec.nodes.push(node);
      const edge={from:`n${from}`,to:node.id,label:edgeLabel,role:'branch'};
      spec.edges.push(edge);
      chapter.steps.push({...node,meaning:sublabel,surface:branchSurfaces[chapter.id]});
    }
  }
  // File names are real legacy display surfaces; backend nodes are explicitly distinct.
  spec.nodes.forEach((node,i)=>{
    const surface = chapter.steps[i].surface;
    if (!surface) throw new Error(`Missing page surface: ${chapter.id}/${node.id}`);
    node.width = 172;
    node.sublabel = surface.display.length ? path.posix.basename(surface.display[0]) + (surface.display.length>1?` 等${surface.display.length}页`:'') : '后台或外部，无独立页面';
  });
  if (chapter.id==='24-parts-finance') spec.edges.forEach(edge=>{edge.variant='dashed';});
  // Notifications are save side effects; reference-only modules are not mandatory steps.
  if (['02-nonservice','21-shukun'].includes(chapter.id)) {
    spec.edges=spec.edges.filter(e=>!(e.from==='n4'&&e.to==='n5'));
    spec.edges.push({from:'n3',to:'n5',label:'保存后通知',role:'async'});
    spec.mainPath=spec.mainPath.filter(id=>id!=='n5');
  }
  if (chapter.id==='09-contract') spec.edges=spec.edges.filter(e=>e.to!=='b0');
  if (chapter.id==='17-documents') spec.edges.push({from:'n3',to:'n5',label:'其他资料',role:'branch'});
  if (chapter.id==='19-collaboration') spec.edges.push({from:'n3',to:'n5',label:'无需通知',role:'branch'});
  if (chapter.id==='23-einvoice') spec.edges.push({from:'n1',to:'n3',label:'沿用原文件',role:'branch'});
  chapter.edges = spec.edges;
  chapter.html = `diagrams/${chapter.id}.html`;
  chapter.spec = `specs/${chapter.id}.pages.workflow.json`;
  for (const step of chapter.steps) for (const name of [...step.surface.display,...step.surface.after]) {
    if (!fs.existsSync(path.join(legacy,name))) throw new Error(`Unknown page ${name}`);
  }
  if (flags.has('--render') && (!only || only===chapter.id)) {
    write(chapter.spec,spec);
    const v = run(['validate','workflow',path.join(here,chapter.spec),'--quality','showcase']);
    write(`receipts/${chapter.id}.validation.json`,v.receipt);
    if (v.code!==0) {
      failures.push(chapter.id);
      console.log(JSON.stringify({id:chapter.id,stage:'validate',error:v.receipt.error,issues:v.receipt.composition?.issues,diagnostics:v.receipt.diagnostics}));
      continue;
    }
    const d = run(['deliver','workflow',path.join(here,chapter.spec),path.join(here,chapter.html),'--quality','showcase']);
    write(`receipts/${chapter.id}.delivery.json`,d.receipt);
    if (d.code!==0) { failures.push(chapter.id);console.log(JSON.stringify({id:chapter.id,stage:'deliver',receipt:d.receipt}));continue; }
    console.log(JSON.stringify({id:chapter.id,validation:d.receipt.validation}));
  }
  if (flags.has('--visual') && (!only || only===chapter.id)) {
    const v=run(['visual-check',path.join(here,chapter.html)]);
    console.log(JSON.stringify({id:chapter.id,browserEvidence:v.receipt.status,error:v.receipt.error,diagnostics:v.receipt.diagnostics}));
    if(v.code!==0) failures.push(chapter.id);
  }
  const file=path.join(here,`receipts/${chapter.id}.delivery.json`);
  if(fs.existsSync(file)) receipts.push({id:chapter.id,...JSON.parse(fs.readFileSync(file,'utf8'))});
}

if(failures.length) {console.log(JSON.stringify({failed:failures}));process.exit(1);}
const inventory = [];
function scan(dir) {
  for(const ent of fs.readdirSync(dir,{withFileTypes:true})) {
    if(ent.name==='assets') continue;
    const full=path.join(dir,ent.name);
    if(ent.isDirectory()) scan(full);
    else if(ent.name.endsWith('.html')) {
      const relative=path.relative(legacy,full).replaceAll('\\','/');
      const owners=chapters.filter(c=>c.pages.includes(relative)).map(c=>c.id);
      if(!owners.length) throw new Error(`Uncovered business page: ${relative}`);
      inventory.push({path:relative,chapters:owners,status:relative.includes('Announcement20260307')?'历史日期版本':'业务页面或模块入口'});
    }
  }
}
scan(legacy);
inventory.sort((a,b)=>a.path.localeCompare(b.path));
const unresolved = [
  {target:'CompanyBrowse.html',from:'index.html:1344',status:'首页函数引用，TQM基准未提供目标文件'},
  {target:'dispatch_baoxiao_detailprn.html',from:'dispatch/ReimburseDetail.html',status:'报销打印引用，基准未提供打印目标'},
  {target:'部品DOA鉴定/换货等方法',from:'tools/HandlerPart.ashx:146',status:'存在接口分支声明，完整方法及独立业务页未确认'},
  {target:'部品财务核销按钮接线',from:'part/PartsDeliverDetail.html:885',status:'界面和后台方法分别存在，完整点击接线待确认'},
  {target:'WX帮助类和消息消费者',from:'tools/*.ashx',status:'外部依赖，不能据队列写入推定消息已送达'}
];
const payload={chapters,boundaries,inventory,unresolved,date:'2026-09-07',pageCount:inventory.length};
write('atlas-manifest.json',payload);
write('delivery-receipts.json',receipts);
if(fs.existsSync(path.join(here,'viewer.template.html'))) {
  const template=fs.readFileSync(path.join(here,'viewer.template.html'),'utf8');
  write('index.html',template.replace('/* ATLAS_DATA */',JSON.stringify(payload).replaceAll('<','\\u003c')));
}
const md=['# 待移植业务逻辑图集','',`生成日期：${payload.date}。共 ${chapters.length} 张 Archify 工作流图，登记 ${inventory.length} 个旧业务 HTML 文件。`,'','[打开交互图集](./index.html)','','## 范围与口径','',...boundaries.map(x=>`- ${x}`),'','## 链路与页面',''];
for(const c of chapters) {
  md.push(`### ${c.title}`,'',`[流程图](${c.html}) | [图规格](${c.spec})`,'','| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |','| --- | --- | --- | --- |');
  for(const s of c.steps) md.push(`| ${s.label} | ${s.surface.display.map(x=>'`'+x+'`').join('<br>')||'无独立页面'} | ${s.surface.after.map(x=>'`'+x+'`').join('<br>')||'见当前节点或链路分支'} | ${s.surface.note||s.meaning||''} |`);
  md.push('',...c.rules.map(x=>'- '+x),'','关联键：'+c.keys.map(x=>'`'+x+'`').join('、'),'','证据：'+c.evidence.map(x=>'`'+x+'`').join('、'),'');
}
md.push('## 全页面覆盖清单','','| 旧页面 | 对应流程 | 归类 |','| --- | --- | --- |');
for(const p of inventory) md.push(`| ${p.path} | ${p.chapters.map(id=>chapters.find(c=>c.id===id).title).join('、')} | ${p.status} |`);
md.push('','## 未提供或未确认的目标','',...unresolved.map(x=>`- ${x.target}：${x.status}，来源 ${x.from}。`),'','## 生成与验证','','```powershell','node docs/legacy-business-atlas/build.mjs --render','node docs/legacy-business-atlas/build.mjs --visual','```','','每张图的确定性验证与 SHA-256/字节数见 `receipts/` 和 `delivery-receipts.json`。浏览器证据见 `diagrams/*.visual-check.json`；感知审查另见 `visual-review.md`。浏览器检查和确定性检查均不代表旧业务运行验收。','');
write('README.md',md.join('\n'));
console.log(JSON.stringify({chapters:chapters.length,legacyPages:inventory.length,uncoveredPages:0,pageSurfaceNodes:chapters.reduce((n,c)=>n+c.steps.length,0)}));
