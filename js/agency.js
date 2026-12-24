/**
 * KADS Digital Solutions — Agency Website Interactions
 * Zero-dependency vanilla JS for theme parity, navigation drawer,
 * filterable work showcase, case-concept detail drawer, interactive
 * capability preview, scroll reveals, and inquiry form validation.
 */
(() => {
  'use strict';

  const root = document.documentElement;
  const siteHeader = document.querySelector('.site-header');
  const themeBtn = document.getElementById('themeToggle');
  const navLogo = document.getElementById('navLogo');
  const footerLogo = document.getElementById('footerLogo');
  const mobileBtn = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function updateNavLogo() {
    if (!navLogo) return;
    const isDark = root.getAttribute('data-theme') === 'dark';
    const isScrolled = siteHeader ? siteHeader.classList.contains('is-scrolled') : true;
    const isMenuOpen = siteHeader ? siteHeader.classList.contains('menu-open') : false;
    const useDarkBgLogo = isDark || (!isScrolled && !isMenuOpen);
    navLogo.src = useDarkBgLogo
      ? 'assets/logos/kads-logo-compact-dark.svg'
      : 'assets/logos/kads-logo-compact-light.svg';
  }

  /* ------------------------------------------------------------------------
     1. Dual-Mode Theme Switcher (persisted in localStorage)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const isDark = theme === 'dark';

    updateNavLogo();
    if (footerLogo) footerLogo.src = 'assets/logos/kads-logo-compact-dark.svg';

    if (themeBtn) {
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.innerHTML = isDark
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }

    try {
      localStorage.setItem('kads-agency-theme', theme);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  let initialTheme = 'light';
  try {
    const saved = localStorage.getItem('kads-agency-theme');
    if (saved === 'dark' || saved === 'light') initialTheme = saved;
  } catch (_) {}
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setMobileMenu(open) {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.classList.toggle('open', open);
    if (siteHeader) siteHeader.classList.toggle('menu-open', open);
    updateNavLogo();
    mobileBtn.setAttribute('aria-expanded', String(open));
    mobileBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      setMobileMenu(!mobileDrawer.classList.contains('open'));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Selected Work — Filter + Slide-Over Detail Drawer
     ------------------------------------------------------------------------ */
  const workData = {
    software: {
      eyebrow: '01 / Product Engineering',
      title: 'Mobile & Operations Software Architecture',
      image: 'assets/images/work-software.jpg',
      alt: 'Matte-black smartphones and dark tablet displaying modular dashboard wireframes on honed slate stone',
      desc: 'An end-to-end engineering blueprint for teams building customer-facing mobile apps paired with high-reliability operational consoles. We architect APIs, authentication, offline resilience, and synchronized design systems under one roof.',
      deliverables: 'iOS & Android Apps, Cloud Backend, API Specification, Admin Console',
      approach: 'Component-driven UI, modular microservices, automated testing pipelines',
      idealFor: 'Funded startups and growth-stage businesses launching core digital products'
    },
    platform: {
      eyebrow: '02 / Web Platforms',
      title: 'Editorial Web & SaaS Platform Systems',
      image: 'assets/images/work-web-platform.jpg',
      alt: 'Silver laptop on travertine table displaying clean minimalist editorial web layout beside drafting sheets',
      desc: 'High-clarity web applications, customer portals, and marketing platforms engineered for speed, accessibility, and editorial authority. Built on clean semantic foundations with structured content workflows.',
      deliverables: 'Responsive Web App, Design System, CMS Integration, Technical SEO',
      approach: 'Mobile-first UX architecture, WCAG AA contrast parity, Core Web Vitals tuning',
      idealFor: 'B2B companies, service firms, and SaaS teams modernizing digital presence'
    },
    automation: {
      eyebrow: '03 / Custom Automation',
      title: 'Workflow Automation & Systems Integration',
      image: 'assets/images/work-automation.jpg',
      alt: 'Interlocking anodized charcoal aluminum, frosted glass, and indigo prism blocks representing workflow automation',
      desc: 'Tailored internal tools and middleware that eliminate repetitive manual operations. We connect CRMs, billing tools, ERP systems, and custom databases into reliable, auditable automated workflows.',
      deliverables: 'Process Audit, Custom Internal Tools, Webhook & ERP Connectors, Monitoring',
      approach: 'Fault-tolerant queues, clear operator dashboards, maintainable documentation',
      idealFor: 'Operations-heavy teams replacing spreadsheets and fragmented SaaS tools'
    },
    brand: {
      eyebrow: '04 / Brand & Identity',
      title: 'Comprehensive Brand Identity & Collateral',
      image: 'assets/images/work-brand-identity.jpg',
      alt: 'Overhead flat-lay of matte obsidian business cards, embossed letterhead, journal, and metal pen on linen',
      desc: 'Timeless visual identity systems designed to scale effortlessly from a 16px browser favicon to print stationery and executive pitch decks. Every deliverable ships in clean vector formats with clear usage rules.',
      deliverables: 'Logo Suite, Color & Type Tokens, Brand Guidelines, Stationery, Pitch Deck',
      approach: 'Geometric precision, dual-mode digital parity, font-independent SVG production',
      idealFor: 'Founders launching new ventures or established companies repositioning'
    }
  };

  const filterButtons = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      workCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.hidden = !show;
      });
    });
  });

  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('detailDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerEyebrow = document.getElementById('drawerEyebrow');
  const drawerImg = document.getElementById('drawerImg');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerDesc = document.getElementById('drawerDesc');
  const drawerDeliverables = document.getElementById('drawerDeliverables');
  const drawerApproach = document.getElementById('drawerApproach');
  const drawerIdeal = document.getElementById('drawerIdeal');
  let lastFocused = null;

  function openProjectDrawer(key) {
    const item = workData[key];
    if (!item || !drawer || !backdrop) return;
    lastFocused = document.activeElement;

    drawerEyebrow.textContent = item.eyebrow;
    drawerImg.src = item.image;
    drawerImg.alt = item.alt;
    drawerTitle.textContent = item.title;
    drawerDesc.textContent = item.desc;
    drawerDeliverables.textContent = item.deliverables;
    drawerApproach.textContent = item.approach;
    drawerIdeal.textContent = item.idealFor;

    backdrop.classList.add('open');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  }

  function closeProjectDrawer() {
    if (!drawer || !backdrop) return;
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  workCards.forEach((card) => {
    card.addEventListener('click', () => {
      openProjectDrawer(card.getAttribute('data-project'));
    });
  });

  if (drawerClose) drawerClose.addEventListener('click', closeProjectDrawer);
  if (backdrop) backdrop.addEventListener('click', closeProjectDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer && drawer.classList.contains('open')) closeProjectDrawer();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     4. Capabilities Accordion + Dynamic Preview Image
     ------------------------------------------------------------------------ */
  const capRows = document.querySelectorAll('.capability-row');
  const previewImg = document.getElementById('capabilityPreviewImg');
  const previewLabel = document.getElementById('capabilityPreviewLabel');
  const previewMeta = document.getElementById('capabilityPreviewMeta');

  function activateCapability(row) {
    const trigger = row.querySelector('.capability-trigger');
    const imgSrc = row.getAttribute('data-img');
    const label = row.getAttribute('data-label');
    const meta = row.getAttribute('data-meta');

    capRows.forEach((r) => {
      r.classList.remove('active');
      const t = r.querySelector('.capability-trigger');
      if (t) t.setAttribute('aria-expanded', 'false');
    });

    row.classList.add('active');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');

    if (previewImg && imgSrc && !previewImg.src.endsWith(imgSrc)) {
      previewImg.classList.add('is-swapping');
      window.setTimeout(() => {
        previewImg.src = imgSrc;
        previewImg.alt = label || 'KADS capability visual';
        if (previewLabel) previewLabel.textContent = label || '';
        if (previewMeta) previewMeta.textContent = meta || '';
        previewImg.classList.remove('is-swapping');
      }, 150);
    }
  }

  capRows.forEach((row) => {
    const trigger = row.querySelector('.capability-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => activateCapability(row));
  });

  /* ------------------------------------------------------------------------
     5. Project Inquiry Form & Scope Chips
     ------------------------------------------------------------------------ */
  const scopeChips = document.querySelectorAll('.scope-chip');
  const selectedScopesInput = document.getElementById('selectedScopes');
  const inquiryForm = document.getElementById('inquiryForm');
  const formStatus = document.getElementById('formStatus');

  scopeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const pressed = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', String(!pressed));
      if (selectedScopesInput) {
        const active = Array.from(scopeChips)
          .filter((c) => c.getAttribute('aria-pressed') === 'true')
          .map((c) => c.textContent.trim());
        selectedScopesInput.value = active.join(', ');
      }
    });
  });

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Honeypot bot protection — silently ignore automated submissions
      const honeypot = inquiryForm.querySelector('[name="website_url"]');
      if (honeypot && honeypot.value.trim() !== '') {
        inquiryForm.reset();
        return;
      }
      let valid = true;

      const nameField = document.getElementById('fieldName');
      const emailField = document.getElementById('fieldEmail');
      const briefField = document.getElementById('fieldBrief');

      const nameVal = document.getElementById('inputName').value.trim();
      const emailVal = document.getElementById('inputEmail').value.trim();
      const briefVal = document.getElementById('inputBrief').value.trim();

      if (!nameVal) {
        nameField.classList.add('has-error');
        valid = false;
      } else {
        nameField.classList.remove('has-error');
      }

      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        emailField.classList.add('has-error');
        valid = false;
      } else {
        emailField.classList.remove('has-error');
      }

      if (briefVal.length < 15) {
        briefField.classList.add('has-error');
        valid = false;
      } else {
        briefField.classList.remove('has-error');
      }

      if (!valid) {
        if (formStatus) formStatus.classList.remove('show');
        return;
      }

      if (formStatus) {
        const scopeText = selectedScopesInput && selectedScopesInput.value
          ? ` regarding ${selectedScopesInput.value}`
          : '';
        formStatus.textContent = `Thank you, ${nameVal}. Your project brief${scopeText} has been validated locally. Connect this form to your preferred backend endpoint or email service when deploying.`;
        formStatus.classList.add('show');
      }
      inquiryForm.reset();
      scopeChips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
      if (selectedScopesInput) selectedScopesInput.value = '';
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const t = other.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Preloader Curtain, Scroll Progress, Parallax, Cursor & Magnetic UI
     ------------------------------------------------------------------------ */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  const preloaderBar = document.getElementById('preloaderBar');

  function finishPreloader() {
    if (preloader) preloader.classList.add('done');
    document.body.classList.add('is-ready');
  }

  if (preloader && !prefersReduced) {
    let progress = 0;
    const step = () => {
      progress = Math.min(100, progress + (progress < 65 ? 4 : 3));
      if (preloaderCount) preloaderCount.textContent = String(progress).padStart(2, '0');
      if (preloaderBar) preloaderBar.style.width = `${progress}%`;
      if (progress < 100) {
        window.setTimeout(step, 95);
      } else {
        window.setTimeout(finishPreloader, 750);
      }
    };
    window.setTimeout(step, 180);
  } else {
    finishPreloader();
  }

  /* Scroll Progress Hairline & Smooth Image Parallax */
  const scrollProgress = document.getElementById('scrollProgress');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  let ticking = false;

  function onScrollFrame() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (siteHeader) {
      const scrolled = scrollTop > 40;
      if (siteHeader.classList.contains('is-scrolled') !== scrolled) {
        siteHeader.classList.toggle('is-scrolled', scrolled);
        updateNavLogo();
      }
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    if (!prefersReduced && parallaxEls.length) {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom > -100 && rect.top < vh + 100) {
          const speed = parseFloat(el.getAttribute('data-parallax')) || 0.08;
          const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
          el.style.transform = `scale(1.08) translate3d(0, ${offset.toFixed(2)}px, 0)`;
        }
      });
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });
  onScrollFrame();

  /* Custom Precision Cursor & Magnetic Buttons (fine pointer devices) */
  const cursor = document.getElementById('customCursor');
  const cursorText = document.getElementById('cursorLabelText');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursor && hasFinePointer && !prefersReduced) {
    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.classList.add('active');
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
    });

    const animateCursor = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cursor.style.left = `${cx.toFixed(1)}px`;
      cursor.style.top = `${cy.toFixed(1)}px`;
      window.requestAnimationFrame(animateCursor);
    };
    window.requestAnimationFrame(animateCursor);

    document.querySelectorAll('[data-cursor-label]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (cursorText) cursorText.textContent = el.getAttribute('data-cursor-label');
        cursor.classList.remove('is-link');
        cursor.classList.add('is-label');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-label');
      });
    });

    document.querySelectorAll('a, button:not([data-cursor-label])').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (!cursor.classList.contains('is-label')) cursor.classList.add('is-link');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-link');
      });
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate3d(${(relX * 0.16).toFixed(1)}px, ${(relY * 0.22).toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Active Navigation Scroll-Spy & Back to Top
     ------------------------------------------------------------------------ */
  const spyLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const spySections = spyLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (spySections.length && 'IntersectionObserver' in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            spyLinks.forEach((link) => {
              if (link.getAttribute('href') === id) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    spySections.forEach((sec) => spyObserver.observe(sec));
  }

  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';
    backToTopBtn.setAttribute('aria-label', 'Scroll back to top');
    backToTopBtn.setAttribute('title', 'Back to top');

    const syncBackToTop = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      backToTopBtn.classList.toggle('is-visible', scrollTop > 280);
    };
    window.addEventListener('scroll', syncBackToTop, { passive: true });
    syncBackToTop();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     9. Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     10. Casual Source / Inspect Deterrence & Console Silencing
         (Note: Browsers must receive HTML/CSS/JS to render pages, so this
         deters casual inspection rather than replacing server-side security.)
     ------------------------------------------------------------------------ */
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target && e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });

  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toUpperCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;
    const isDevTools =
      key === 'F12' ||
      (ctrlOrMeta && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) ||
      (e.metaKey && e.altKey && ['I', 'J', 'C', 'U'].includes(key)) ||
      (ctrlOrMeta && ['U', 'S'].includes(key));

    if (isDevTools) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  });

  try {
    const noop = () => {};
    ['log', 'debug', 'info', 'warn', 'table', 'trace', 'dir'].forEach((m) => {
      if (typeof console[m] === 'function') console[m] = noop;
    });
    if (typeof console.clear === 'function') console.clear();
  } catch (_) {}
})();
