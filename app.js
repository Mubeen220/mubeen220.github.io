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

  /* hero loop: the photo shows until the whole clip is downloaded, so it never stops halfway */
  var hv=d.querySelector('.hero-video');
  if(hv&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){
    var seen=true,ready=false,go=function(){if(ready&&seen&&!d.hidden){var p=hv.play();if(p&&p.catch)p.catch(function(){})}},
      url=window.matchMedia&&matchMedia('(max-width:900px)').matches?hv.dataset.small:hv.dataset.wide,
      use=function(src){hv.preload='auto';hv.src=src;ready=true;go()};
    if(window.fetch&&window.URL&&URL.createObjectURL)fetch(url,{priority:'high'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){use(URL.createObjectURL(b))}).catch(function(){use(url)});
    else use(url);
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(x){seen=x.isIntersecting;if(seen)go();else hv.pause()})},{threshold:.05}).observe(hv);
    d.addEventListener('visibilitychange',go);
  }

  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});
    d.querySelectorAll('.reveal').forEach(function(x){io.observe(x)})}else{d.querySelectorAll('.reveal').forEach(function(x){x.classList.add('in')})}
  d.getElementById('yr').textContent=new Date().getFullYear();
})();
