'use strict';
const skills=window.SKILLS, groups=[...new Set(skills.map(s=>s.group))];
const icons=['◈','⌘','▧','▷','◎','✓','↗','✳'];
const stages=document.querySelector('#stage-list'),filters=document.querySelector('#filter-list'),list=document.querySelector('#card-list'),search=document.querySelector('#search'),dialog=document.querySelector('#skill-dialog');
let active='All',selected=null,lastFocus=null,timer;
const esc=s=>String(s).replace(/[&<>"']/g,t=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[t]));
const icon=g=>icons[groups.indexOf(g)]||'✳';
const count=g=>g==='All'?skills.length:skills.filter(s=>s.group===g).length;
function setGroup(g,scroll=false){active=g;search.value='';render();if(scroll)document.querySelector('#catalog').scrollIntoView({behavior:'smooth'});}
function render(){
  stages.innerHTML=groups.map(g=>'<button class="stage-btn" data-stage="'+g+'" aria-pressed="'+(active===g)+'"><span class="stage-icon">'+icon(g)+'</span><span><strong>'+g+'</strong><small>'+count(g)+' skills</small></span><span class="arrow">↗</span></button>').join('');
  filters.innerHTML=['All',...groups].map(g=>'<button class="filter-btn '+(active===g?'active':'')+'" data-filter="'+g+'" aria-pressed="'+(active===g)+'"><span>'+(g==='All'?'All skills':g)+'</span><span>'+count(g)+'</span></button>').join('');
  const q=search.value.toLowerCase().trim();
  const items=skills.filter(s=>(active==='All'||s.group===active)&&(!q||[s.title,s.desc,s.group,s.output,s.inputs,s.name,s.prompt].join(' ').toLowerCase().includes(q)));
  document.querySelector('#catalog-heading').textContent=active==='All'?'All skills':active;
  document.querySelector('#result-count').textContent=items.length+' '+(items.length===1?'skill':'skills');
  list.innerHTML=items.map(s=>'<article class="skill-card"><div class="card-meta"><span class="stage-icon">'+icon(s.group)+'</span>'+esc(s.group)+'</div><h3>'+esc(s.title)+'</h3><p>'+esc(s.desc)+'</p><div class="output"><b>Output</b>'+esc(s.output)+'</div><div class="card-actions"><button data-preview="'+s.name+'">Preview skill ↗</button><a href="downloads/'+s.name+'.zip" download aria-label="Download '+esc(s.title)+' ZIP">↓ ZIP</a></div></article>').join('')||'<div class="empty"><h3>No matching skills</h3><p>Try a different search or select all skills.</p><button id="reset">Clear filters</button></div>';
}
stages.addEventListener('click',e=>{const b=e.target.closest('[data-stage]');if(b)setGroup(b.dataset.stage,true)});
filters.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b)setGroup(b.dataset.filter)});
search.addEventListener('input',render);
list.addEventListener('click',e=>{const b=e.target.closest('[data-preview]');if(b)openSkill(b.dataset.preview);if(e.target.id==='reset')setGroup('All')});
function openSkill(name){selected=skills.find(s=>s.name===name);if(!selected)return;lastFocus=document.activeElement;
  for(const [id,value] of [['dialog-group',selected.group],['dialog-title',selected.title],['dialog-description',selected.desc],['dialog-prompt',selected.prompt],['dialog-example',selected.example],['dialog-markdown',selected.markdown]])document.getElementById(id).textContent=value;
  document.getElementById('dialog-download').href='downloads/'+selected.name+'.zip';dialog.showModal();dialog.scrollTop=0;document.getElementById('dialog-close').focus();
}
document.querySelectorAll('[data-demo]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openSkill(a.dataset.demo)}));
document.querySelector('#dialog-close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{lastFocus?.focus()});
function toast(msg){const t=document.querySelector('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('show'),2100)}
async function copy(value){try{await navigator.clipboard.writeText(value);toast('Copied to clipboard')}catch{const t=document.createElement('textarea');t.value=value;document.body.appendChild(t);t.select();const result=document.execCommand('copy');t.remove();toast(result?'Copied to clipboard':'Copy unavailable — select the text manually.')}}
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copy(b.dataset.copy));document.querySelector('#copy-prompt').onclick=()=>selected&&copy(selected.prompt);document.querySelector('#copy-md').onclick=()=>selected&&copy(selected.markdown);
function setTheme(dark){document.body.classList.toggle('dark',dark);document.querySelector('#theme').textContent=dark?'☀':'☾';document.querySelector('#theme').setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');try{localStorage.setItem('st-theme',dark?'dark':'light')}catch{}}
let initial=false;try{initial=localStorage.getItem('st-theme')==='dark'}catch{}setTheme(initial);document.querySelector('#theme').onclick=()=>setTheme(!document.body.classList.contains('dark'));render();
