'use strict';
// Preferences only. No disability profiles, analytics, remote voice or personal plan speech.
(()=>{
 const by=id=>document.getElementById(id), root=document.documentElement;
 const validSize=['standard','large','xl','max'],validContrast=['default','light','dark'];
 const defaults=()=>({size:readPref('large')==='true'?'large':'standard',contrast:'default',spacing:false,buttons:false,plain:false,motion:matchMedia('(prefers-reduced-motion: reduce)').matches});
 let prefs=defaults();try{const x=JSON.parse(readPref('accessibility-v1')||'null');if(x&&typeof x==='object'){if(validSize.includes(x.size))prefs.size=x.size;if(validContrast.includes(x.contrast))prefs.contrast=x.contrast;for(const k of ['spacing','buttons','plain','motion'])if(typeof x[k]==='boolean')prefs[k]=x[k]}}catch{}
 let statusKey='', speechKey='', serial=0;
 function status(k){statusKey=k;by('a-status').textContent=k?t(k):''}
 function speechStatus(k){speechKey=k;by('a-read-status').textContent=k?t(k):''}
 function apply(persist=false){root.dataset.textSize=prefs.size;root.dataset.contrast=prefs.contrast;root.dataset.spacing=String(prefs.spacing);root.dataset.bigControls=String(prefs.buttons);root.dataset.reduceMotion=String(prefs.motion);for(const e of document.querySelectorAll('.plain-summary'))e.hidden=!prefs.plain;by('a-size').value=prefs.size;by('a-contrast').value=prefs.contrast;for(const k of ['spacing','buttons','plain','motion'])by('a-'+k).checked=prefs[k];large=prefs.size!=='standard';appearance();if(persist){savePref('large',String(large));savePref('accessibility-v1',JSON.stringify(prefs));status('aSaved')}}
 for(const k of ['size','contrast','spacing','buttons','plain','motion'])by('a-'+k).addEventListener('change',()=>{const x=by('a-'+k);prefs[k]=x.type==='checkbox'?x.checked:x.value;apply(true)});
 by('a-reset').addEventListener('click',()=>{prefs={...defaults(),size:'standard'};apply(true)});
 // Existing quick-size button remains a standard/large toggle. The full settings stay synchronized.
 by('text-size').addEventListener('click',()=>{prefs.size=large?'large':'standard';apply(true)});
 // Explicit keyboard-friendly jump focus, including skip link. Native anchor still updates URL.
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const target=by(a.getAttribute('href').slice(1));if(!target)return;const h=target.matches('section,div,header')?target.querySelector('h1,h2,h3')||target:target;if(!h.hasAttribute('tabindex'))h.tabIndex=-1;h.focus({preventScroll:true});});
 const groups={emergency:['eNotice','gas','co','outage'],power:['dPowerBody'],rights:['dRightsBody'],comm:['dCommBody'],prepare:['dCheck1','dCheck2','dCheck3','dCheck4','dCheck5'],calculator:['plainCalc'],navigator:['plainNav'],install:['installIOS','installAndroid','installDesktop','installCheck']};
 // Cantonese requires a Cantonese voice; never silently substitute Mandarin. Mandarin must not use Cantonese.
 function matchesVoice(v,l){const raw=(v.lang||'').toLowerCase().replace(/_/g,'-');const cantonese=/^(yue|zh-hk|zh-mo)(-|$)/.test(raw)||/cantonese|廣東話|粵語/i.test(v.name||'');if(l==='yue-Hant')return cantonese;if(l==='zh-Hans')return /^(zh|cmn)(-|$)/.test(raw)&&!cantonese;return raw===l||raw.startsWith(l+'-')}
 function cancelSpeech(){serial++;try{window.speechSynthesis?.cancel()}catch{}}
 by('a-start').addEventListener('click',()=>{cancelSpeech();const id=serial;try{const synth=window.speechSynthesis;if(!synth||typeof SpeechSynthesisUtterance!=='function')throw Error('unsupported');const voice=synth.getVoices().find(v=>v.localService===true&&matchesVoice(v,lang));if(!voice){speechStatus('aNoVoice');return}const u=new SpeechSynthesisUtterance(groups[by('a-topic').value].map(k=>t(k)).join('\n\n'));u.voice=voice;u.lang=voice.lang;u.rate=.9;u.onend=()=>{if(serial===id)speechStatus('aStopped')};u.onerror=()=>{if(serial===id)speechStatus('aFail')};speechStatus('aReading');synth.speak(u)}catch{speechStatus('aFail')}});
 by('a-stop').addEventListener('click',()=>{cancelSpeech();speechStatus('aStopped')});
 window.addEventListener('pagehide',cancelSpeech);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelSpeech();if(speechKey==='aReading')speechStatus('aStopped')}});
 const checks=[1,2,3,4,5].map(i=>by('d-check-'+i));function count(){by('d-progress').textContent=t('progress',{n:num(checks.filter(x=>x.checked).length),total:num(checks.length)})}
 for(const x of checks)x.addEventListener('change',count);by('d-reset').addEventListener('click',()=>{checks.forEach(x=>x.checked=false);count()});
 by('ui-language').addEventListener('change',()=>{if(speechKey==='aReading'){cancelSpeech();speechKey='aStopped'}apply();status(statusKey);speechStatus(speechKey);count()});apply();count();
})();
