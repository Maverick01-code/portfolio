(function(){
  var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var sfx=function(n){document.dispatchEvent(new CustomEvent('sfx',{detail:n}))},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  $$('[data-jump]').forEach(function(b){b.addEventListener('click',function(){var t=$(b.dataset.jump);if(t)t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})})});

  /* rotating "right now" line */
  var NOW=['Running the Oriel pilot study','Collecting Setswana speech for a pilot dataset','Building at AI Robo Lab, SRMIST','Looking for an AI/ML internship'],ni=0,nt=$('#nowtxt');
  if(nt&&!reduce)setInterval(function(){nt.style.opacity=0;setTimeout(function(){ni=(ni+1)%NOW.length;nt.textContent=NOW[ni];nt.style.opacity=1},300)},3200);

  /* counters */
  var cn=$$('[data-n]');
  function count(e){var to=parseFloat(e.dataset.n),d=+e.dataset.d||0,t0=performance.now(),D=reduce?1:1100;(function f(t){var k=Math.min(1,(t-t0)/D);k=1-Math.pow(1-k,3);e.textContent=(to*k).toFixed(d);if(k<1)requestAnimationFrame(f)})(t0)}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){count(x.target);io.unobserve(x.target)}})},{threshold:.6});cn.forEach(function(e){io.observe(e)});

  /* Q&A */
  var QA=[
    ['What are you looking for?','An internship in <b>AI/ML, digital twins or web development</b>. I am based in Chennai. I do best where the work reaches real users, and where I can learn from people ahead of me.'],
    ['What have you shipped?','A <b>gaze-based screening aid</b> (Oriel) now in a pilot study. A humanoid robot\'s shoulders and perception. A digital-twin prototype (TwinFlow Pro). A grounded Thirukkural assistant for the Government of Tamil Nadu. An offline speech app. A live flight radar. And the website, registration and dashboard for RoboRush AI 2026. All of them are below.'],
    ['How do you work in a team?','I led a team of <b>six</b> on ĀśuVāṇī for the SIH 2026 internal round. On TwinFlow Pro I was <b>co-developer and backend</b>. Chennai Radar I built <b>solo</b>. I write down who did what on each project page, because it should be clear.'],
    ['Do you work with hardware?','Yes. <b>Teensy 4.1</b> driving CubeMars <b>AK80-64</b> actuators in MIT mode on the humanoid, <b>Intel RealSense</b> depth cameras, a <b>Jetson AGX Orin</b>, and Raspberry Pi. On the humanoid I built a park-and-restore routine so the arms never move unsafely.'],
    ['Have you published?','Yes. <b>First author</b> on <em>Towards Emotion-Aware Robots</em>, a multimodal emotion-recognition paper, presented as an <b>oral presentation at ICES 2025</b> in December 2025. The PDF is on the home page under Research.'],
    ['What is your stack?','<b>Python</b>, PyTorch, YOLO, OpenCV, MediaPipe and scikit-learn for ML. Whisper and Ollama for local speech and LLMs. <b>FastAPI</b>, Supabase and PostgreSQL on the backend. Flutter, React and Kotlin for apps. Docker, Cloudflare Workers and Git for the rest.']
  ];
  var qy=$('#qyou'),qt=$('#qtxt'),qb=$$('.qchips button'),timer;
  function ask(i){
    qb.forEach(function(b,k){b.classList.toggle('on',k===i)});qy.textContent=QA[i][0];
    clearTimeout(timer);qt.innerHTML='';var tmp=document.createElement('div');tmp.innerHTML=QA[i][1];
    if(reduce){qt.innerHTML=QA[i][1];return}
    var words=QA[i][1].split(/(<[^>]+>)/).filter(Boolean),out='',w=0,seq=[];
    words.forEach(function(p){if(p.charAt(0)==='<')seq.push(p);else p.split(/(\s+)/).forEach(function(x){if(x)seq.push(x)})});
    var k=0;(function step(){if(k>=seq.length){qt.innerHTML=QA[i][1];return}out+=seq[k++];qt.innerHTML=out;timer=setTimeout(step,seq[k-1].charAt(0)==='<'?0:18)})();
  }
  qb.forEach(function(b,i){b.addEventListener('click',function(){sfx('tick');ask(i)})});ask(0);

  /* story scroll fill */
  var st=$('#story'),fill=$('#sfill'),chs=$$('.ch',st);
  function sp(){var r=st.getBoundingClientRect(),vh=innerHeight,p=(vh*.6-r.top)/r.height;p=Math.max(0,Math.min(1,p));fill.style.height=(p*100)+'%';
    chs.forEach(function(c){var b=c.getBoundingClientRect();c.classList.toggle('lit',b.top<vh*.62)})}
  addEventListener('scroll',sp,{passive:true});addEventListener('resize',sp);sp();

  /* skills with proof */
  var SK=[
    [['PyTorch, YOLO, OpenCV','Oriel gaze pipeline and CodeAlpha object detection and tracking'],['MediaPipe','Face and landmark tracking for the gaze work and the humanoid\'s perception'],['scikit-learn, LightGBM','Classical models on the Oriel measures'],['Whisper, Ollama','Local speech and LLMs for the humanoid and ĀśuVāṇī, with no cloud needed']],
    [['CubeMars AK-series','AK80-64 shoulder actuators on the humanoid, MIT mode, safe park-and-restore'],['Teensy 4.1','Real-time motor control firmware for the humanoid arms'],['Intel RealSense, Jetson AGX Orin','Depth perception, the projection physics game and the lab wall kiosk'],['Raspberry Pi, Arduino','Small-scale builds in AI Robo Lab']],
    [['Kotlin, Jetpack Compose, Flutter','Vellum, Auren, ĀśuVāṇī'],['React, JavaScript','This site, Setswana NLP, RoboRush event platform'],['FastAPI, Supabase, PostgreSQL','TwinFlow Pro backend and the Oriel data model'],['Cloudflare Workers, Docker, Git','Deployments and the event-day dashboard']],
    [['Python, JavaScript, TypeScript','Daily drivers across ML, backend and web'],['Java, Dart, SQL','Coursework and the Flutter apps'],['Tamil, English','Native and fluent'],['Hindi, Korean','Conversational and beginner']]
  ],sl=$('#sklist'),sb=$$('.skx .sk-tabs button');
  function skills(i){sb.forEach(function(b,k){b.classList.toggle('on',k===i)});sl.innerHTML=SK[i].map(function(x,k){return '<li style="--d:'+(k*60)+'ms"><b>'+x[0]+'</b><span>'+x[1]+'</span></li>'}).join('')}
  sb.forEach(function(b,i){b.addEventListener('click',function(){sfx('tick');skills(i)})});skills(0);

  /* projects accordion */
  var PR=[
    ['Oriel (AURA)','Health tech · Pilot study','A gaze-based, experimental screening aid. Every screen states what its measures do and do not mean. Ethical clearance for the pilot at SRM Global Hospital came in July 2026.','projects/oriel.html'],
    ['Humanoid','Robotics · AI Robo Lab','Shoulder control with Teensy 4.1 and CubeMars AK80-64 actuators in MIT mode, with a park-and-restore routine for safe starts and stops, plus perception and conversation on top.','projects/humanoid.html'],
    ['Setswana NLP','Pilot study · Speech dataset','A collaboration with Penn and the University of Botswana for a social robotics project. A closed test to gather Setswana speech for a dataset.','projects/setswana.html'],
    ['TwinFlow Pro','Digital twin · Team YAP++','I was co-developer and backend. A prototype digital twin with an optimizer and a simulator, built for AMD Slingshot 2026. Rates are assumed and data is generated.','projects/twinflow.html'],
    ['Thirukkural AI','NLP · Grounded retrieval','A source-backed assistant for the Government of Tamil Nadu, built with the Tamil Computing Center at SRM. Answers are written from retrieved couplets, with the verse shown beside them.','projects/thirukkural.html'],
    ['ROBORUSH','Event platform','Website, registration and the event-day dashboard for RoboRush AI 2026, the AutonoX Racing League.','projects/roborush.html'],
    ['ĀśuVāṇī','Android · SIH 2026 internal round','Two phones talk with no internet: speech becomes text on one and is spoken on the other. I led a team of six.','projects/asuvani.html'],
    ['Chennai Radar','Live data · Solo build','A live flight radar for the lab wall, with smooth dead-reckoned motion and a Jetson Nano kiosk that boots straight to it.','projects/flightradar.html'],
    ['Vellum','Android · Kotlin','A task and exam manager that keeps exams, assignments and to-dos in one calm place. Kotlin, Jetpack Compose and Material 3, with a near-black palette, one accent and a serif display face.','projects/vellum.html'],
    ['Auren','Android · Expense tracking','An expense tracker that logs transactions from bank SMS alerts automatically, and tracks cash separately in its own wallet. Data stays local on the phone.','projects/auren.html']
  ],ac=$('#acc');
  ac.innerHTML=PR.map(function(p,i){return '<div class="ai"><button type="button" aria-expanded="false" aria-controls="ap'+i+'"><span class="n">'+('0'+(i+1)).slice(-2)+'</span><span class="t">'+p[0]+'</span><span class="k">'+p[1]+'</span><span class="pl" aria-hidden="true"></span></button><div class="ap" id="ap'+i+'"><div><p>'+p[2]+'</p><a class="case" href="'+p[3]+'">Full case study <span aria-hidden="true">→</span></a></div></div></div>'}).join('');
  $$('.ai button',ac).forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode,open=it.classList.contains('open');$$('.ai.open',ac).forEach(function(o){o.classList.remove('open');$('button',o).setAttribute('aria-expanded','false')});if(!open){it.classList.add('open');b.setAttribute('aria-expanded','true');sfx('open')}else sfx('shut')})});

  /* education */
  var ED=[['2025 – now','M.Tech (Integrated) in Artificial Intelligence','SRM Institute of Science and Technology, Kattankulathur. CGPA 9.44/10 after Year 1, with a merit-based scholarship.'],['In progress','BS in Data Science (online)','Indian Institute of Technology Madras, foundation level, alongside the M.Tech.']],eb=$('#edbox'),et=$$('.edu .sk-tabs button');
  function edu(i){et.forEach(function(b,k){b.classList.toggle('on',k===i)});eb.innerHTML='<small>'+ED[i][0]+'</small><b>'+ED[i][1]+'</b><span>'+ED[i][2]+'</span>'}
  et.forEach(function(b,i){b.addEventListener('click',function(){sfx('tick');edu(i)})});edu(0);

  /* contact: address read from the home page at runtime */
  var addr='',st2=$('#abst');
  fetch('index.html').then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html'),a=d.querySelector('a.big[data-mail]');if(a)addr=a.textContent.trim()}).catch(function(){});
  function need(){if(addr)return true;st2.textContent='Could not load the address. Use LinkedIn instead.';return false}
  $('#abmail').addEventListener('click',function(){if(!need())return;var q=encodeURIComponent,s=q('Internship enquiry: AI/ML, Digital Twins and Web'),b=q('Hi Sai,\n\nI came across your portfolio and would like to talk about an opportunity.\n\n[Tell me about the role or project]\n\nThanks,\n');
    if(matchMedia('(pointer:coarse)').matches)location.href='mailto:'+addr+'?subject='+s+'&body='+b;else window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+q(addr)+'&su='+s+'&body='+b,'_blank','noopener')});
  $('#abcopy').addEventListener('click',function(){if(!need())return;(navigator.clipboard?navigator.clipboard.writeText(addr):Promise.reject()).then(function(){st2.textContent='Address copied.';sfx('success')},function(){st2.textContent=addr})});
})();
