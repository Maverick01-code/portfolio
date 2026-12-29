/* Navigation v2 behaviour (all pages): sticky state, scroll-spy, page highlight. */
(function(){
  var nav=document.getElementById('nav');if(!nav)return;
  var on=function(){nav.classList.toggle('stuck',window.scrollY>8)};
  on();window.addEventListener('scroll',on,{passive:true});

  var links=document.getElementById('links');if(!links)return;
  var A=[].slice.call(links.querySelectorAll('a'));
  var here=location.pathname.split('/').pop()||'index.html';
  var inProjects=location.pathname.indexOf('/projects/')>-1;

  /* About page: mark About. Case-study pages: mark Work. */
  A.forEach(function(a){
    var h=(a.getAttribute('href')||'');
    if(here==='about.html'&&/about\.html$/.test(h))a.classList.add('on');
    if(inProjects&&/#work$/.test(h))a.classList.add('on');
  });

  /* Home: scroll-spy */
  if(here==='index.html'||here===''){
    var map={};A.forEach(function(a){var m=(a.getAttribute('href')||'').match(/^#(.+)$/);if(m)map[m[1]]=a});
    var ids=Object.keys(map),secs=ids.map(function(i){return document.getElementById(i)}).filter(Boolean);
    var spy=function(){
      var y=window.scrollY+window.innerHeight*0.32,cur=null;
      secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
      A.forEach(function(a){a.classList.remove('on')});
      if(cur&&map[cur])map[cur].classList.add('on');
    };
    spy();window.addEventListener('scroll',spy,{passive:true});window.addEventListener('resize',spy);
  }
})();
