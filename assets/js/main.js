/* RGM Commercial - Slideshow & UI */

(function () {
  // ---- Hero Slideshow ----
  function initSlideshow(container) {
    if (!container) return;
    var slides = container.querySelectorAll('.slide');
    var dots = container.querySelectorAll('.slide-dot');
    var prev = container.querySelector('.slide-arrow.prev');
    var next = container.querySelector('.slide-arrow.next');
    var current = 0;
    var timer;

    function show(n) {
      slides[current].classList.remove('active');
      dots[current] && dots[current].classList.remove('active');
      current = (n + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current] && dots[current].classList.add('active');
    }

    function autoplay() {
      timer = setInterval(function () { show(current + 1); }, 5000);
    }

    function reset() {
      clearInterval(timer);
      autoplay();
    }

    prev && prev.addEventListener('click', function () { show(current - 1); reset(); });
    next && next.addEventListener('click', function () { show(current + 1); reset(); });

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { show(i); reset(); });
    });

    show(0);
    autoplay();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSlideshow(document.querySelector('.hero-slideshow'));

    // ---- Listings tabs ----
    var tabs = document.querySelectorAll('.listings-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var target = tab.getAttribute('data-target');
        document.querySelectorAll('.listings-pane').forEach(function (p) {
          p.style.display = p.id === target ? 'block' : 'none';
        });
      });
    });
  });
})();
