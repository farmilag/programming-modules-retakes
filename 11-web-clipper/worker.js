import {defaults,settings,add,badge} from './core.js';
const get=async()=>((await chrome.storage.local.get('clips')).clips||[]);
const cfg=async()=>settings(await chrome.storage.sync.get(defaults));
async function refresh(){const [clips,s]=await Promise.all([get(),cfg()]);await chrome.action.setBadgeBackgroundColor({color:s.badgeColor});await chrome.action.setBadgeText({text:badge(clips)});}
let queue=Promise.resolve();
function serial(fn){const p=queue.then(fn);queue=p.catch(()=>{});return p;}
async function clip(input){const s=await cfg(),out=add(await get(),input,s.maxItems);if(!out.duplicate)await chrome.storage.local.set({clips:out.clips});return out;}
chrome.runtime.onInstalled.addListener(()=>{chrome.contextMenus.removeAll(()=>{chrome.contextMenus.create({id:'quote',title:'Сохранить цитату',contexts:['selection']});chrome.contextMenus.create({id:'page',title:'Сохранить страницу',contexts:['page']});});refresh().catch(console.warn);});
chrome.runtime.onStartup.addListener(()=>refresh().catch(console.warn));
chrome.storage.onChanged.addListener((changes,area)=>{if(area==='sync')serial(async()=>{const items=await get(),s=await cfg();if(items.length>s.maxItems)await chrome.storage.local.set({clips:items.slice(0,s.maxItems)});await refresh();}).catch(console.warn);else if(changes.clips)refresh().catch(console.warn);});
chrome.contextMenus.onClicked.addListener((i,t)=>{if(['quote','page'].includes(i.menuItemId))serial(()=>clip({type:i.menuItemId,text:i.selectionText,url:t?.url||i.pageUrl,title:t?.title})).catch(console.warn);});
chrome.runtime.onMessage.addListener((msg,sender,reply)=>{if(sender.id!==chrome.runtime.id)return;
 serial(async()=>{if(msg.type==='save'){const [tab]=await chrome.tabs.query({active:true,currentWindow:true});return clip({type:'page',url:tab?.url,title:tab?.title});}
 let clips=await get();if(msg.type==='toggle')clips=clips.map(x=>x.id===msg.id?{...x,read:!x.read}:x);else if(msg.type==='read')clips=clips.map(x=>x.id===msg.id?{...x,read:true}:x);else if(msg.type==='remove')clips=clips.filter(x=>x.id!==msg.id);else if(msg.type==='clear')clips=[];else throw Error('Неизвестная команда.');
 await chrome.storage.local.set({clips});return {clips};}).then(reply,e=>reply({error:e.message}));return true;
});
