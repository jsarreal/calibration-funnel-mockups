(function(){
  var root=document.documentElement; root.classList.add('js-motion');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{threshold:.2});
  document.querySelectorAll('.fx-reveal').forEach(function(el){io.observe(el);});
  var counted=false, stats=document.querySelector('.fx-stats');
  function count(){ if(counted) return; counted=true;
    document.querySelectorAll('.fx-stat-num').forEach(function(el){
      var end=parseInt(el.getAttribute('data-end'),10), suffix=el.getAttribute('data-suffix')||'';
      if(reduce){el.textContent=end+suffix;return;}
      var t0=performance.now();
      (function step(t){var p=Math.min(1,(t-t0)/900);el.textContent=Math.round(end*p)+suffix;if(p<1)requestAnimationFrame(step);})(t0);
    });}
  if(stats){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){count();o.disconnect();}},{threshold:.4}).observe(stats);}
  var hero=document.querySelector('.fx-zzz-hero'), bar=document.querySelector('.fx-sticky');
  if(hero&&bar){new IntersectionObserver(function(es){bar.classList.toggle('is-on',!es[0].isIntersecting);}).observe(hero);}
})();
