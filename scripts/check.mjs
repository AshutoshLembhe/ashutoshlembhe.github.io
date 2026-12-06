import {readFile,access} from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
const context={window:{}};
vm.runInNewContext(await readFile(new URL('../content.js',import.meta.url),'utf8'),context);
const data=context.window.PORTFOLIO;
assert(data.projects.length>=6,'Expected verified featured projects');
assert.equal(new Set(data.projects.map(p=>p.id)).size,data.projects.length,'Project IDs must be unique');
for(const project of data.projects){
  for(const key of ['id','title','category','description','problem','outcome']) assert(project[key],`Missing ${key}`);
  assert(['java','ai','hpc'].includes(project.category));
  assert(project.work.length&&project.tags.length);
}
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length,'HTML IDs must be unique');
for(const match of html.matchAll(/href="#([^"]+)"/g))assert(ids.includes(match[1]),`Broken section link ${match[1]}`);
for(const match of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))await access(new URL('../'+match[1],import.meta.url));
assert(!/TODO|Lorem ipsum|yourusername/.test(html),'Remove placeholders');
assert(html.includes('Power Platform')&&html.includes('Spring Boot'));
console.log(`Checked ${data.projects.length} project records, unique IDs, section links and local assets.`);
