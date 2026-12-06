import {mkdir,copyFile,cp,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(fileURLToPath(new URL('..',import.meta.url)));
const out=path.join(root,'dist');
await mkdir(out,{recursive:true});
let html=await readFile(path.join(root,'index.html'),'utf8');
for(const name of ['styles.css','content.js','app.js']){
  const content=await readFile(path.join(root,name));
  const hash=createHash('sha256').update(content).digest('hex').slice(0,12);
  const extension=path.extname(name);
  const fingerprinted=path.basename(name,extension)+'.'+hash+extension;
  await writeFile(path.join(out,fingerprinted),content);
  html=html.replaceAll('./'+name,'./'+fingerprinted);
}
await writeFile(path.join(out,'index.html'),html);
await copyFile(path.join(root,'.nojekyll'),path.join(out,'.nojekyll'));
await cp(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
console.log('Built portfolio in dist/');
