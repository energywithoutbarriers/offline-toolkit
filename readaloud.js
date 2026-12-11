'use strict';
// Local-first speech; explicitly consented platform voice for public content only. No personal plan speech or automatic playback.
const EWB_AUDIO=(()=>{
 const by=id=>document.getElementById(id), synth=()=>window.speechSynthesis;
 const allowedRates=['0.75','1','1.25','1.5']; let rate=allowedRates.includes(readPref('read-rate'))?readPref('read-rate'):'1';
 let serial=0, active=null, highlighted=null, utterance=null, startTimer=null; const panels=[],phraseButtons=[];
 function matches(v,l){const raw=(v.lang||'').toLowerCase().replace(/_/g,'-');const yue=/^(yue|zh-hk|zh-mo)(-|$)/.test(raw)||/cantonese|廣東話|粵語/i.test(v.name||'');if(l==='yue-Hant')return yue;if(l==='zh-Hans')return /^(zh|cmn)(-|$)/.test(raw)&&!yue;return raw===l.toLowerCase()||raw.startsWith(l.toLowerCase()+'-')}
 function voices(){try{return synth()?.getVoices()||[]}catch{return []}}
 function voice(l){return voices().find(v=>v.localService===true&&matches(v,l))}
 const speechLocales={en:'en-US',es:'es-US',ko:'ko-KR','zh-Hans':'zh-CN','yue-Hant':'yue-HK',bn:'bn-BD',ru:'ru-RU',ar:'ar'};
 function publicText(el){return !el.closest('#calc-result,#plan,#needs,#interpreter-phrase,#ewb-plan,#ewb-plan-dialog,#ewb-print-sheet,#ewb-saved-data') && !el.closest('input,textarea,[contenteditable]')}
 function label(el,key){el.dataset.i18n=key;el.textContent=t(key);return el}
 function create(tag,key,cls){let x=document.createElement(tag);if(key)label(x,key);if(cls)x.className=cls;return x}
 function btn(key,fn){let b=create('button',key,'secondary');b.type='button';b.addEventListener('click',fn);return b}
 function announce(panel,k){if(panel){panel.status.dataset.statusKey=k||'';panel.status.textContent=k?t(k):''}}
 function highlight(el){highlighted?.classList.remove('reading-now');highlighted=el&&el.getClientRects().length?el:null;highlighted?.classList.add('reading-now')}
 function sync(){for(const p of panels){const mine=active?.panel===p;p.pause.disabled=!mine;p.stop.disabled=!mine;p.pause.dataset.i18n=mine&&active.paused?'readResume':'readPause';p.pause.textContent=t(p.pause.dataset.i18n);if(p.rate)p.rate.value=rate}for(const {b,phrase} of phraseButtons){const current=active?.phrase===phrase;label(b,current?'aStop':'aRead')}}
 function stop(k='aStopped'){serial++;clearTimeout(startTimer);const was=active;active=null;try{const engine=synth();if(was||engine?.speaking||engine?.pending||engine?.paused)engine?.cancel()}catch{}utterance=null;highlight(null);if(was)announce(was.panel,k);sync()}
 function toggle(panel){if(active?.panel!==panel)return;try{if(active.paused){synth().resume();active.paused=false;announce(panel,'aReading')}else{synth().pause();active.paused=true;announce(panel,'readPaused')}sync()}catch{stop('aFail')}}
 function setRate(v){if(!allowedRates.includes(v))return;if(active)stop();rate=v;savePref('read-rate',v);sync()}
 function getLang(el){const l=el.closest('[lang]')?.lang;return locales.includes(l)?l:lang}
 function visible(el){return !!el.getClientRects().length&&!el.closest('[hidden]')}
 function safe(el){return !el.closest('#ewb-plan,#ewb-plan-dialog,#ewb-print-sheet,.section-audio,.phrase-audio,.recorded-audio,.access-options,.interactive-only:not(#accessibility),.back,[aria-hidden="true"],script,style,button,select,textarea,input,nav')}
 function readable(root){return [...root.querySelectorAll('h2,h3,h4,p,li,label.check span,#calc-result,#plan')].filter(el=>safe(el)&&visible(el)&&!el.matches('#copy-status,#update-status,#a-status,#a-read-status,#a-voice-status,[role=status]:not(#calc-result):not(.progress):not(#d-progress)')&&!(el.id==='plan'&&el.querySelector('li'))&&!(el.matches('li')&&el.querySelector('p'))&&el.textContent.trim())}
 function summaries(root){return [...root.querySelectorAll('.plain-summary p,.program-summary')].filter(el=>safe(el)&&!el.closest('.original-guide[hidden],.localized-guide[hidden]'))}
 function blocks(el){const str=el.textContent.replace(/\s+/g,' ').trim();if(!str)return []; // bounded utterances help mobile speech engines; preserve characters
 const parts=[];let rem=str;while(rem.length>220){let cut=rem.lastIndexOf(' ',220);if(cut<60)cut=220;if(/[\uD800-\uDBFF]/.test(rem[cut-1]))cut--;parts.push(rem.slice(0,cut));rem=rem.slice(cut).trimStart()}if(rem)parts.push(rem);return parts.map(text=>({text,el,l:getLang(el)}))}
 function play(panel,els,phrase=null,phone=false){
  stop();for(const a of document.querySelectorAll(".recorded-audio audio"))a.pause();const queue=els.flatMap(blocks);if(!queue.length){announce(panel,'readEmpty');return}
  if(!synth()||typeof SpeechSynthesisUtterance!=='function'){announce(panel,'aFail');return}
  // Refresh the voice list inside the user's tap, never defer first speak to a timer.
  for(const q of queue)q.voice=voice(q.l);
  if(!phone&&queue.some(q=>!q.voice)){announce(panel,'aNoVoice');return}
  if(phone){if(queue.some(q=>!publicText(q.el))){announce(panel,'voicePrivate');return}
   if(!window.confirm(t('voiceConsent')))return;
   // Use the platform's language-selected default; do not force a potentially broken voice object.
   for(const q of queue)q.voice=null;
  }
  const token=serial;active={panel,paused:false,phrase};announce(panel,'voiceWait');sync();let i=0;
  function next(){if(serial!==token)return;if(i>=queue.length){stop();return}const q=queue[i++];try{
   const u=new SpeechSynthesisUtterance(q.text);utterance=u;if(q.voice)u.voice=q.voice;u.lang=q.voice?.lang||speechLocales[q.l]||q.l;u.rate=Number(rate);u.volume=1;
   highlight(q.el);let started=false;clearTimeout(startTimer);startTimer=setTimeout(()=>{if(serial===token&&!started&&!active?.paused)stop('voiceNoStart')},10000);
   u.onstart=()=>{if(serial!==token)return;started=true;clearTimeout(startTimer);announce(panel,'voicePlaying')};
   u.onend=()=>{if(serial!==token)return;clearTimeout(startTimer);if(!started){stop('voiceNoStart');return}next()};
   u.onerror=()=>{if(serial===token)stop('aFail')};
   synth().speak(u);
  }catch{stop('aFail')}}next()
 }
 function rateSelect(){const x=document.createElement('select');for(const v of allowedRates){const o=document.createElement('option');o.value=v;o.textContent=v+'×';x.append(o)}x.value=rate;x.addEventListener('change',()=>setRate(x.value));return x}
 function field(key,control){const lab=create('label',null,'field');lab.append(create('span',key),control);return lab}
 function refresh(p){const prior=p.scope.value;p.scope.replaceChildren();p.blocks=readable(p.root);for(const [v,k] of [['all','readAll'],['summary','readSummary']]){const o=create('option',k);o.value=v;p.scope.append(o)}p.blocks.forEach((el,i)=>{const o=document.createElement('option');o.value='p'+i;o.textContent=el.textContent.trim().replace(/\s+/g,' ').slice(0,100);p.scope.append(o)});p.scope.value=[...p.scope.options].some(o=>o.value===prior)?prior:'all'}
 for(const root of document.querySelectorAll('main section')){const h=root.querySelector('h2');if(!h)continue;const box=create('fieldset',null,'section-audio interactive-only');const legend=create('legend','aRead');box.append(legend);const p={root,scope:document.createElement('select'),rate:rateSelect(),status:document.createElement('p')};p.scope.id='read-scope-'+root.id;p.scope.addEventListener('focus',()=>refresh(p));box.append(field('readScope',p.scope),field('readRate',p.rate));const bar=create('div',null,'toolbar');const selected=()=>{let choice=p.scope.value;return choice==='all'?readable(root):choice==='summary'?summaries(root):[p.blocks[Number(choice.slice(1))]].filter(x=>x&&safe(x)&&visible(x))};p.start=btn('aRead',()=>play(p,selected()));p.phone=btn('phoneVoice',()=>play(p,selected(),null,true));p.pause=btn('readPause',()=>toggle(p));p.stop=btn('aStop',()=>stop());bar.append(p.start,p.phone,p.pause,p.stop);p.status.setAttribute('role','status');p.status.setAttribute('aria-live','polite');box.append(bar,p.status);h.after(box);panels.push(p);refresh(p)}
 // Per-phrase playback selects the language of that exact written phrase, not the UI locale.
 const scriptPanel=panels.find(p=>p.root.id==='scripts');for(const phrase of document.querySelectorAll('.phrase')){const owner=panels.find(p=>p.root===phrase.closest('section'))||scriptPanel;const b=btn('aRead',()=>active?.phrase===phrase?stop():play(owner,[phrase],phrase));phraseButtons.push({b,phrase});b.classList.add('phrase-audio','interactive-only');b.setAttribute('aria-describedby',phrase.id||('read-phrase-'+Array.from(document.querySelectorAll('.phrase')).indexOf(phrase)));if(!phrase.id)phrase.id=b.getAttribute('aria-describedby');phrase.after(b);if(phrase.id!=='interpreter-phrase'){const fallback=btn('phoneVoice',()=>play(owner,[phrase],phrase,true));fallback.classList.add('phrase-audio','interactive-only');fallback.setAttribute('aria-describedby',phrase.id);b.after(fallback)}}
 const central={status:by('a-read-status'),pause:by('a-pause'),stop:by('a-stop'),rate:by('a-rate')};panels.push(central);central.rate.addEventListener('change',()=>setRate(central.rate.value));central.pause.addEventListener('click',()=>toggle(central));central.stop.addEventListener('click',()=>stop());
 function centralRead(keys){const nodes=keys.map(k=>{const x=document.createElement('span');x.lang=lang;x.textContent=t(k);return x});play(central,nodes)}
 function voicesStatus(){by('a-voice-status').textContent=t(voice(lang)?'voiceReady':'aNoVoice')}
 function testVoice(phone){const x=document.createElement('span');x.lang=lang;x.textContent=t('voiceTestText');play(central,[x],null,phone)}
 const testBar=create('div',null,'toolbar');testBar.append(btn('voiceTest',()=>testVoice(false)),btn('phoneVoice',()=>testVoice(true)));by('a-voice-status').after(testBar);
 // Some mobile browsers populate voices late or omit voiceschanged. Refresh indicators on return.
 window.addEventListener('pageshow',voicesStatus);window.addEventListener('focus',voicesStatus);document.addEventListener('visibilitychange',()=>{if(!document.hidden)voicesStatus()});for(const delay of [250,1000,3000])setTimeout(voicesStatus,delay);
 function relocalize(){stop();for(const p of panels){if(p.scope){p.scope.value='all';refresh(p)}if(p.status.dataset.statusKey)p.status.textContent=t(p.status.dataset.statusKey)}voicesStatus();sync()}
 try{synth()?.addEventListener?.('voiceschanged',voicesStatus)}catch{}
 window.addEventListener('pagehide',()=>stop());document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 for(const id of ['lang','scenario','interpreter-language','custom-language'])by(id).addEventListener(id==='custom-language'?'input':'change',()=>{if(active)stop();refresh(scriptPanel)});
 sync();voicesStatus();return {centralRead,relocalize,stop};
})();
