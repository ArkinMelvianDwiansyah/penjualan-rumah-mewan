/**
 * Hearthaven Smooth Scroll (Lenis) & Purposeful Motion (GSAP + ScrollTrigger)
 * Strictly honors prefers-reduced-motion and ensures zero-bounce anchor navigation.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenisInstance = null;
  let fallbackScrollRaf = null;

  // Smooth cubic ease-in-out with zero overshoot/bounce
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function initSmoothScroll() {
    if (prefersReducedMotion || typeof Lenis === 'undefined') {
      return;
    }

    lenisInstance = new Lenis({
      duration: 0.95,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2
    });

    window.hearthavenLenis = lenisInstance;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  /**
   * Computes exact vertical destination for a section and scrolls smoothly with zero bounce.
   */
  function scrollToSection(selector, onComplete) {
    const target = document.querySelector(selector);
    if (!target) {
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    const header = document.querySelector('header');
    const headerOffset = selector === '#home' ? 0 : (header ? header.offsetHeight + 12 : 84);
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const rawTargetY = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const targetY = Math.min(maxScroll, Math.max(0, Math.round(rawTargetY)));

    if (prefersReducedMotion) {
      window.scrollTo(0, targetY);
      if (typeof onComplete === 'function') onComplete();
      return;
    }

    if (lenisInstance) {
      lenisInstance.scrollTo(targetY, {
        duration: 0.85,
        easing: easeInOutCubic,
        force: true,
        lock: false,
        onComplete: () => {
          if (typeof onComplete === 'function') onComplete();
        }
      });
      return;
    }

    // Smooth rAF fallback if Lenis is unavailable
    if (fallbackScrollRaf) cancelAnimationFrame(fallbackScrollRaf);
    const startY = window.scrollY;
    const delta = targetY - startY;
    const duration = 680;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + delta * easeInOutCubic(progress));
      if (progress < 1) {
        fallbackScrollRaf = requestAnimationFrame(step);
      } else {
        fallbackScrollRaf = null;
        if (typeof onComplete === 'function') onComplete();
      }
    };
    fallbackScrollRaf = requestAnimationFrame(step);
  }

  window.hearthavenScrollTo = scrollToSection;

  function bindSmoothAnchors() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      // Links handled directly by Alpine's navigateTo() handle their own scroll & state lock
      if (link.hasAttribute('data-nav-managed')) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      if (event.detail > 0) link.blur();
      scrollToSection(href);
    });
  }

  function initOrchestratedMotion() {
    if (prefersReducedMotion || typeof gsap === 'undefined') {
      return;
    }

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Single orchestrated hero entrance on load
    const heroElements = document.querySelectorAll('[data-hero-enter]');
    if (heroElements.length) {
      gsap.from(heroElements, {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    if (typeof ScrollTrigger === 'undefined') return;

    // 2. Metric count-up once when the stats strip enters view
    document.querySelectorAll('[data-stat-target]').forEach((el) => {
      const targetVal = Number(el.getAttribute('data-stat-target')) || 0;
      const suffix = el.getAttribute('data-stat-suffix') || '';
      const counter = { val: 0 };

      ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(counter, {
            val: targetVal,
            duration: 1.15,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.round(counter.val).toLocaleString('en-US') + suffix;
            }
          });
        }
      });
    });

    // 3. Restrained opacity + subtle reveal for editorial blocks (kept small so layout never shifts)
    document.querySelectorAll('[data-reveal]').forEach((section) => {
      gsap.from(section, {
        y: 16,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 88%',
          once: true
        }
      });
    });

    // 4. Subtle parallax depth on full-bleed pre-footer architectural backdrop
    const ctaBg = document.querySelector('[data-parallax-bg]');
    if (ctaBg) {
      gsap.fromTo(
        ctaBg,
        { scale: 1.08, yPercent: -3 },
        {
          scale: 1.02,
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: ctaBg.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    bindSmoothAnchors();
    initOrchestratedMotion();
  });
})();
