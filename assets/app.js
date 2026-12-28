document.querySelectorAll('[data-check]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var name=btn.dataset.check, right=btn.dataset.right;
    var picked=document.querySelector('input[name="'+name+'"]:checked');
    var box=document.getElementById('res-'+name);
    if(!picked){box.textContent='اختار إجابة الأول.';box.style.color='#5B6B85';return;}
    document.querySelectorAll('input[name="'+name+'"]').forEach(function(i){
      var lab=i.closest('.opt'); lab.classList.remove('right','wrong');
      if(i.value===right) lab.classList.add('right');
      if(i.checked && i.value!==right) lab.classList.add('wrong');
    });
    if(picked.value===right){box.textContent='صح. '+btn.dataset.hint;box.style.color='#1E9E63';}
    else{box.textContent='مش صح. '+btn.dataset.hint;box.style.color='#D94A4A';}
  });
});

var next=document.getElementById('nextStep');
if(next){
  var steps=document.querySelectorAll('.wb-step');
  var i=1;
  next.addEventListener('click',function(){
    if(i<steps.length){steps[i].classList.add('show');i++;
      if(i===steps.length){next.textContent='خلصت الخطوات';next.disabled=true;next.style.opacity=.5;
        document.getElementById('wbAnswer').classList.add('show');}
    }
  });
}


// reveal on scroll - must never leave content hidden (Telegram/Android webviews drop IO callbacks)
(function(){
  var SEL='section, .layer, .card, .qa, .video-block, .sf-main > *, .sf-contact, .sf-bottom';
  var els=[].slice.call(document.querySelectorAll(SEL));
  if(!els.length) return;
  function show(e){e.classList.add('reveal','in')}
  function showAll(){els.forEach(show)}
  function inView(){
    var h=window.innerHeight||document.documentElement.clientHeight||800;
    els.forEach(function(e){var r=e.getBoundingClientRect(); if(r.top<h&&r.bottom>0) show(e)});
  }
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){showAll(); return;}
  els.forEach(function(e){e.classList.add('reveal')});
  if(!('IntersectionObserver' in window)){showAll(); return;}
  var io=null;
  try{
    io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){show(en.target); io.unobserve(en.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:0.06});
    els.forEach(function(e){io.observe(e)});
  }catch(err){ showAll(); }
  inView();
  setTimeout(showAll,1200);
  window.addEventListener('load',function(){setTimeout(inView,60); setTimeout(showAll,1200)});
  document.addEventListener('visibilitychange',function(){ if(!document.hidden) showAll(); });
})();
// count-up numbers
(function(){
  var nums=document.querySelectorAll('.hero-facts b');
  if(!nums.length) return;
  nums.forEach(function(el){
    var raw=el.textContent.trim(), m=raw.match(/^(\d{1,4})(.*)$/);
    if(!m) return;
    var target=parseInt(m[1],10), suffix=m[2]||'';
    el.textContent='0'+suffix;
    var start=null;
    function step(ts){ if(!start) start=ts; var p=Math.min((ts-start)/900,1);
      el.textContent=Math.round(target*(0.2+0.8*p*(2-p)))+suffix;
      if(p<1) requestAnimationFrame(step); else el.textContent=target+suffix; }
    var io=new IntersectionObserver(function(en){ if(en[0].isIntersecting){requestAnimationFrame(step); io.disconnect();} },{threshold:.4});
    io.observe(el);
  });
})();


// exam marking
(function(){
  var qs=document.querySelectorAll('.qa[data-mcq]');
  if(!qs.length) return;
  var last=qs[qs.length-1];
  var btn=document.createElement('button');
  btn.className='btn btn-rose'; btn.type='button'; btn.textContent='صحّح الامتحان';
  btn.style.marginTop='6px';
  var out=document.createElement('div'); out.className='note'; out.style.display='none'; out.style.marginTop='14px';
  last.parentNode.insertBefore(btn,last.nextSibling);
  btn.parentNode.insertBefore(out,btn.nextSibling);
  btn.addEventListener('click',function(){
    var total=qs.length, right=0, answered=0;
    qs.forEach(function(q){var on=q.querySelector('.opt.on'); if(on){answered++; if(on.dataset.ok==='1') right++;}});
    out.style.display='block';
    out.textContent='نتيجتك: '+right+' من '+total+(answered<total?' — فيه '+ (total-answered) +' سؤال لسه':'') + (right===total?' · كل الإجابات صح':'');
  });
})();
// lesson complete
(function(){
  if(location.pathname.indexOf('lesson')===-1) return;
  var key='edukova-done:'+location.pathname;
  var wrap=document.createElement('div'); wrap.style.marginTop='18px';
  var b=document.createElement('button'); b.className='btn btn-line'; b.type='button';
  function paint(){ var on=localStorage.getItem(key)==='1'; b.textContent=on?'✓ المحاضرة متعلمة':'علّم المحاضرة كمكتملة'; }
  b.addEventListener('click',function(){ localStorage.setItem(key, localStorage.getItem(key)==='1'?'0':'1'); paint(); });
  paint(); wrap.appendChild(b);
  var host=document.querySelector('.video-cap');
  if(host) host.parentNode.appendChild(wrap);
})();
