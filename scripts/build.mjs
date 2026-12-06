import {mkdir,copyFile,cp} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(fileURLToPath(new URL('..',import.meta.url)));
const out=path.join(root,'dist');
await mkdir(out,{recursive:true});
for(const name of ['index.html','styles.css','content.js','app.js','.nojekyll']) await copyFile(path.join(root,name),path.join(out,name));
await cp(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
console.log('Built portfolio in dist/');
