// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initTypingAnimation();
  initScrollReveal();
  initCardTilt();
  initActiveNav();
  initSketchAnimation();
});

// ===== Navbar scroll effect =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ===== Mobile hamburger menu =====
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ===== Typing animation =====
function initTypingAnimation() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'Data Analytics',
    'Data Science',
    'Business Intelligence',
    'Data Visualization'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  type();
}

// ===== Scroll reveal (Intersection Observer) =====
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ===== 3D Card tilt on hover =====
function initCardTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
}

// ===== Active nav link on scroll =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-80px 0px -50% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

// ===== Sketch chart draw-in animation =====
function initSketchAnimation() {
  const bars = document.querySelectorAll('.sketch-bar:not(.sketch-bar-outline)');
  const outlines = document.querySelectorAll('.sketch-bar-outline');
  const trendLine = document.querySelector('.sketch-trend-line');
  const trendDot = document.querySelector('.sketch-trend-dot');
  const doodles = document.querySelectorAll('.sketch-doodle-star, .sketch-squiggle, .sketch-doodle-circle');

  // Set initial states - bars start from bottom (height=0)
  bars.forEach(bar => {
    const h = parseFloat(bar.getAttribute('height'));
    const y = parseFloat(bar.getAttribute('y'));
    bar.dataset.targetH = h;
    bar.dataset.targetY = y;
    bar.setAttribute('height', 0);
    bar.setAttribute('y', y + h);
    bar.style.opacity = '0';
  });

  outlines.forEach(ol => {
    const h = parseFloat(ol.getAttribute('height'));
    const y = parseFloat(ol.getAttribute('y'));
    ol.dataset.targetH = h;
    ol.dataset.targetY = y;
    ol.setAttribute('height', 0);
    ol.setAttribute('y', y + h);
    ol.style.opacity = '0';
  });

  if (trendLine) {
    const len = trendLine.getTotalLength();
    trendLine.style.strokeDasharray = len;
    trendLine.style.strokeDashoffset = len;
  }

  if (trendDot) trendDot.style.opacity = '0';
  doodles.forEach(d => { d.style.opacity = '0'; });

  const frame = document.querySelector('.sketchbook-frame');
  if (!frame) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSketch(bars, outlines, trendLine, trendDot, doodles);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(frame);
}

function animateSketch(bars, outlines, trendLine, trendDot, doodles) {
  // Grow bars one by one
  bars.forEach((bar, i) => {
    setTimeout(() => {
      const h = bar.dataset.targetH;
      const y = bar.dataset.targetY;
      bar.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      bar.style.opacity = '0.5';
      bar.setAttribute('height', h);
      bar.setAttribute('y', y);
    }, i * 180);
  });

  outlines.forEach((ol, i) => {
    setTimeout(() => {
      const h = ol.dataset.targetH;
      const y = ol.dataset.targetY;
      ol.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
      ol.style.opacity = '0.6';
      ol.setAttribute('height', h);
      ol.setAttribute('y', y);
    }, i * 180 + 80);
  });

  // Draw trend line
  if (trendLine) {
    setTimeout(() => {
      trendLine.style.transition = 'stroke-dashoffset 1s ease-in-out';
      trendLine.style.strokeDashoffset = '0';
    }, bars.length * 180 + 200);
  }

  // Show trend dot
  if (trendDot) {
    setTimeout(() => {
      trendDot.style.transition = 'opacity 0.4s ease';
      trendDot.style.opacity = '0.8';
    }, bars.length * 180 + 900);
  }

  // Fade in doodles
  doodles.forEach((d, i) => {
    setTimeout(() => {
      d.style.transition = 'opacity 0.5s ease';
      d.style.opacity = '';
    }, bars.length * 180 + 1100 + i * 120);
  });
}
