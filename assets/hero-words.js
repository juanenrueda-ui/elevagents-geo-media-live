(function(){
  var css = document.createElement('style');
  css.textContent =
    '.hero-ai{display:flex;justify-content:center;align-items:center;gap:22px;margin:0 auto 22px;color:#8a84a3;opacity:.85}' +
    '.hero-ai svg{width:30px;height:30px;fill:currentColor}' +
    '.hw{display:inline-block;background:linear-gradient(90deg,#6b5a9a 0%,#9b8fc0 55%,#c3bbdb 100%);-webkit-background-clip:text;background-clip:text;color:transparent;transition:opacity .55s ease,filter .55s ease,transform .55s cubic-bezier(.2,.7,.2,1);will-change:opacity,filter,transform}' +
    '.hw.out{opacity:0;filter:blur(12px);transform:translateY(.12em)}' +
    '@media(max-width:760px){.hero-ai{gap:18px;margin-bottom:16px}.hero-ai svg{width:24px;height:24px}}';
  document.head.appendChild(css);
  function init(){
    var el = document.querySelector('.hw[data-words]');
    if(!el) return;
    var words = el.getAttribute('data-words').split('|'), i = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setInterval(function(){
      el.classList.add('out');
      setTimeout(function(){
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove('out');
      }, 560);
    }, 2800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
