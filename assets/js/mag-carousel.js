(function () {
  function initMagCarousels() {
    var carousels = document.querySelectorAll('.mag-carousel');
    if (!carousels.length) {
      return;
    }

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    carousels.forEach(function (carousel) {
      var track = carousel.querySelector('.mag-carousel-track');
      var slides = carousel.querySelectorAll('.mag-carousel-slide');
      var prevBtn = carousel.querySelector('.mag-carousel-prev');
      var nextBtn = carousel.querySelector('.mag-carousel-next');
      var dots = carousel.querySelectorAll('.mag-carousel-dot');
      if (!track || !slides.length) return;

      var current = 0;
      var total = slides.length;
      var timer = null;
      var touchStartX = 0;

      function goTo(idx) {
        current = (idx + total) % total;
        track.style.transform = 'translateX(-' + (current * 100) + '%)';
        dots.forEach(function (dot, i) {
          var active = i === current;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }

      function startAuto() {
        if (reducedMotion || timer) return;
        timer = window.setInterval(function () {
          goTo(current + 1);
        }, 4200);
      }

      function stopAuto() {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      function resetAuto() {
        stopAuto();
        startAuto();
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          goTo(current - 1);
          resetAuto();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          goTo(current + 1);
          resetAuto();
        });
      }

      dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
          var slideIdx = parseInt(dot.getAttribute('data-slide'), 10);
          if (!isNaN(slideIdx)) {
            goTo(slideIdx);
            resetAuto();
          }
        });
      });

      carousel.addEventListener('mouseenter', stopAuto);
      carousel.addEventListener('mouseleave', startAuto);
      carousel.addEventListener('focusin', stopAuto);
      carousel.addEventListener('focusout', startAuto);

      carousel.addEventListener('touchstart', function (e) {
        if (e.changedTouches && e.changedTouches.length) {
          touchStartX = e.changedTouches[0].clientX;
        }
      }, { passive: true });

      carousel.addEventListener('touchend', function (e) {
        if (e.changedTouches && e.changedTouches.length) {
          var diff = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(diff) > 35) {
            goTo(diff < 0 ? current + 1 : current - 1);
            resetAuto();
          }
        }
      }, { passive: true });

      goTo(0);
      startAuto();
    });
  }

  function initHomeBannerSliders() {
    var sliders = document.querySelectorAll('.home-banner-slider');
    if (!sliders.length) return;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    sliders.forEach(function (slider) {
      var track = slider.querySelector('.home-banner-track');
      var slides = slider.querySelectorAll('.home-banner-slide');
      if (!track || slides.length < 2) return;

      var idx = 0;
      var timer = null;

      function advance() {
        idx = (idx + 1) % slides.length;
        track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      }

      function start() {
        if (reducedMotion || timer) return;
        timer = window.setInterval(advance, 4000);
      }

      function stop() {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      slider.addEventListener('mouseenter', stop);
      slider.addEventListener('mouseleave', start);
      slider.addEventListener('focusin', stop);
      slider.addEventListener('focusout', start);
      start();
    });
  }

  function initAllCarousels() {
    initMagCarousels();
    initHomeBannerSliders();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllCarousels);
  } else {
    initAllCarousels();
  }
})();

