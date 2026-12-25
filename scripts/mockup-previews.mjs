// Snapshot the four local builds for the mockup. The examples don't need running servers.
import {copyFileSync,readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
for(const project of ['fieldtests','mcp-lab']){
 execFileSync(process.execPath,['../../node_modules/.bin/astro','build'],{cwd:'examples/'+project,stdio:'inherit'});
}
const target='public/mockup-sites';
for(const [name,project,route] of [['relay','fieldtests',''],['overprint','fieldtests','overprint/'],['tarn','mcp-lab',''],['phase','mcp-lab','phase/']]){
 const base='examples/'+project+'/dist/';
 const dest=target+'/'+name;
 mkdirSync(dest,{recursive:true});
 const html=readFileSync(base+route+'index.html','utf8')
 .replace(/<link rel="stylesheet" href="\/(_astro\/[\w.-]+\.css)"[^>]*>/g,(_,file)=>'<style>'+readFileSync(base+file,'utf8')+'</style>')
 .replaceAll('src="/_astro/', 'src="/mockup-sites/'+name+'/assets/')
 .replaceAll(/href="\/(?:phase\/)?"/g,'href="/mockup-sites/'+name+'/"')
 .replaceAll(/"\/(lake\d\.webp|wave\.webp|phase\.webm)"/g,'"/mockup/$1"')
 .replace('<head>','<head><meta name="robots" content="noindex">');
 if(html.includes('/_astro/'))throw Error('Check build assets for '+name);
 if(html.includes('/assets/')){
   mkdirSync(dest+'/assets',{recursive:true});
   for(const file of readdirSync(base+'_astro').filter(f=>f.endsWith('.js')))
     copyFileSync(base+'_astro/'+file,dest+'/assets/'+file);
 }
 writeFileSync(target+'/'+name+'/index.html',html);
}
