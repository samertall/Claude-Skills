'use strict';
const $=s=>document.querySelector(s), all=window.SKILLS, groups=[...new Set(all.map(s=>s.group))];
const icons='Target Map ChartNoAxesCombined MessagesSquare Compass Columns3 FileText BookOpen Users SwatchBook NotebookText Workflow PenLine LayoutGrid Languages FlaskConical PenTool ShieldCheck Sparkles ListChecks ScanEye Accessibility Fingerprint MessageCircleMore ListFilter ClipboardList HeartHandshake ChartColumn Smartphone CodeXml Boxes ListOrdered Rocket Presentation MessageSquareText ShieldAlert TrendingUp BriefcaseBusiness'.split(' ');
const icon=n=>'<svg class="ico" aria-hidden="true"><use href="#i'+n+'"/></svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cards=$('#cards'),search=$('#search'),dialog=$('#preview'), more=$('#more');
let saved=new Set(),active='All',onlySaved=false,expanded=false,selected;
try{saved=new Set(JSON.parse(localStorage.getItem('st-saved')||'[]').filter(name=>all.some(s=>s.name===name)))}catch{}
function toggleMenu(open){
 $('#nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',open);
 $('#menu').innerHTML=icon(open?'X':'Menu');
}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleMenu(false)});
function theme(dark){
 document.body.classList.toggle('dark',dark);
 $('#theme').innerHTML=icon(dark?'Sun':'Moon');
 $('#theme').setAttribute('aria-label','Switch to '+(dark?'light':'dark')+' theme');
 try{localStorage.setItem('st-theme',dark?'dark':'light')}catch{}
}
theme(document.body.classList.contains('dark'));
$('#theme').onclick=()=>theme(!document.body.classList.contains('dark'));
$('#stages').innerHTML=['All',...groups].map(g=>'<button data-stage="'+g+'">'+(g==='All'?'All skills':g)+'</button>').join('');
function render(){
 const terms=search.value.toLowerCase().trim().split(/\s+/);
 const items=all.filter(s=>(!onlySaved||saved.has(s.name))&&(active==='All'||s.group===active)&&terms.every(q=>[s.title,s.name,s.group,s.desc,s.inputs,s.steps,s.output,s.prompt,s.example].join(' ').toLowerCase().includes(q)));
 document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.stage===active));
 $('#saved').setAttribute('aria-pressed',onlySaved);
 $('#saved span').textContent=saved.size;
 $('#total').textContent=items.length;
 $('#status').textContent=items.length+(items.length===1?' matching skill':' matching skills');
 const visible=expanded?items:items.slice(0,9);
 more.hidden=items.length<=9;
 more.innerHTML=expanded?'Show fewer skills':'Show all '+items.length+' skills '+icon('ChevronDown');
 cards.innerHTML=visible.map(s=>{
 const n=all.indexOf(s);
 return '<article class="skill"><div class="row"><span class="tile">'+icon(icons[n])+'</span><span class="category">'+s.group+'</span><button class="save square" data-save="'+s.name+'" aria-pressed="'+saved.has(s.name)+'" aria-label="Save '+esc(s.title)+'">'+icon('Bookmark')+'</button></div><h3><button data-preview="'+s.name+'">'+esc(s.title)+'</button></h3><p>'+esc(s.desc)+'</p><div class="bottom"><button data-preview="'+s.name+'" aria-label="Preview '+esc(s.title)+'">Preview skill '+icon('ArrowRight')+'</button><a download href="downloads/'+s.name+'.zip" aria-label="Download '+esc(s.title)+' ZIP">'+icon('Download')+' ZIP</a></div></article>';
 }).join('')||'<div class="empty">'+icon('FolderOpen')+'<h3>'+(onlySaved&&!saved.size?'No saved skills yet':'No matching skills')+'</h3><p>'+(onlySaved&&!saved.size?'Use the bookmark on any skill to save it in this browser.':'Try another search or clear the filters.')+'</p><button class="btn outline" id="reset">Browse all skills</button></div>';
}
$('#stages').onclick=e=>{const b=e.target.closest('[data-stage]');if(b){active=b.dataset.stage;expanded=false;render()}};
search.oninput=()=>{expanded=false;render()};
$('#saved').onclick=()=>{onlySaved=!onlySaved;active='All';search.value='';expanded=false;render()};
more.onclick=()=>{expanded=!expanded;render();if(expanded)cards.children[9].querySelector('h3 button').focus();else $('#catalog').scrollIntoView()};
cards.onclick=e=>{
 const save=e.target.closest('[data-save]');
 if(save){
  const n=save.dataset.save;
  if(saved.has(n))saved.delete(n);else saved.add(n);
  try{localStorage.setItem('st-saved',JSON.stringify([...saved]))}catch{$('#status').textContent='Saved for this visit only'}
  render();(cards.querySelector('[data-save="'+n+'"]')||$('#saved')).focus({preventScroll:true});
 }else if(e.target.id==='reset'){active='All';onlySaved=expanded=false;search.value='';render();search.focus()}
 else{const b=e.target.closest('[data-preview]');if(b)show(b.dataset.preview)}
};
function show(name){
 selected=all.find(s=>s.name===name);if(!selected)return;
 const s=selected;
 for(const k of ['title','desc','prompt','example','output','markdown'])$('#'+k).textContent=s[k];
 $('#stage').textContent=s.group;
 $('#inputs').innerHTML=s.inputs.split(';').map(i=>'<li>'+esc(i.trim())+'</li>').join('');
 $('#source').open=false;$('#zip').href='downloads/'+s.name+'.zip';
 dialog.showModal();dialog.scrollTop=0;
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{if(location.hash==='#'+selected.name)history.replaceState(null,'',location.pathname+'#catalog')};
function deepLink(){if(location.hash.startsWith('#st-'))show(location.hash.slice(1))}
window.addEventListener('hashchange',deepLink);
document.querySelectorAll('[data-demo]').forEach(b=>b.onclick=e=>{e.preventDefault();show(b.dataset.demo)});
async function copy(b,str){
 const old=b.innerHTML;
 b.disabled=true;
 try{await navigator.clipboard.writeText(str);b.textContent='Copied!'}catch{window.prompt('Copy this text',str)}
 setTimeout(()=>{b.innerHTML=old;b.disabled=false},1600)
}
document.querySelectorAll('.copy').forEach(b=>b.onclick=()=>copy(b,b.dataset.copy||selected[b.dataset.source]));
$('#share').onclick=e=>copy(e.currentTarget,location.origin+location.pathname+'#'+selected.name);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggleMenu(false);$('#menu').focus()}
 if(e.key==='/'&&!dialog.open&&document.activeElement!==search&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();search.focus();search.select();$('#catalog').scrollIntoView()}
});
render();deepLink();
