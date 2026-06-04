(function() {
  'use strict';

  // === NAVBAR SCROLL ===
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  // === MOBILE MENU ===
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navAnchors = navLinks.querySelectorAll('a');
  hamburger.addEventListener('click', function() {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  navAnchors.forEach(function(a) {
    a.addEventListener('click', function() {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // === COUNTER ANIMATION ===
  function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(function(counter) {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const step = Math.max(1, Math.floor(target / 60));
      let current = 0;
      function increment() {
        current += step;
        if (current >= target) {
          counter.textContent = target.toLocaleString();
          return;
        }
        counter.textContent = current.toLocaleString();
        requestAnimationFrame(function() {
          setTimeout(increment, 30);
        });
      }
      increment();
    });
  }

  // === SCROLL REVEAL ===
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealElements.forEach(function(el) {
    revealObserver.observe(el);
  });

  // === TRIGGER COUNTERS ON STATS VISIBLE ===
  const heroStats = document.querySelector('.hero-stats');
  const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  if (heroStats) statsObserver.observe(heroStats);

  // === BEFORE/AFTER SLIDER ===
  const beforeAfter = document.getElementById('beforeAfter');
  if (beforeAfter) {
    const handle = document.getElementById('sliderHandle');
    const afterImg = beforeAfter.querySelector('.after-img');
    let isDragging = false;

    function updateSlider(x) {
      const rect = beforeAfter.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      afterImg.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      handle.style.left = pct + '%';
    }

    handle.addEventListener('mousedown', function(e) {
      isDragging = true;
      e.preventDefault();
    });
    handle.addEventListener('touchstart', function(e) {
      isDragging = true;
      e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
      if (!isDragging) return;
      updateSlider(e.clientX);
    });
    document.addEventListener('touchmove', function(e) {
      if (!isDragging) return;
      updateSlider(e.touches[0].clientX);
    }, { passive: true });

    document.addEventListener('mouseup', function() { isDragging = false; });
    document.addEventListener('touchend', function() { isDragging = false; });
  }

  // === FAQ ACCORDION ===
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function(item) {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', function() {
      const isActive = item.classList.contains('active');
      faqItems.forEach(function(i) { i.classList.remove('active'); });
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // === SMOOTH SCROLL FOR ANCHOR LINKS ===
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 10;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

})();
