'use strict'
const patterns=[
["kumiko","Asanoha","Geometric"],["scales","Fish scales","Geometric"],["artdeco","Art Deco","Heritage"],["fern","Fern fronds","Botanical"],["hexa","Cubic weave","Geometric"],["quatrefoil","Quatrefoil","Heritage"],["lotus","Lotus","Botanical"],["voronoi","Voronoi","Geometric"],["herringbone","Herringbone","Geometric"],["monstera","Monstera","Botanical"],["mosaic","Star mosaic","Heritage"],["ginkgo","Ginkgo","Botanical"],["honeycomb_bee","Honey bees","Motifs"],["paw","Paw prints","Motifs"],["butterfly","Butterflies","Motifs"],["coffee","Coffee beans","Motifs"],["palm","Palm leaves","Botanical"],["canopy","Canopy","Botanical"],["bamboo","Bamboo","Botanical"],["victorian","Victorian","Heritage"],["neolithic","Neolithic","Heritage"],["gothic","Gothic","Heritage"],["compass","Compass","Motifs"],["origami","Paper darts","Motifs"],["truchet","Truchet","Geometric"],["wave","Wave","Geometric"],["ripples","Ripples","Geometric"],["sunburst","Sunburst","Geometric"],["brickwork","Brickwork","Geometric"],["plusgrid","Cross grid","Geometric"],["bubble","Bubbles","Geometric"],["truss","Truss","Geometric"]]
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q))
const icons={
 undo:'M3 10h10a7 7 0 0 1 7 7v2M8 5l-5 5 5 5',redo:'M21 10H11a7 7 0 0 0-7 7v2M16 5l5 5-5 5',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
 moon:'M20.8 14A9.1 9.1 0 0 1 10 3a9.1 9.1 0 1 0 10.8 11Z',
 help:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0ZM9 9a3 3 0 1 1 4.2 2.75Q12 12.4 12 14m0 3v.2',
 copy:'M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2ZM15 5q0-2-2-2H5Q3 3 3 5v9q0 2 2 2',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',search:'M18 10.5a7.5 7.5 0 1 0-15 0 7.5 7.5 0 0 0 15 0ZM16 16l5 5',
 heart:'M12 21 3.8 13C-2 6 7 0 12 6.5 17 0 26 6 20.2 13Z',cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10',
 path:'M3 3h5v5H3ZM16 16h5v5h-5ZM8 5.5h5a5.5 5.5 0 0 1 5.5 5.5v5M16 18.5H11A5.5 5.5 0 0 1 5.5 13V8',
 shuffle:'M3 6h2q3 0 5 4l3 5q2 3 5 3h3m-3-3 3 3-3 3M3 18h2q3 0 5-4m3-5q2-3 5-3h3m-3-3 3 3-3 3',
 minus:'M5 12h14',plus:'M5 12h14M12 5v14',fit:'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5',
 reset:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3',unlock:'M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8-1',
 dice:'M6 3h12q3 0 3 3v12q0 3-3 3H6q-3 0-3-3V6q0-3 3-3ZM8 8h.2m3.8 4h.2m3.8 4h.2',
 grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',sliders:'M3 7h5m4 0h9M3 17h9m4 0h5M8 5h4v4H8ZM12 15h4v4h-4Z',
 back:'M21 12H3m6-6-6 6 6 6',measure:'M2 6h20v12H2ZM6 6v5m4-5v3m4-3v5m4-5v3',close:'M6 6l12 12M6 18 18 6',fill:'M3 13 12 4l9 9-9 9ZM6 2l6 6M4 13h16'
}
const shapes={
 'rounded-rect':['Rounded','M6 4h12q4 0 4 4v8q0 4-4 4H6q-4 0-4-4V8q0-4 4-4Z'],
 rect:['Rectangle','M2 4H22V20H2Z'],circle:['Circle','M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0Z'],
 ellipse:['Ellipse','M22 12a10 7 0 1 1-20 0 10 7 0 1 1 20 0Z'],hexagon:['Hexagon','M2 12l5-9h10l5 9-5 9H7Z'],
 octagon:['Octagon','M8 2h8l6 6v8l-6 6H8l-6-6V8Z'],diamond:['Diamond','M12 2 22 12 12 22 2 12Z'],arch:['Arch','M4 21V10a8 8 0 1 1 16 0v11Z']
}
const materials=[['Birch','#e2b77e'],['Walnut','#945b3c'],['Black acrylic','#34373e'],['White acrylic','#f4f4f2'],['Brass','#c8a85c'],['Kraft','#b08761']]
const inks={Red:'#ff0000',Blue:'#0000ff',Black:'#000000'}
const defaults={shape:'rounded-rect',width:180,height:120,cornerRadius:12,borderWidth:6,scale:1,webWidth:2,rotation:0,seed:42,pattern:'kumiko',material:0,custom:'#6f9d86',laserStroke:'#ff0000',format:'stroke',lock:false}
const ranges=[['cornerRadius','Corner radius',0,80,.5,'mm'],['borderWidth','Frame rim',2,24,.5,'mm'],['scale','Pattern scale',.5,2.4,.05,'×'],['webWidth','Bridge width',.8,8,.1,'mm'],['rotation','Rotation',0,180,1,'°']]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),rounded=n=>+n.toFixed(2)
const key='tilecraft.studio.3'
function read(k){try{return JSON.parse(localStorage.getItem(key+k))}catch{return null}}
function save(k,v){try{localStorage.setItem(key+k,JSON.stringify(v))}catch{}}
const saved=read('design'),valid=saved&&patterns.some(([id])=>id===saved.pattern)&&Object.hasOwn(shapes,saved.shape)&&
 [['width','',60,400],['height','',60,400],['seed','',1,999],['material','',0,6],...ranges].every(([id,_,a,b])=>Number.isFinite(saved[id])&&saved[id]>=a&&saved[id]<=b)&&
 Number.isInteger(saved.material)&&/^#[0-9a-f]{6}$/i.test(saved.custom)&&Object.values(inks).includes(saved.laserStroke)&&['stroke','mask'].includes(saved.format)
