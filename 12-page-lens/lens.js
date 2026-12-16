(()=>{
if(globalThis.__pageLens)return;
globalThis.__pageLens=true;
let host=null,show=false,collapsed=false,kind='',overlays=[],statsbox,note,heading,action;
const marks={headings:'h1,h2,h3',images:'img:not([alt])'};
const make=(tag,text='')=>{const n=document.createElement(tag);n.textContent=text;return n;};
function stats(){
const body=document.body;
const words=(body?.innerText||'').match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length||0;
const links=[...document.querySelectorAll('a[href]')];
const external=links.filter(a=>{try{const u=new URL(a.href);return ['http:','https:'].includes(u.protocol)&&u.hostname!==location.hostname;}catch{return false;}}).length;
return {title:document.title,domain:location.hostname,words,minutes:words?Math.ceil(words/200):0,headings:[1,2,3].map(n=>document.querySelectorAll('h'+n).length),links:links.length,external,missingAlt:document.querySelectorAll(marks.images).length};
}
function lines(s){return [s.title||'Без заголовка',s.domain,`${s.words} слов · ${s.minutes} мин чтения`,`H1/H2/H3: ${s.headings.join(' / ')}`,`Ссылки: ${s.links}, внешние: ${s.external}`,`Изображения без alt: ${s.missingAlt}`];}
function paint(){
for(const o of overlays)o.remove();overlays=[];
if(!show||!kind)return;
const targets=[...document.querySelectorAll(marks[kind])].slice(0,250);
for(const t of targets){const r=t.getBoundingClientRect();if(!r.width||!r.height||r.bottom<0||r.top>innerHeight)continue;
 const a=make('div');a.className='outline';Object.assign(a.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});host.shadowRoot.append(a);overlays.push(a);}
}
let paintId=0;function update(){cancelAnimationFrame(paintId);paintId=requestAnimationFrame(paint);}
window.addEventListener('scroll',update,true);window.addEventListener('resize',update);
function build(){
host=make('page-lens-widget');host.style.cssText='all:initial;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
const root=host.attachShadow({mode:'open'}), css=make('style',`
.panel{pointer-events:auto;position:absolute;top:16px;right:16px;width:min(300px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;background:#132433;color:#f0f6ff;border-radius:12px;box-shadow:0 4px 24px #0007;padding:14px;box-sizing:border-box;font:13px system-ui}
p{margin:4px 0;overflow-wrap:anywhere}button,textarea{font:inherit;margin:4px 4px 4px 0;border:1px solid #a8c3c2;border-radius:6px;padding:5px;background:white;color:#132433}textarea{width:95%;resize:vertical}button:focus-visible,textarea:focus-visible{outline:3px solid #ffcb4c}.outline{pointer-events:none;position:fixed;outline:3px solid #ee8a08;box-sizing:border-box}.label{font-weight:bold;font-size:16px}
`);
const panel=make('section');panel.className='panel';panel.setAttribute('aria-label','Page Lens');
 heading=make('span','Page Lens');heading.className='label'; const toggle=make('button','Свернуть');toggle.onclick=()=>{collapsed=!collapsed;detail.hidden=collapsed;toggle.textContent=collapsed?'Развернуть':'Свернуть';toggle.setAttribute('aria-expanded',String(!collapsed));};
const close=make('button','Закрыть');close.onclick=()=>{show=false;render();};
const detail=make('div');statsbox=make('div');action={};
for(const [k,label] of [['headings','Заголовки'],['images','Без alt']]){const b=make('button',label);b.onclick=()=>{kind=kind===k?'':k;render();};action[k]=b;detail.append(b);}
note=make('textarea');note.maxLength=1500;note.setAttribute('aria-label','Заметка домена');note.placeholder='Заметка домена';
const save=make('button','Сохранить заметку'),status=make('p');status.setAttribute('role','status');save.onclick=async()=>{try{const r=await chrome.runtime.sendMessage({type:'SAVE_DOMAIN_NOTE',note:note.value});if(r.error)throw Error(r.error);note.value=r.note;status.textContent='Сохранено.';}catch(e){status.textContent=e.message;}};
detail.prepend(statsbox);detail.append(note,save,status);panel.append(heading,toggle,close,detail);root.append(css,panel);document.documentElement.append(host);
chrome.runtime.sendMessage({type:'GET_DOMAIN_NOTE'}).then(x=>{if(!note.value)note.value=x.note||'';}).catch(()=>{});
}
function render(){
 if(show&&!host)build();
 if(host){host.style.display=show?'block':'none';statsbox.replaceChildren(...lines(stats()).map(line=>make('p',line)));for(const k of Object.keys(action))action[k].setAttribute('aria-pressed',String(k===kind));}
 paint();
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{if(s.id!==chrome.runtime.id)return;
 if(m.type==='LENS_WIDGET'){show=!show;render();}
 else if(m.type==='LENS_HIGHLIGHT'&&Object.hasOwn(marks,m.kind)){kind=kind===m.kind?'':m.kind;show=true;render();}
 else if(m.type==='LENS_NOTE_UPDATED'&&note)note.value=String(m.note||'');
 else if(m.type!=='LENS_STATE')return;
 reply({stats:stats(),show,kind});
});
})();
