
(function () {
  var wrapper = document.getElementById('hb-{{ section.id }}');
  if (!wrapper) return;
  var slides  = Array.from(wrapper.querySelectorAll('[data-hb-slide]'));
  var dots    = Array.from(wrapper.querySelectorAll('[data-hb-dot]'));
  if (slides.length < 2) return;

  var current = 0;
  var timer;
  var delay   = {{ section.settings.autoplay_ms | default: 4000 }};

  function goTo(n) {
    slides[current].classList.remove('is-active');
    dots[current] && dots[current].classList.remove('is-active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current] && dots[current].classList.add('is-active');
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(function () { goTo(current + 1); }, delay);
  }

  dots.forEach(function (d) {
    d.addEventListener('click', function () {
      goTo(parseInt(d.getAttribute('data-hb-dot'), 10));
      startTimer();
    });
  });

  /* Swipe support */
  var sx = 0;
  var sl = wrapper.querySelector('[data-hb-slider]');
  sl.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  sl.addEventListener('touchend',   function (e) {
    var dx = sx - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 40) { goTo(dx > 0 ? current + 1 : current - 1); startTimer(); }
  });

  startTimer();
})();
