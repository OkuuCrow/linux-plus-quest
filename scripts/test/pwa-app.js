// Electron main script: loads the GitHub Pages build from a local server and checks the PWA pieces. Run through pwa.js.
const {app,BrowserWindow}=require('electron');
app.whenReady().then(async()=>{const {session}=require('electron');session.defaultSession.webRequest.onBeforeRequest({urls:['*://fonts.googleapis.com/*','*://fonts.gstatic.com/*']},(d,cb)=>cb({cancel:true}));
  const w=new BrowserWindow({width:390,height:844,show:true});const sl=ms=>new Promise(r=>setTimeout(r,ms));
  await w.loadURL(process.env.URL);await sl(4000);const js=c=>w.webContents.executeJavaScript(c).catch(e=>'ERR '+e);
  const r=await js(`(async()=>{const reg=await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(()=>r(null),8000))]);
    const keys=await caches.keys();const c=keys[0]?await caches.open(keys[0]):null;const shell=c?(await c.keys()).map(q=>new URL(q.url).pathname.split('/').pop()):[];
    const m=await fetch('manifest.webmanifest').then(r=>r.json());return JSON.stringify({sw:!!reg,keys,shell,name:m.name,icons:m.icons.length,meta:!!document.querySelector('meta[name=lpq-pwa]'),ios:!!document.querySelector('link[rel=apple-touch-icon]'),app:typeof go})})()`);
  console.log('PWA',r);console.log('DBG',await js('document.readyState+" "+location.href+" "+document.title+" "+(document.body?document.body.innerHTML.length:0)'));app.quit()});
