(function(){
  'use strict';
  if(document.getElementById('ip-chat')) return;
  const root=document.createElement('div');
  root.id='ip-chat';
  root.innerHTML=`
    <button type="button" class="ip-launch" aria-label="Open Irfan's portfolio assistant" aria-expanded="false" aria-controls="ip-panel">
      <span class="ip-icon" aria-hidden="true">✦</span><span>Ask Irfan</span>
    </button>
    <div class="ip-panel" id="ip-panel" role="dialog" aria-labelledby="ip-title" hidden>
      <div class="ip-head">
        <div class="ip-avatar"><img src="/images/irfan.webp" alt="" width="42" height="42"></div>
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
  let history=[], busy=false, generation=0, controller=null, closeTimer=null;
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
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){panel.hidden=true;return;}
      panel.classList.add('ip-closing');
      closeTimer=setTimeout(()=>{panel.hidden=true;panel.classList.remove('ip-closing');},180);
    }
  }
  function reset(){
    generation++;controller?.abort();controller=null;history=[];busy=false;send.disabled=false;input.disabled=false;
    log.replaceChildren();prompts.hidden=false;
    message("Hey there! 👋 I'm Irfan's digital sidekick. Here to help you explore his skills, projects and experience — minus the boring résumé talk. What would you like to know?",'bot');
  }
  reset();
  launcher.addEventListener('click',()=>setOpen(launcher.getAttribute('aria-expanded')!=='true'));
  root.querySelector('.ip-close').addEventListener('click',()=>setOpen(false));
  root.querySelector('.ip-reset').addEventListener('click',()=>{reset();input.focus();});
  root.addEventListener('keydown',e=>{if(e.key==='Escape'&&launcher.getAttribute('aria-expanded')==='true'){e.preventDefault();setOpen(false);}});
  async function ask(text){
    text=text.trim();if(!text||text.length>500||busy)return;
    let current=++generation;busy=true;send.disabled=true;input.value='';prompts.hidden=true;
    message(text,'user');const pending=message('Digging into the portfolio…','bot',null,'typing');pending.setAttribute('aria-label','Preparing answer');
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
      pending.remove();message("Oops, I hit a little tech hiccup! 😅 You can still explore Irfan's projects, grab his résumé or contact him directly.",'bot',[
        {label:'View projects',href:'/projects'},{label:'Download résumé',href:'/resume.pdf'},{label:'Contact Irfan',href:'/#contact'}]);
    }finally{
      clearTimeout(timeout);
      if(current===generation){busy=false;send.disabled=false;controller=null;scroll();}
    }
  }
  form.addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
  prompts.addEventListener('click',e=>{const button=e.target.closest('button');if(button)ask(button.textContent);});
})();
