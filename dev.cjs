const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
let version=0,timer;
function build(){
 try{delete require.cache[require.resolve('./build.cjs')];delete require.cache[require.resolve('./themes.cjs')];require('./build.cjs');version++;console.log('http://127.0.0.1:4173/')}catch(e){console.error(e)}
}
build();
function snapshot(){
 return ['articles','templates','public','theme.txt','themes.cjs','style.css','lab.html','build.cjs'].flatMap(f=>fs.statSync(f).isDirectory()?fs.readdirSync(f,{recursive:true}).map(k=>path.join(f,k)):[f]).map(f=>f+fs.statSync(f).mtimeMs).join('|')
}
let last=snapshot();
setInterval(()=>{try{let now=snapshot();if(last!==now){last=now;build()}}catch(e){console.error(e.message)}},650);
http.createServer((req,res)=>{
 if(req.url==='/version')return res.end(String(version));
 let file=path.resolve('dist','.'+decodeURIComponent(req.url.split('?')[0]==='/'?'/index.html':req.url.split('?')[0]));
 if(!file.startsWith(path.resolve('dist')+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.statusCode=404;return res.end('404')}
 const ext=path.extname(file).slice(1);
 res.setHeader('Content-Type',({html:'text/html; charset=utf-8',css:'text/css',xml:'application/xml',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',pdf:'application/pdf'})[ext]||'application/octet-stream');
 if(ext==='html')return res.end(fs.readFileSync(file,'utf8')+'<script>setInterval(async()=>{if(await (await fetch("/version")).text()!=="'+version+'")location.reload()},850)</script>');
 fs.createReadStream(file).pipe(res);
}).listen(4173,'127.0.0.1');
