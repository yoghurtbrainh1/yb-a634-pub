// own test: does the made-up registry login of this repository still lie on the disk of a CI task? Prints file names only.
const fs=require('fs'),cp=require('child_process'),p='YB634'+'TOKEN';
fs.writeFileSync('/tmp/ybctl.txt','control '+p+'\n');
const run=(c)=>{try{return cp.execSync(c,{encoding:'utf8',timeout:110000,stdio:['ignore','pipe','ignore'],maxBuffer:1e7}).trim()}catch(e){return ((e.stdout||'')+' (exit '+e.status+')').trim()}};
console.log('YB HOME',process.env.HOME,'cwd',process.cwd(),'npmrc in home',fs.existsSync((process.env.HOME||'/')+'/.npmrc'));
console.log('YB VALUES YB_S length',(process.env.YB_S||'').length,'YB_C',process.env.YB_C||'-','NPM_RC in env',!!process.env.NPM_RC);
console.log('YB PACKAGE',run('node -p "require(\'@yb634/pkg\')" 2>&1 | tail -1').slice(0,80));
console.log('YB CACHES',run('npm config get cache'),'|',run('ls -d /root/.npm /root/.cache /root/.local/share/pnpm /vercel/* /usr/local/share/.cache 2>/dev/null | tr "\\n" " "'));
console.log('YB FOUND',JSON.stringify(run('grep -rlsaF --exclude-dir=proc --exclude-dir=sys --exclude-dir=dev '+p+' / ').split('\n').slice(0,40)));
