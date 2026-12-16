export const defaults={badgeColor:'#1f1f1f',maxItems:50,autoMarkRead:true};
export function settings(value={}){return {badgeColor:/^#[\da-f]{6}$/i.test(value.badgeColor)?value.badgeColor:defaults.badgeColor,maxItems:Math.min(500,Math.max(1,Math.trunc(Number(value.maxItems)||50))),autoMarkRead:value.autoMarkRead!==false};}
export function add(clips, input, limit, uuid=()=>crypto.randomUUID(), now=()=>new Date().toISOString()){
 const url=new URL(input.url); if(!['http:','https:'].includes(url.protocol))throw Error('Откройте обычную веб-страницу.');
 const type=input.type==='quote'?'quote':'page',text=type==='quote'?String(input.text||'').trim().slice(0,12000):'';
 if(type==='quote'&&!text)throw Error('Выделите цитату.');
 if(clips.some(x=>x.url===url.href&&x.text===text))return {clips,duplicate:true};
 return {clips:[{id:uuid(),type,text,title:String(input.title||url.hostname).slice(0,300),url:url.href,createdAt:now(),read:false},...clips].slice(0,limit),duplicate:false};
}
export const badge=items=>{const n=items.filter(x=>!x.read).length;return n>99?'99+':n?String(n):'';};
