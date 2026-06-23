'use strict';

// ============================================
// Sabrina Carpenter Fan Page
// Scroll reveal animations + golden star particles
// ============================================

// ============================================
// Scroll Reveal Animations (IntersectionObserver)
// ============================================
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  var revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

  if (!revealElements.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
})();

// ============================================
// Golden Star Particles (Canvas)
// ============================================
(function () {
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  var canvas = document.getElementById('particles');
  if (!canvas) return;

  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var width, height;
  var particles = [];
  var PARTICLE_COUNT = 80;

  function resize() {
    var rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = width;
    canvas.height = height;
  }

  function Particle(initial) {
    this.reset(initial);
  }

  Particle.prototype.reset = function (initial) {
    this.x = Math.random() * width;
    this.y = initial ? Math.random() * height : height + 10;
    this.size = Math.random() * 3 + 1;
    this.speedY = Math.random() * 0.3 + 0.15;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.45 + 0.2;
    this.flickerSpeed = Math.random() * 0.02 + 0.005;
    this.flickerOffset = Math.random() * Math.PI * 2;
    this.goldenHue = Math.random() * 15 + 35; // warm gold — pops on powder blue
  };

  Particle.prototype.update = function () {
    this.y -= this.speedY;
    this.x += this.speedX + Math.sin(this.y * 0.01 + this.flickerOffset) * 0.1;
    this.opacity = 0.2 + Math.abs(Math.sin(Date.now() * this.flickerSpeed + this.flickerOffset)) * 0.55;

    if (this.y < -10 || this.x < -10 || this.x > width + 10) {
      this.reset(false);
    }
  };

  Particle.prototype.draw = function (ctx) {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = 'hsl(' + this.goldenHue + ', 60%, 70%)';

    // Draw a 4-point star shape
    var cx = this.x;
    var cy = this.y;
    var r = this.size;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 0.3, cy - r * 0.3);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx + r * 0.3, cy + r * 0.3);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r * 0.3, cy + r * 0.3);
    ctx.lineTo(cx - r, cy);
    ctx.lineTo(cx - r * 0.3, cy - r * 0.3);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  };

  // Initialize
  resize();
  for (var i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle(true));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(ctx);
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  animate();
})();
