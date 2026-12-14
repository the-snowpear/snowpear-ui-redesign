import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const here=path.dirname(fileURLToPath(import.meta.url));
const manifest=JSON.parse(fs.readFileSync(path.join(here,'atlas-manifest.json'),'utf8'));
const failures=[];
const files=[];
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
function collect(dir){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,ent.name);if(ent.isDirectory())collect(p);else files.push(p);}}
collect(here);
let textCount=0;
for(const file of files){
  const ext=path.extname(file);
  if(!['.mjs','.md','.html','.json'].includes(ext))continue;
  textCount++;
  const bytes=fs.readFileSync(file),s=bytes.toString('utf8');
  if(bytes[0]===239&&bytes[1]===187&&bytes[2]===191)failures.push(`BOM: ${file}`);
  if(s.includes(String.fromCharCode(65533)))failures.push(`Replacement character: ${file}`);
  if(s.includes(String.fromCharCode(96)+'r'+String.fromCharCode(96)+'n'))failures.push(`Literal newline token: ${file}`);
  if(ext==='.json'){try{JSON.parse(s);}catch{failures.push(`JSON parse: ${file}`);}}
  if(ext==='.mjs'){const r=spawnSync(process.execPath,['--check',file],{encoding:'utf8'});if(r.status!==0)failures.push(`JS syntax: ${file}`);}
}
const results=[];
for(const c of manifest.chapters){
  const spec=path.join(here,c.spec),html=path.join(here,c.html);
  const d=JSON.parse(fs.readFileSync(path.join(here,`receipts/${c.id}.delivery.json`),'utf8'));
  const b=JSON.parse(fs.readFileSync(path.join(here,`diagrams/${c.id}.visual-check.json`),'utf8'));
  if(hash(spec)!==d.specification.sha256||hash(html)!==d.artifact.sha256||hash(html)!==b.artifact.sha256)failures.push(`Receipt identity: ${c.id}`);
  if(b.status!=='pass'||d.validation.checksPassed!==9||d.validation.errors||d.validation.warnings)failures.push(`Acceptance: ${c.id}`);
  const r=spawnSync(process.execPath,['C:/Users/the_snowpear/.agents/skills/archify/bin/archify.mjs','validate','workflow',spec,'--quality','showcase','--json'],{encoding:'utf8',timeout:60000,maxBuffer:8*1024*1024});
  const final=JSON.parse(r.stdout);
  if(r.status!==0||!final.ok)failures.push(`Final validation: ${c.id}`);
  results.push({id:c.id,validation:final.ok,browserEvidence:b.status,specification:d.specification,artifact:d.artifact});
}
const result={status:failures.length?'fail':'pass',textFilesChecked:textCount,diagrams:results.length,oldPages:manifest.pageCount,pageNodes:manifest.chapters.reduce((n,c)=>n+c.steps.length,0),failures,results};
fs.writeFileSync(path.join(here,'receipts/final-check.json'),JSON.stringify(result,null,2)+'\n','utf8');
console.log(JSON.stringify({...result,results:undefined}));
if(failures.length)process.exitCode=1;
