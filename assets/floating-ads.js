(function(){
  var items=document.querySelectorAll('.floating-ads-item');
  if(!items.length)return;
  var c=document.createElement('canvas');
  if(!(c.getContext('webgl2')||c.getContext('webgl')))return;
  var sec=document.querySelector('.floating-ads');
  var go=function(){import('/assets/floating-ads-3d.js?v=4').catch(function(){});};
  if(!('IntersectionObserver' in window))return go();
  var io=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting;})){io.disconnect();go();}},{rootMargin:'300px'});
  io.observe(sec);
})();
