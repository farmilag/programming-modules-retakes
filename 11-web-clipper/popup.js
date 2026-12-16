import {defaults,settings} from './core.js';
const el=id=>document.getElementById(id);let clips=[],cfg=defaults;
async function cmd(type,id){try{const res=await chrome.runtime.sendMessage({type,id});if(res?.error)throw Error(res.error);el('status').textContent=res?.duplicate?'Уже сохранено.':type==='save'?'Страница сохранена.':'';}catch(e){el('status').textContent=e.message;}}
function make(tag,text){const n=document.createElement(tag);n.textContent=text;return n;}
function render(){const q=el('query').value.trim().toLowerCase(),t=el('type').value;el('items').replaceChildren();
for(const x of clips.filter(x=>(!t||t===x.type)&&[x.text,x.title,x.url].join(' ').toLowerCase().includes(q))){
 const card=make('article',''), a=make('a',x.title), buttons=make('div','');buttons.className='row';
 try{const url=new URL(x.url);if(['https:','http:'].includes(url.protocol))a.href=url.href;}catch{}
 a.target='_blank';a.rel='noopener noreferrer';a.onclick=()=>{if(cfg.autoMarkRead&&!x.read)cmd('read',x.id);};
 card.append(a,make('p',x.text||x.url),make('small',new Date(x.createdAt).toLocaleString()+(x.read?' · Прочитано':' · Новое')));
 for(const [title,action] of [[x.read?'Не прочитано':'Прочитано','toggle'],['Удалить','remove']]){const b=make('button',title);b.onclick=()=>cmd(action,x.id);buttons.append(b);}card.append(buttons);el('items').append(card);}
 if(!el('items').children.length)el('items').append(make('p','Нет записей.'));}
async function update(){clips=(await chrome.storage.local.get('clips')).clips||[];cfg=settings(await chrome.storage.sync.get(defaults));render();}
el('query').oninput=el('type').onchange=render;el('save').onclick=()=>cmd('save');el('options').onclick=()=>chrome.runtime.openOptionsPage();
el('clear').onclick=()=>{if(confirm('Удалить все записи?'))cmd('clear');};
el('export').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(clips,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='web-clips.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
chrome.storage.onChanged.addListener(update);update();
