/* Shared behaviour for case-study pages: theme, menu, clock, nav indicator, reveal, progress, clips */
(function(){
  'use strict';
  var reduce=matchMedia('(prefers-color-scheme: no-preference)')&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var root=document.documentElement;

  /* theme */
  var tbtn=document.getElementById('theme'),mq=matchMedia('(prefers-color-scheme: dark)');
  function paint(){var d=root.dataset.theme==='dark';if(tbtn)tbtn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
  paint();
  if(tbtn)tbtn.addEventListener('click',function(){
    var t=root.dataset.theme==='dark'?'light':'dark';
    root.classList.add('theming');root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}
    paint();setTimeout(function(){root.classList.remove('theming')},500);
  });
  if(mq.addEventListener)mq.addEventListener('change',function(e){var st;try{st=localStorage.getItem('theme')}catch(x){}if(!st){root.dataset.theme=e.matches?'dark':'light';paint()}});

  /* clock */
  var clk=document.getElementById('clk');
  if(clk){var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
    var tick=function(){clk.textContent=f.format(new Date())};tick();setInterval(tick,1000)}

  /* mobile menu */
  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  if(burger&&menu){
    var set=function(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
    burger.addEventListener('click',function(){set(!menu.classList.contains('open'))});
    $('a',menu).forEach(function(a){a.addEventListener('click',function(){set(false)})});
  }

  /* nav hover indicator */
  var links=document.getElementById('links'),ind=document.getElementById('ind');
  if(links&&ind){
    var A=$('a',links);
    var mv=function(a){
      if(!a){ind.style.opacity=0;A.forEach(function(x){x.classList.remove('hl')});return}
      var lr=links.getBoundingClientRect(),r=a.getBoundingClientRect();
      ind.style.opacity=1;ind.style.width=r.width+'px';ind.style.transform='translateX('+(r.left-lr.left)+'px)';
      A.forEach(function(x){x.classList.toggle('hl',x===a)});
    };
    A.forEach(function(a){a.addEventListener('mouseenter',function(){mv(a)});a.addEventListener('focus',function(){mv(a)})});
    links.addEventListener('mouseleave',function(){mv(null)});links.addEventListener('focusout',function(){mv(null)});
  }

  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  $('[data-stagger]').forEach(function(g){Array.prototype.slice.call(g.children).forEach(function(c,i){c.classList.add('rv');c.style.setProperty('--d',(i*.09)+'s')})});
  $('.rv').forEach(function(el){io.observe(el)});
  if(reduce)$('.rv').forEach(function(el){el.classList.add('in')});

  /* progress bar */
  var bar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(bar)bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')';
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* clips: play only while visible; reduced motion gets controls instead of autoplay */
  $('video[data-clip]').forEach(function(v){
    var st=v.parentNode.querySelector('.vtoggle');
    if(reduce){v.pause();v.removeAttribute('autoplay');v.setAttribute('controls','');if(st)st.hidden=true;return}
    var vio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.25});
    vio.observe(v);
    if(st)st.addEventListener('click',function(){
      if(v.paused){v.play();st.textContent='❚❚';st.setAttribute('aria-label','Pause clip')}
      else{v.pause();st.textContent='▶';st.setAttribute('aria-label','Play clip')}
    });
  });
})();
