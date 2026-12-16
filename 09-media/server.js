const express=require('express');
const multer=require('multer');
const sharp=require('sharp');
const fs=require('node:fs/promises');
const {randomUUID}=require('node:crypto');
const path=require('node:path');
const app=express(), dir=path.join(__dirname,'output');
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:1,fields:2,fieldSize:100,parts:4}});
const entries=[];
const signature=b=>{
 if(b.length>=3&&b[0]===255&&b[1]===216&&b[2]===255)return 'jpeg';
 if(b.length>=8&&b.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')))return 'png';
 if(b.length>=12&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP')return 'webp';
 return null;
};
function qualityOf(value){
 if(value===undefined||value==='')return 80;
 return typeof value==='string'&&/^\d{2}$/.test(value)&&Number(value)>=30&&Number(value)<=95?Number(value):null;
}
const escapeText=s=>s.replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[x]));
app.use(express.static(path.join(__dirname,'public')));
app.use('/output',express.static(dir,{maxAge:86400000,dotfiles:'deny',setHeaders:r=>r.setHeader('X-Content-Type-Options','nosniff')}));
app.get('/api/images',(_,res)=>res.json(entries));
app.post('/api/images',upload.single('image'),async(req,res)=>{
 if(!req.file)return res.status(400).json({error:'Выберите файл изображения.'});
 const source=req.file.buffer, fmt=signature(source);
 if(!fmt)return res.status(400).json({error:'Поддерживаются только JPEG, PNG и WebP.'});
 const quality=qualityOf(req.body.quality);
 if(quality===null)return res.status(400).json({error:'Качество должно быть целым числом от 30 до 95.'});
 const flag=req.body.watermark;
 if(flag!==undefined&&flag!=='on'&&flag!=='off')return res.status(400).json({error:'Неверное значение watermark.'});
 const img=()=>sharp(source,{limitInputPixels:25_000_000,failOn:'error'});
 let full,thumb;
 try{
  const meta=await img().metadata();
  if(meta.format!==fmt||!meta.width||!meta.height||meta.pages>1)return res.status(400).json({error:'Недопустимый формат изображения.'});
  const normalized=img().autoOrient();
  const rawFull=await normalized.clone().resize({width:1200,withoutEnlargement:true}).png().toBuffer({resolveWithObject:true});
  const processed=sharp(rawFull.data);
  if(flag==='on'&&rawFull.info.width>=24&&rawFull.info.height>=15){
   const w=Math.min(112,rawFull.info.width),h=Math.min(28,rawFull.info.height);
   const staticText=escapeText('Учебный проект');
   const svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" rx="4" fill="black" fill-opacity="0.62"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="white" font-size="'+Math.min(11,Math.floor(w/9))+'" font-family="sans-serif">'+staticText+'</text></svg>');
   processed.composite([{input:svg,gravity:'southeast'}]);
  }
  [full,thumb]=await Promise.all([
   processed.webp({quality}).toBuffer({resolveWithObject:true}),
   normalized.clone().resize(300,300,{fit:'cover',position:'centre'}).webp({quality}).toBuffer(),
  ]);
 }catch{return res.status(422).json({error:'Не удалось декодировать или обработать изображение.'});}
 const id=randomUUID(), image=id+'.webp', preview=id+'-thumb.webp';
 try{
  await fs.writeFile(path.join(dir,image),full.data,{flag:'wx'});
  await fs.writeFile(path.join(dir,preview),thumb,{flag:'wx'});
 }catch(e){
  await Promise.allSettled([fs.unlink(path.join(dir,image)),fs.unlink(path.join(dir,preview))]);
  return res.status(500).json({error:'Не удалось сохранить результат.'});
 }
 const result={id,image:'/output/'+image,thumbnail:'/output/'+preview,originalBytes:source.length,resultBytes:full.data.length,thumbnailBytes:thumb.length,compressionPercent:Number((100*(1-full.data.length/source.length)).toFixed(1)),width:full.info.width,height:full.info.height};
 entries.unshift(result);
 if(entries.length>100)entries.length=100;
 res.status(201).json(result);
});
app.use((err,req,res,next)=>{
 if(res.headersSent)return next(err);
 if(err instanceof multer.MulterError)return res.status(err.code==='LIMIT_FILE_SIZE'?413:400).json({error:err.code==='LIMIT_FILE_SIZE'?'Максимальный размер файла — 5 МиБ.':'Некорректная multipart-форма.'});
 if(err.message==='Unexpected end of form'||err.message==='Multipart: Boundary not found')return res.status(400).json({error:'Некорректная multipart-форма.'});
 res.status(500).json({error:'Ошибка сервера.'});
});
fs.mkdir(dir,{recursive:true}).then(()=>app.listen(Number(process.env.PORT)||3000,'127.0.0.1')).catch(e=>{console.error(e.message);process.exitCode=1;});
