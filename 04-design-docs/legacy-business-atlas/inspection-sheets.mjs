import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
const require=createRequire('C:/Users/the_snowpear/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp/package.json');
const sharp=require('sharp');
const {chapters}=JSON.parse(fs.readFileSync(path.join(here,'atlas-manifest.json'),'utf8'));
// Contact sheets contain only the exact artifact-bound browser screenshots.
for(const theme of ['light','dark']){
  for(let start=0;start<chapters.length;start+=4){
    const group=chapters.slice(start,start+4);
    const layers=[];
    for(const [i,c]of group.entries()){
      const viewport=theme==='light'?'1440x900':'2048x1320';
      const input=await sharp(path.join(here,`diagrams/${c.id}.visual-check.${viewport}.${theme}.png`)).resize({width:800,height:520,fit:'contain',background:theme==='light'?'#ffffff':'#090d14'}).toBuffer();
      layers.push({input,left:(i%2)*800,top:Math.floor(i/2)*520});
    }
    await sharp({create:{width:1600,height:Math.ceil(group.length/2)*520,channels:3,background:theme==='light'?'#ffffff':'#090d14'}}).composite(layers).png().toFile(path.join(here,`receipts/inspection-${theme}-${Math.floor(start/4)+1}.png`));
  }
}
console.log('Created 14 inspection sheets from the 25 delivered diagrams.');
