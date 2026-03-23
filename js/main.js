/**
 * main.js — Wati Landing Page Interactions
 * Covers: navigation, hero tabs, mobile menu, scroll effects, reveal animations
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────
     1. Utility helpers
  ───────────────────────────────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ─────────────────────────────────────────────────────────
     2. Sticky header — add shadow on scroll
  ───────────────────────────────────────────────────────── */
  function initStickyHeader() {
    const header = $('#header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('header--scrolled', window.scrollY > 20);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  }

  /* ─────────────────────────────────────────────────────────
     3. Mobile hamburger menu
  ───────────────────────────────────────────────────────── */
  function initMobileMenu() {
    const hamburger = $('#navHamburger');
    const menu = $('#navMenu');
    if (!hamburger || !menu) return;

    hamburger.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('nav__menu--open');
      hamburger.classList.toggle('nav__hamburger--open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove('nav__menu--open');
        hamburger.classList.remove('nav__hamburger--open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    // Close menu on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        menu.classList.remove('nav__menu--open');
        hamburger.classList.remove('nav__hamburger--open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ─────────────────────────────────────────────────────────
     4. Desktop dropdown menus (keyboard + click accessible)
  ───────────────────────────────────────────────────────── */
  function initDropdowns() {
    const dropdownItems = $$('.nav__item--dropdown');

    dropdownItems.forEach((item) => {
      const trigger = $('.nav__link--dropdown', item);
      if (!trigger) return;

      // Toggle on button click (touch / click devices)
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = item.classList.toggle('nav__item--open');
        trigger.setAttribute('aria-expanded', String(isOpen));

        // Close other dropdowns
        dropdownItems.forEach((other) => {
          if (other !== item) {
            other.classList.remove('nav__item--open');
            const otherTrigger = $('.nav__link--dropdown', other);
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
          }
        });
      });

      // Hover intent for desktop
      item.addEventListener('mouseenter', () => {
        if (window.innerWidth > 768) {
          item.classList.add('nav__item--open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });

      item.addEventListener('mouseleave', () => {
        if (window.innerWidth > 768) {
          item.classList.remove('nav__item--open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close all dropdowns on outside click
    document.addEventListener('click', () => {
      dropdownItems.forEach((item) => {
        item.classList.remove('nav__item--open');
        const trigger = $('.nav__link--dropdown', item);
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     5. Hero tab switcher
  ───────────────────────────────────────────────────────── */
  function initHeroTabs() {
    const tabNav = $('.hero__tab-nav');
    if (!tabNav) return;

    const tabBtns = $$('.hero__tab-btn', tabNav);
    const tabPanels = $$('.hero__tab-panel');

    function activateTab(targetTab) {
      tabBtns.forEach((btn) => {
        const isActive = btn.dataset.tab === targetTab;
        btn.classList.toggle('hero__tab-btn--active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      tabPanels.forEach((panel) => {
        const isActive = panel.id === `tab-${targetTab}`;
        panel.classList.toggle('hero__tab-panel--active', isActive);
      });
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => activateTab(btn.dataset.tab));

      // Keyboard navigation (Left/Right arrow keys)
      btn.addEventListener('keydown', (e) => {
        const current = tabBtns.indexOf(btn);
        let next = current;

        if (e.key === 'ArrowRight') next = (current + 1) % tabBtns.length;
        else if (e.key === 'ArrowLeft') next = (current - 1 + tabBtns.length) % tabBtns.length;
        else return;

        e.preventDefault();
        tabBtns[next].focus();
        activateTab(tabBtns[next].dataset.tab);
      });
    });

    // Auto-rotate tabs every 4 seconds
    let autoRotateTimer = null;
    const tabNames = tabBtns.map((b) => b.dataset.tab);
    let currentIndex = 0;

    function startAutoRotate() {
      autoRotateTimer = setInterval(() => {
        currentIndex = (currentIndex + 1) % tabNames.length;
        activateTab(tabNames[currentIndex]);
      }, 4000);
    }

    function stopAutoRotate() {
      clearInterval(autoRotateTimer);
    }

    startAutoRotate();

    // Pause on hover / focus
    const tabsContainer = $('.hero__tabs');
    if (tabsContainer) {
      tabsContainer.addEventListener('mouseenter', stopAutoRotate);
      tabsContainer.addEventListener('focusin',    stopAutoRotate);
      tabsContainer.addEventListener('mouseleave', startAutoRotate);
      tabsContainer.addEventListener('focusout',   startAutoRotate);
    }

    // Stop on manual click
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopAutoRotate();
        currentIndex = tabNames.indexOf(btn.dataset.tab);
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     6. Scroll reveal (Intersection Observer)
  ───────────────────────────────────────────────────────── */
  function initScrollReveal() {
    // Add js-reveal class to elements we want to animate
    const selectors = [
      '.core__text',
      '.core__channels',
      '.ai-card',
      '.solution',
      '.integrations__header',
      '.integrations__grid',
      '.trust__stat',
      '.testimonial-card',
      '.cta-banner__content',
    ];

    selectors.forEach((sel) => {
      $$(sel).forEach((el, idx) => {
        el.classList.add('js-reveal');
        if (idx === 1) el.classList.add('js-reveal--delay-1');
        if (idx === 2) el.classList.add('js-reveal--delay-2');
        if (idx === 3) el.classList.add('js-reveal--delay-3');
      });
    });

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all immediately if IO not supported
      $$('.js-reveal').forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    $$('.js-reveal').forEach((el) => observer.observe(el));
  }

  /* ─────────────────────────────────────────────────────────
     7. Smooth scroll for anchor links
  ───────────────────────────────────────────────────────── */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href').slice(1);
        if (!targetId) return;
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        const headerOffset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ─────────────────────────────────────────────────────────
     8. Animated counters for stat sections
  ───────────────────────────────────────────────────────── */
  function initCounters() {
    const statElements = $$('.trust__stat-value');

    const parseValue = (text) => {
      const clean = text.replace(/[^0-9.]/g, '');
      return parseFloat(clean) || 0;
    };

    const formatValue = (original, val) => {
      if (original.includes('B+')) return `${val.toFixed(0)}B+`;
      if (original.includes('%'))  return `${val.toFixed(1)}%`;
      if (original.includes('K+')) return `${val.toFixed(0)}K+`;
      if (original.includes('+'))  return `${val.toFixed(0)}+`;
      return String(val);
    };

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          const original = el.textContent.trim();
          const target = parseValue(original);
          if (!target) return;

          let start = 0;
          const duration = 1800;
          const startTime = performance.now();

          function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = start + (target - start) * eased;
            el.textContent = formatValue(original, current);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = original; // ensure exact final value
          }

          requestAnimationFrame(update);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    statElements.forEach((el) => observer.observe(el));
  }

  /* ─────────────────────────────────────────────────────────
     9. CTA buttons — demo modal stub (prevent nav)
  ───────────────────────────────────────────────────────── */
  function initCTAButtons() {
    const demoButtons = $$('[href="#"], .btn');

    demoButtons.forEach((btn) => {
      if (btn.getAttribute('href') === '#') {
        btn.addEventListener('click', (e) => {
          // Only prevent default for non-anchor links within page
          // Real implementation would open a modal/form
        });
      }
    });
  }

  /* ─────────────────────────────────────────────────────────
     10. Progress bar fills — trigger on scroll into view
  ───────────────────────────────────────────────────────── */
  function initProgressBars() {
    const bars = $$('.solution__preview-metric-fill');
    if (!('IntersectionObserver' in window)) return;

    // Store original widths and reset to 0
    bars.forEach((bar) => {
      bar.dataset.targetWidth = bar.style.width || '0%';
      bar.style.width = '0%';
      bar.style.transition = 'width 1s ease .2s';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.targetWidth;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    bars.forEach((bar) => observer.observe(bar));
  }

  /* ─────────────────────────────────────────────────────────
     Init all modules
  ───────────────────────────────────────────────────────── */
  function init() {
    initStickyHeader();
    initMobileMenu();
    initDropdowns();
    initHeroTabs();
    initScrollReveal();
    initSmoothScroll();
    initCounters();
    initCTAButtons();
    initProgressBars();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
