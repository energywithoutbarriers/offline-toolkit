(async()=>{
 const status=document.getElementById('offline-status');
 if(!('serviceWorker' in navigator)||!window.isSecureContext){status.textContent='Offline setup needs a supported browser and an HTTPS connection.';return;}
 const ready=async()=>{if(!navigator.serviceWorker.controller)return;try{const cache=await caches.open('ewb-toolkit-v1');const hit=await cache.match(new URL('./index.html',location.href));status.textContent=hit?'Ready for offline use on this device. Test in airplane mode before relying on it.':'Offline files are not yet cached. Reconnect and reload.';}catch(e){status.textContent='Offline storage is unavailable. Keep the printable PDF as a backup.';}};
 navigator.serviceWorker.addEventListener('controllerchange',ready);
 try{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;await ready();}catch(e){status.textContent='Offline setup failed. Reconnect and reload, or use the printable PDF.';}
})();