const $=s=>document.querySelector(s), body=$('#body'), picker=$('#picker'), dialog=$('dialog');
const icon=i=>$('#icons').content.children[i].innerHTML;
const sample=(name,text)=>new File([text],name);
const cases=[{name:'Demo case',files:[
 sample('workspace.json',JSON.stringify({project:'CODE SPECTRE',studio:'SK FORGE STUDIO',type:'Synthetic example',version:1},null,2)),
 sample('measurements.csv','index,value\n'+Array.from({length:100},(_,i)=>i+','+i*i).join('\n')),
 sample('readme.txt','CODE SPECTRE\nThis is a synthetic file for testing the local text and hex views.\nNo scan has been performed.')
]}];
const demos=new Set(cases[0].files);
let current=cases[0], selected=current.files[0], page, generation=0;
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const size=n=>n.toLocaleString('en-US')+' B';
const extension=f=>f.name.includes('.')?f.name.split('.').pop().slice(0,9).toUpperCase():'—';
const origin=f=>demos.has(f)?'Demo':'Local';
const action=(title,text)=>{ $('#heading').textContent=title;$('#message').textContent=text;
 const create=title==='New case';
 $('#ok').hidden=$('#name').hidden=!create;
 $('#name').required=create;$('#name').value='';dialog.returnValue='';dialog.showModal() };
dialog.onclose=()=>{
 const name=$('#name').value.trim();
 if(dialog.returnValue==='ok'&&name){current={name,files:[]};cases.push(current);selected=null;show('Dashboard')}
};
$('#name').pattern='.*\\S.*';
$('#newCase').onclick=()=>action('New case','Create a temporary workspace. All cases clear when you reload or close this page.');
$('#help').onclick=()=>action('Workspace help','Select a file to view its first 4 KiB. The graph is decorative. Files stay in this tab. No scanner, AI service or backend is connected.');
function add(list){
 if(!list.length)return;
 if(list.length+current.files.length>100)return action('Case limit','Keep each case to 100 files or fewer.');
 current.files.unshift(...list);selected=list[0];show('File explorer');
}
picker.onchange=()=>{add([...picker.files]);picker.value=''};
document.ondragover=e=>{e.preventDefault();document.body.classList.add('drag')};
document.ondragleave=()=>document.body.classList.remove('drag');
document.ondrop=e=>{e.preventDefault();document.body.classList.remove('drag');if(!dialog.open)add([...e.dataTransfer.files])};
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('pick'))picker.click();
 if(b.dataset.page)show(b.dataset.page);
 if(b.dataset.file){selected=current.files[+b.dataset.file];show('Hex viewer')}
 if(b.dataset.case){current=cases[+b.dataset.case];selected=current.files[0];show('Dashboard')}
};
const pick='<button class="primary pick">Import files</button>';
function listing(query=''){
 const rows=current.files.map((f,i)=>{
 if(!f.name.toLowerCase().includes(query.toLowerCase()))return '';
 const ext=extension(f);
 return `<button class="entry" data-file="${i}"><strong>${icon(({TXT:0,JSON:1,CSV:2})[ext]??3)}<span dir="auto">${escapeText(f.name)}</span></strong><span class="tag">${escapeText(ext)}</span><span>${size(f.size)}</span><span>${origin(f)}</span>${icon(4)}</button>`;
 }).filter(Boolean);
 $('#list').innerHTML='<div class="caps"><span>File name</span><span>Extension</span><span>Size</span><span>Source</span><span></span></div>'+
 ((page==='Dashboard'?rows.slice(0,5):rows).join('')||'<p class="pad">No files to show.</p>');
}
function exportList(){
 const manifest={case:current.name,created:new Date().toISOString(),version:'0.1.0-preview',scope:'Session file list only. No integrity checks or analysis.',files:current.files.map((f,i)=>({id:i+1,name:f.name,bytes:f.size,source:origin(f)}))};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(manifest,null,2)],{type:'application/json'}));a.download='case-inventory.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
