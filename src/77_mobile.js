const APPVER='8.0.0';
/* ==== 7.0 Phase 6: phones ====
   One download helper for every file the app makes (save files, cheat sheets, progress files, CSV), which picks
   the right way for each place the app runs: the Android app (Capacitor Filesystem + Share), the claude.ai viewer
   (downloads capability), phones with the Web Share API (iOS Home Screen app), or a normal browser download.
   Also: the Android back button, and the "Install on your phone" page. */
const isNative=()=>!!(window.Capacitor&&typeof window.Capacitor.isNativePlatform==='function'&&window.Capacitor.isNativePlatform());
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isStandalone=()=>!!((window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone);
async function lpqDownload(fn,data,mime,msg){msg=msg||'Downloaded';
  if(isNative()){try{const {Filesystem,Share}=window.Capacitor.Plugins;const w=await Filesystem.writeFile({path:fn,data,directory:'CACHE',encoding:'utf8'});await Share.share({title:fn,url:w.uri,dialogTitle:'Save or send '+fn});toast(msg);return}catch(e){if(/cancel/i.test(String(e&&e.message)))return;toast('Could not save the file: '+(e&&e.message||e));return}}
  if(window.claude&&typeof window.claude.use==='function'){try{const dl=await window.claude.use('downloads');if(dl){await dl.save({filename:fn,data,mimeType:mime});toast(msg);return}}catch(e){toast('The download was cancelled.');return}}
  if((isIOS()||isStandalone())&&navigator.canShare){try{const f=new File([data],fn,{type:mime});if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:fn});toast(msg);return}}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:mime}));a.download=fn;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);toast(msg)}
/* route the older download code through the helper */
saveFile=async function(){const data=JSON.stringify({app:'linux-plus-quest',saved:new Date().toISOString(),progress:P},null,1);return lpqDownload(`linux-plus-quest-save-${dayKey()}.json`,data,'application/json','Save file downloaded')};
cheatDownload=function(d){return lpqDownload(`linux-plus-quest-cheat-sheet-${d==='rh'?'rhcsa':'domain-'+d}.html`,cheatHTML(d,true),'text/html','Cheat sheet downloaded')};
/* Android back button: close a dialog, then go back through the screens you visited, then leave the app */
const NAVSTACK=[];const _go7=go;go=function(v,...rest){if(V.view&&V.view!==v&&!go.back){NAVSTACK.push(V.view);if(NAVSTACK.length>30)NAVSTACK.shift()}go.back=false;return _go7(v,...rest)};
function lpqBack(){if(document.getElementById('modal')){closeModal();return true}if(V.view==='examday'&&S6().ex7){sixAct('px-e7-menu',{},null);return true}const p=NAVSTACK.pop();if(p){go.back=true;go(p);return true}if(V.view!=='home'){go.back=true;go('home');return true}return false}
function lpqNativeInit(){if(!isNative())return;document.documentElement.classList.add('native');const A=window.Capacitor.Plugins.App;if(A&&A.addListener)A.addListener('backButton',()=>{if(!lpqBack())A.minimizeApp?A.minimizeApp():A.exitApp()});
  if(A&&A.addListener)A.addListener('pause',()=>{try{save()}catch(e){}})}
setTimeout(lpqNativeInit,0);
function vInstall(){const ios=isIOS(),and=/Android/.test(navigator.userAgent),here=location.protocol==='https:'&&!window.claude&&!isNative();
  return `<div class="row between rise"><button class="btn alt" data-go="library">${px('back',16)} Library</button><span class="tag">Install</span></div><h1 class="rise">Install on your phone</h1>
${isNative()?say(2,'You are already using the Android app. Your progress is saved on this phone; use Options, Download save file, to move it.','happy'):isStandalone()?say(2,'You are using the Home Screen app. Nice.','happy'):''}
<div class="card rise ${ios?'hl':''}"><h2 style="margin-top:0">iPhone and iPad</h2><ol><li>Open the Linux+ Quest website in <b>Safari</b>${here?' (this page)':' (the GitHub Pages address, for example okuucrow.github.io/linux-plus-quest)'}.</li><li>Tap the <b>Share</b> button, then <b>Add to Home Screen</b>, then <b>Add</b>.</li><li>Open it from the new icon. It runs full screen and works offline after the first visit.</li></ol>
<p class="small"><b>Your progress:</b> Safari and the Home Screen app keep separate storage on iOS. If you started in Safari, use Options, Download save file (it opens the Share sheet: save it to Files), then in the Home Screen app use Options, Load save file. iOS may also clear website data you have not used for a few weeks, so download a save file now and then.</p>
<p class="small muted" style="margin-bottom:0">An App Store app is not planned: Apple requires a paid developer account and review.</p></div>
<div class="card rise ${and?'hl':''}"><h2 style="margin-top:0">Android</h2><p style="margin-top:0"><b>The app:</b> download the APK from the project's GitHub Releases page, open it, and allow your browser to install apps when Android asks. Updates are installed the same way.</p>
<p><b>Or without installing:</b> open the website in Chrome, tap the menu, then <b>Install app</b> or <b>Add to Home screen</b>.</p><p class="small muted" style="margin-bottom:0">The Android app and the website keep separate progress; move it with a save file.</p></div>
<div class="card rise"><h2 style="margin-top:0">Computers</h2><p style="margin:0">Linux (.deb, .rpm, Arch, AppImage) and Windows (installer or portable) downloads are on the Releases page. On a computer, Chrome and Edge can also install the website as an app from the address bar.</p></div>`}
