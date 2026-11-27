// naglowek po przewinieciu, menu mobilne, przeciaganie opinii myszą
(function(){
  var top=document.getElementById('top'),b=document.getElementById('burger'),nav=document.getElementById('nav');
  function s(){top.classList.toggle('on',window.scrollY>40)}
  s();window.addEventListener('scroll',s,{passive:true});
  b.addEventListener('click',function(){
    var on=document.body.classList.toggle('menu-on');
    b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Zamknij menu':'Otwórz menu');
  });
  nav.addEventListener('click',function(e){if(e.target.closest('a')){document.body.classList.remove('menu-on');b.setAttribute('aria-expanded','false')}});
  var o=document.getElementById('opinie'),d=false,x=0,l=0;
  o.addEventListener('mousedown',function(e){d=true;x=e.pageX;l=o.scrollLeft;o.style.scrollSnapType='none'});
  window.addEventListener('mouseup',function(){if(d){d=false;o.style.scrollSnapType=''}});
  o.addEventListener('mousemove',function(e){if(d){e.preventDefault();o.scrollLeft=l-(e.pageX-x)}});
})();
