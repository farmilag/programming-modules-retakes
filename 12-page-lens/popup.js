const $=id=>document.getElementById(id);
const make=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
let tab;
const error=e=>$('status').textContent=e.message||String(e);
async function list(){const {notes,error:err}=await chrome.runtime.sendMessage({type:'GET_ALL_NOTES'});if(err)throw Error(err);$('all').replaceChildren(...notes.map(x=>{const a=make('article','');a.append(make('strong',x.domain),make('p',x.text));return a;}));}
function draw({stats:s,show,kind}){$('stats').replaceChildren(...[s.title||'Без заголовка',s.domain,`${s.words} слов · ${s.minutes} мин чтения`,`H1/H2/H3: ${s.headings.join(' / ')}`,`Ссылки: ${s.links}; внешние: ${s.external}`,`Изображения без alt: ${s.missingAlt}`].map(x=>make('p',x)));$('widget').textContent=show?'Скрыть виджет':'Показать виджет';for(const id of ['headings','images'])$(id).setAttribute('aria-pressed',String(id===kind));}
const local=(type,extra={})=>chrome.tabs.sendMessage(tab.id,{type,...extra},{frameId:0});
const select=async(type,x={})=>{try{draw(await local(type,x));}catch{error(new Error('Вкладка изменилась. Откройте Page Lens заново.'));}};
for(const id of ['widget','headings','images','save','note'])$(id).disabled=true;
$('widget').onclick=()=>select('LENS_WIDGET');for(const kind of ['headings','images'])$(kind).onclick=()=>select('LENS_HIGHLIGHT',{kind});
$('save').onclick=async()=>{try{const r=await chrome.runtime.sendMessage({type:'SAVE_DOMAIN_NOTE',note:$('note').value});if(r.error)throw Error(r.error);$('note').value=r.note;await local('LENS_NOTE_UPDATED',{note:r.note}).catch(()=>{});await list();$('status').textContent='Сохранено.';}catch(e){error(e);}};
chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes.notesByDomain)list().catch(error);});
try{await list();}catch(e){error(e);}
try{[tab]=await chrome.tabs.query({active:true,currentWindow:true});if(!/^https?:\/\//i.test(tab?.url||''))throw Error();
await chrome.scripting.executeScript({target:{tabId:tab.id},files:['lens.js']});
draw(await local('LENS_STATE'));
const n=await chrome.runtime.sendMessage({type:'GET_DOMAIN_NOTE'});if(n.error)throw Error(n.error);$('note').value=n.note;
for(const id of ['widget','headings','images','save','note'])$(id).disabled=false;
}catch{$('status').textContent='Эта страница защищена браузером. Откройте обычную HTTP(S)-страницу.';}