let state=valid?{...saved}:{...defaults},view='material',category='All',favesOnly=false,mobilePane='library'
const fav=read('stars'),stars=new Set(Array.isArray(fav)?fav:[])
let undo=[],redo=[],gesture=null,model=null,serial=0,queued=null,running=false,delay,toastId
let zoom=1,panX=0,panY=0
const press=(el,v)=>el.setAttribute('aria-pressed',String(!!v))
const icon=d=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(icons[d]||d)+'"/></svg>'
function btn(el,markup,name){el.innerHTML=markup;el.title=name;el.setAttribute('aria-label',name)}
for(const el of all('[data-i]')){
 el.insertAdjacentHTML('afterbegin',icon(el.dataset.i))
 if(el.title&&!el.textContent.trim())el.setAttribute('aria-label',el.title)
}
function toast(msg){
 clearTimeout(toastId);$('toast').textContent=msg;$('toast').hidden=false
 toastId=setTimeout(()=>$('toast').hidden=true,2700)
}
function theme(light){
 document.documentElement.classList.toggle('light',light)
 btn($('theme'),icon(light?'moon':'sun'),light?'Dark theme':'Light theme')
 save('light',light)
}
theme(!!read('light'))
$('theme').onclick=()=>theme(!document.documentElement.classList.contains('light'))
$('info').onclick=()=>$('help').showModal()
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
function pane(p){
 mobilePane=p;document.body.dataset.pane=p
 all('[data-pane]').filter(b=>b.tagName==='BUTTON').forEach(b=>press(b,b.dataset.pane===p))
}
all('nav button').forEach(b=>b.onclick=()=>pane(b.dataset.pane))
pane('library')
const seeded=['voronoi','bamboo','canopy','truchet']
const cardMap=new Map()
for(const [id,name,group] of patterns){
 const card=document.createElement('div'),choose=document.createElement('button'),like=document.createElement('button')
 card.className='card'
 choose.innerHTML='<span class="thumb"><svg aria-hidden="true" viewBox="0 0 84 56" preserveAspectRatio="xMidYMid slice"><use width="84" height="56" href="./tilecraft/patterns.svg#'+id+'"/></svg></span>'+name
 choose.onclick=()=>change({pattern:id})
 choose.title=id==='kumiko'?'Kumiko Asanoha':name
 like.className='fav'
 like.onclick=()=>{if(stars.has(id))stars.delete(id);else stars.add(id);save('stars',[...stars]);filter()}
 card.append(choose,like);$('cards').append(card);cardMap.set(id,{choose,like,card,name,group})
}
for(const c of ['All','Geometric','Botanical','Heritage','Motifs']){
 const button=document.createElement('button');button.textContent=c
 button.onclick=()=>{category=c;filter()};$('categories').append(button)
}
function filter(){
 let count=0
 const q=$('search').value.trim().toLowerCase()
 for(const [id,{card,like,name,group}] of cardMap){
  card.hidden=(category!=='All'&&group!==category)||!([name,group,id,like.dataset.alias||''].join(' ').toLowerCase().includes(q))||(favesOnly&&!stars.has(id))
  if(!card.hidden)count++
  btn(like,icon('heart'),(stars.has(id)?'Unfavourite ':'Favourite ')+name)
  press(like,stars.has(id))
 }
 press($('faveOnly'),favesOnly);$('count').textContent=count;$('empty').hidden=!!count
 for(const b of $('categories').children)press(b,b.textContent===category)
}
$('faveOnly').onclick=()=>{favesOnly=!favesOnly;filter()}
$('clearSearch').onclick=()=>{category='All';favesOnly=false;$('search').value='';filter()}
$('search').oninput=filter
filter()
function reveal(){
 const {card}=cardMap.get(state.pattern)
 if(card.hidden)$('clearSearch').click()
 const box=card.getBoundingClientRect(),list=$('collection'),rect=list.getBoundingClientRect()
 if(box.top<rect.top||box.bottom>rect.bottom)list.scrollTop+=box.top-rect.top-4
}
$('shuffle').onclick=()=>{
 const options=[...cardMap].filter(([id,item])=>!item.card.hidden&&id!==state.pattern)
 const [id]=(options.length?options:patterns)[Math.floor(Math.random()*(options.length||patterns.length))]
 change({pattern:id,seed:1+Math.floor(Math.random()*999),rotation:15*Math.floor(Math.random()*12),scale:rounded(.8+Math.floor(Math.random()*12)*.05)})
 reveal()
}
for(const [id,[name,d]] of Object.entries(shapes)){
 const b=document.createElement('button')
 btn(b,icon(d),name);b.dataset.shape=id
 b.onclick=()=>change(id==='circle'?{shape:id,height:state.width}:{shape:id})
 $('shapes').append(b)
}
for(const [i,[name,col]] of materials.entries()){
 const b=document.createElement('button');btn(b,'',name)
 b.style.background=i<2?'repeating-linear-gradient(175deg,#0001 0px,transparent 2px,#fff2 4px,transparent 5px),'+col:i===4?'linear-gradient(120deg,#876534,#f5db94,#b59246)':col
 b.onclick=()=>{view='material';change({material:i},false)}
 $('swatches').append(b)
}
$('swatches').insertAdjacentHTML('beforeend','<label class="colour" title="Custom colour">'+icon('plus')+'<input type="color" id="custom" aria-label="Custom material colour"></label>')
function commit(old){
 if(!old||JSON.stringify(old)===JSON.stringify(state))return
 undo.push(old);if(undo.length>80)undo.shift()
 redo=[];historyState()
}
function historyState(){
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length;save('design',state)
}
function change(patch,build=true){
 const old=state;state={...state,...patch}
 if(!gesture)commit(old)
 sync()
 if(build)schedule()
 else if(model)paint()
}
function restore(from,to){
 if(!from.length)return
 to.push(state);state=from.pop();gesture=null;sync();historyState();schedule();reveal()
}
$('undo').onclick=()=>restore(undo,redo)
$('redo').onclick=()=>restore(redo,undo)
$('reset').onclick=()=>{fit();view='material';change({...defaults});reveal()}
$('custom').oninput=e=>{gesture??=state;view='material';change({material:6,custom:e.target.value},false)}
$('custom').onchange=endInput
function endInput(){commit(gesture);gesture=null}
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT'||document.querySelector('dialog[open]'))return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
 if(e.key==='0'&&!e.ctrlKey&&!e.metaKey)fit()
})
$('lock').onclick=()=>change({lock:!state.lock},false)
$('reroll').onclick=()=>change({seed:(state.seed+Math.floor(Math.random()*998))%999+1})
for(const [i,[id,label,min,max,step,unit]] of ranges.entries()){
 const el=document.createElement('div');el.className='control';el.id='section-'+id
 el.innerHTML='<div class="row"><label for="'+id+'">'+label+'</label><span class="field"><input aria-label="'+label+' value" id="'+id+'-n" type="number" step="'+step+'" min="'+min+'" max="'+max+'">'+unit+'</span></div><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'">'
 $(i<2?'tileControls':'patternControls').append(el)
 $(id).oninput=e=>{gesture??=state;change({[id]:+e.target.value})}
 $(id).onchange=endInput
}
for(const input of all('.field input')){
 input.onkeydown=e=>{if(e.key==='Enter')input.blur();if(e.key==='Escape'){sync();input.blur()}}
 input.onchange=()=>{
  const id=input.id.split('-')[0]
  if(!input.value||!Number.isFinite(+input.value)){sync();return}
  const step=+input.step||1
  let n=rounded(clamp(Math.round(+input.value/step)*step,+input.min,+input.max))
  const patch={[id]:n}
  if(['width','height'].includes(id)){
   if(state.shape==='circle')patch.height=patch.width=n
   else if(state.lock){
    const other=id==='width'?'height':'width',ratio=state[other]/state[id]
    n=clamp(n,60/ratio,400/ratio)
    patch[id]=+n.toFixed(1);patch[other]=+(n*ratio).toFixed(1)
   }
   patch.cornerRadius=Math.min(state.cornerRadius,Math.floor(Math.min(patch.width||state.width,patch.height||state.height))/2)
   fit()
  }
  change(patch)
 }
}
function colour(){return materials[state.material]?.[1]||state.custom}
function sync(){
 for(const [id,item] of cardMap)press(item.choose,id===state.pattern)
 for(const b of $('shapes').children)press(b,state.shape===b.dataset.shape)
 $('shapeName').textContent=shapes[state.shape][0]
 $('section-cornerRadius').hidden=state.shape!=='rounded-rect'
 $('seedWrap').hidden=!seeded.includes(state.pattern)
 const circle=state.shape==='circle',locked=circle||state.lock
 btn($('lock'),icon(locked?'lock':'unlock'),locked?'Unlock aspect ratio':'Lock aspect ratio')
 $('lock').disabled=circle;press($('lock'),locked)
 for(const id of ['width','height','seed','custom'])$(id).value=state[id]
 for(const [id] of ranges){
  const r=$(id),n=$(id+'-n')
  if(id==='cornerRadius')n.max=r.max=Math.min(80,Math.floor(Math.min(state.width,state.height))/2)
  n.value=r.value=state[id];r.style.setProperty('--fill',100*(r.value-r.min)/(r.max-r.min)+'%')
 }
 for(const b of all('[data-view]'))press(b,b.dataset.view===view)
 $('materialName').textContent=materials[state.material]?.[0]||'Custom'
 for(const [i,b] of [...$('swatches').children].entries()){
  if(i<6)press(b,state.material===i)
  else{b.classList.toggle('active',state.material===6);b.style.backgroundColor=state.custom;b.style.backgroundImage=state.material===6?'none':''}
 }
 $('copy').title='Copy SVG · '+(state.format==='stroke'?'cut lines':'solid fill')
}
const worker=new Worker('./tilecraft/geometry.js')
function send(){
 if(!queued||running)return
 running=true;worker.postMessage(queued);queued=null
}
function progress(text,disabled=true){
 $('status').textContent=text;$('status').classList.toggle('pending',disabled)
 for(const id of ['copy','download','copyOut','export'])$(id).disabled=disabled
}
function schedule(){
 clearTimeout(delay);queued={id:++serial,state}
 progress('Updating…');$('message').hidden=true
 delay=setTimeout(send,40)
}
function failed(message){
 model=null;$('drawing').replaceChildren();$('piece').hidden=true
 $('message').hidden=false;$('message').textContent=message
 $('holes').textContent=$('openArea').textContent=$('length').textContent=$('dimensions').textContent=''
 progress('Preview unavailable')
}
const path=p=>'M'+p.map(x=>x.join(' ')).join('L')+'Z'
worker.onerror=()=>failed('Could not load the pattern tools. Refresh to try again.')
worker.onmessage=({data})=>{
 running=false
 if(data.id!==serial){send();return}
 if(data.error){failed('Could not build this pattern. Try a different scale or bridge width.');return}
 const {width:w,height:h}=state,{holes,outer,length,open}=data.model
 const cuts=holes.map(p=>path(p.slice().reverse())),edge=path(outer)
 model={w,h,edge,cuts,d:cuts.join('')+edge}
 $('piece').hidden=false
 $('dimensions').innerHTML=icon('measure')+w+' × '+h+' mm'
 $('across').textContent=w+' mm';$('down').textContent=h+' mm'
 $('holes').innerHTML=icon('grid')+holes.length.toLocaleString('en-NZ')+' cutouts'
 $('openArea').textContent=(open*100).toFixed(1)+'% open'
 $('length').innerHTML=icon('path')+(length/1000).toFixed(2)+' m cut length'
 if(!holes.length){
  $('message').hidden=false;$('message').textContent='No openings fit. Increase pattern scale or reduce the bridge width or rim.'
  progress('No openings')
 }else progress('Ready',false)
 paint();position()
}
const grainCache=new Map()
function wood(kind){
 if(grainCache.has(kind))return grainCache.get(kind)
 const canvas=document.createElement('canvas'),w=canvas.width=1024,h=canvas.height=768,ctx=canvas.getContext('2d')
 const image=ctx.createImageData(w,h),base=kind?[145,87,56]:[228,185,132]
 let n=97
 const noise=()=>{n=(1664525*n+1013904223)>>>0;return n/4294967296-.5}
 const bands=Array.from({length:1200},()=>noise()*10)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const v=y+7*Math.sin(.008*x+.013*y)+6*Math.cos(x*.003-y*.021)+.014*x
  const swirls=Math.sin(.23*v+.12*Math.sin(.02*x))+Math.sin(v*.062)
  const g=bands[Math.round(v)+80]+noise()*9+swirls*2.4+Math.sin(1.3*v)*1.6+10-12*y/h-5*x/w
  const p=(y*w+x)*4
  for(let k=0;k<3;k++)image.data[p+k]=base[k]+g
  image.data[p+3]=255
 }
 ctx.putImageData(image,0,0)
 const url=canvas.toDataURL('image/jpeg',.9)
 grainCache.set(kind,url);return url
}
function paint(){
 if(!model)return
 const {w,h,d}=model,el=$('drawing'),mat=state.material,fill=colour()
 el.setAttribute('viewBox','0 0 '+w+' '+h)
 el.setAttribute('aria-label',cardMap.get(state.pattern).name+' tile, '+w+' by '+h+' millimetres')
 el.classList.toggle('material',view==='material')
 if(view==='laser'){
  const line=state.laserStroke==='#000000'&&!document.documentElement.classList.contains('light')?'#ddd':state.laserStroke==='#0000ff'?'#4b8cff':state.laserStroke==='#ff0000'?'#fc6255':state.laserStroke
  el.innerHTML='<path fill="none" stroke="'+line+'" stroke-linejoin="round" stroke-width=".25" d="'+d+'"/>'
  return
 }
 const finish=mat<2?'<pattern id="grain" patternUnits="userSpaceOnUse" width="'+w+'" height="'+h+'"><image href="'+wood(mat)+'" width="'+w+'" height="'+h+'" preserveAspectRatio="none"/></pattern>':
 '<linearGradient id="grain" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+fill+'"/><stop offset=".4" stop-color="'+(mat===4?'#f8dc98':fill)+'"/><stop offset=".66" stop-color="'+(mat===4?'#b38c4f':fill)+'"/><stop offset="1" stop-color="'+fill+'"/></linearGradient>'
 const wall=['#815233','#57301e','#13151a','#b7b4ac','#846132','#765638','#33363b'][mat]
 const t=Math.min(w,h)*.009
 el.innerHTML='<defs>'+finish+'<path id="panel" fill-rule="evenodd" d="'+d+'"/></defs>'+
 [1,.7,.4,.18].map(level=>'<use href="#panel" fill="'+wall+'" transform="translate(0 '+t*level+')"/>').join('')+
 '<use href="#panel" fill="url(#grain)" stroke="#ffffff" stroke-opacity=".27" stroke-width="'+Math.min(w,h)*.0011+'" stroke-linejoin="round"/>'
}
function position(){
 if(!model)return
 const {w,h}=model,box=$('plane'),W=box.clientWidth,H=box.clientHeight
 if(!W||!H)return
 const pad=W<480?62:110
 const ratio=Math.min((W-pad)/w,(H-(W<480?46:78))/h)*zoom
 const width=ratio*w,height=ratio*h
 panX=clamp(panX,-width*.5-W*.34,width*.5+W*.34);panY=clamp(panY,-height*.5-H*.34,height*.5+H*.34)
 Object.assign($('piece').style,{width:width+'px',height:height+'px',transform:'translate('+(panX-(W<480?8:12))+'px,'+(panY+9)+'px)'})
 $('down').style.width=height+'px';$('percent').textContent=Math.round(zoom*100)+'%'
 $('minus').disabled=zoom<=.4;$('plus').disabled=zoom>=5
}
function fit(){zoom=1;panX=panY=0;position()}
function magnify(factor,x=0,y=0){
 const old=zoom;zoom=clamp(zoom*factor,.4,5)
 panX=x-(x-panX)*zoom/old;panY=y-(y-panY)*zoom/old;position()
}
$('fit').onclick=$('percent').onclick=fit
$('plus').onclick=()=>magnify(1.25);$('minus').onclick=()=>magnify(.8)
$('plane').addEventListener('wheel',e=>{
 e.preventDefault()
 const r=$('plane').getBoundingClientRect()
 magnify(Math.exp(-clamp(e.deltaY,-200,200)*.0018),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)
},{passive:false})
const points=new Map()
const distance=()=>{const [a,b]=points.values();return Math.hypot(a.x-b.x,a.y-b.y)}
$('plane').onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId);points.set(e.pointerId,{x:e.clientX,y:e.clientY})}
$('plane').onpointermove=e=>{
 const p=points.get(e.pointerId);if(!p)return
 const old=points.size===2?distance():0,x=e.clientX,y=e.clientY
 points.set(e.pointerId,{x,y})
 if(old>0)magnify(distance()/old)
 else{panX+=x-p.x;panY+=y-p.y;position()}
}
$('plane').onlostpointercapture=e=>points.delete(e.pointerId)
new ResizeObserver(position).observe($('plane'))
for(const b of all('[data-view]'))b.onclick=()=>{view=b.dataset.view;sync();paint()}
$('theme').addEventListener('click',paint)
// The downloaded file contains only finished, closed paths. Cut the inside first.
function svg(){
 const {w,h,d,edge,cuts}=model
 const title='TileCraft · '+cardMap.get(state.pattern).name
 const start='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'mm" height="'+h+'mm" viewBox="0 0 '+w+' '+h+'">\n<title>'+title+'</title>\n'
 const body=state.format==='stroke'?[...cuts,edge].map(p=>'<path d="'+p+'" stroke="'+state.laserStroke+'" stroke-width="0.25" stroke-linejoin="round" fill="none"/>').join('\n'):'<path d="'+d+'" fill="'+colour()+'" fill-rule="evenodd"/>'
 return start+body+'\n</svg>'
}
function exportInfo(){
 const lines=state.format==='stroke'
 all('[data-format]').forEach(b=>press(b,b.dataset.format===state.format))
 $('inks').hidden=!lines
 for(const b of $('inks').children)press(b,b.dataset.ink===state.laserStroke)
 $('fileTitle').textContent=cardMap.get(state.pattern).name
 $('details').textContent=$('dimensions').textContent+' · '+$('holes').textContent
 $('mini').innerHTML='<svg viewBox="0 0 '+model.w+' '+model.h+'"><path fill-rule="evenodd" d="'+model.d+'" '+(lines?'stroke="'+(state.laserStroke==='#000000'?'#eee':state.laserStroke)+'" stroke-width="'+Math.max(model.w,model.h)/140+'" fill="none"':'fill="'+colour()+'"')+'/></svg>'
 $('fileNote').textContent=lines?'Closed outlines with a 0.25 mm stroke. Inside cuts come first. Check the size and cut settings in your cutter software.':'One filled shape with transparent openings in your chosen material colour. Preview shading and grain are excluded.'
}
for(const [name,ink] of Object.entries(inks)){
 const b=document.createElement('button');b.innerHTML='<i style="background:'+ink+'"></i>'+name;b.dataset.ink=ink
 b.onclick=()=>{change({laserStroke:ink},false);exportInfo()};$('inks').append(b)
}
for(const b of all('[data-format]'))b.onclick=()=>{change({format:b.dataset.format},false);exportInfo()}
$('export').onclick=()=>{exportInfo();$('output').showModal()}
$('download').onclick=()=>{
 const url=URL.createObjectURL(new Blob([svg()],{type:'image/svg+xml;charset=utf-8'}))
 const a=document.createElement('a')
 a.download=['tilecraft',state.pattern,state.shape,model.w+'x'+model.h+'mm',state.format==='stroke'?'cutlines':'solid'].join('-')+'.svg'
 a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
 $('output').close();toast('SVG download started')
}
$('copy').onclick=$('copyOut').onclick=async()=>{
 const text=svg()
 try{
  if(navigator.clipboard)await navigator.clipboard.writeText(text)
  else{
   const input=document.createElement('textarea');input.value=text
   ($('output').open?$('output'):document.body).append(input);input.select()
   const ok=document.execCommand('copy');input.remove();if(!ok)throw Error()
  }
  if($('output').open)$('output').close();toast('SVG copied')
 }catch{if($('output').open)$('output').close();toast('Clipboard unavailable. Use Export SVG to save a file.')}
}
sync();schedule();reveal()
