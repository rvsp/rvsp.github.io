(function(){
  var root=document.documentElement;
  var saved=localStorage.getItem('theme');
  if(saved)root.setAttribute('data-theme',saved);
  var tb=document.getElementById('theme');
  function icon(){tb.textContent=root.getAttribute('data-theme')==='light'?'🌙':'☀️'}
  icon();
  tb.onclick=function(){var n=root.getAttribute('data-theme')==='light'?'dark':'light';root.setAttribute('data-theme',n);localStorage.setItem('theme',n);icon()};
  var links=document.getElementById('links');
  document.getElementById('burger').onclick=function(){links.classList.toggle('open')};
  links.addEventListener('click',function(){links.classList.remove('open')});

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});

  document.querySelectorAll('[data-count]').forEach(function(el){
    var end=+el.dataset.count,suf=el.dataset.suffix||'',o=new IntersectionObserver(function(es){
      if(!es[0].isIntersecting)return;o.disconnect();
      var t0=performance.now();(function step(t){var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step)})(t0);
    });o.observe(el);
  });

  var words=['Training & Development Leader','OKR & Process Excellence','POSH Trainer','Mentor of 200+ Mentors','Developer & Speaker'];
  var el=document.getElementById('typed'),w=0,c=0,del=false;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=words[0];return}
  (function tick(){
    var word=words[w];c+=del?-1:1;el.textContent=word.slice(0,c);
    var d=del?35:70;
    if(!del&&c===word.length){del=true;d=1600}
    else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}
    setTimeout(tick,d);
  })();
})();
