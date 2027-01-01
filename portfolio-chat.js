(function(){
  'use strict';
  if(document.getElementById('ip-chat')) return;
  const root=document.createElement('div');
  root.id='ip-chat';
  root.innerHTML=`
    <button type="button" class="ip-launch" aria-label="Open CJ7, Irfan's portfolio assistant" aria-expanded="false" aria-controls="ip-panel">
      <img class="ip-cj7-avatar" src="/images/cj7-avatar.webp" alt="" width="56" height="56" decoding="async">
    </button>
    <div class="ip-panel" id="ip-panel" role="dialog" aria-labelledby="ip-title" hidden>
      <div class="ip-head">
        <div class="ip-avatar"><img src="/images/cj7-avatar.webp" alt="" width="42" height="42"></div>
        <div class="ip-title"><strong id="ip-title" tabindex="-1">Ask Irfan</strong><small>Your friendly portfolio sidekick</small></div>
        <button type="button" class="ip-reset" title="Clear conversation" aria-label="Clear conversation">↻</button>
        <button type="button" class="ip-close" aria-label="Close assistant">×</button>
      </div>
      <div class="ip-log" role="log" aria-live="polite" aria-relevant="additions text"></div>
      <div class="ip-prompts" aria-label="Suggested questions">
        <button type="button">What’s Irfan good at?</button><button type="button">Show me his best work</button>
        <button type="button">Download résumé</button><button type="button">Open to GCC jobs?</button>
      </div>
      <form class="ip-form">
        <label class="ip-sr" for="ip-message">Ask about Irfan</label>
        <input id="ip-message" name="message" autocomplete="off" maxlength="500" placeholder="Go on, ask me anything about Irfan…" required>
        <button type="submit" aria-label="Send message" class="ip-send"><span aria-hidden="true">➜</span></button>
      </form>
      <p class="ip-note">AI may be inaccurate. Messages may be processed by Gemini; avoid private information.</p>
    </div>`;
  document.body.appendChild(root);
  const launcher=root.querySelector('.ip-launch'), panel=root.querySelector('.ip-panel'), log=root.querySelector('.ip-log'),
    prompts=root.querySelector('.ip-prompts'), form=root.querySelector('.ip-form'), input=root.querySelector('input'), send=root.querySelector('.ip-send');
  const ROAST_UNTIL = Date.parse('2027-01-01T23:00:00+05:30');
  const roastActive=()=>Date.now()<ROAST_UNTIL;
  let lastRoast=roastActive();
  function updatePersona(){
    const active=roastActive();
    root.querySelector('.ip-title small').textContent=active?'Temporary roast mode · 18+ language':'Your friendly portfolio sidekick';
    root.querySelector('.ip-note').textContent=active?'Comedy mode until 11 PM IST. Contains strong language. No professional answers.':'AI may be inaccurate. Messages may be processed by Gemini; avoid private information.';
    input.placeholder=active?'Entha myre, para…':'Go on, ask me anything about Irfan…';
    return active;
  }
  let history=[], busy=false, generation=0, controller=null, closeTimer=null;
  let flight=null, flightTimer=null, momentum=null, gesture=null, suppressClick=false;
  let positioned=false, offset={x:0,y:0}, avatarReady=false;
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(n,min,max)=>Math.max(min,Math.min(Math.max(min,max),n));
  const transform=(x,y,angle=0,scale=1)=>'translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg) scale('+scale+')';
  function bounds(){
    const dock=root.getBoundingClientRect(), width=launcher.offsetWidth, height=launcher.offsetHeight;
    return {dock,width,height,minX:8-dock.left,maxX:document.documentElement.clientWidth-width-8-dock.left,minY:8-dock.top,maxY:window.innerHeight-height-8-dock.top};
  }
  function place(x,y){
    const b=bounds();
    offset={x:clamp(x,b.minX,b.maxX),y:clamp(y,b.minY,b.maxY)};
    positioned=true;
    root.classList.add('ip-positioned');
    launcher.style.transform=transform(offset.x,offset.y);
  }
  function dock(){
    positioned=false;offset={x:0,y:0};
    launcher.style.removeProperty('transform');root.classList.remove('ip-positioned');
  }
  function stopFlight(){
    if(flight){const active=flight;flight=null;active.cancel();}
    root.classList.remove('ip-flying');
  }
  function stopMomentum(){
    if(momentum!==null){window.cancelAnimationFrame(momentum);momentum=null;}
    root.classList.remove('ip-thrown');
  }
  function clearFlightTimer(){if(flightTimer!==null){window.clearTimeout(flightTimer);flightTimer=null;}}
  function scheduleFlight(delay=10000){
    clearFlightTimer();
    if(!avatarReady||reducedMotion.matches||document.hidden||!panel.hidden||gesture)return;
    flightTimer=window.setTimeout(()=>{flightTimer=null;startFlight();scheduleFlight();},delay);
  }
  function startFlight(){
    if(flight||momentum!==null||gesture||reducedMotion.matches||document.hidden||
       typeof launcher.animate!=='function'||!panel.hidden||launcher.matches(':focus-visible')||
       window.innerWidth<250||window.innerHeight<340)return;
    const b=bounds(), w=document.documentElement.clientWidth, h=window.innerHeight;
    if(!b.width||!b.height)return;
    const pos=(x,y,angle,scale=1)=>transform(clamp(x-b.dock.left,b.minX,b.maxX),clamp(y-b.dock.top,b.minY,b.maxY),angle,scale);
    const rest=transform(0,0), from=positioned?transform(offset.x,offset.y):rest;
    const high=Math.max(80,Math.min(132,h*.16));
    root.classList.add('ip-flying');
    const frames=[
      {transform:from,offset:0,easing:'cubic-bezier(.4,0,.6,1)'},
      {transform:pos(w-b.width-22,h*.57,10,.95),offset:.16,easing:'ease-in-out'},
      {transform:pos(w*.68,high,-28,1),offset:.34,easing:'ease-in-out'},
      {transform:pos(w*.20,high+22,-55,.98),offset:.53,easing:'ease-in-out'},
      {transform:pos(w*.12,h*.53,-10,.94),offset:.71,easing:'ease-in-out'},
      {transform:pos(w*.56,h*.63,35,1),offset:.85,easing:'cubic-bezier(.22,.75,.38,1)'},
      {transform:rest,offset:1}
    ];
    try{
      flight=launcher.animate(frames,{duration:3300,fill:'none'});
      const active=flight;
      active.onfinish=()=>{if(flight===active){flight=null;dock();root.classList.remove('ip-flying');}};
    }catch(_){root.classList.remove('ip-flying');}
  }
  function ready(){avatarReady=true;scheduleFlight(300);}
  const avatar=launcher.querySelector('.ip-cj7-avatar');
  if(avatar.complete&&avatar.naturalWidth)ready();
  else avatar.addEventListener('load',ready,{once:true});
  function throwAvatar(vx,vy){
    const speed=Math.hypot(vx,vy);
    if(reducedMotion.matches||speed<.12)return;
    const factor=Math.min(1,2.2/speed);vx*=factor;vy*=factor;
    let previous=null, elapsed=0;
    root.classList.add('ip-thrown');
    function frame(now){
      const dt=previous===null?16:Math.min(32,Math.max(1,now-previous));previous=now;elapsed+=dt;
      const b=bounds();let x=offset.x+vx*dt,y=offset.y+vy*dt;
      if(x<b.minX||x>b.maxX){x=clamp(x,b.minX,b.maxX);vx*=-.72;}
      if(y<b.minY||y>b.maxY){y=clamp(y,b.minY,b.maxY);vy*=-.72;}
      place(x,y);
      const friction=Math.pow(.96,dt/16);vx*=friction;vy*=friction;
      if(Math.hypot(vx,vy)<.045||elapsed>=2000){stopMomentum();return;}
      momentum=window.requestAnimationFrame(frame);
    }
    momentum=window.requestAnimationFrame(frame);
  }
  launcher.addEventListener('pointerdown',e=>{
    if(e.button!==0||e.isPrimary===false||gesture||!panel.hidden)return;
    suppressClick=false;clearFlightTimer();
    const rect=launcher.getBoundingClientRect(), b=bounds();
    stopFlight();stopMomentum();
    const origin={x:rect.left+rect.width/2-b.width/2-b.dock.left,y:rect.top+rect.height/2-b.height/2-b.dock.top};
    place(origin.x,origin.y);
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,origin:{...offset},moved:false,samples:[{x:e.clientX,y:e.clientY,t:e.timeStamp}]};
    root.classList.add('ip-grabbed');
    launcher.setPointerCapture(e.pointerId);
  });
  launcher.addEventListener('pointermove',e=>{
    if(!gesture||gesture.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(!gesture.moved&&Math.hypot(dx,dy)<7)return;
    gesture.moved=true;place(gesture.origin.x+dx,gesture.origin.y+dy);
    gesture.samples.push({x:e.clientX,y:e.clientY,t:e.timeStamp});
    gesture.samples=gesture.samples.filter(p=>e.timeStamp-p.t<=100);
  });
  function release(e,cancelled=false){
    if(!gesture||gesture.id!==e.pointerId)return;
    const g=gesture;gesture=null;root.classList.remove('ip-grabbed');
    if(launcher.hasPointerCapture(e.pointerId))launcher.releasePointerCapture(e.pointerId);
    suppressClick=g.moved||cancelled;
    if(g.moved&&!cancelled){
      place(g.origin.x+e.clientX-g.x,g.origin.y+e.clientY-g.y);
      const first=g.samples.find(p=>e.timeStamp-p.t<=100);
      if(first){const dt=Math.max(16,e.timeStamp-first.t);throwAvatar((e.clientX-first.x)/dt,(e.clientY-first.y)/dt);}
    }
    scheduleFlight();
  }
  launcher.addEventListener('pointerup',e=>release(e));
  launcher.addEventListener('pointercancel',e=>release(e,true));
  launcher.addEventListener('lostpointercapture',e=>release(e,true));
  function resetMotion(){
    if(gesture){const id=gesture.id;gesture=null;suppressClick=true;root.classList.remove('ip-grabbed');if(launcher.hasPointerCapture(id))launcher.releasePointerCapture(id);}
    clearFlightTimer();stopFlight();stopMomentum();dock();
  }
  window.addEventListener('resize',()=>{resetMotion();scheduleFlight();},{passive:true});
  document.addEventListener('visibilitychange',()=>{resetMotion();if(!document.hidden)scheduleFlight();});
  reducedMotion.addEventListener?.('change',()=>{resetMotion();scheduleFlight();});
  launcher.addEventListener('focus',()=>{if(!gesture&&launcher.matches(':focus-visible')){stopFlight();stopMomentum();dock();}});
  function scroll(){log.scrollTop=log.scrollHeight;}
  function message(text, kind, links, mode){
    const bubble=document.createElement('div');bubble.className='ip-bubble ip-'+kind;
    const p=document.createElement('p');p.textContent=text;bubble.appendChild(p);
    if(mode==='typing'){
      bubble.classList.add('ip-thinking');
      const dots=document.createElement('span');dots.className='ip-typing-dots';dots.setAttribute('aria-hidden','true');
      for(let i=0;i<3;i++){dots.appendChild(document.createElement('i'));}
      bubble.appendChild(dots);
    }
    if(mode==='faq'){const label=document.createElement('small');label.className='ip-mode';label.textContent='Portfolio FAQ · AI unavailable';bubble.appendChild(label);}
    if(Array.isArray(links)){
      const row=document.createElement('div');row.className='ip-links';
      links.forEach(link=>{
        if(!link || typeof link.href!=='string'||typeof link.label!=='string')return;
        if(!(/^\/(?!\/)[a-zA-Z0-9.#/_-]*$/.test(link.href)||link.href==='https://www.linkedin.com/in/muhammed-irfan-t-b0ba302bb/'))return;
        const a=document.createElement('a');a.href=link.href;a.textContent=link.label+' ↗';
        if(link.href==='/resume.pdf')a.download='Muhammed_Irfan_T_Resume.pdf';
        if(link.href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}
        row.appendChild(a);
      });
      if(row.children.length)bubble.appendChild(row);
    }
    log.appendChild(bubble);scroll();return bubble;
  }
  function setOpen(open){
    resetMotion();
    clearTimeout(closeTimer);closeTimer=null;
    launcher.setAttribute('aria-expanded',String(open));
    root.classList.toggle('ip-is-open',open);
    if(open){
      panel.classList.remove('ip-closing');
      panel.hidden=false;panel.inert=false;
      root.querySelector('#ip-title').focus({preventScroll:true});
      scroll();
    }else{
      panel.inert=true;launcher.focus({preventScroll:true});
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){panel.hidden=true;scheduleFlight();return;}
      panel.classList.add('ip-closing');
      closeTimer=setTimeout(()=>{panel.hidden=true;panel.classList.remove('ip-closing');scheduleFlight();},180);
    }
  }
  function reset(){
    generation++;controller?.abort();controller=null;history=[];busy=false;send.disabled=false;input.disabled=false;
    log.replaceChildren();lastRoast=updatePersona();prompts.hidden=lastRoast;
    if(lastRoast){
      message("Entha myre! 😈 Innu CJ7 full kalippil aanu. Career chodyam venda. 11 PM vare comedy roast mode!",'bot');
      return;
    }
    message("Hey there! 👋 I’m CJ7, Irfan’s AI assistant. I know his skills, projects and experience — and I promise I’m less boring than a résumé! Ask me anything about Irfan.",'bot');
  }
  reset();
  // Reset old roast history on expiry, including an already-open chat.
  setInterval(()=>{if(roastActive()!==lastRoast)reset();},1000);
  launcher.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){suppressClick=false;return;}suppressClick=false;setOpen(launcher.getAttribute('aria-expanded')!=='true');});
  root.querySelector('.ip-close').addEventListener('click',()=>setOpen(false));
  root.querySelector('.ip-reset').addEventListener('click',()=>{reset();input.focus();});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&launcher.getAttribute('aria-expanded')==='true'){e.preventDefault();setOpen(false);}});
  async function ask(text){
    if(roastActive()!==lastRoast)reset();
    text=text.trim();if(!text||text.length>500||busy)return;
    let current=++generation;busy=true;send.disabled=true;input.value='';prompts.hidden=true;
    message(text,'user');const pending=message(roastActive()?'Enthuva ithu…':'Digging into the portfolio…','bot',null,'typing');pending.setAttribute('aria-label','Preparing answer');
    controller=new AbortController();const activeController=controller;const timeout=setTimeout(()=>activeController.abort(),14500);
    try{
      const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text,history:history.slice(-6)}),signal:activeController.signal});
      if(!response.ok)throw new Error('Request failed');const data=await response.json();
      if(typeof data.answer!=='string')throw new Error('Invalid answer');
      if(current!==generation)return;
      pending.remove(); message(data.answer,'bot',data.links,data.mode);
      history.push({role:'user',text},{role:'assistant',text:data.answer});history=history.slice(-6);
    }catch(_){
      if(current!==generation)return;
      pending.remove();if(roastActive()){message('Koppu! Bot-inu network poyi myre. Pinne vaa!','bot');return;}message("Oops, I hit a little tech hiccup! 😅 You can still explore Irfan's projects, grab his résumé or contact him directly.",'bot',[
        {label:'View projects',href:'/projects'},{label:'Download résumé',href:'/resume.pdf'},{label:'Contact Irfan',href:'/#contact'}]);
    }finally{
      clearTimeout(timeout);
      if(current===generation){busy=false;send.disabled=false;controller=null;scroll();}
    }
  }
  form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
  prompts.addEventListener('click',e=>{const button=e.target.closest('button');if(button)ask(button.textContent);});
})();
