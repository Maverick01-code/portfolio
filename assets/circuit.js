/* Skill circuit: projects on the left, skills on the right, traces between them.
   To change the data, edit P (projects and the skills each one used) and G (skill groups). */
(function(){
  var P=[
    {id:'oriel',name:'Oriel',kind:'Gaze screening aid',href:'projects/oriel.html',s:['Python','Flutter','React','TypeScript','Electron','MediaPipe','Supabase']},
    {id:'humanoid',name:'Humanoid robot',kind:'Robotics',href:'projects/humanoid.html',s:['Python','PyTorch','YOLO','MediaPipe','Whisper','Ollama','RealSense','CubeMars actuators']},
    {id:'roborush',name:'ROBORUSH',kind:'Event platform',href:'projects/roborush.html',s:['Cloudflare Workers','Hono.js','D1','R2']},
    {id:'kural',name:'Thirukkural assistant',kind:'RAG',href:'projects/thirukkural.html',s:['RAG','LLM','Tamil NLP']},
    {id:'vellum',name:'Vellum',kind:'Android app',href:'projects/vellum.html',s:['Kotlin','Jetpack Compose','Material 3']},
    {id:'twinflow',name:'TwinFlow Pro',kind:'Digital twin',href:'projects/twinflow.html',s:['Python','Streamlit','Plotly','Pandas','NumPy']},
    {id:'asuvani',name:'ĀśuVāṇī',kind:'Offline voice app',href:'projects/asuvani.html',s:['Kotlin','Android','On-device speech']},
    {id:'auren',name:'Auren',kind:'Android app',href:'projects/auren.html',s:['Android','SMS parsing','Local storage','On-device speech']}
  ];
  var G=[
    {n:'Vision and ML',s:['PyTorch','YOLO','MediaPipe','Whisper','Ollama','RAG','LLM','Tamil NLP']},
    {n:'Data and twins',s:['Streamlit','Plotly','Pandas','NumPy']},
    {n:'Robotics',s:['RealSense','CubeMars actuators']},
    {n:'Apps',s:['Flutter','React','TypeScript','Electron','Kotlin','Jetpack Compose','Material 3','Android','SMS parsing','Local storage']},
    {n:'Backend',s:['Supabase','Cloudflare Workers','Hono.js','D1','R2']},
    {n:'Language',s:['Python']}
  ];
  var root=document.getElementById('circuit');if(!root)return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var left=root.querySelector('.cl'),right=root.querySelector('.cr'),svg=root.querySelector('svg');
  var count={};P.forEach(function(p){p.s.forEach(function(k){count[k]=(count[k]||0)+1})});
  var pEl={},sEl={};
  P.forEach(function(p,i){
    var d=document.createElement('div');d.className='pitem';
    d.innerHTML='<button type="button" class="pb"><small>'+p.kind+'</small><b>'+p.name+'</b></button><a class="go" href="'+p.href+'" aria-label="Open '+p.name+' case study">→</a>';
    left.appendChild(d);pEl[p.id]=d;
    d.querySelector('.pb').addEventListener('click',function(){pick('p',p.id,true)});
    d.querySelector('.pb').addEventListener('mouseenter',function(){if(fine)pick('p',p.id,true)});
  });
  G.forEach(function(g){
    var w=document.createElement('div');w.className='grp';w.innerHTML='<h4>'+g.n+'</h4><div class="nodes"></div>';
    g.s.forEach(function(k){
      var b=document.createElement('button');b.type='button';b.className='node';b.innerHTML='<i></i>'+k+(count[k]>1?'<b>×'+count[k]+'</b>':'');
      b.addEventListener('click',function(){pick('s',k,true)});
      b.addEventListener('mouseenter',function(){if(fine)pick('s',k,true)});
      w.lastChild.appendChild(b);sEl[k]=b;
    });
    right.appendChild(w);
  });
  var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var sel=null,touched=false,idx=0,timer=null,vis=true;
  function wide(){return innerWidth>=900}
  function edges(){
    if(!sel)return[];
    if(sel.t==='p')return P.filter(function(p){return p.id===sel.k})[0].s.map(function(k){return{p:sel.k,s:k}});
    var o=[];P.forEach(function(p){if(p.s.indexOf(sel.k)>-1)o.push({p:p.id,s:sel.k})});return o;
  }
  function pick(t,k,user){
    if(user){touched=true;clearInterval(timer)}
    sel={t:t,k:k};paint();
  }
  function paint(){
    var E=edges(),ps={},ss={};E.forEach(function(e){ps[e.p]=1;ss[e.s]=1});
    root.classList.toggle('has',!!sel);
    Object.keys(pEl).forEach(function(id){pEl[id].classList.toggle('on',!!ps[id])});
    Object.keys(sEl).forEach(function(k){sEl[k].classList.toggle('on',!!ss[k])});
    draw(E);
  }
  function draw(E){
    svg.innerHTML='';if(!wide())return;
    var box=root.getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+box.width+' '+box.height);
    E.forEach(function(e,i){
      var a=pEl[e.p].querySelector('.pb').getBoundingClientRect(),b=sEl[e.s].getBoundingClientRect();
      var x1=a.right-box.left,y1=a.top+a.height/2-box.top,x2=b.left-box.left,y2=b.top+b.height/2-box.top;
      var r=9,dir=y2>=y1?1:-1,xm=x1+(x2-x1)*(.25+((i*37)%50)/100);
      var d=Math.abs(y2-y1)<2*r?'M'+x1+' '+y1+'H'+x2:
        'M'+x1+' '+y1+'H'+(xm-r)+'L'+xm+' '+(y1+dir*r)+'V'+(y2-dir*r)+'L'+(xm+r)+' '+y2+'H'+x2;
      var p=document.createElementNS('http://www.w3.org/2000/svg','path');
      p.setAttribute('d',d);p.setAttribute('pathLength','1');svg.appendChild(p);
      if(!reduce){p.style.strokeDasharray='1';p.style.strokeDashoffset='1';p.getBoundingClientRect();p.style.transition='stroke-dashoffset .6s cubic-bezier(.2,.75,.2,1) '+(i*.04)+'s';p.style.strokeDashoffset='0'}
      var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x2);c.setAttribute('cy',y2);c.setAttribute('r',4);svg.appendChild(c);
    });
  }
  function step(){if(!vis||touched)return;idx=(idx+1)%P.length;pick('p',P[idx].id,false)}
  pick('p',P[0].id,false);
  if(!reduce)timer=setInterval(step,3800);
  new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.15}).observe(root);
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){draw(edges())},120)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){draw(edges())});
  root.querySelector('.reset').addEventListener('click',function(){sel=null;touched=true;clearInterval(timer);paint()});
})();
