/* Paper data include the candidates that failed review. Only supported edges are drawn. */
const $ = id => document.getElementById(id);
const colors = {
  actor: ['#162e36','#162e36','#fff'], input:['#e1f4ec','#8bc7b7','#115742'],
  choice:['#ffebdd','#e8a27d','#873a1e'], other:['#f6f9f9','#b6c9cb','#243e45']
};
const xml = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const statusName={yes:'Kept',qualify:'Uncertain',no:'Rejected'};
const momentName={pre:'Before',at:'At choice',post:'After',unclear:'Unclear'};
let pinned=null, selected='ferry', focused=matchMedia('(max-width:720px)').matches, scale=1, nativeWidth=0;
const accepted = g => g.edges.filter(e=>e.status==='yes');
function prior(g){
  const rows=accepted(g).filter(e=>e.s===g.actor && e.when==='pre');
  const excluded=rows.filter(e=>e.r==='EXCLUDES').map(e=>e.o);
  return rows.filter(e=>['ENDOWED','RECEIVES'].includes(e.r) && !excluded.includes(e.o));
}
function direct(g){
  return [...prior(g),...accepted(g).filter(e=>e.s===g.actor && e.o===g.cut && e.r==='CHOOSES' && e.when==='at')];
}
function box(g,id,x,y,w,h,words,size=15){
  const type=id===g.actor?'actor':id===g.cut?'choice':prior(g).some(e=>e.o===id)?'input':'other';
  const [bg,border,fg]=colors[type];
  const rect='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="7" fill="'+bg+'" stroke="'+border+'" stroke-width="1.1"/>';
  return '<g data-node="'+id+'"><title>'+xml(g.nodes[id])+'</title>'+rect+words.map((word,i)=>
    '<text class="label" data-max="'+(w-12)+'" x="'+x+'" y="'+(y+(i-(words.length-1)/2)*(size+2))+'" fill="'+fg+'" dy=".34em" font-size="'+size+'" font-weight="550" text-anchor="middle">'+xml(word)+'</text>').join('')+'</g>';
}
function arrow(e,x,y,path,tip){
  const term=relationWords[e.r], width=term.length*6.9+11;
  return '<g tabindex="0" role="button" aria-label="'+xml(examples[selected].nodes[e.s]+' '+term+' '+examples[selected].nodes[e.o]+'. View source.')+'" data-link="'+e.num+'"><title>'+e.r+' · '+momentName[e.when]+' · PDF '+e.refs.join(', ')+'</title>'+
    '<path d="'+path+'" stroke="transparent" stroke-width="13" fill="none"/>'+
    '<path d="'+path+'" stroke="#6c878a" stroke-width="1.25" fill="none"/><polygon points="'+tip+'" fill="#6c878a"/>'+
    '<rect x="'+(x-width/2)+'" y="'+(y-9)+'" width="'+width+'" height="18" rx="4" fill="white"/>'+
    '<text x="'+x+'" y="'+y+'" dy=".32em" text-anchor="middle" font-size="13" fill="#3b585e">'+term+'</text></g>';
}
function graph(g){
  if(!focused){
    const {w,h,edges,boxes}=g.layout;
    return [w,h,edges.map(([num,...parts])=>arrow(g.edges[num-1],...parts)).join('')+
      boxes.map(args=>box(g,...args)).join(''),boxes.length,edges.length];
  }
  const links=direct(g);
  const mobile=$('canvas').clientWidth<605;
  const n=links.length,w=mobile?330:740,h=mobile?78+70*n:Math.max(110,88*n);
  const rootX=mobile?165:105,rootY=mobile?24:h/2;
  let s=box(g,g.actor,rootX,rootY,mobile?300:206,48,[g.nodes[g.actor]],17);
  links.forEach((e,i)=>{
    const y=mobile?94+70*i:(h/n)*(i+.5);
    const lines=g.layout.boxes.find(b=>b[0]===e.o).at(-1);
    if(mobile){
      s+=arrow(e,75,y,'M15,48 V'+y+' H132','130,'+(y-4)+' 138,'+y+' 130,'+(y+4));
      s+=box(g,e.o,233,y,186,58,lines,14);
    }else{
      s+=arrow(e,344,y,'M208,'+rootY+' C270,'+rootY+' 259,'+y+' 313,'+y+' H454','453,'+(y-4)+' 462,'+y+' 453,'+(y+4));
      s+=box(g,e.o,600,y,274,68,lines,16);
    }
  });
  return [w,h,s,n+1,n];
}
function zoom(target){
  scale=Math.max(.24,Math.min(2.4,target));
  $('canvas').firstElementChild.style.width=(scale*nativeWidth)+'px';
  $('in').disabled=scale>=2.39;
  $('out').disabled=scale<=.25;
  $('count').textContent=$('count').textContent.split(' · Scroll')[0]+($('canvas').scrollWidth>$('canvas').clientWidth+2?' · Scroll to explore':'');
}
function pdfLink(g,id){
  return g===examples.deposit?$('bank-link').closest('.worked').querySelector('.passage a').href:g.url+'#page='+id.split('.')[0];
}
function inspect(g,e,element){
  const panel=$('inspection'),was=element.classList.contains('selected');
  for(const group of $('canvas').querySelectorAll('[data-link]'))group.classList.remove('selected');
  pinned=was?null:e.num;
  panel.hidden=was;
  if(was)return;
  element.classList.add('selected');
  const link=g===examples.deposit?'Author’s paper list':'Open PDF p. '+e.refs[0].split('.')[0];
  panel.innerHTML='<strong>'+xml(g.nodes[e.s])+' → <code>'+e.r+'</code> → '+xml(g.nodes[e.o])+'</strong><span>'+
    momentName[e.when]+' · Passage IDs '+e.refs.join(', ')+'</span><a href="'+xml(pdfLink(g,e.refs[0]))+'">'+link+' ↗</a>';
}
function render(){
  const g=examples[selected], canvas=$('canvas');
  const [w,h,svg,n,m]=graph(g);
  nativeWidth=w+32;
  canvas.innerHTML='<svg viewBox="-16 -16 '+nativeWidth+' '+(h+32)+'" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+xml(g.title)+' knowledge graph. '+n+' nodes and '+m+' links. See the source table for all relationships.">'+svg+'</svg>';
  $('inspection').hidden=true;
  for(const el of canvas.querySelectorAll('[data-link]')){
    el.onclick=()=>inspect(g,g.edges[Number(el.dataset.link)-1],el);
    el.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();el.onclick()}};
  }
  if(pinned)canvas.querySelector('[data-link="'+pinned+'"]')?.onclick();
  const ratio=canvas.clientWidth/nativeWidth;
  zoom(focused?Math.min(1.1,ratio):Math.min(1.2,Math.max(.92,ratio),665/(h+32)));
  canvas.scrollTop=0;canvas.scrollLeft=0;
  for(const el of canvas.querySelectorAll('.label')){
    if(el.getComputedTextLength()>Number(el.dataset.max)){
      el.setAttribute('textLength',el.dataset.max);el.setAttribute('lengthAdjust','spacingAndGlyphs');
    }
  }
  const scroll=canvas.scrollWidth>canvas.clientWidth+2;
  $('count').textContent=n+' nodes · '+m+(m===1?' link':' links')+(scroll?' · Scroll to explore':'');
  $('network').setAttribute('aria-pressed',!focused);
  $('focus').setAttribute('aria-pressed',focused);
}
function openPaper(key){
  selected=key;
  const g=examples[key];
  for(const b of $('papers').children)b.setAttribute('aria-pressed',b.dataset.key===key);
  $('question').textContent=g.question;
  $('scope').textContent=g.scope;
  $('source').textContent=g.author+' ↗';
  $('source').href=key==='deposit'?pdfLink(g,'8.6'):g.url;
  $('guide').textContent=g.guide;
  const held=g.edges.find(e=>e.status!=='yes');
  $('uncertain').innerHTML=held?'<b>'+statusName[held.status]+' link · </b>'+xml(g.note):'';
  $('audit-title').textContent='Check all '+g.edges.length+' proposed links and their sources';
  $('claims').innerHTML=g.edges.map(e=>{
    const ids=e.refs.map(ref=>'<a href="'+xml(pdfLink(g,ref))+'" title="Source · PDF passage '+ref+'">'+ref+'</a>').join(' ');
    return '<tr class="'+(e.status==='yes'?'':'skipped')+'"><td>'+xml(g.nodes[e.s])+'</td><td><code>'+e.r+'</code></td><td>'+xml(g.nodes[e.o])+'</td><td>'+momentName[e.when]+'</td><td>'+ids+'</td><td>'+statusName[e.status]+'</td></tr>';
  }).join('');
  $('claims').parentElement.parentElement.scrollTop=0;
  $('claims').parentElement.parentElement.scrollLeft=0;
  render();
}
for(const [key,g] of Object.entries(examples)){
 const btn=document.createElement('button');
 btn.type='button';btn.textContent=g.title;btn.dataset.key=key;
 btn.onclick=()=>{
   pinned=null;
   openPaper(key);
   if(/^https?:$/.test(location.protocol))history.replaceState(null,'','?paper='+key+'#graphs');
 };
 $('papers').append(btn);
}
$('network').onclick=()=>{focused=false;render()};
$('focus').onclick=()=>{focused=true;render()};
$('in').onclick=()=>zoom(scale*1.25);
$('out').onclick=()=>zoom(scale/1.25);
$('fit').onclick=()=>zoom(Math.min(1.25,$('canvas').clientWidth/nativeWidth,$('canvas').clientHeight/($('canvas').firstElementChild.viewBox.baseVal.height)));
let width=0;
new ResizeObserver(entries=>{const w=entries[0].contentRect.width;if(w&&width!==w){width=w;render()}}).observe($('canvas'));
const params=new URLSearchParams(location.search);
const requested=params.get('paper');
if(Object.hasOwn(examples,requested)){
  const id=Number(params.get('edge'));
  pinned=accepted(examples[requested]).find(e=>e.num===id)?.num??null;
}
openPaper(Object.hasOwn(examples,requested)?requested:'ferry');
