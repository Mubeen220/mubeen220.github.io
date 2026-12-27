(function(){
  var d=document,h=d.documentElement;d.body.classList.add('js');
  function setLang(l){h.lang=l;try{localStorage.setItem('lang',l)}catch(e){}
    d.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===l?'true':'false')});
    d.title=l==='fr'?'Muhammad Mubeen Rubbani — Ingénieur robotique & IA':'Muhammad Mubeen Rubbani — Robotics & AI engineer';}
  var s=null;try{s=localStorage.getItem('lang')}catch(e){}
  setLang(s||((navigator.language||'en').slice(0,2)==='fr'?'fr':'en'));
  d.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});

  /* project filters */
  var fb=d.querySelectorAll('.filters button'),cards=d.querySelectorAll('.card');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    cards.forEach(function(c){var ok=b.dataset.f==='all'||c.dataset.cat.split(' ').indexOf(b.dataset.f)>-1;c.style.display=ok?'':'none'});
  })});

  /* HD players: tabs swap the video; only one video plays at a time */
  var vids=d.querySelectorAll('video');
  vids.forEach(function(v){v.addEventListener('play',function(){vids.forEach(function(o){if(o!==v&&!o.classList.contains('hero-video'))o.pause()})})});
  d.querySelectorAll('.vplayer').forEach(function(pl){
    var v=pl.querySelector('video'),tabs=pl.querySelectorAll('.vtabs button');
    tabs.forEach(function(b){b.addEventListener('click',function(){
      tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
      v.pause();v.poster=b.dataset.poster;v.src=b.dataset.src;v.load();
      var p=v.play();if(p&&p.catch)p.catch(function(){});
    })});
  });

  /* hero loop: respect reduced motion, pause when off screen */
  var hv=d.querySelector('.hero-video');
  if(hv){
    var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* start only once enough is loaded to play without stopping */
    var seen=true,ready=hv.readyState>3,go=function(){var p=hv.play();if(p&&p.catch)p.catch(function(){})};
    if(rm){hv.removeAttribute('autoplay');hv.pause()}
    else if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(x){
      seen=x.isIntersecting;if(!seen)hv.pause();else if(ready)go()})},{threshold:.05}).observe(hv)}
  }

  if(hv&&!rm)hv.addEventListener('canplaythrough',function(){ready=true;if(seen&&hv.paused)go()});
  if(hv&&!rm)d.addEventListener('visibilitychange',function(){if(!d.hidden&&seen&&ready&&hv.paused)go()});

  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});
    d.querySelectorAll('.reveal').forEach(function(x){io.observe(x)})}else{d.querySelectorAll('.reveal').forEach(function(x){x.classList.add('in')})}
  d.getElementById('yr').textContent=new Date().getFullYear();
})();
