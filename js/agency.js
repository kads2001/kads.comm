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
  const navLogo = document.getElementById('navLogo');
  const footerLogo = document.getElementById('footerLogo');
  const mobileBtn = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function updateNavLogo() {
    if (!navLogo) return;
    const isScrolled = siteHeader ? siteHeader.classList.contains('is-scrolled') : true;
    const isMenuOpen = siteHeader ? siteHeader.classList.contains('menu-open') : false;
    const useDarkBgLogo = !isScrolled && !isMenuOpen;
    navLogo.src = useDarkBgLogo
      ? 'assets/logos/kads-logo-compact-dark.svg'
      : 'assets/logos/kads-logo-compact-light.svg';
  }

  /* ------------------------------------------------------------------------
     1. Light Theme Lock (light version only)
     ------------------------------------------------------------------------ */
  root.setAttribute('data-theme', 'light');
  updateNavLogo();
  if (footerLogo) footerLogo.src = 'assets/logos/kads-logo-compact-dark.svg';
  try {
    localStorage.setItem('kads-agency-theme', 'light');
  } catch (_) {}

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
     9B. Reliable Background Video Autoplay Safeguard
     ------------------------------------------------------------------------ */
  const bgVideos = Array.from(document.querySelectorAll('video[autoplay]'));
  if (bgVideos.length) {
    const ensurePlay = (vid) => {
      vid.muted = true;
      vid.defaultMuted = true;
      vid.loop = true;
      vid.playsInline = true;
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };

    bgVideos.forEach((vid) => {
      ensurePlay(vid);
      vid.addEventListener('canplay', () => ensurePlay(vid), { once: true });
      vid.addEventListener('loadeddata', () => ensurePlay(vid), { once: true });
    });

    const unlockAutoplay = () => {
      bgVideos.forEach((vid) => {
        if (vid.paused) ensurePlay(vid);
      });
    };
    ['pointerdown', 'touchstart', 'scroll'].forEach((evt) => {
      window.addEventListener(evt, unlockAutoplay, { once: true, passive: true });
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) unlockAutoplay();
    });
  }

  /* ------------------------------------------------------------------------
     9C. Global High-Craft Interactions (3D Tilt, Glare, Magnetic, Stagger)
     ------------------------------------------------------------------------ */
  if (!prefersReduced) {
    // 1. Staggered Scroll-In for cards across grids
    const staggerGroups = [
      '.work-grid .work-card',
      '.matrix-grid .matrix-cell',
      '.process-grid .process-step',
      '.models-grid .model-card',
      '.industries-list .industry-item',
      '.archive-links .archive-item',
      '.service-deep-grid .service-deep-card'
    ];
    const staggerEls = [];
    staggerGroups.forEach((sel) => {
      document.querySelectorAll(sel).forEach((el, idx) => {
        el.classList.add('fx-stagger');
        el.style.transitionDelay = `${Math.min(idx * 70, 350)}ms`;
        staggerEls.push(el);
      });
    });

    if (staggerEls.length && 'IntersectionObserver' in window) {
      const stObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('fx-in');
              stObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      staggerEls.forEach((el) => stObserver.observe(el));
    } else {
      staggerEls.forEach((el) => el.classList.add('fx-in'));
    }

    // 2. Smooth 3D Cursor Tilt + Spotlight Glare (desktop fine pointer only)
    if (hasFinePointer) {
      const tiltSelectors = '.matrix-cell, .model-card, .process-step, .archive-item, .service-deep-card, .work-card';
      document.querySelectorAll(tiltSelectors).forEach((card) => {
        card.classList.add('fx-tilt');
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = (0.5 - py) * 5.5;
          const ry = (px - 0.5) * 6.5;
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        }, { passive: true });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });

      // 3. Magnetic pull on social icons & floating back-to-top button
      document.querySelectorAll('.social-link, #backToTop').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
          btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }, { passive: true });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     9D. Floating Right-Side Quick Enquiry Trigger & Slide-Over Modal Drawer
     ------------------------------------------------------------------------ */
  (() => {
    const dock = document.createElement('div');
    dock.className = 'enquiry-float-dock';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'floatingEnquiryBtn';
    btn.className = 'enquiry-float-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'quickEnquiryDrawer');
    btn.setAttribute('aria-label', 'Open quick enquiry form');
    btn.innerHTML = '<span>Enquire Now &bull; Let\'s Talk</span>';

    const waLink = document.createElement('a');
    waLink.className = 'enquiry-wa-btn';
    waLink.href = 'https://wa.me/?text=Hi%20KADS%20Digital%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project.';
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.setAttribute('aria-label', 'Chat with KADS on WhatsApp');
    waLink.setAttribute('title', 'Chat on WhatsApp');
    waLink.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.88 2.4 1.01 2.56c.12.17 1.74 2.66 4.22 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.12-.22-.18-.47-.3z"/></svg>';

    dock.appendChild(btn);
    dock.appendChild(waLink);

    const backdrop = document.createElement('div');
    backdrop.id = 'quickEnquiryBackdrop';
    backdrop.className = 'enquiry-backdrop';

    const drawer = document.createElement('aside');
    drawer.id = 'quickEnquiryDrawer';
    drawer.className = 'enquiry-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-labelledby', 'quickEnquiryTitle');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
      <div class="enquiry-drawer-head">
        <div>
          <span class="enquiry-drawer-eyebrow">Start a Project</span>
          <div id="quickEnquiryTitle" class="enquiry-drawer-title">Quick Enquiry</div>
          <span class="enquiry-drawer-sub">Senior team review within 24 business hours.</span>
        </div>
        <button id="quickEnquiryClose" type="button" class="enquiry-drawer-close" aria-label="Close enquiry form">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <form id="quickEnquiryForm" class="enquiry-drawer-body" novalidate>
        <div style="position:absolute;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;" aria-hidden="true">
          <label for="eqWebsiteUrl">Leave blank</label>
          <input id="eqWebsiteUrl" name="website_url" type="text" tabindex="-1" autocomplete="off">
        </div>
        <div class="form-field">
          <label>01. Interested In</label>
          <div class="enquiry-chip-row" role="group" aria-label="Select enquiry topic">
            <button type="button" class="enquiry-chip" aria-pressed="false">Marketing &amp; SEO</button>
            <button type="button" class="enquiry-chip" aria-pressed="false">Website / UI</button>
            <button type="button" class="enquiry-chip" aria-pressed="false">Software / App</button>
            <button type="button" class="enquiry-chip" aria-pressed="false">Automation</button>
            <button type="button" class="enquiry-chip" aria-pressed="false">Brand Identity</button>
          </div>
        </div>
        <div class="form-field">
          <label>02. Estimated Budget (INR)</label>
          <div class="enquiry-budget-row" role="group" aria-label="Select estimated budget">
            <button type="button" class="enquiry-budget-chip" data-budget="₹40k – ₹1L" aria-pressed="false">&#8377;40k &ndash; &#8377;1L</button>
            <button type="button" class="enquiry-budget-chip" data-budget="₹1L – ₹2.5L" aria-pressed="false">&#8377;1L &ndash; &#8377;2.5L</button>
            <button type="button" class="enquiry-budget-chip" data-budget="₹2.5L – ₹5L" aria-pressed="false">&#8377;2.5L &ndash; &#8377;5L</button>
            <button type="button" class="enquiry-budget-chip" data-budget="₹5L+" aria-pressed="false">&#8377;5L+</button>
          </div>
        </div>
        <div class="enquiry-two-col">
          <div id="eqFieldName" class="form-field">
            <label for="eqName">Your Name *</label>
            <input id="eqName" type="text" placeholder="Full name" autocomplete="name" required>
            <span class="form-error">Please enter your name.</span>
          </div>
          <div class="form-field">
            <label for="eqPhone">Phone / WhatsApp</label>
            <input id="eqPhone" type="tel" placeholder="+91 ..." autocomplete="tel">
          </div>
        </div>
        <div id="eqFieldEmail" class="form-field">
          <label for="eqEmail">Work Email *</label>
          <input id="eqEmail" type="email" placeholder="you@company.com" autocomplete="email" required>
          <span class="form-error">Please enter a valid email address.</span>
        </div>
        <div id="eqFieldMsg" class="form-field">
          <div class="label-row">
            <label for="eqMsg">Project Brief *</label>
            <span id="eqCharCounter" class="char-counter">0 / 10 min</span>
          </div>
          <textarea id="eqMsg" placeholder="Tell us briefly what you want to build or grow..." required></textarea>
          <span class="form-error">Please add a short message (10+ characters).</span>
        </div>
        <button type="submit" class="btn btn-dark" style="width:100%;justify-content:center;">Send Enquiry &rarr;</button>
        <div id="quickEnquiryStatus" class="enquiry-status" role="status" aria-live="polite"></div>
      </form>
      <div class="enquiry-drawer-foot">
        <div class="enquiry-foot-text">
          <strong>Prefer a quick chat?</strong>
          <span>Direct response on WhatsApp</span>
        </div>
        <a class="enquiry-foot-wa" href="https://wa.me/?text=Hi%20KADS%20Digital%20Solutions%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.88 2.4 1.01 2.56c.12.17 1.74 2.66 4.22 3.73.59.25 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.12-.22-.18-.47-.3z"/></svg>
          WhatsApp
        </a>
      </div>
    `;

    document.body.appendChild(dock);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    const closeBtn = drawer.querySelector('#quickEnquiryClose');
    const form = drawer.querySelector('#quickEnquiryForm');
    const status = drawer.querySelector('#quickEnquiryStatus');
    const chips = Array.from(drawer.querySelectorAll('.enquiry-chip'));
    const eqBudgetChips = Array.from(drawer.querySelectorAll('.enquiry-budget-chip'));
    const eqMsgEl = drawer.querySelector('#eqMsg');
    const eqCharCounter = drawer.querySelector('#eqCharCounter');
    let selectedEqBudget = '';
    let prevFocus = null;

    if (eqMsgEl && eqCharCounter) {
      eqMsgEl.addEventListener('input', () => {
        const len = eqMsgEl.value.trim().length;
        eqCharCounter.textContent = `${len} / 10 min`;
        eqCharCounter.classList.toggle('ready', len >= 10);
      });
    }

    eqBudgetChips.forEach((b) => {
      b.addEventListener('click', () => {
        const active = b.getAttribute('aria-pressed') === 'true';
        eqBudgetChips.forEach((x) => x.setAttribute('aria-pressed', 'false'));
        if (!active) {
          b.setAttribute('aria-pressed', 'true');
          selectedEqBudget = b.getAttribute('data-budget') || '';
        } else {
          selectedEqBudget = '';
        }
      });
    });

    const setDrawerOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        prevFocus = document.activeElement;
        if (closeBtn) closeBtn.focus();
      } else if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };

    btn.addEventListener('click', () => setDrawerOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
    backdrop.addEventListener('click', () => setDrawerOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawerOpen(false);
    });

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const pressed = chip.getAttribute('aria-pressed') === 'true';
        chip.setAttribute('aria-pressed', String(!pressed));
      });
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const hp = form.querySelector('[name="website_url"]');
        if (hp && hp.value.trim() !== '') {
          form.reset();
          return;
        }
        const nameEl = form.querySelector('#eqName');
        const emailEl = form.querySelector('#eqEmail');
        const msgEl = form.querySelector('#eqMsg');
        const fName = form.querySelector('#eqFieldName');
        const fEmail = form.querySelector('#eqFieldEmail');
        const fMsg = form.querySelector('#eqFieldMsg');

        const nameVal = (nameEl.value || '').trim();
        const emailVal = (emailEl.value || '').trim();
        const msgVal = (msgEl.value || '').trim();

        let ok = true;
        fName.classList.toggle('has-error', !nameVal);
        if (!nameVal) ok = false;
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
        fEmail.classList.toggle('has-error', !emailOk);
        if (!emailOk) ok = false;
        fMsg.classList.toggle('has-error', msgVal.length < 10);
        if (msgVal.length < 10) ok = false;

        if (!ok) {
          status.classList.remove('show');
          return;
        }

        const picked = chips
          .filter((c) => c.getAttribute('aria-pressed') === 'true')
          .map((c) => c.textContent.trim());
        const topic = picked.length ? ` (${picked.join(', ')})` : '';
        const bText = selectedEqBudget ? ` · Budget: ${selectedEqBudget}` : '';
        status.textContent = `Thank you, ${nameVal}. Your enquiry${topic}${bText} has been validated locally. Connect this form to your backend endpoint when deploying.`;
        status.classList.add('show');
        form.reset();
        chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
        eqBudgetChips.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        selectedEqBudget = '';
        if (eqCharCounter) {
          eqCharCounter.textContent = '0 / 10 min';
          eqCharCounter.classList.remove('ready');
        }
      });
    }
  })();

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
