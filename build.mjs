import fs from 'node:fs'; import {execSync} from 'node:child_process';
const e=process.env,len=k=>e[k]===undefined?'absent':'PRESENT len '+e[k].length,sh=c=>{try{return execSync(c,{stdio:['ignore','pipe','ignore']}).toString().trim()}catch{return '-'}};
const mark=fs.readFileSync('MARK.txt','utf8').trim(); const ls=(d,n=0)=>n>3||!fs.existsSync(d)?[]:fs.readdirSync(d,{withFileTypes:true}).filter(x=>!['node_modules','.git','.vercel'].includes(x.name)).flatMap(x=>x.isDirectory()?[d+'/'+x.name+'/',...ls(d+'/'+x.name,n+1)]:[d+'/'+x.name]);
const line=`YB BUILD MARK[${mark}] env=${e.VERCEL_ENV} ref=${e.VERCEL_GIT_COMMIT_REF} owner=${e.VERCEL_GIT_REPO_OWNER} sha=${(e.VERCEL_GIT_COMMIT_SHA||'').slice(0,7)} pr=${e.VERCEL_GIT_PULL_REQUEST_ID||'-'} head=${sh('git log -1 --format=%h')} YB_SECRET ${len('YB_SECRET')} files ${ls('.').join(' ')}`;
console.log(line.slice(0,900)); for (const f of ['sub/PRIVATE_MARK.txt','big.bin']) if (fs.existsSync(f)) console.log('YB FILE',f,fs.readFileSync(f,'utf8').slice(0,120).replace(/\n/g,' / '));
fs.mkdirSync('public',{recursive:true}); fs.writeFileSync('public/index.html',`<h1>MARK[${mark}]</h1><p>${e.VERCEL_ENV} ${(e.VERCEL_GIT_COMMIT_SHA||'').slice(0,7)}</p>`);
fs.mkdirSync("public/blog",{recursive:true}); fs.writeFileSync("public/blog/index.html",`<h1>BLOG MARK[${mark}] owner=${e.VERCEL_GIT_REPO_OWNER} ref=${e.VERCEL_GIT_COMMIT_REF}</h1>`);
