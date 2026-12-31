// TileCraft Studio. Work in millimetres until polygon operations, which use microns.
'use strict';
const C = typeof require==='function' ? require('./clipper.js') : (importScripts('./clipper.js'), self.ClipperLib)
C.Error=message=>{throw Error(message)}
const {PI,sin,cos,hypot,min,max,ceil,abs,sqrt,round}=Math, tau=2*PI
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const arc=(x,y,rx,ry,a,b,n)=>seq(n+1,i=>[x+rx*cos(a+(b-a)*i/n),y+ry*sin(a+(b-a)*i/n)])
const oval=(x,y,r,h=r)=>arc(x,y,r,h,0,tau,max(24,4*ceil(PI*sqrt(max(r,h)/.04)/4))).slice(0,-1)
const radial=(n,r,a=0)=>seq(n,i=>[r*cos(a+tau*i/n),r*sin(a+tau*i/n)])
const move=(p,x=0,y=0,a=0,s=1,t=s)=>p.map(([u,v])=>[x+u*s*cos(a)-v*t*sin(a),y+u*s*sin(a)+v*t*cos(a)])
const sector=(r,R,a,b)=>[...arc(0,0,R,R,a,b,ceil((b-a)*sqrt(R/.1))),...(r?arc(0,0,r,r,b,a,ceil((b-a)*sqrt(r/.1))):[[0,0]])]
const box=(w,h,r=0)=>{
 r=min(w/2,h/2,r)
 if(!r)return [[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]
 return seq(4,i=>arc([1,-1,-1,1][i]*(w/2-r),[1,1,-1,-1][i]*(h/2-r),r,r,i*PI/2,(i+1)*PI/2,ceil(PI*sqrt(r/.04)/4))).flat()
}
const petal=(w,h,bend=0)=>seq(32,i=>{
 const a=i*PI/16,y=(1-cos(a))/2
 return [w*.5*sin(a)*(.4+1.15*y)+bend*sin(y*PI),h*y]
})
function frame({shape,width:w,height:h,cornerRadius:r}){
 const x=w/2,y=h/2
 switch(shape){
  case 'circle':case 'ellipse':return oval(x,y,x,y)
  case 'arch':{
   const k=min(x,h*.68)
   return [[0,h],...arc(x,k,x,k,PI,tau,2*ceil(PI*sqrt(x/.095)/2)),[w,h]]
  }
  case 'diamond':return [[x,0],[w,y],[x,h],[0,y]]
  case 'hexagon':return [[0,y],[x/2,0],[1.5*x,0],[w,y],[1.5*x,h],[x/2,h]]
  case 'octagon':{
   const d=min(w,h)/(sqrt(2)+2)
   return [[d,0],[w-d,0],[w,d],[w,h-d],[w-d,h],[d,h],[0,h-d],[0,d]]
  }
  default:return move(box(w,h,shape==='rect'?0:r),x,y)
 }
}
const toInt=p=>p.map(([x,y])=>({X:round(x*1000),Y:round(y*1000)}))
const fromInt=p=>p.map(({X,Y})=>[X/1000,Y/1000])
const area=C.Clipper.Area
function inset(p,d){
 if(area(p)<0)p.reverse()
 const offset=new C.ClipperOffset(3,25),out=[]
 offset.AddPath(p,C.JoinType.jtMiter,C.EndType.etClosedPolygon)
 offset.Execute(out,-round(d*1000))
 return out.filter(a=>area(a)>0)
}
    // Deterministic seeded PRNG (Mulberry32)
    function mulberry32(seed) {
      let a = seed >>> 0;
      return function() {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
// Real Voronoi cells, clipped by the perpendicular bisectors of nearby sites.
function voronoi(x,y,step,rng,emit){
 const sites=new Map()
 function site(i,j){
  const k=i+','+j
  if(!sites.has(k))sites.set(k,[(i+rng()*.68-.34)*step,(j+rng()*.68-.34)*step])
  return sites.get(k)
 }
 for(let i=-ceil(x/step)-1;i<=ceil(x/step)+1;i++)for(let j=-ceil(y/step)-1;j<=ceil(y/step)+1;j++){
  const [u,v]=site(i,j)
  let poly=move(box(step*3,step*3),u,v)
  for(let k=i-2;k<=i+2;k++)for(let l=j-2;l<=j+2;l++){
   if(i===k&&j===l)continue
   const [a,b]=site(k,l),dist=([X,Y])=>(X-(a+u)/2)*(a-u)+(Y-(b+v)/2)*(b-v)
   const next=[]
   poly.forEach((p,m)=>{
    const q=poly[(m+1)%poly.length],d=dist(p),e=dist(q)
    if(d<=0)next.push(p)
    if((d>0)!==(e>0))next.push([p[0]+(q[0]-p[0])*d/(d-e),p[1]+(q[1]-p[1])*d/(d-e)])
   })
   poly=next
  }
  emit(poly)
 }
}
function geometry(state){
 const {width:w,height:h,pattern:id,rotation,borderWidth,webWidth:bridge,seed}=state
 const theta=rotation*PI/180,c=cos(theta),s=sin(theta),rng=mulberry32(seed)
 const outer=toInt(frame(state)),inner=inset(outer,borderWidth)
 const X=(abs(c)*w+abs(s)*h)/2,Y=(abs(s)*w+abs(c)*h)/2
 const scale=state.scale,paths=[],cache=new Map()
 // Inset the individual cells before clipping them to the inset frame.
 function emit(poly,x=0,y=0,angle=0,k=1,unique=false){
  let parts=cache.get(poly)
  if(!parts){
   parts=inset(toInt(poly),bridge/(2*k)).map(fromInt)
   if(!unique)cache.set(poly,parts)
  }
  for(const p of parts){
   const u=w/2+c*x-s*y,v=h/2+s*x+c*y,a=cos(theta+angle)*k,b=sin(theta+angle)*k
   let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
   const loop=p.map(([i,j])=>{
    const px=u+i*a-j*b,py=v+i*b+j*a
    left=min(left,px);right=max(right,px);top=min(top,py);bottom=max(bottom,py)
    return {X:round(px*1000),Y:round(py*1000)}
   })
   if(right>borderWidth&&left<w-borderWidth&&bottom>borderWidth&&top<h-borderWidth)paths.push(loop)
  }
 }
 function tile(dx,dy,cells,offset=0,turn=null){
  dx*=scale;dy*=scale
  const nx=ceil(X/dx)+1,ny=ceil(Y/dy)+1
  for(let row=-ny;row<=ny;row++)for(let col=-nx;col<=nx;col++){
   const angle=turn?turn(col,row):0
   for(const cell of cells)emit(cell,(col+(row&1)*offset)*dx,row*dy,angle,scale)
  }
 }
 const unique=p=>emit(p,0,0,0,1,true)
 const rings=(n,fn)=>seq(n,i=>move(fn(i),0,0,tau*i/n))
 switch(id){
  case 'kumiko':case 'truss':{
   const a=id==='kumiko'?37:22,b=a*sqrt(3)/2
   const up=[[0,0],[a,0],[a/2,b]],down=[[a/2,b],[a,0],[a*1.5,b]]
   const split=p=>id==='truss'?[p]:p.map((v,i)=>[v,p[(i+1)%3],[p[0][0]+a/2,p===up?b/3:b*2/3]])
   tile(a,b,[...split(up),...split(down)],.5)
   break
  }
  case 'hexa':case 'honeycomb_bee':{
   const R=id==='hexa'?16:20,hex=radial(6,R,-PI/2)
   if(id==='hexa')tile(sqrt(3)*R,1.5*R,rings(3,()=>[[0,0],hex[0],hex[1],hex[2]]),.5)
   else{
    const bee=[oval(0,-8,3.7),oval(0,-1.8,4.3,2.5),oval(0,3.3,4.0,2.6),oval(0,8.5,3.45,2.6)]
    for(const d of [-1,1])bee.push(move(oval(0,0,4.15,6.9),d*8.8,-4.6,d*.65),move(oval(0,0,3.3,4.7),d*8.4,4.6,-d*.46))
    const dx=sqrt(3)*R*scale,dy=1.5*R*scale
    for(let j=-ceil(Y/dy)-1;j<=ceil(Y/dy)+1;j++)for(let i=-ceil(X/dx)-1;i<=ceil(X/dx)+1;i++)
     for(const p of (i-(j&1)+3)%3===0?bee:[hex])emit(p,(i+(j&1)/2)*dx,j*dy,0,scale)
   }
   break
  }
  case 'bubble':tile(17,17*sqrt(3)/2,[oval(0,0,8.5)],.5);break
  case 'brickwork':tile(34,13,[box(34,13,2.6)],.5);break
  case 'plusgrid':{
   let p=[]
   for(let i=0;i<4;i++)p.push(...move([[-4,-11],[4,-11],[4,-4]],0,0,i*PI/2))
   tile(22,22,[p]);break
  }
  case 'herringbone':{
   const d=10
   tile(4*d,2*d,[[[-20,-10],[0,0],[0,10],[-20,0]],[[0,0],[20,-10],[20,0],[0,10]]].flatMap(p=>[p,move(p,0,10)]));break
  }
  case 'voronoi':voronoi(X,Y,21*scale,rng,unique);break
  case 'truchet':{
   const a=22
   const band=sector(5,17,0,PI/2)
   tile(a,a,[move(band,-a/2,-a/2),move(band,a/2,a/2,PI)],0,()=>rng()<.5?0:PI/2);break
  }
  case 'wave':{
   const pitch=11*scale,count=ceil(2*(X+5)/1.35),line=seq(count+1,i=>{
    const x=(i/count*2-1)*(X+5);return [x,5*scale*sin(x*PI/(27*scale))]
   })
   const wave=[...line,...line.map(([x,y])=>[x,y+pitch]).reverse()]
   for(let j=-ceil(Y/pitch)-1;j<=ceil(Y/pitch);j++)emit(wave,0,pitch*j)
   break
  }
  case 'sunburst':case 'ripples':{
   const radius=hypot(w,h)/2
   if(id==='sunburst'){
    const num=max(10,round(32/scale))
    for(const p of rings(num,()=>sector(min(13*scale,radius*.35),radius+1,0,tau/num)))unique(p)
   }else{
    const step=10*scale
    unique(oval(0,0,step*.7))
    for(let r=step;r<radius;r+=step){
     const n=max(3,ceil(r/step*.9)),angle=r/step*.42
     for(const p of rings(n,()=>sector(r,r+step,angle,angle+tau/n)))unique(p)
    }
   }
   break
  }
  case 'scales':case 'artdeco':{
   const r=id==='scales'?14:24
   // The two lower arcs match the next staggered row exactly.
   const arch=arc(0,0,r,r,PI,tau,36)
   const lower=[...arc(r,r,r,r,-PI/2,-PI,18),...arc(-r,r,r,r,0,-PI/2,18)]
   if(id==='scales')tile(2*r,r,[[...arch,...lower]],.5)
   else{
    const rays=seq(9,i=>sector(4,r,PI+i*PI/9,PI+(i+1)*PI/9))
    tile(2*r,r,[...rays,[[r,0],...lower,[-r,0]]],.5)
   }
   break
  }
  case 'quatrefoil':{
   const p=[]
   for(let i=0;i<4;i++)p.push(...move(arc(0,-6,6,6,PI,tau,18),0,0,i*PI/2))
   tile(24,24,[p]);break
  }
  case 'lotus':case 'compass':case 'victorian':{
   const count=id==='lotus'?10:8
   const parts=rings(count,i=>id==='compass'?[[0,0],[-5,-7],[0,i%2?-13:-19],[5,-7]]:move(petal(id==='lotus'?7:9,id==='lotus'?15:14,id==='lotus'?0:3),0,4))
   parts.push(oval(0,0,4))
   if(id==='victorian')for(const d of [-1,1])for(const e of [-1,1])parts.push(move(petal(5,10),d*11,e*11,-d*e*PI/4,1,e))
   tile(38,38,parts,id==='lotus' ? .5 : 0);break
  }
  case 'paw':{
   const pad=seq(48,i=>{
    const t=tau*i/48
    return [10.7*cos(t)*(1+.23*sin(t)),5+7*sin(t)-2.8*max(0,sin(t))**8]
   })
   const parts=[pad]
   for(const d of [-1,1])parts.push(move(oval(0,0,3.65,5),d*4.1,-9,d*.18),move(oval(0,0,3.35,4.5),d*11,-3,d*.40))
   tile(36,34,parts,.5,(i,j)=>((i+j)&1) ? .19 : -.19);break
  }
  case 'coffee':{
   const line=seq(22,i=>[2.2*sin(i*tau/21),i*28/21-14])
   const half=[...arc(0,0,10,14,-PI/2,PI/2,24),...line.reverse()]
   tile(30,30,[half,move(half,0,0,PI)],.5,(i,j)=>((i+j)&1) ? .58 : -.58);break
  }
  case 'origami':{
   const wing=[[0,-14],[14,12],[0,6]]
   tile(32,30,[wing,move(wing,0,0,0,-1,1)],.5,(i,j)=>((i+j)&1)?PI:0);break
  }
  case 'butterfly':{
   const parts=[oval(0,0,2.2,10)]
   for(const d of [-1,1]){
    parts.push(move(petal(13,20,2*d),2*d,0,-2.26*d))
    parts.push(move(petal(11,15),2*d,0,-.75*d))
   }
   tile(40,34,parts,.5);break
  }
  case 'ginkgo':tile(42,31,[move(box(4.5,10),0,9)].concat(seq(7,i=>move(sector(2,22,PI+.48+i*.31,PI+.48+(i+1)*.31),0,6))),.5);break
  case 'palm':case 'fern':case 'canopy':case 'monstera':{
   const parts=[]
   const n=id==='fern'?7:id==='palm'?6:5
   for(let j=0;j<n;j++){
    const u=(j+.5)/n,y=48*u-24,L=(id==='fern'?15:20)*(sin(u*PI)**.62*.66+.34),dy=48/n
    for(const d of [-1,1]){
     const profile=seq(17,i=>{
      const t=i/16
      return [d*(.15+t*L),y-(id==='fern'?11:6)*t+(id==='palm'?3:-1)*sin(PI*t)]
     })
     const depth=t=>dy*.47*(id==='monstera'?(.98-.8*max(0,2*t-1)**3):(sin(PI*t)**.68))
     const leaf=[...profile.map(([x,y],i)=>[x,y-depth(i/16)]),...profile.map(([x,y],i)=>[x,y+depth(i/16)]).reverse()]
     parts.push(move(leaf,0,4))
    }
   }
   if(id==='canopy')tile(51,51,[move(petal(14,45,4),-2,-22,-.15),move(petal(12,31,-4),-5,-15,.32),move(petal(10,25),12,-18,-.2)],.5,()=>rng()*tau)
   else tile(id==='fern'?34:42,56,parts,.5,(i,j)=>id==='monstera'&&((i+j)&1)?PI:0)
   break
  }
  case 'bamboo':{
   const dx=14*scale,dy=45*scale,stick=box(14*scale,45*scale,4*scale)
   for(let col=-ceil(X/dx);col<=ceil(X/dx);col++){
    const dy0=dy*rng()
    for(let j=-ceil(Y/dy)-1;j<=ceil(Y/dy);j++)emit(stick,col*dx,j*dy+dy0)
   }
   break
  }
  case 'gothic':{
   const window=[...seq(18,i=>[-7*cos(i/17*PI/2),-14*sin(i/17*PI/2)]),...seq(18,i=>[7*sin(i/17*PI/2),-14*cos(i/17*PI/2)]),[7,12],[-7,12]]
   window.forEach(p=>p[1]-=5*(1-abs(p[0])/7))
   tile(32,42,[move(window,0,5),move(window,16,5),oval(8,-13,5.7),move(box(4,10,1),8,11)],.5);break
  }
  case 'neolithic':{
   const zig=[[-16,-14],[0,-4],[16,-14],[16,-6],[0,4],[-16,-6]]
   tile(32,36,[zig,move(zig,0,8),move(radial(4,7),16,8)]);break
  }
  case 'mosaic':{
   const star=seq(16,i=>{const t=i*PI/8,r=i%2?8:14;return [r*cos(t),r*sin(t)]})
   tile(28,28,[star,move(radial(4,7),14,14)]);break
  }
  default:throw Error('Choose a pattern from the library.')
 }
 const clip=new C.Clipper(C.Clipper.ioStrictlySimple)
 clip.AddPaths(paths,C.PolyType.ptSubject,true)
 clip.AddPaths(inner,C.PolyType.ptClip,true)
 const result=[]
 if(paths.length&&inner.length)clip.Execute(C.ClipType.ctIntersection,result,C.PolyFillType.pftNonZero,C.PolyFillType.pftNonZero)
 // Drop narrow scraps where a motif just grazes the rim. Area in µm², perimeter in µm.
 const holes=result.map(p=>C.Clipper.CleanPolygon(p,2)).filter(p=>{
  const a=area(p)
  return a>600000 && 2*a>C.JS.PerimeterOfPath(p,true,1)*350
 })
 const outerArea=abs(area(outer)),open=holes.reduce((sum,p)=>sum+area(p),0)
 const length=[...holes,outer].reduce((sum,p)=>sum+C.JS.PerimeterOfPath(p,true,1000),0)
 return {outer:fromInt(outer),holes:holes.map(fromInt),open:open/outerArea,length}
}
if(typeof module!=='undefined')module.exports=geometry
else self.onmessage=({data})=>{
 const {id,state}=data
 try{postMessage({id,model:geometry(state)})}
 catch(e){postMessage({id,error:e.message})}
}
