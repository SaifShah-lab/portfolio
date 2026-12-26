{
// Shows the projects listed in projects.js in their sections and in the picture index.
const next={graphic:'ai',ai:'development',development:'ux',ux:'about'},order=Object.keys(next);
const make=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
(window.MY_PROJECTS||[]).forEach((p,i)=>{
  const key=String(p.section||'').trim().toLowerCase();
  if(!next[key]||!p.title){console.warn('Project skipped: check its section and title',p);return}
  const id='my-'+(i+1),text=make('div',{},make('h3',{className:'t',textContent:p.title}),make('p',{textContent:p.text||''}));
  if(/^https?:\/\//.test(p.link||''))text.append(make('p',{},make('a',{href:p.link,textContent:'View project'})));
  const box=make('div',{className:p.image?'fit':''},text);
  if(p.image)box.append(make('img',{src:p.image,alt:p.title,className:'mine',loading:'lazy'}));
  const section=make('section',{id,className:i%2?'':'alt'},box),more=make('div',{className:'more'});
  if(p.video){const v=make('video',{src:p.video,controls:true,muted:true,loop:true,playsInline:true,preload:'metadata'});v.setAttribute('aria-label',p.title+' demo video');more.append(make('figure',{},v,make('figcaption',{textContent:'The site running'})))}
  if(p.brand)more.append(make('figure',{},make('img',{src:p.brand,alt:p.title+' logo, font and colours',loading:'lazy'}),make('figcaption',{textContent:'Logo, font and colours'})));
  if(more.childElementCount)section.append(more);
  document.getElementById(next[key]).before(section);
  const a=make('a',{href:'#'+id});if(p.image)a.append(make('img',{src:p.image,alt:'',className:'cover'}));a.append(p.title);
  document.querySelectorAll('#index > div > div')[order.indexOf(key)].append(a);
});
const extra=document.querySelectorAll('#index a').length,link=document.querySelector('.top a');
if(link)link.textContent=`See ${extra} projects in four fields`;
}
