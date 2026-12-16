const express=require('express');
const { stat }=require('node:fs/promises');
const { createReadStream }=require('node:fs');
const { pipeline }=require('node:stream/promises');
const path=require('node:path');
const gen=require('./samples');
const data=path.join(__dirname,'samples');
const names=['tone-a.wav','tone-b.wav'];
const app=express();
app.use(express.static(path.join(__dirname,'public')));
app.get('/api/files',(_,res)=>res.json(names));
app.get('/api/stream/:filename',async(req,res)=>{
 const n=req.params.filename;if(!names.includes(n))return res.sendStatus(404);
 const file=path.join(data,n), {size}=await stat(file);
 let start=0,end=size-1;
 res.set('Accept-Ranges','bytes');
 if(req.headers.range!==undefined){
  const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
  if(!m||(!m[1]&&!m[2]))return res.set('Content-Range','bytes */'+size).sendStatus(416);
  if(!m[1]){const suffix=Number(m[2]);start=suffix>0?Math.max(0,size-suffix):size;}
  else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}
  if(!Number.isSafeInteger(start)||start>=size||end<start)return res.set('Content-Range','bytes */'+size).sendStatus(416);
  res.status(206).set('Content-Range','bytes '+start+'-'+end+'/'+size);
 }
 res.type('audio/wav').set('Content-Length',String(end-start+1));
 if(req.method==='HEAD')return res.end();
 try{await pipeline(createReadStream(file,{start,end}),res);}catch(err){if(!res.destroyed)res.destroy(err);}
});
app.get('/api/archive',async(req,res)=>{
 const request=req.query.files, list=typeof request==='string'?[request]:request;
 if(!Array.isArray(list)||!list.length||list.length>names.length||new Set(list).size!==list.length||list.some(n=>typeof n!=='string'||!names.includes(n)))return res.sendStatus(400);
 const {ZipArchive}=await import('archiver');
 const zip=new ZipArchive({zlib:{level:6}});
 zip.on('warning',error=>zip.destroy(error));
 res.attachment('samples.zip');
 const sending=pipeline(zip,res);
 res.once('close',()=>{if(!res.writableFinished)zip.abort();});
 for(const n of list)zip.file(path.join(data,n),{name:n});
 zip.append(list.join('\n')+'\n',{name:'manifest.txt'});
 try{await Promise.all([zip.finalize(),sending]);}catch(err){if(!res.destroyed)res.destroy(err);}
});
app.use((err,req,res,next)=>{if(res.headersSent)return next(err);res.sendStatus(err.status===400?400:500);});
gen(data).then(()=>app.listen(Number(process.env.PORT)||3000,'127.0.0.1')).catch(e=>{console.error(e.message);process.exitCode=1;});
