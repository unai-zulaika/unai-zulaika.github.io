const fs=require('node:fs'), themes=require('./themes.cjs');
const md=require('markdown-it')({html:true}).use(require('@vscode/markdown-it-katex').default);
const read=f=>fs.readFileSync(f,'utf8'), write=(f,v)=>fs.writeFileSync('dist/'+f,v);
const esc=md.utils.escapeHtml, template=n=>read('templates/'+n+'.html');
const base=(process.env.SITE_URL||'').replace(/\/$/,'');
const diagram=read('public/images/ghost.svg').trim();
const css=read('style.css')+themes(read('theme.txt').trim());
fs.rmSync('dist',{recursive:true,force:true});
fs.mkdirSync('dist',{recursive:true});
fs.cpSync('public','dist',{recursive:true});
for(const f of ['katex.min.css','fonts'])fs.cpSync('node_modules/katex/dist/'+f,'dist/'+f,{recursive:true});
function save(name,doc,title,desc){
 doc=doc.replace('{{diagram}}',()=>diagram).replace('</style>',()=>css+'</style>');
 if(title)doc=doc.replaceAll('Did it learn the shortcut?',esc(title)).replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g,(_,p)=>p+esc(desc)).replace('</head>','<link rel="stylesheet" href="katex.min.css"></head>');
 if(base)doc=doc.replace(/content="(home|essay).png"/g,'content="'+base+'/$1.png"').replace('</head>','<link rel="canonical" href="'+base+'/'+(name==='index'?'':name+'.html')+'"></head>');
 write(name+'.html',doc);
}
const posts=[];
for(const file of fs.readdirSync('articles').filter(x=>x.endsWith('.md'))){
 const slug=file.slice(0,-3);
 if(!/^[a-z0-9-]+$/.test(slug)||['index','writing','404','did-it-learn-the-shortcut'].includes(slug))throw Error(file);
 const [heading,date,desc,...lines]=read('articles/'+file).split(/\r?\n/);
 if(!heading.startsWith('# ')||!/^\d{4}-\d\d-\d\d$/.test(date)||!desc)throw Error('Check title, date and subtitle in '+file);
 const title=heading.slice(2), sections=[];
 const text=md.render(lines.join('\n')).replace(/<h2>(.*?)<\/h2>/g,(_,h)=>{
 let key='s'+(sections.length+1);sections.push('<a href="#'+key+'">'+key.slice(1).padStart(2,'0')+' '+h.replace(/<[^>]+>/g,'')+'</a>');
 return '<h2 id="'+key+'">'+h+' <a href="#'+key+'">#</a></h2>';
 }).replace('<p>{{experiment}}</p>',()=>read('lab.html'));
 const tpl=template('post'), tools=tpl.slice(tpl.indexOf('<div class="tools">'),tpl.indexOf('<div class="outline">'));
 const body='<h1>'+esc(title)+'</h1><p class="deckline">'+esc(desc)+'</p><div class="byline">Unai Zulaika · University of Deusto<br>'+new Date(date).toLocaleDateString('en-GB',{dateStyle:'long',timeZone:'UTC'})+'　 /　 '+Math.ceil(lines.join(' ').split(/\s+/).length/210)+' min read</div>'+tools+'<div class="outline">'+sections.join('')+'</div>'+text+'<hr><small>Cite this essay</small><p class="citation">Zulaika, U. ('+date.slice(0,4)+'). <i>'+esc(title)+'</i></p><button id="cite">Copy citation</button><p><a href="writing.html">← All writing</a></p>';
 save(slug,tpl.replace('{{body}}',()=>body),title,desc);
 posts.unshift({slug,title,date,desc});
}
posts.sort((a,b)=>b.date.localeCompare(a.date));
let home=template('index');
if(!posts.length) home=home.replace(/<!--writing-->[\s\S]*?<!--endwriting-->/g,'');
save('index',home);
if(posts.length){
save('writing',template('writing').replace('{{posts}}',()=>posts.map(p=>'<hr><small>'+p.date+'</small><h2><a href="'+p.slug+'.html">'+esc(p.title)+' →</a></h2><p>'+esc(p.desc)+'</p>').join('')));
}// end writing
write('404.html',template('404').replace('href="/"','href="'+(base?base+'/':'index.html')+'"'));
const url=base?base+'/':'';
if(posts.length) write('feed.xml','<rss version="2.0"><channel><title>Unai Zulaika · Writing</title><link>'+url+'writing.html</link><description>Notes on learning and explanations</description>'+posts.map(p=>'<item><title>'+esc(p.title)+'</title><link>'+url+p.slug+'.html</link><pubDate>'+new Date(p.date).toUTCString()+'</pubDate></item>').join('')+'</channel></rss>');
