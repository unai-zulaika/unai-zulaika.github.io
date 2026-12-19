const themes={
 linen:['lora','dm-sans','#f6f0e5','#362b23','#914022','#883444','#536132','#fffdf7','#eee7d9'],
 ink:['ibm-plex-serif','ibm-plex-sans','#eef3f8','#162a42','#154b99','#763c74','#176462','#fbfdff','#e4ebf3'],
 sage:['source-serif-4','source-sans-3','#eef2e9','#21372e','#335d56','#973f36','#43612f','#fcfdf8','#e5ebdf']
};
module.exports=name=>{
 if(name==='original')return '';
 const editorial=name==='editorial';
 if(editorial)name='linen';
 if(!themes[name])throw Error('Unknown theme '+name);
 const [serif,sans,paper,ink,blue,rose,green,card,mat]=themes[name];
 const fonts=[serif,sans].map(f=>'@font-face{font-family:'+f+';src:url(fonts/'+f+'.woff2);font-display:swap}').join('');
 const typography=`
body,nav,header,small,.three,.by,footer,.filters,.refs,.pubhead a,.turn,.tools,.search,.social,.outline,.byline,summary,.reader aside,.feature p{font-family:${sans},sans-serif}
h1,h2,h3,h4,.intro h1,.reader h1,.reader h2,.feature h4,.reader .deckline,.reader blockquote,.math,.case q,#catalog summary,#creditsDialog h2,footer h2{font-family:${serif},Georgia,serif}`;
 if(editorial)return fonts+typography;
 return fonts+typography+`body{background:${paper};color:${ink};--r:${rose};--g:${green};--card:${card};--ink:${ink}}header{background:${paper}ed}
.intro h1,.reader h1,.feature h4,.three,.by,#contact .social a{color:${ink}}.three .blue{color:${blue}}.three .rose{color:${rose}}.three .green{color:${green}}
.stop,.leaf,.feature,.reader .proof,#idea figure,#creditsDialog,#zoom{background:${card};color:${ink}}.plate,.reader pre{background:${mat}}.stamp span{background:${mat};color:${green}}.reader a,.refs a,.pubhead a,.filters button[aria-pressed=true],.tools button,.outline a,.copyEmail,#credits,#cite,#copyCode,#idea .case a{color:${green}}#shortcut .outline a[aria-current]{color:${rose}}.feature small,.pub em,.folio,.chron p{color:${ink}}::selection{background:${green};color:white}`;
}