function hex(bytes){
 const lines=[];
 for(let i=0;i<bytes.length;i+=16){
 const row=Array.from(bytes.slice(i,i+16));
 lines.push(i.toString(16).padStart(8,'0')+'    '+row.map(n=>n.toString(16).padStart(2,'0')).join(' ').padEnd(48)+'   '+row.map(n=>n>=32&&n<127?String.fromCharCode(n):'.').join(''));
 }
 return lines.join('\n');
}
async function show(next){
 const epoch=++generation;page=next;
 $('h1').textContent=page;$('#crumb').textContent=current.name;
 document.querySelectorAll('aside button').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);b.setAttribute('aria-current',b.dataset.page===page?'page':'false')});
 const home=page==='Dashboard';
 $('#hero').hidden=!home;
 if(home||page==='File explorer'){
 body.innerHTML=`<div class="panel"><div class="pad row">${home?'<h3>Recent files</h3><button class="link" data-page="File explorer">View all '+icon(4)+'</button>':'<div class="search">'+icon(5)+'<input aria-label="Search filenames" placeholder="Search filenames"></div>'+pick}</div><div id="list"></div></div><p>Session only · ${current.files.length} files · No scans performed</p>`;
 listing();if(!home)$('.search input').oninput=e=>listing(e.target.value);return;
 }
 body.innerHTML='<div class="panel pad" id="detail"></div>';
 const d=$('#detail');
 if(page==='Cases'){
 d.innerHTML='<p>Temporary workspaces clear on reload.</p>'+cases.map((c,i)=>`<button class="link" data-case="${i}">${escapeText(c.name)} · ${c.files.length} files ${icon(4)}</button>`).join('');return;
 }
 if(page==='Settings'){
 d.innerHTML='<label><input type="checkbox"> Larger text</label><p>Local session only. No storage or external connections. MCP and AI are unavailable in this preview.</p>';
 const box=d.querySelector('input');box.checked=document.body.classList.contains('large');box.onchange=()=>document.body.classList.toggle('large',box.checked);return;
 }
 if(page==='Features'){
   d.innerHTML='<p>Open a group to see what works today and what is planned.</p>'+
     catalog.map(group=>`<details><summary>${escapeText(group.title)}</summary>
       <p>${escapeText(group.status)}</p><label>Planned scope</label>
       <ul>${group.items.map(item=>'<li>'+escapeText(item)+'</li>').join('')}</ul>
     </details>`).join('');
   return;
 }
 if(page==='Engines'){d.textContent='No analysis engines installed. This preview displays original file bytes and text only.';return}
 if(page==='Reports'){
 d.innerHTML='<h3>Case inventory</h3><p>Includes the case name, file names, sizes and source labels. Review before sharing. No file content or scan findings.</p><button>'+icon(6)+' Export JSON</button>';d.querySelector('button').onclick=exportList;return;
 }
 if(!selected){d.innerHTML='<p>Choose a file to inspect.</p>'+pick;return}
 const isHex=page==='Hex viewer',other=isHex?'Text viewer':'Hex viewer';
 d.innerHTML=`<div class="row"><h3 style="overflow-wrap:anywhere">${escapeText(selected.name)}</h3><button data-page="${other}">${other}</button></div><p>${origin(selected)} · ${size(selected.size)} · First 4 KiB only · Read-only${isHex?'':' · UTF-8, invalid bytes replaced'}</p><pre tabindex="0"></pre><button data-page="File explorer">Choose another file</button>`;
 try{
 const bytes=new Uint8Array(await selected.slice(0,4096).arrayBuffer());
 if(epoch===generation)d.querySelector('pre').textContent=bytes.length?(isHex?hex(bytes):new TextDecoder().decode(bytes)):'Empty file';
 }catch{d.querySelector('pre').textContent='File unavailable. Import it again.'}
}
const canvas=$('canvas');
new ResizeObserver(()=>{
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w)return;
 canvas.width=w*2;canvas.height=h*2;const ctx=canvas.getContext('2d');ctx.scale(2,2);
 const g=ctx.createLinearGradient(.33*w,0,w,0);g.addColorStop(0,'#36edcf00');g.addColorStop(.6,'#41ebcd');g.addColorStop(1,'#22adac');
 ctx.strokeStyle=g;ctx.lineWidth=.8;
 for(let j=0;j<56;j++){
 ctx.beginPath();ctx.globalAlpha=.36+.43*Math.sin(j/17);
 for(let x=w*.32;x<=w;x+=2){
 const t=x/w,peak=(center,width)=>Math.exp(-(((t-center)/width)**2));
 const y=148+j*1.95-peak(.76+j*.002,.077)*118-peak(.55+j*.003,.08)*54+Math.sin(t*28+j*.095)*19+Math.cos(t*47-j*.065)*9;
 ctx.lineTo(x,y);
 }
 ctx.stroke();
 }
}).observe(canvas);
show('Dashboard');
