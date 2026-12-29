const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
const source=fs.readFileSync(require('node:path').resolve(__dirname,'../portfolio-chat.js'),'utf8');
function node(){
  const attrs=new Map(),events={},classes=new Set();
  return {attrs,events,children:[],style:{transform:'',removeProperty(k){this[k]='';}},
    classList:{add:x=>classes.add(x),remove:x=>classes.delete(x),toggle:(x,v)=>v?classes.add(x):classes.delete(x),contains:x=>classes.has(x)},
    setAttribute:(k,v)=>attrs.set(k,v),getAttribute:k=>attrs.get(k),addEventListener:(k,v)=>events[k]=v,
    appendChild(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){},matches:()=>false,scrollHeight:0,hidden:false};
}
function setup(w,h,reduced=false){
  const root=node(),launcher=node(),panel=node(),log=node(),prompts=node(),form=node(),input=node(),send=node(),title=node(),close=node(),reset=node(),image=node();
  image.complete=true;image.naturalWidth=236;panel.hidden=true;launcher.setAttribute('aria-expanded','false');
  const size={left:w-76,top:h-150,width:64,height:64};root.getBoundingClientRect=()=>size;
  launcher.offsetWidth=64;launcher.offsetHeight=64;launcher.querySelector=()=>image;
  function offset(){const m=launcher.style.transform.match(/translate3d\((-?[\d.]+)px,(-?[\d.]+)px,0\)/);return m?{x:Number(m[1]),y:Number(m[2])}:{x:0,y:0};}
  launcher.getBoundingClientRect=()=>({...size,left:size.left+offset().x,top:size.top+offset().y});
  let capture=null;launcher.setPointerCapture=id=>capture=id;launcher.hasPointerCapture=id=>capture===id;launcher.releasePointerCapture=()=>capture=null;
  const animations=[];launcher.animate=(frames,options)=>{const a={frames,options,cancelled:false,cancel(){this.cancelled=true}};animations.push(a);return a};
  const nodes={'.ip-launch':launcher,'.ip-panel':panel,'.ip-log':log,'.ip-prompts':prompts,'.ip-form':form,input,'.ip-send':send,'#ip-title':title,'.ip-close':close,'.ip-reset':reset};root.querySelector=s=>nodes[s];
  let first=true,now=0,id=0;const timers=new Map(),rafs=new Map(),documentEvents={},windowEvents={};
  const doc={hidden:false,documentElement:{clientWidth:w},body:{appendChild(){}},getElementById:()=>null,createElement:()=>{if(first){first=false;return root}return node()},addEventListener:(k,v)=>documentEvents[k]=v};
  function timeout(cb,delay){timers.set(++id,{cb,at:now+delay});return id;}
  function clear(i){timers.delete(i);}
  const win={innerWidth:w,innerHeight:h,matchMedia:()=>({matches:reduced,addEventListener(){}}),requestAnimationFrame:cb=>{rafs.set(++id,cb);return id},cancelAnimationFrame:i=>rafs.delete(i),setTimeout:timeout,clearTimeout:clear,addEventListener:(k,v)=>windowEvents[k]=v};
  vm.runInNewContext(source,{document:doc,window:win,clearTimeout:clear,setTimeout:timeout});
  function advance(ms){const end=now+ms;while(true){const next=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>end)break;now=next[1].at;timers.delete(next[0]);next[1].cb();}now=end;}
  function frame(t){const pending=[...rafs];rafs.clear();pending.forEach(([,cb])=>cb(t));}
  function pointer(kind,x,y,t){launcher.events[kind]({button:0,isPrimary:true,pointerId:1,clientX:x,clientY:y,timeStamp:t});}
  function click(){launcher.events.click({detail:1});}
  return {root,launcher,panel,animations,size,offset,advance,frame,pointer,click,doc,documentEvents,windowEvents,rafs,close};
}
for(const [w,h] of [[1280,800],[390,844]]){
  const s=setup(w,h);s.advance(300);assert.equal(s.animations.length,1);
  const a=s.animations[0];assert.equal(a.frames.length,7);assert.equal(a.options.duration,3300);
  for(const f of a.frames){const m=f.transform.match(/translate3d\((-?[\d.]+)px,(-?[\d.]+)px,0\)/);assert(m);const x=s.size.left+Number(m[1]),y=s.size.top+Number(m[2]);assert(x>=0&&y>=0&&x+s.size.width<=w&&y+s.size.height<=h);}
  a.onfinish();s.advance(9999);assert.equal(s.animations.length,1);s.advance(1);assert.equal(s.animations.length,2);
  s.click();assert(s.animations[1].cancelled);assert(!s.panel.hidden);s.advance(30000);assert.equal(s.animations.length,2);
  s.close.events.click();s.advance(180+10000);assert.equal(s.animations.length,3);
  console.log('Viewport, 10-second repeat, tap, pause and resume:',w,h);
}
const s=setup(390,844);s.advance(300);
s.pointer('pointerdown',340,710,0);assert(s.animations[0].cancelled);
s.pointer('pointermove',220,620,50);s.pointer('pointermove',150,560,90);
const before=s.offset();s.pointer('pointerup',100,520,110);s.click();assert(s.panel.hidden);
assert(s.root.classList.contains('ip-thrown'));s.frame(126);assert(s.offset().x<before.x);
for(let t=142;t<2300;t+=16){s.frame(t);const p=s.offset();assert(p.x+s.size.left>=8&&p.x+s.size.left+64<=382&&p.y+s.size.top>=8&&p.y+s.size.top+64<=836);}
assert(!s.root.classList.contains('ip-thrown'));assert.equal(s.rafs.size,0);
const moved=s.offset();s.pointer('pointerdown',s.size.left+moved.x+32,s.size.top+moved.y+32,2500);s.pointer('pointerup',s.size.left+moved.x+32,s.size.top+moved.y+32,2550);s.click();assert(!s.panel.hidden);assert.equal(s.offset().x,0);
console.log('Drag, flick, bounds, settling, accidental-click prevention and tap passed');
const r=setup(390,844,true);r.advance(50000);assert.equal(r.animations.length,0);
r.pointer('pointerdown',340,710,0);r.pointer('pointermove',150,560,50);r.pointer('pointerup',100,520,75);r.click();assert(r.panel.hidden);assert(!r.root.classList.contains('ip-thrown'));assert.equal(r.rafs.size,0);
console.log('Reduced motion retains manual drag without throw or automatic flight');
const hidden=setup(390,844);hidden.advance(300);hidden.doc.hidden=true;hidden.documentEvents.visibilitychange();assert(hidden.animations[0].cancelled);hidden.advance(30000);assert.equal(hidden.animations.length,1);hidden.doc.hidden=false;hidden.documentEvents.visibilitychange();hidden.advance(10000);assert.equal(hidden.animations.length,2);
console.log('Hidden tab pauses flights, visible tab resumes');
