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
 function renderCard(){const l=ui.value,k=el('ewb-card-type').value;const local=el('ewb-card-local');const english=k==='eInterpreter'&&langEnglish[l]?`I need an interpreter in ${langEnglish[l]}.`:tr(k,'en');el('ewb-card-en').textContent=english+(k==='eHelp'||k.startsWith('d')?'':'\n'+tr('eHelp','en'));local.lang=l;local.dir=l==='ar'?'rtl':'ltr';local.hidden=l==='en';local.textContent=tr(k,l)+(k==='eHelp'||k.startsWith('d')?'':'\n'+tr('eHelp',l))}
 el('ewb-card-show').addEventListener('click',()=>{renderCard();openDialog(card,'ewb-card-close')});
 el('ewb-card-close').addEventListener('click',()=>closeDialog(card,'ewb-card-show'));
 card.addEventListener('close',()=>el('ewb-card-show').focus());
 // Copy only, never initiate an emergency message. Template is deliberately left incomplete for the user.
 for(const b of document.querySelectorAll('.ewb-copy'))b.addEventListener('click',async()=>{const text=el(b.dataset.target).textContent;let ok=false;try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);ok=true}}catch{}if(!ok){const a=document.createElement('textarea');a.value=text;a.setAttribute('aria-label',tr('copy'));a.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove();b.focus()}status('ewb-copy-status',ok?'copied':'copyError')});
 // Practice mode never touches telephone links, SMS, network APIs or device dialers.
 const practiceStart=el('ewb-simulate'), practiceResult=el('ewb-sim-result'), practiceStatus=el('ewb-sim-status');
 practiceStart.addEventListener('click',()=>{practiceResult.hidden=false;practiceStart.setAttribute('aria-expanded','true');status('ewb-sim-status','practiceDone');practiceStatus.focus()});
 el('ewb-sim-reset').addEventListener('click',()=>{practiceStart.setAttribute('aria-expanded','false');practiceResult.hidden=true;delete practiceStatus.dataset.statusKey;practiceStatus.textContent='';practiceStart.focus()});
 const storageKey='ewb-emergency-plan-v1';
 const fields=['ewb-person','ewb-phone','ewb-meeting','ewb-building','ewb-backup'];
 const keys=['ePerson','ePhone','eMeeting','eBuilding','eBackup'];
 const savedDialog=el('ewb-plan-dialog');
 function readPlan(){try{const raw=localStorage.getItem(storageKey);if(!raw)return null;const x=JSON.parse(raw);if(!x||typeof x!=='object')return null;const data=Object.fromEntries(fields.map(id=>[id,typeof x[id]==='string'?x[id].slice(0,el(id).maxLength):'']));return Object.values(data).some(Boolean)?data:null}catch{status('ewb-plan-status','eStorageError');return null}}
 function indicator(){const node=el('ewb-plan-indicator');const data=readPlan();node.textContent=data?tr('planSavedLabel'):'';return data}
 function populate(data){for(const id of fields)el(id).value=data?.[id]??''}
 function displayData(target,data){target.replaceChildren();for(const [i,id] of fields.entries()){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=tr(keys[i]);dd.dir='auto';dd.textContent=data[id]||'—';target.append(dt,dd)}}
 function requirePlan(){const data=readPlan();if(!data)status('ewb-plan-status','noPlan');return data}
 populate(readPlan());indicator();
 el('ewb-save').addEventListener('click',()=>{try{const data=Object.fromEntries(fields.map(id=>[id,el(id).value.trim()]));if(!Object.values(data).some(Boolean)){status('ewb-plan-status','noPlan');return}localStorage.setItem(storageKey,JSON.stringify(data));status('ewb-plan-status','eSaved');indicator()}catch{status('ewb-plan-status','eStorageError')}});
 el('ewb-delete').addEventListener('click',()=>{try{localStorage.removeItem(storageKey);populate(null);el('ewb-saved-data').replaceChildren();el('ewb-print-sheet').replaceChildren();if(savedDialog.open)closeDialog(savedDialog,'ewb-view');indicator();status('ewb-plan-status','eDeleted')}catch{status('ewb-plan-status','eStorageError')}});
 el('ewb-view').addEventListener('click',()=>{const data=requirePlan();if(!data)return;displayData(el('ewb-saved-data'),data);openDialog(savedDialog,'ewb-view-close')});
 el('ewb-view-close').addEventListener('click',()=>closeDialog(savedDialog,'ewb-view'));
 savedDialog.addEventListener('close',()=>{el('ewb-saved-data').replaceChildren();el('ewb-view').focus()});
 el('ewb-edit').addEventListener('click',()=>{const data=requirePlan();if(!data)return;populate(data);el(fields[0]).focus()});
 el('ewb-export').addEventListener('click',()=>{const data=requirePlan();if(!data||!window.confirm(tr('exportConfirm')+'\n'+tr('exportWarning')))return;const text='Energy Without Barriers — '+tr('ePlan')+'\n\n'+fields.map((id,i)=>tr(keys[i])+': '+(data[id]||'—')).join('\n\n')+'\n\n'+tr('exportWarning');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='EWB-emergency-plan.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);status('ewb-plan-status','exportDone')});
 function endPrint(){document.body.classList.remove('plan-print');el('ewb-print-sheet').replaceChildren();el('ewb-print-sheet').hidden=true}
 window.addEventListener('afterprint',endPrint);
 el('ewb-print').addEventListener('click',()=>{const data=requirePlan();if(!data||!window.confirm(tr('exportConfirm')+'\n'+tr('exportWarning')))return;const sheet=el('ewb-print-sheet');const h=document.createElement('h1'),dl=document.createElement('dl'),warn=document.createElement('p');h.textContent='Energy Without Barriers — '+tr('ePlan');warn.textContent=tr('exportWarning');displayData(dl,data);sheet.replaceChildren(h,dl,warn);sheet.hidden=false;document.body.classList.add('plan-print');try{window.print()}catch{endPrint()}});
 ui.addEventListener('change',()=>{for(const id of ['ewb-plan-status','ewb-copy-status','ewb-sim-status']){const x=el(id);if(x.dataset.statusKey)x.textContent=tr(x.dataset.statusKey)}indicator();if(card.open)renderCard();if(savedDialog.open){const data=readPlan();if(data)displayData(el('ewb-saved-data'),data)}});
})();
