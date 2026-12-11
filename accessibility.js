'use strict';
// Preferences only. No disability profiles, analytics, remote voice or personal plan speech.
(()=>{
 const by=id=>document.getElementById(id), root=document.documentElement;
 const validSize=['standard','large','xl','max'],validContrast=['auto','standard-light','standard-dark','light','dark'];
 const defaults=()=>({size:readPref('large')==='true'?'large':'standard',contrast:readPref('theme')==='dark'?'standard-dark':'standard-light',spacing:false,buttons:false,plain:false,motion:matchMedia('(prefers-reduced-motion: reduce)').matches});
 let prefs=defaults();try{const x=JSON.parse(readPref('accessibility-v1')||'null');if(x&&typeof x==='object'){if(validSize.includes(x.size))prefs.size=x.size;if(validContrast.includes(x.contrast))prefs.contrast=x.contrast;for(const k of ['spacing','buttons','plain','motion'])if(typeof x[k]==='boolean')prefs[k]=x[k]}}catch{}
 let statusKey=''; const systemTheme=matchMedia('(prefers-color-scheme: dark)');
 function status(k){statusKey=k;by('a-status').textContent=k?t(k):''}
 function programSummaries(){const local=by('guide').querySelector('.localized-guide');for(const [k,plain] of [['gHeap','plainHeap'],['gOne','plainOne'],['gCon','plainCon'],['gEmp','plainEmp']]){const source=[...local.querySelectorAll('p')].find(e=>e.textContent===t(k));if(source&&!source.previousElementSibling?.classList.contains('program-summary')){const p=document.createElement('p');p.className='plain-summary program-summary';p.textContent=t(plain);source.before(p)}}}
 function apply(persist=false){programSummaries();root.dataset.textSize=prefs.size;root.dataset.contrast=['light','dark'].includes(prefs.contrast)?prefs.contrast:'default';theme=prefs.contrast==='auto'?(systemTheme.matches?'dark':'light'):prefs.contrast.endsWith('dark')?'dark':'light';root.dataset.spacing=String(prefs.spacing);root.dataset.bigControls=String(prefs.buttons);root.dataset.reduceMotion=String(prefs.motion);for(const e of document.querySelectorAll('.plain-summary'))e.hidden=!prefs.plain;by('a-size').value=prefs.size;by('a-contrast').value=prefs.contrast;for(const k of ['spacing','buttons','plain','motion'])by('a-'+k).checked=prefs[k];large=prefs.size!=='standard';appearance();if(persist){savePref('large',String(large));savePref('theme',theme);savePref('accessibility-v1',JSON.stringify(prefs));status('aSaved')}}
 for(const k of ['size','contrast','spacing','buttons','plain','motion'])by('a-'+k).addEventListener('change',()=>{const x=by('a-'+k);prefs[k]=x.type==='checkbox'?x.checked:x.value;apply(true)});
 by('a-reset').addEventListener('click',()=>{prefs={...defaults(),size:'standard',contrast:'auto'};apply(true)});
 by('theme').addEventListener('click',()=>{prefs.contrast=theme==='dark'?'standard-light':'standard-dark';apply(true)});systemTheme.addEventListener?.('change',()=>{if(prefs.contrast==='auto')apply()});
 // Existing quick-size button remains a standard/large toggle. The full settings stay synchronized.
 by('text-size').addEventListener('click',()=>{prefs.size=large?'large':'standard';apply(true)});
 // Explicit keyboard-friendly jump focus, including skip link. Native anchor still updates URL.
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const target=by(a.getAttribute('href').slice(1));if(!target)return;const h=target.matches('section,div,header')?target.querySelector('h1,h2,h3')||target:target;if(!h.hasAttribute('tabindex'))h.tabIndex=-1;h.focus({preventScroll:true});});
 const groups={emergency:['eNotice','gas','co','outage'],power:['dPowerBody'],rights:['dRightsBody'],comm:['dCommBody'],prepare:['dCheck1','dCheck2','dCheck3','dCheck4','dCheck5'],calculator:['plainCalc'],navigator:['plainNav'],install:['installIOS','installAndroid','installDesktop','installCheck']};
 by('a-start').addEventListener('click',()=>EWB_AUDIO.centralRead(groups[by('a-topic').value]));
 const checks=[1,2,3,4,5].map(i=>by('d-check-'+i));function count(){by('d-progress').textContent=t('progress',{n:num(checks.filter(x=>x.checked).length),total:num(checks.length)})}
 for(const x of checks)x.addEventListener('change',count);by('d-reset').addEventListener('click',()=>{checks.forEach(x=>x.checked=false);count()});
 by('ui-language').addEventListener('change',()=>{apply();status(statusKey);EWB_AUDIO.relocalize();count()});apply();count();
})();
