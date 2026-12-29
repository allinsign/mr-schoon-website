// Mr. Schoon adapter. The reusable widget itself is served by AllinTransfer.
const dialog=document.getElementById('photo-link-dialog');
if(dialog){
 document.body.append(dialog);
 const form=document.getElementById('request-form'),field=document.getElementById('photo-link-value'),button=document.getElementById('photo-link-open'),summary=document.getElementById('photo-link-summary'),remove=document.getElementById('photo-link-remove'),draft=document.getElementById('photo-link-draft'),error=document.getElementById('photo-link-error');
 let widget=null;
 const sync=()=>{const has=!!field.value;summary.textContent=has?'Foto’s toegevoegd · downloadlink wordt meegestuurd':'Optioneel · helpt bij een passende offerte';button.textContent=has?'Foto’s bekijken / wijzigen':'Foto’s toevoegen';remove.hidden=!has;};
 const ready=new Promise((resolve,reject)=>{if(window.AllinTransferWidget){resolve();return;}const script=document.createElement('script');script.src='https://allintransfer.com/static/allintransfer-widget.js?v=1';script.onload=()=>window.AllinTransferWidget?resolve():reject(Error('Widget niet beschikbaar'));script.onerror=reject;document.head.append(script);});
 // Avoid an unhandled rejection before the first button click.
 ready.catch(()=>{});
 async function open(event){event.preventDefault();button.disabled=true;try{await ready;widget=window.AllinTransferWidget.attach({site:'mrschoon',trigger:button,field,title:'Foto’s bij uw offerte',onComplete:sync,onClear:sync});button.removeEventListener('click',open);widget.open();}catch{draft.value=field.value;error.textContent='Direct uploaden is tijdelijk niet beschikbaar. U kunt hieronder nog een bestaande downloadlink toevoegen.';error.hidden=false;dialog.showModal();}finally{button.disabled=false;}}
 button.addEventListener('click',open);
 for(const id of ['photo-link-close','photo-link-cancel'])document.getElementById(id).onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>button.focus({preventScroll:true}));
 document.getElementById('photo-link-save').onclick=()=>{let url;try{url=new URL(draft.value.trim());if(url.origin!=='https://allintransfer.com'||!/^\/d\/[A-Za-z0-9_-]{43}\/$/.test(url.pathname)||url.search||url.hash||url.username||url.password)throw Error();}catch{error.textContent='Plak een geldige AllinTransfer-downloadlink.';error.hidden=false;draft.focus();return;}field.value=url.href;field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));sync();dialog.close();};
 remove.onclick=()=>{widget?.clear();field.value='';draft.value='';sync();button.focus();};
 form.addEventListener('reset',()=>{field.value='';draft.value='';sync();});sync();
}
