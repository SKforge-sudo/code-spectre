const fs=require('fs'),{icons}=require('lucide');
const svg=([tag,attrs,children=[]])=>`<${tag} ${Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')}>${children.map(svg).join('')}</${tag}>`;
const read=f=>fs.readFileSync(f,'utf8');
// Keep the offline catalog in sync with the nine feature folders.
const catalog=fs.readdirSync('../../features').filter(name=>/^\d\d-/.test(name)).sort().map(name=>{
 const doc=read('../../features/'+name+'/README.md');
 const [title,status]=doc.split('\n\n');
 return {title:title.slice(2),status,items:doc.split('\n').filter(x=>x.startsWith('- ')).map(x=>x.slice(2))};
});
if(catalog.length!==9) throw Error('Expected nine feature groups');
const html=read('index.in').replace(/@icon:(\w+)/g,(_,key)=>svg(icons[key]))
.replace('/*style*/',()=>read('style.css')).replace('/*app*/',()=> 'const catalog='+JSON.stringify(catalog).replaceAll('<','\\u003c')+';\n'+read('app.js'));
const lucide=read('node_modules/lucide/LICENSE');
if(lucide!==read('../../docs/licensing/lucide.txt')) throw Error('Review Lucide notice before rebuilding');
const feather=read('../../docs/licensing/feather.txt');
fs.writeFileSync('code-spectre.html',html+'\n<!--\n'+lucide+'\n'+feather+'\n-->');
