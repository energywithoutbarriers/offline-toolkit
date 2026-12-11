
'use strict';
(()=>{
 const ids=["accessibility", "emergency-mode", "disability", "calculator", "navigator", "scripts", "application", "safety", "emergency", "rights", "guide", "install", "about", "test"]; const panels=[];
 function text(tag,key){const el=document.createElement(tag);el.dataset.i18n=key;el.textContent=t(key);return el}
 function add(root,id,test=false){const box=document.createElement('div');box.className='recorded-audio';const h=text('h3',test?'recordedTest':'recordedTitle');h.id='recorded-title-'+id;box.append(h,text('p','recordedHint'));const note=text('p','recordedEnglish');note.hidden=true;box.append(note);const a=document.createElement('audio');a.controls=true;a.preload='none';a.setAttribute('aria-labelledby',h.id);a.setAttribute('playsinline','');box.append(a);const status=document.createElement('p');status.setAttribute('role','status');box.append(status);a.addEventListener('play',()=>{EWB_AUDIO.stop();for(const q of panels)if(q.a!==a)q.a.pause();status.textContent=''});a.addEventListener('error',()=>{status.textContent=t('recordedError')});root.after(box);panels.push({box,a,note,status,id,test})}
 for(const id of ids){if(id==='test')continue;const root=document.getElementById(id);const reader=root?.querySelector('.section-audio');if(reader)add(reader,id)}
 const testRoot=document.getElementById('a-voice-status');if(testRoot){add(testRoot,'test',true);const limited=text('p','recordedLimited');testRoot.after(limited)}
 function refresh(){for(const q of panels){q.a.pause();q.status.textContent='';const available=lang==='en'||lang==='es';q.box.hidden=!q.test&&!available;q.note.hidden=!q.test||available;if(available||q.test){const l=available?lang:'en';const src='./audio-'+l+'-'+q.id+'.mp3';if(q.a.getAttribute('src')!==src)q.a.setAttribute('src',src)}else{q.a.removeAttribute('src');q.a.load()}}}
 document.getElementById('ui-language').addEventListener('change',refresh);window.addEventListener('pagehide',()=>panels.forEach(q=>q.a.pause()));refresh();
})();
