// subtle reveal on scroll + gentle poster parallax
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce) return;
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.style.opacity=1; e.target.style.transform='none'; io.unobserve(e.target);} });
  },{threshold:.12});
  document.querySelectorAll('.card,.row h2,.chips span,.facts li').forEach(function(el,i){
    el.style.opacity=0; el.style.transform='translateY(16px)';
    el.style.transition='opacity .5s ease '+(i%6*0.04)+'s, transform .5s ease '+(i%6*0.04)+'s';
    io.observe(el);
  });
  var poster=document.getElementById('poster');
  if(poster) addEventListener('scroll',function(){ var y=scrollY; if(y<700) poster.style.transform='translateY('+(y*0.045)+'px)'; },{passive:true});
})();
