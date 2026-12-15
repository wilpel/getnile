<script>
(function(){
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const $=id=>document.getElementById(id);
  function pieces(s){const out=[];const ws=s.split(' ');ws.forEach((w,i)=>{const sp=i<ws.length-1?' ':'';if(w.length>7){out.push(w.slice(0,4));out.push(w.slice(4)+sp);}else out.push(w+sp);});return out;}
  const STEP=50;
  async function stream(el,text,log){
    const toks=pieces(text);
    el.innerHTML=toks.map(x=>'<span class="tk">'+x+'</span>').join('');
    const spans=el.querySelectorAll('.tk'); const t0=performance.now();
    for(let i=0;i<spans.length;i++){const d=t0+i*STEP-performance.now();if(d>0)await wait(d);spans[i].classList.add('on');if(log)log.push(performance.now());}
    return toks.length;
  }
  function showAll(el,text){el.innerHTML=pieces(text).map(x=>'<span class="tk on">'+x+'</span>').join('');}
  function whenVisible(el,fn){let started=false;const io=new IntersectionObserver(es=>{const v=es[0].isIntersecting;fn.vis=v;if(v&&!started){started=true;fn();}},{threshold:.35});io.observe(el);}

  /* ---------- hero chat ---------- */
  const REASON='You asked what your name is. I saved it in my memories, so let me look it up.';
  const REPLY='Your saved name is William. I keep it in memory on your phone, so I can use it whenever you ask.';
  const H={emp:$('emp'),pad:$('hpad'),ub:$('hub'),ue:$('hue'),th:$('hth'),rs:$('hrs'),done:$('hdone'),ar:$('har'),ai:$('hai'),ch:$('herochat')};
  window.__nileLog=[];
  function hFinal(){H.ch.classList.remove('fade');H.emp.classList.add('off');H.pad.style.opacity=1;H.ub.classList.add('on');H.ue.classList.add('on');H.th.classList.add('hide');H.done.classList.add('on');showAll(H.ar,REPLY);H.ai.classList.add('on');}
  function hReset(){H.ch.classList.remove('fade');H.emp.classList.remove('off');H.pad.style.opacity=0;[H.ub,H.ue,H.ai].forEach(e=>e.classList.remove('on'));H.th.classList.add('hide');H.th.classList.remove('coll');H.rs.innerHTML='';H.rs.style.maxHeight='';H.done.classList.remove('on');H.ar.innerHTML='';}
  async function hRun(){
    hReset(); await wait(1400);
    H.emp.classList.add('off'); H.pad.style.opacity=1;
    H.ub.classList.add('on'); await wait(250); H.ue.classList.add('on'); await wait(650);
    H.th.classList.remove('hide'); await wait(600);
    await stream(H.rs,REASON); await wait(500);
    H.th.classList.add('coll'); await wait(420);
    H.th.classList.add('hide'); H.done.classList.add('on'); await wait(250);
    window.__nileLog=[];
    await stream(H.ar,REPLY,window.__nileLog);
    await wait(250); H.ai.classList.add('on');
    await wait(3800);
    H.ch.classList.add('fade'); await wait(600);
  }
  if(reduce){hFinal();}
  else{const f=async function(){while(true){if(!f.vis){await wait(300);continue;}await hRun();}};whenVisible($('heroapp'),f);}

  /* ---------- slides ---------- */
  const SREASON='The user wants a slide deck on "how you work". It\'s about how Nile works, so let me plan five slides: a title, privacy, tool categories, a workflow example, and a design note.';
  const TITLES=['How I Work','On-Device & Private','Tool Categories','Workflow Example','Design Philosophy'];
  const S={ch:$('schat'),ub:$('sub'),ue:$('sue'),th:$('sth'),rs:$('srs'),sv:$('sv'),pg:$('spg'),dots:[...$('sdots').children],sls:[...document.querySelectorAll('#slw .sl')],tt:$('stt')};
  function sShow(i){S.sls.forEach((s,k)=>s.classList.toggle('on',k===i));S.dots.forEach((d,k)=>{d.classList.toggle('on',k===i);d.style.display=k<=i?'':'none';});S.pg.textContent=(i+1)+' / '+(i+1);S.tt.textContent=TITLES[i];}
  function sFinal(){S.ch.classList.remove('fade');S.sv.classList.remove('fade');S.ub.classList.add('on');S.ue.classList.add('on');S.th.classList.add('hide');S.sv.classList.add('on');sShow(4);}
  function sReset(){S.ch.classList.remove('fade');S.sv.classList.remove('fade');[S.ub,S.ue].forEach(e=>e.classList.remove('on'));S.th.classList.add('hide');S.th.classList.remove('coll');S.rs.innerHTML='';S.sv.classList.remove('on');sShow(0);}
  async function sRun(){
    sReset(); await wait(600);
    S.ub.classList.add('on'); await wait(250); S.ue.classList.add('on'); await wait(600);
    S.th.classList.remove('hide'); await wait(500);
    await stream(S.rs,SREASON); await wait(600);
    S.sv.classList.add('on'); await wait(1300);
    for(let i=1;i<5;i++){sShow(i);await wait(1500);}
    await wait(2800);
    S.sv.classList.add('fade'); S.sv.style.transition='opacity .5s'; S.sv.style.opacity=0; await wait(600); S.sv.style.opacity=''; S.sv.style.transition='';
  }
  if(reduce){sFinal();}
  else{const f=async function(){while(true){if(!f.vis){await wait(300);continue;}await sRun();}};whenVisible($('slidesapp'),f);}

  window.__nileFinal=function(){hFinal();sFinal();};
})();
</script>