'use strict';
// All personal plan handling is explicit and local. No requests, geolocation, camera or SMS APIs.
(()=>{
 const el=id=>document.getElementById(id);
 const tr=(k,l=el('ui-language').value)=>EWB_TRANSLATIONS[l]?.[k]??EWB_TRANSLATIONS.en[k];
 const ui=el('ui-language');
 const light=el('ewb-light-dialog'), card=el('ewb-card-dialog');
 const status=(id,key)=>{const e=el(id);e.dataset.statusKey=key;e.textContent=tr(key)};
 function openDialog(dialog,closeId){if(dialog.open)return;if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');el(closeId).focus()}
 function closeDialog(dialog,opener){if(!dialog.open)return;if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');el(opener).focus()}
 el('ewb-light-open').addEventListener('click',()=>openDialog(light,'ewb-light-close'));
 el('ewb-light-close').addEventListener('click',()=>closeDialog(light,'ewb-light-open'));
 light.addEventListener('close',()=>el('ewb-light-open').focus());
 // A screen light is only a steady white display. No wake lock and no brightness changes.
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&light.open)closeDialog(light,'ewb-light-open')});
 window.addEventListener('pagehide',()=>{if(light.open)closeDialog(light,'ewb-light-open')});
 const langEnglish={en:'',es:'Spanish',ko:'Korean','zh-Hans':'Mandarin','yue-Hant':'Cantonese',bn:'Bengali',ru:'Russian',ar:'Arabic'};
 function renderCard(){const l=ui.value,k=el('ewb-card-type').value;const local=el('ewb-card-local');const english=k==='eInterpreter'&&langEnglish[l]?`I need an interpreter in ${langEnglish[l]}.`:tr(k,'en');el('ewb-card-en').textContent=english+(k==='eHelp'?'':'\n'+tr('eHelp','en'));local.lang=l;local.dir=l==='ar'?'rtl':'ltr';local.hidden=l==='en';local.textContent=tr(k,l)+(k==='eHelp'?'':'\n'+tr('eHelp',l))}
 el('ewb-card-show').addEventListener('click',()=>{renderCard();openDialog(card,'ewb-card-close')});
 el('ewb-card-close').addEventListener('click',()=>closeDialog(card,'ewb-card-show'));
 card.addEventListener('close',()=>el('ewb-card-show').focus());
 // Copy only, never initiate an emergency message. Template is deliberately left incomplete for the user.
 for(const b of document.querySelectorAll('.ewb-copy'))b.addEventListener('click',async()=>{const text=el(b.dataset.target).textContent;let ok=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);ok=true}}catch{}if(!ok){const a=document.createElement('textarea');a.value=text;a.setAttribute('aria-label',tr('copy'));a.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove();b.focus()}status('ewb-copy-status',ok?'copied':'copyError')});
 const storageKey='ewb-emergency-plan-v1';const fields=['ewb-person','ewb-phone','ewb-meeting','ewb-building','ewb-backup'];
 try{const raw=localStorage.getItem(storageKey);if(raw){const data=JSON.parse(raw);for(const id of fields){if(typeof data[id]==='string')el(id).value=data[id].slice(0,el(id).maxLength)}}}catch{status('ewb-plan-status','eStorageError')}
 el('ewb-save').addEventListener('click',()=>{try{const data=Object.fromEntries(fields.map(id=>[id,el(id).value.trim()]));localStorage.setItem(storageKey,JSON.stringify(data));status('ewb-plan-status','eSaved')}catch{status('ewb-plan-status','eStorageError')}});
 el('ewb-delete').addEventListener('click',()=>{for(const id of fields)el(id).value='';try{localStorage.removeItem(storageKey);status('ewb-plan-status','eDeleted')}catch{status('ewb-plan-status','eStorageError')}});
 ui.addEventListener('change',()=>{for(const id of ['ewb-plan-status','ewb-copy-status']){const x=el(id);if(x.dataset.statusKey)x.textContent=tr(x.dataset.statusKey)}if(card.open)renderCard()});
})();
