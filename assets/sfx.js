/* Tiny UI sounds + haptics, synthesised with Web Audio (no audio files). Off switch in the nav. */
(function(){
  var KEY='sfx',on=true;try{on=localStorage.getItem(KEY)!=='off'}catch(e){}
  var AC=window.AudioContext||window.webkitAudioContext,ctx=null,master=null,coarse=matchMedia('(pointer:coarse)').matches;
  var root=document.documentElement;root.classList.toggle('sfx-off',!on);

  function unlock(){
    if(!AC)return;
    if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=.16;master.connect(ctx.destination)}
    if(ctx.state==='suspended')ctx.resume();
  }
  ['pointerdown','keydown','touchstart'].forEach(function(ev){window.addEventListener(ev,unlock,{passive:true})});

  function tone(f,d,type,v,slide,at){
    if(!ctx||ctx.state!=='running')return;
    var t=ctx.currentTime+(at||0),o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+slide),t+d);
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v||.1,t+.006);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02);
  }
  var S={
    hover:function(){tone(2100,.025,'square',.025)},
    tick:function(){tone(1300,.03,'sine',.07)},
    click:function(){tone(560,.06,'triangle',.16,-220);tone(900,.04,'sine',.06,0,.01)},
    open:function(){tone(300,.18,'sine',.12,420)},
    shut:function(){tone(700,.16,'sine',.1,-380)},
    theme:function(){tone(420,.14,'triangle',.12,520);tone(840,.1,'sine',.05,0,.06)},
    on:function(){tone(660,.07,'triangle',.14);tone(990,.09,'triangle',.14,0,.07)},
    off:function(){tone(660,.07,'triangle',.12);tone(440,.1,'triangle',.1,0,.07)},
    success:function(){[523,659,784,1047].forEach(function(f,i){tone(f,.16,'triangle',.13,0,i*.08)})},
    error:function(){tone(220,.18,'sawtooth',.08,-60);tone(180,.2,'sawtooth',.07,-50,.1)},
    scroll:function(up){tone(up?760:980,.022,'sine',.032)},
    reveal:function(){tone(420,.16,'sine',.045,260);tone(840,.1,'triangle',.02,0,.04)},
    count:function(){tone(1500+Math.random()*500,.016,'square',.014)},
    type:function(){tone(820+Math.random()*260,.014,'sine',.035)},
    hello:function(){tone(784,.12,'sine',.1);tone(1175,.2,'sine',.1,0,.1)}
  };
  var H={click:8,toggle:12,success:[18,40,18],error:[40,30,40],tick:4};
  function buzz(p){if(on&&navigator.vibrate&&coarse)try{navigator.vibrate(p)}catch(e){}}
  function play(n){if(!on)return;if(S[n])S[n]();if(n==='success')buzz(H.success);else if(n==='error')buzz(H.error);else if(n==='tick')buzz(H.tick);else if(n==='on'||n==='off'||n==='theme')buzz(H.toggle);else if(n==='click'||n==='open'||n==='shut')buzz(H.click)}
  window.sfx=play;
  document.addEventListener('sfx',function(e){play(e.detail)});

  /* hover ticks (mouse only) */
  var last=null,lt=0;
  document.addEventListener('mouseover',function(e){
    if(coarse||!on)return;
    var t=e.target.closest&&e.target.closest('a[href],button,.btn,[data-mag]');if(!t||t===last)return;
    last=t;var n=performance.now();if(n-lt<70)return;lt=n;S.hover();
  });
  document.addEventListener('mouseout',function(e){if(e.target.closest&&e.target.closest('a[href],button,.btn,[data-mag]'))last=null});

  /* click sounds */
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('a[href],button,.btn,[data-mag]');if(!t)return;
    if(t.id==='sfx')return;
    if(t.id==='theme')return play('theme');
    if(t.id==='burger')return play(t.getAttribute('aria-expanded')==='true'?'shut':'open');
    if(t.type==='submit')return;
    play('click');
  });


  /* scroll ticks: one soft tick per ~130px travelled */
  var sy=window.scrollY,acc=0,ls=0;
  window.addEventListener('scroll',function(){
    var y=window.scrollY,d=y-sy;sy=y;if(!on||root.classList.contains('pre'))return;
    acc+=Math.abs(d);var n=performance.now();
    if(acc>=130&&n-ls>70){acc=0;ls=n;S.scroll(d<0)}
  },{passive:true});

  /* reveals: a soft sweep when a block fades in (.rv gets .in) */
  var seen=typeof WeakSet==='function'?new WeakSet():null,lr=0;
  if(window.MutationObserver&&seen)new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){var t=ms[i].target;
      if(t.nodeType===1&&t.classList.contains('in')&&!seen.has(t)){seen.add(t);
        var n=performance.now();if(on&&!root.classList.contains('pre')&&n-lr>140){lr=n;S.reveal()}}}
  }).observe(document.body,{attributes:true,attributeFilter:['class'],subtree:true});

  /* numbers counting up and text being typed */
  var lc=0,lt2=0;
  function watch(sel,fn,gap,ref){
    var els=document.querySelectorAll(sel);if(!window.MutationObserver)return;
    for(var i=0;i<els.length;i++)new MutationObserver(function(){var n=performance.now();if(!on||n-ref.t<gap)return;ref.t=n;fn()}).observe(els[i],{childList:true,characterData:true,subtree:true});
  }
  watch('[data-count],[data-n]',S.count,55,{t:0});
  watch('#qtxt',S.type,45,{t:0});

  /* speaker toggle, injected into the nav */
  var r=document.querySelector('.nav-r'),th=document.getElementById('theme');
  if(r){
    var b=document.createElement('button');b.id='sfx';b.type='button';b.className='theme sfx';
    b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="x" d="M16 9l5 6M21 9l-5 6"/></svg>';
    var paint=function(){b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Turn sound and haptics off':'Turn sound and haptics on');b.title=on?'Sound on':'Sound off'};
    paint();
    b.addEventListener('click',function(){on=!on;try{localStorage.setItem(KEY,on?'on':'off')}catch(e){}root.classList.toggle('sfx-off',!on);paint();unlock();if(on)S.on();else{S.off()}if(on)buzz(H.toggle)});
    r.insertBefore(b,th||r.firstChild);
  }
})();
