(function(){
var t=document.querySelector('.hamburger'),m=document.getElementById('mnav'),root=document.documentElement;
function set(o){m.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');root.style.overflow=o?'hidden':'';}
if(t&&m){t.addEventListener('click',function(){set(!m.classList.contains('open'));});
m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
window.addEventListener('resize',function(){if(window.innerWidth>900)set(false);});}
var f=document.querySelector('.floatcall'),ft=document.querySelector('footer');
if(f&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){f.classList.toggle('hide',e.isIntersecting);});}).observe(ft);}
})();
