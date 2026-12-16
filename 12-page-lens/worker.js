const key='notesByDomain';
function domain(raw){const u=new URL(raw);if(!['http:','https:'].includes(u.protocol))throw Error('Нужна открытая веб-страница.');return u.hostname;}
let pending=Promise.resolve();
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
 if(sender.id!==chrome.runtime.id||!['GET_ALL_NOTES','GET_DOMAIN_NOTE','SAVE_DOMAIN_NOTE'].includes(msg?.type))return;
 const next=pending.then(async()=>{
 const notes=(await chrome.storage.local.get(key))[key]||{};
 if(msg.type==='GET_ALL_NOTES'){if(sender.tab)throw Error('Команда доступна только в меню.');return {notes:Object.entries(notes).map(([domain,entry])=>({domain,...entry})).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))};}
 const current=sender.tab?.url||(await chrome.tabs.query({active:true,currentWindow:true}))[0]?.url;
 const hostname=domain(current);
 if(msg.type==='GET_DOMAIN_NOTE')return {domain:hostname,note:Object.hasOwn(notes,hostname)?notes[hostname].text:''};
 const text=String(msg.note??'').trim().slice(0,1500);
 if(text)Object.defineProperty(notes,hostname,{value:{text,updatedAt:new Date().toISOString()},enumerable:true,configurable:true,writable:true});
 else delete notes[hostname];
 await chrome.storage.local.set({[key]:notes});return {domain:hostname,note:text};
 });
 pending=next.catch(()=>{});next.then(reply,e=>reply({error:e.message}));return true;
});
