// node build.mjs <id>...  -> html/<id>.html
import {writeFileSync,mkdirSync} from 'fs';
mkdirSync('html',{recursive:true});
for(const id of process.argv.slice(2)){const m=await import(`./tiles/${id}.mjs`);writeFileSync(`html/${id}.html`,m.default)}
