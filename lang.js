(function(){
  var d=document.documentElement,l='en';
  try{var q=new URLSearchParams(location.search).get('lang')||localStorage.getItem('lang');if(q==='cs'||q==='sk'||q==='en')l=q}catch(e){}
  function set(v){d.setAttribute('data-lang',v);d.lang=v;
    document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===v)});
    document.title=document.body.getAttribute('data-title-'+v)||document.title;
    document.querySelectorAll('a[data-keep]').forEach(function(a){a.search=v==='en'?'':'?lang='+v});
    try{localStorage.setItem('lang',v)}catch(e){}}
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){set(b.dataset.l)}});set(l)});
  d.setAttribute('data-lang',l);
})();
