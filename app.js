(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---- intro loader ---- */
  var loader = document.getElementById('loader');
  function hideLoader(){ if(loader){ loader.classList.add('done'); setTimeout(function(){ loader.remove(); }, 700); } }
  window.addEventListener('load', function(){ setTimeout(hideLoader, 1600); });
  setTimeout(hideLoader, 3200); // safety

  /* ---- custom cursor (desktop only) ---- */
  if(fine){
    var dot = document.getElementById('cursorDot');
    var ring = document.getElementById('cursorRing');
    var mx=innerWidth/2, my=innerHeight/2, rx=mx, ry=my;
    addEventListener('mousemove', function(e){
      mx=e.clientX; my=e.clientY;
      dot.style.transform='translate('+mx+'px,'+my+'px) translate(-50%,-50%)';
    },{passive:true});
    (function raf(){
      rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
      ring.style.transform='translate('+rx+'px,'+ry+'px) translate(-50%,-50%)';
      requestAnimationFrame(raf);
    })();
    var hot='a,button,.slot,.exp-card,.skill-card,.hire,.btn';
    document.querySelectorAll(hot).forEach(function(el){
      el.addEventListener('mouseenter', function(){ ring.classList.add('hot'); });
      el.addEventListener('mouseleave', function(){ ring.classList.remove('hot'); });
    });
    addEventListener('mousedown', function(){ ring.classList.add('hot'); });
    addEventListener('mouseup', function(){ ring.classList.remove('hot'); });
  } else {
    document.body.classList.remove('cursor-none');
  }

  /* ---- mouse-follow section glow ---- */
  document.querySelectorAll('.glow-section').forEach(function(sec){
    sec.addEventListener('mousemove', function(e){
      var r=sec.getBoundingClientRect();
      sec.style.setProperty('--mouse-x',(e.clientX-r.left)+'px');
      sec.style.setProperty('--mouse-y',(e.clientY-r.top)+'px');
    },{passive:true});
  });

  /* ---- scroll reveal ---- */
  if(reduce){
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12,rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el,i){
      el.style.transitionDelay=(i%4*0.06)+'s';
      io.observe(el);
    });
  }

  /* ---- pointer-follow 3D tilt on the hero photo (mouse + touch) ---- */
  if(!reduce){
    var heroSec=document.querySelector('.hero');
    var frame=document.querySelector('.poster-frame');
    if(heroSec && frame){
      var tilt=function(e){
        var r=heroSec.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-0.5;   // -0.5 .. 0.5
        var py=(e.clientY-r.top)/r.height-0.5;
        frame.style.transform='rotateY('+(px*20).toFixed(2)+'deg) rotateX('+(-py*14).toFixed(2)+'deg) translateZ(30px)';
      };
      heroSec.addEventListener('pointermove', tilt, {passive:true});
      heroSec.addEventListener('pointerleave', function(){ frame.style.transform=''; });
    }

    /* ---- pointer-follow tilt + shine on archive cards ---- */
    document.querySelectorAll('.slot').forEach(function(card){
      card.addEventListener('pointermove', function(e){
        var r=card.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-0.5;
        var py=(e.clientY-r.top)/r.height-0.5;
        card.style.transform='rotateY('+(px*14).toFixed(2)+'deg) rotateX('+(-py*14).toFixed(2)+'deg) translateZ(14px) scale(1.03)';
        card.style.setProperty('--sx',(e.clientX-r.left)+'px');
        card.style.setProperty('--sy',(e.clientY-r.top)+'px');
      },{passive:true});
      card.addEventListener('pointerleave', function(){ card.style.transform=''; });
    });
  }

  /* ---- hero scroll parallax ---- */
  var poster=document.getElementById('poster');
  if(poster && !reduce) addEventListener('scroll', function(){
    var y=scrollY; if(y<800) poster.style.translate='0 '+(y*0.04)+'px';
  },{passive:true});
})();
