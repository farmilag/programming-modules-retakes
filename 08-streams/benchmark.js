const fs=require('node:fs');
const {pipeline}=require('node:stream/promises');
const {Readable}=require('node:stream');
const {createGzip,gzipSync}=require('node:zlib');
const {spawnSync}=require('node:child_process');
const {mkdtemp,rm}=require('node:fs/promises');
const path=require('node:path');
const os=require('node:os');
const {performance}=require('node:perf_hooks');
async function run(){
 const [mode,input,output]=process.argv.slice(2);
 if(mode){
  const start=performance.now();
  if(mode==='buffer')fs.writeFileSync(output,gzipSync(await fs.promises.readFile(input)));
  else await pipeline(fs.createReadStream(input),createGzip(),fs.createWriteStream(output));
  console.log(mode+': '+Math.round(performance.now()-start)+' ms; peak RSS '+(process.resourceUsage().maxRSS/1024).toFixed(1)+' MiB; '+fs.statSync(output).size+' gzip bytes');
  return;
 }
 const dir=await mkdtemp(path.join(os.tmpdir(),'streams-bench-'));
 try{
  const file=path.join(dir,'sample.bin'), block=Buffer.alloc(1024*1024,65);
  await pipeline(Readable.from((function*(){for(let i=0;i<50;i++)yield block;})()),fs.createWriteStream(file));
  for(const test of ['buffer','stream']){
   const p=spawnSync(process.execPath,[__filename,test,file,path.join(dir,test+'.gz')],{encoding:'utf8'});
   if(p.status!==0) throw Error(p.stderr);
   process.stdout.write(p.stdout);
  }
 }finally{await rm(dir,{recursive:true,force:true});}
}
run().catch(e=>{console.error(e.message);process.exitCode=1;});
