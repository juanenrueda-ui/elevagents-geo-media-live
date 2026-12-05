(function () {
  var section = document.querySelector('.hub-sec');
  if (!section) return;
  var video = section.querySelector('video');
  var buttons = section.querySelectorAll('.hub-toggle button');
  if (!video || !buttons.length) return;
  var phone = window.matchMedia('(max-width: 760px)');
  var visible = true;

  // Phones only allow autoplay when the video is muted through the API, not
  // just the HTML attribute. Set it before every play attempt.
  video.muted = true;
  video.volume = 0;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  function play() {
    video.muted = true;
    if (video.paused) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  function update() {
    var active = section.querySelector('.hub-toggle button[aria-pressed="true"]');
    if (!active) return;
    var source = phone.matches ? active.dataset.mobileSrc : active.dataset.src;
    if (!source || video.getAttribute('src') === source) return;
    video.src = source;
    video.load();
    video.play().catch(function () {});
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (item) {
        item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
      });
      update();
      play();
    });
  });

  // Start as soon as the recording is on screen, and again whenever it comes back.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) play();
      });
    }, { threshold: 0.15 }).observe(section);
  }

  // Browsers pause videos that scroll out of view or sit in a hidden tab;
  // resume them instead of leaving the frame frozen.
  video.addEventListener('pause', function () {
    if (visible) setTimeout(play, 60);
  });
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && visible) play();
  });
  video.addEventListener('loadeddata', play);
  video.addEventListener('canplay', play);
  video.addEventListener('canplaythrough', play);

  // Last resort: if the phone still refuses, one tap on the frame starts it.
  video.addEventListener('click', play);
  video.addEventListener('touchend', play, { passive: true });

  // Strict autoplay policies need one interaction before they allow soundless playback.
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (type) {
    window.addEventListener(type, function once() {
      window.removeEventListener(type, once);
      play();
    }, { passive: true, once: true });
  });

  phone.addEventListener('change', update);
  update();
  play();
})();
