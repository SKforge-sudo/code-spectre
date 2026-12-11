const fs=require('fs'),{icons}=require('lucide');
const svg=([tag,attrs,children=[]])=>`<${tag} ${Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')}>${children.map(svg).join('')}</${tag}>`;
const read=f=>fs.readFileSync(f,'utf8');
const html=read('index.in').replace(/@icon:(\w+)/g,(_,key)=>svg(icons[key]))
.replace('/*style*/',()=>read('style.css')).replace('/*app*/',()=>read('app.js'));
fs.writeFileSync('code-spectre.html',html+'\n<!--\n'+read('node_modules/lucide/LICENSE')+'\n-->');
