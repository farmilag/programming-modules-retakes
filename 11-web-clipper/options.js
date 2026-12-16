import {defaults,settings} from './core.js';
const $=id=>document.getElementById(id),s=settings(await chrome.storage.sync.get(defaults));
$('color').value=s.badgeColor;$('max').value=s.maxItems;$('read').checked=s.autoMarkRead;
document.querySelector('form').onsubmit=async e=>{e.preventDefault();try{await chrome.storage.sync.set(settings({badgeColor:$('color').value,maxItems:$('max').value,autoMarkRead:$('read').checked}));document.querySelector('[role=status]').textContent='Сохранено.';}catch(e){document.querySelector('[role=status]').textContent=e.message;}};
