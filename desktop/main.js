const {app,BrowserWindow,Menu,shell}=require('electron');
const path=require('path');
function create(){
  const win=new BrowserWindow({width:1200,height:860,minWidth:420,minHeight:520,title:'Linux+ Quest',backgroundColor:'#10161d',
    icon:path.join(__dirname,'app','icon.png'),webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(path.join(__dirname,'app','index.html'));
  win.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return {action:'deny'}});
  win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('file://')){e.preventDefault();if(/^https:\/\//.test(url))shell.openExternal(url)}});
}
Menu.setApplicationMenu(Menu.buildFromTemplate([
  {label:'File',submenu:[{role:'quit'}]},
  {label:'View',submenu:[{role:'reload'},{type:'separator'},{role:'zoomIn'},{role:'zoomOut'},{role:'resetZoom'},{type:'separator'},{role:'togglefullscreen'}]}]));
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
