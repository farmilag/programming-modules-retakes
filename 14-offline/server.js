import express from 'express';
import { readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const keys=['title','priority','done','updatedAt'];
function fields(body, complete=false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error();
  const values={};
  for(const key of keys) {
    if(!Object.hasOwn(body,key)) { if(complete) throw Error(); continue; }
    const value=body[key];
    if(key==='title' && (typeof value!=='string'||!value.trim()||value.length>180)) throw Error();
    if(key==='priority' && !['low','normal','high'].includes(value)) throw Error();
    if(key==='done' && typeof value!=='boolean') throw Error();
    if(key==='updatedAt' && (typeof value!=='string'||!Number.isFinite(Date.parse(value)))) throw Error();
    values[key]=key==='title'?value.trim():key==='updatedAt'?new Date(value).toISOString():value;
  }
  return values;
}
export function makeApp(file=resolve('data/tasks.json')){
  const app=express(); let tasks=[];
  try { tasks=JSON.parse(readFileSync(file,'utf8')); } catch(e){if(e.code!=='ENOENT')throw e;}
  function save(next) {
    mkdirSync(dirname(file),{recursive:true});writeFileSync(file+'.tmp',JSON.stringify(next,null,2));
    renameSync(file+'.tmp',file);tasks=next;
  }
  const find=id=>tasks.find(task=>task.id===id);
  app.use('/api',(_req,res,next)=>{res.set('Cache-Control','no-store');next();},express.json({limit:'16kb'}));
  app.get('/api/tasks',(_req,res)=>res.json(tasks));
  app.post('/api/tasks',(req,res)=>{
    if(!uuid.test(req.body?.id??''))return res.status(400).json({error:'Неверный ID'});
    const existing=find(req.body.id);if(existing)return res.json(existing);
    let values;try{values=fields(req.body,true);}catch{return res.status(400).json({error:'Неверные поля'});}
    const task={id:req.body.id,...values};save([...tasks,task]);res.status(201).json(task);
  });
  app.patch('/api/tasks/:id',(req,res)=>{
    const existing=find(req.params.id);if(!existing)return res.status(404).json({error:'Задача не найдена'});
    let values;try{values=fields(req.body);if(!Object.keys(values).length)throw Error();}catch{return res.status(400).json({error:'Неверные поля'});}
    if(values.updatedAt && values.updatedAt<existing.updatedAt)return res.json(existing);
    const task={...existing,...values,updatedAt:values.updatedAt??new Date().toISOString()};
    save(tasks.map(t=>t.id===task.id?task:t));res.json(task);
  });
  app.delete('/api/tasks/:id',(req,res)=>{
    if(find(req.params.id))save(tasks.filter(t=>t.id!==req.params.id));res.sendStatus(204);
  });
  app.use(express.static(new URL('./public/',import.meta.url).pathname));
  app.use((error,_req,res,_next)=>res.status(error.status===400?400:error.status===413?413:500).json({error:'Ошибка запроса'}));
  return app;
}
if(import.meta.url===pathToFileURL(resolve(process.argv[1]??'')).href){
  const port=Number(process.env.PORT??3000);makeApp(process.env.TASK_FILE).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
}
