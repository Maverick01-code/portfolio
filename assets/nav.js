/* Navigation v3 (all pages): rolling labels, active slider with scroll-spy, scroll ring. */
(function(){
  var nav=document.getElementById('nav'),links0=document.getElementById('links');
  if(!nav||!links0)return;

  /* replace the links node to drop older hover handlers, then own the slider */
  var links=links0.cloneNode(true);links0.parentNode.replaceChild(links,links0);
  var ind=links.querySelector('.ind'),A=[].slice.call(links.querySelectorAll('a'));
  A.forEach(function(a){
    if(a.querySelector('.rl'))return;
    var t=a.textContent;a.textContent='';
    var r=document.createElement('span');r.className='rl';
    r.innerHTML='<span>'+t+'</span><span aria-hidden="true">'+t+'</span>';
    a.appendChild(r);
  });

  var here=location.pathname.split('/').pop()||'index.html',inProjects=location.pathname.indexOf('/projects/')>-1,active=null;
  var place=function(a){
    if(!a){ind.style.opacity=0;links.classList.remove('has-on');A.forEach(function(x){x.classList.remove('hl')});return}
    ind.style.opacity=1;ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';
    A.forEach(function(x){x.classList.toggle('hl',x===a)});
  };
  var first=true;
  var setActive=function(a){if(!first&&a!==active)document.dispatchEvent(new CustomEvent('sfx',{detail:'tick'}));first=false;active=a;A.forEach(function(x){x.classList.toggle('on',x===a)});if(!hovering)place(active)};
  var hovering=false,hoverEl=null;
  A.forEach(function(a){
    var h=function(){hovering=true;hoverEl=a;place(a)};
    a.addEventListener('mouseenter',h);a.addEventListener('focus',h);
  });
  var leave=function(){hovering=false;place(active)};
  links.addEventListener('mouseleave',leave);links.addEventListener('focusout',leave);

  if(here==='about.html')setActive(A.filter(function(a){return /about\.html$/.test(a.getAttribute('href')||'')})[0]||null);
  else if(inProjects)setActive(A.filter(function(a){return /#work$/.test(a.getAttribute('href')||'')})[0]||null);
  else{
    var map={};A.forEach(function(a){var m=(a.getAttribute('href')||'').match(/^#(.+)$/);if(m)map[m[1]]=a});
    var secs=Object.keys(map).map(function(i){return document.getElementById(i)}).filter(Boolean);
    var spy=function(){
      var y=window.scrollY+window.innerHeight*0.32,cur=null;
      secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
      var a=cur&&map[cur]?map[cur]:null;if(a!==active)setActive(a);
    };
    spy();window.addEventListener('scroll',spy,{passive:true});
  }
  var re=function(){place(hovering?hoverEl:active)};window.addEventListener('resize',re);
  if(window.ResizeObserver){var pill=nav.querySelector('.pill');if(pill)new ResizeObserver(re).observe(pill)}
  window.addEventListener('load',function(){place(active)});
  setTimeout(function(){place(active)},300);

  /* scroll-progress ring on the SK mark */
  var mark=nav.querySelector('.logo b');
  if(mark){
    var ring=function(){var h=document.documentElement.scrollHeight-window.innerHeight;mark.style.setProperty('--p',h>0?Math.min(1,window.scrollY/h).toFixed(4):0)};
    ring();window.addEventListener('scroll',ring,{passive:true});
  }
})();
