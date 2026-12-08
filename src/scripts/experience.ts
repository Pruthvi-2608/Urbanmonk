import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, hover, press, scroll } from 'motion';
import { SITE } from '../data/urbanmonk';

declare global {
  interface Window {
    __umLenis?: Lenis;
  }
}

export function initUrbanMonkExperience() {
  const reduced = false;
  gsap.registerPlugin(ScrollTrigger);

  // 1. Lenis smooth inertial scrolling synced with GSAP ScrollTrigger
  let lenis: Lenis | undefined;
  try {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    window.__umLenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } catch {
    // Fallback to native scrolling if Lenis initialization fails
  }

  // Smooth anchor scrolling
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target as HTMLElement, { offset: -70 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Header elevation on scroll
  const header = document.getElementById('site-header');
  if (header && lenis) {
    lenis.on('scroll', ({ scroll: y }: { scroll: number }) => {
      if (y > 24) {
        header.classList.add('shadow-sm', 'bg-[#F1EAD8]/95');
      } else {
        header.classList.remove('shadow-sm', 'bg-[#F1EAD8]/95');
      }
    });
  }

  // 2. Motion scroll-linked top progress ribbon
  try {
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: 'linear' }));
    }
  } catch {
    // Non-blocking
  }

  // Interactive widgets & mobile drawer
  initMobileNavDrawer(reduced);
  initHeroSceneSwitcher(reduced);
  initRitualDial(reduced);
  initSpacesExplorer(reduced);
  initMenuAndTable(reduced);
  initExperienceDeck();
  initGalleryAndLightbox(reduced);
  initReviewsCarousel(reduced);
  initFaqAccordion(reduced);
  if (lenis) {
    initBookingModal(lenis, reduced);
  } else {
    initBookingModal(undefined, reduced);
  }

  // 3. Motion tactile spring hover/press on buttons
  try {
    document.querySelectorAll<HTMLElement>('.motion-btn').forEach((btn) => {
      hover(btn, () => {
        animate(btn, { y: -2, scale: 1.015 }, { duration: 0.22, ease: 'easeOut' });
        return () => animate(btn, { y: 0, scale: 1 }, { duration: 0.2, ease: 'easeOut' });
      });
      press(btn, () => {
        animate(btn, { scale: 0.97 }, { duration: 0.1 });
        return () => animate(btn, { scale: 1 }, { duration: 0.16 });
      });
    });
  } catch {
    // Non-blocking
  }

  // 4. Hero entrance choreography
  const heroItems = gsap.utils.toArray<HTMLElement>('.hero-stagger');
  if (heroItems.length > 0) {
    gsap.fromTo(
      heroItems,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 87%',
          once: true,
        },
      }
    );
  });

  gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((grid) => {
    const cards = grid.querySelectorAll<HTMLElement>('.stagger-card');
    if (cards.length === 0) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 26, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });

  // Gallery Polaroid staggered reveal
  const galleryCards = gsap.utils.toArray<HTMLElement>('#gallery [data-gallery-item]');
  if (galleryCards.length > 0) {
    gsap.fromTo(
      galleryCards,
      { opacity: 0, y: 24, rotate: -1.5 },
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#gallery',
          start: 'top 82%',
          once: true,
        },
      }
    );
  }
}

function initMobileNavDrawer(reduced: boolean) {
  const toggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  const iconOpen = document.getElementById('mobile-menu-icon-open');
  const iconClose = document.getElementById('mobile-menu-icon-close');
  if (!toggle || !drawer) return;

  function setDrawer(open: boolean) {
    toggle?.setAttribute('aria-expanded', String(open));
    drawer?.classList.toggle('hidden', !open);
    iconOpen?.classList.toggle('hidden', open);
    iconClose?.classList.toggle('hidden', !open);
    if (open && !reduced && drawer) {
      animate(drawer, { opacity: [0, 1], y: [-10, 0] }, { duration: 0.24, ease: 'easeOut' });
    }
  }

  toggle.addEventListener('click', () => {
    const isOpen = !drawer.classList.contains('hidden');
    setDrawer(!isOpen);
  });

  drawer.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
}

function initHeroSceneSwitcher(reduced: boolean) {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-hero-scene]');
  const img = document.getElementById('hero-showcase-img') as HTMLImageElement | null;
  const labelEl = document.getElementById('hero-showcase-label');
  if (!img || buttons.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.heroScene;
      const lbl = btn.dataset.heroLabel;
      if (!src) return;
      img.src = src;
      if (labelEl && lbl) labelEl.textContent = lbl;
      if (!reduced) {
        animate(img, { opacity: [0.65, 1], scale: [1.03, 1] }, { duration: 0.42, ease: 'easeOut' });
      }
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('bg-[#F8F4EA]', active);
        b.classList.toggle('text-[#2A241E]', active);
        b.classList.toggle('text-[#F8F4EA]/85', !active);
      });
    });
  });
}

function initRitualDial(reduced: boolean) {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-ritual-btn]');
  const panels = document.querySelectorAll<HTMLElement>('[data-ritual-panel]');
  const section = document.getElementById('philosophy');
  if (buttons.length === 0 || panels.length === 0) return;

  let activeIdx = 0;
  let ritualTimer: number | undefined;

  function selectRitual(idx: number) {
    activeIdx = ((idx % buttons.length) + buttons.length) % buttons.length;
    const targetId = buttons[activeIdx].dataset.ritualBtn;

    buttons.forEach((b) => {
      const active = b.dataset.ritualBtn === targetId;
      b.setAttribute('aria-selected', String(active));
      b.classList.toggle('bg-[#2A241E]', active);
      b.classList.toggle('text-[#F8F4EA]', active);
      b.classList.toggle('border-[#2A241E]', active);
      b.classList.toggle('bg-[#F8F4EA]', !active);
      b.classList.toggle('text-[#2A241E]', !active);
      b.classList.toggle('border-[#2A241E]/15', !active);
    });

    panels.forEach((panel) => {
      const match = panel.dataset.ritualPanel === targetId;
      if (match) {
        panel.classList.remove('hidden');
        if (!reduced) {
          animate(panel, { opacity: [0, 1], y: [14, 0] }, { duration: 0.38, ease: 'easeOut' });
        }
      } else {
        panel.classList.add('hidden');
      }
    });
  }

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      selectRitual(idx);
      if (ritualTimer) clearInterval(ritualTimer);
    });
  });

  if (!reduced) {
    ritualTimer = window.setInterval(() => selectRitual(activeIdx + 1), 6200);
    section?.addEventListener('mouseenter', () => ritualTimer && clearInterval(ritualTimer));
  }
}

function initSpacesExplorer(reduced: boolean) {
  const spaceButtons = document.querySelectorAll<HTMLButtonElement>('[data-space-trigger]');
  const spacePanels = document.querySelectorAll<HTMLElement>('[data-space-detail]');
  if (spaceButtons.length === 0) return;

  spaceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.spaceTrigger;
      spaceButtons.forEach((b) => {
        const active = b.dataset.spaceTrigger === id;
        b.classList.toggle('ring-2', active);
        b.classList.toggle('ring-[#E06D44]', active);
        b.classList.toggle('opacity-70', !active);
      });

      spacePanels.forEach((panel) => {
        const match = panel.dataset.spaceDetail === id;
        if (match) {
          panel.classList.remove('hidden');
          if (!reduced) {
            animate(panel, { opacity: [0, 1], y: [12, 0] }, { duration: 0.32, ease: 'easeOut' });
          }
        } else {
          panel.classList.add('hidden');
        }
      });
    });
  });

  // Thumbnail photo swapper inside each space detail panel
  document.querySelectorAll<HTMLButtonElement>('[data-space-thumb]').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.dataset.spaceThumb;
      const targetImgId = thumb.dataset.spaceImgTarget;
      if (!src || !targetImgId) return;
      const img = document.getElementById(targetImgId) as HTMLImageElement | null;
      if (img) {
        img.src = src;
        if (!reduced) {
          animate(img, { opacity: [0.55, 1], scale: [1.02, 1] }, { duration: 0.3 });
        }
      }
      const siblingThumbs = thumb.parentElement?.querySelectorAll('[data-space-thumb]');
      siblingThumbs?.forEach((t) => {
        t.classList.toggle('border-[#E06D44]', t === thumb);
        t.classList.toggle('border-transparent', t !== thumb);
      });
    });
  });
}

function initMenuAndTable(reduced: boolean) {
  const stage = document.getElementById('menu-book-stage');
  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-menu-tab]');
  const dots = document.querySelectorAll<HTMLButtonElement>('[data-menu-dot]');
  const chapters = document.querySelectorAll<HTMLElement>('[data-menu-chapter]');
  const prevBtn = document.getElementById('menu-book-prev');
  const nextBtn = document.getElementById('menu-book-next');
  const prevMob = document.getElementById('menu-book-prev-mobile');
  const nextMob = document.getElementById('menu-book-next-mobile');

  let activeChapter = 0;
  let autoTimer: number | undefined;

  const slotResetClasses = [
    'hidden',
    'md:block',
    'order-1',
    'order-2',
    'order-3',
    'w-full',
    'md:w-[540px]',
    'lg:w-[620px]',
    'md:w-[440px]',
    'lg:w-[490px]',
    'shrink-0',
    'opacity-100',
    'opacity-45',
    'hover:opacity-75',
    'scale-100',
    'scale-[0.94]',
    'z-20',
    'z-10',
    'cursor-pointer',
    'select-none',
    'shadow-[0_18px_45px_-18px_rgba(42,36,30,0.22)]',
  ];

  function renderChapters(targetIdx: number, direction: 1 | -1 = 1) {
    if (chapters.length === 0) return;
    const total = chapters.length;
    activeChapter = ((targetIdx % total) + total) % total;
    const prevIdx = (activeChapter - 1 + total) % total;
    const nextIdx = (activeChapter + 1) % total;

    tabs.forEach((t, i) => {
      const isAct = i === activeChapter;
      t.classList.toggle('bg-[#333024]', isAct);
      t.classList.toggle('text-[#F8F4EA]', isAct);
      t.classList.toggle('border-[#333024]', isAct);
      t.classList.toggle('bg-[#F8F4EA]', !isAct);
      t.classList.toggle('text-[#2A241E]', !isAct);
      t.classList.toggle('border-[#2A241E]/15', !isAct);
    });

    dots.forEach((d, i) => {
      const isAct = i === activeChapter;
      d.classList.toggle('bg-[#C84B2F]', isAct);
      d.classList.toggle('w-6', isAct);
      d.classList.toggle('bg-[#2A241E]/25', !isAct);
      d.classList.toggle('w-2', !isAct);
    });

    chapters.forEach((ch, i) => {
      ch.classList.remove(...slotResetClasses);

      if (i === activeChapter) {
        ch.classList.add(
          'order-2',
          'w-full',
          'md:w-[540px]',
          'lg:w-[620px]',
          'shrink-0',
          'opacity-100',
          'scale-100',
          'z-20',
          'shadow-[0_18px_45px_-18px_rgba(42,36,30,0.22)]'
        );
        if (!reduced) {
          animate(
            ch,
            { opacity: [0.55, 1], x: [direction * 22, 0], scale: [0.96, 1] },
            { duration: 0.42, ease: 'easeOut' }
          );
        }
      } else if (i === prevIdx) {
        ch.classList.add(
          'hidden',
          'md:block',
          'order-1',
          'md:w-[440px]',
          'lg:w-[490px]',
          'shrink-0',
          'opacity-45',
          'hover:opacity-75',
          'scale-[0.94]',
          'z-10',
          'cursor-pointer',
          'select-none'
        );
      } else if (i === nextIdx) {
        ch.classList.add(
          'hidden',
          'md:block',
          'order-3',
          'md:w-[440px]',
          'lg:w-[490px]',
          'shrink-0',
          'opacity-45',
          'hover:opacity-75',
          'scale-[0.94]',
          'z-10',
          'cursor-pointer',
          'select-none'
        );
      } else {
        ch.classList.add('hidden');
      }
    });
  }

  function startAutoRotate() {
    if (reduced || chapters.length <= 1) return;
    stopAutoRotate();
    autoTimer = window.setInterval(() => {
      renderChapters(activeChapter + 1, 1);
    }, 4500);
  }

  function stopAutoRotate() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = undefined;
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.menuTab || '0');
      renderChapters(idx, idx >= activeChapter ? 1 : -1);
      startAutoRotate();
    });
  });

  dots.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.menuDot || '0');
      renderChapters(idx, idx >= activeChapter ? 1 : -1);
      startAutoRotate();
    });
  });

  chapters.forEach((ch) => {
    ch.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('button')) return;
      const idx = Number(ch.dataset.menuChapter || '0');
      if (idx !== activeChapter) {
        renderChapters(idx, 1);
        startAutoRotate();
      }
    });
  });

  prevBtn?.addEventListener('click', () => {
    renderChapters(activeChapter - 1, -1);
    startAutoRotate();
  });
  nextBtn?.addEventListener('click', () => {
    renderChapters(activeChapter + 1, 1);
    startAutoRotate();
  });
  prevMob?.addEventListener('click', () => {
    renderChapters(activeChapter - 1, -1);
    startAutoRotate();
  });
  nextMob?.addEventListener('click', () => {
    renderChapters(activeChapter + 1, 1);
    startAutoRotate();
  });

  stage?.addEventListener('mouseenter', stopAutoRotate);
  stage?.addEventListener('mouseleave', startAutoRotate);

  // Mobile-first touch swipe support on the Menu Book stage
  let touchStartX = 0;
  stage?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0]?.clientX || 0;
      stopAutoRotate();
    },
    { passive: true }
  );
  stage?.addEventListener(
    'touchend',
    (e) => {
      const endX = e.changedTouches[0]?.clientX || 0;
      const diff = endX - touchStartX;
      if (Math.abs(diff) > 42) {
        renderChapters(activeChapter + (diff < 0 ? 1 : -1), diff < 0 ? 1 : -1);
      }
      startAutoRotate();
    },
    { passive: true }
  );

  startAutoRotate();

  // Interactive "Your Mountain Table" Wishlist Tray
  const trayEl = document.getElementById('table-tray');
  const trayListEl = document.getElementById('table-tray-list');
  const trayCountEl = document.getElementById('table-tray-count');
  const trayTotalEl = document.getElementById('table-tray-total');
  const traySendBtn = document.getElementById('table-tray-whatsapp') as HTMLAnchorElement | null;
  const trayClearBtn = document.getElementById('table-tray-clear');

  const items = new Map<string, { name: string; priceNum: number; qty: number }>();

  function renderTray() {
    if (!trayEl || !trayListEl || !trayCountEl || !trayTotalEl || !traySendBtn) return;
    const totalCount = Array.from(items.values()).reduce((sum, x) => sum + x.qty, 0);
    const totalAmount = Array.from(items.values()).reduce((sum, x) => sum + x.priceNum * x.qty, 0);

    trayCountEl.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`;
    trayTotalEl.textContent = `₹${totalAmount}`;
    trayEl.classList.toggle('hidden', totalCount === 0);

    if (totalCount === 0) {
      trayListEl.innerHTML = '';
      return;
    }

    trayListEl.innerHTML = Array.from(items.values())
      .map(
        (it) =>
          `<span class="inline-flex items-center gap-1.5 rounded-full bg-[#F1EAD8] border border-[#2A241E]/15 px-3 py-1 text-xs font-medium text-[#2A241E]">
            <span>${it.qty}× ${it.name}</span>
          </span>`
      )
      .join('');

    const summary = Array.from(items.values())
      .map((it) => `• ${it.qty}x ${it.name} (₹${it.priceNum * it.qty})`)
      .join('\n');
    const msg = `Hi Urban Monk Cafe Manali! I'd love to book a mountain table & pre-curate:\n${summary}\nEstimated total: ₹${totalAmount}`;
    traySendBtn.href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  document.querySelectorAll<HTMLButtonElement>('[data-add-dish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.dishName || '';
      const priceNum = Number(btn.dataset.dishPrice || '0');
      if (!name) return;
      const existing = items.get(name);
      if (existing) {
        existing.qty += 1;
      } else {
        items.set(name, { name, priceNum, qty: 1 });
      }
      renderTray();
      const orig = btn.textContent;
      btn.textContent = 'Added ✓';
      btn.classList.add('bg-[#545136]', 'text-[#F8F4EA]');
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('bg-[#545136]', 'text-[#F8F4EA]');
      }, 900);
    });
  });

  trayClearBtn?.addEventListener('click', () => {
    items.clear();
    renderTray();
  });
}

function initExperienceDeck() {
  const track = document.getElementById('exp-marquee-track');
  const toggleBtn = document.getElementById('exp-toggle-play');
  if (!track) return;

  let manualPaused = false;

  toggleBtn?.addEventListener('click', () => {
    manualPaused = !manualPaused;
    track.classList.toggle('is-paused', manualPaused);
    toggleBtn.textContent = manualPaused ? 'Play Reel' : 'Pause Reel';
  });
}

function initGalleryAndLightbox(reduced: boolean) {
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]');
  const items = document.querySelectorAll<HTMLElement>('[data-gallery-item]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.galleryFilter || 'all';
      filterBtns.forEach((b) => {
        const active = b.dataset.galleryFilter === cat;
        b.classList.toggle('bg-[#2A241E]', active);
        b.classList.toggle('text-[#F8F4EA]', active);
        b.classList.toggle('bg-[#F8F4EA]', !active);
        b.classList.toggle('text-[#2A241E]', !active);
      });
      items.forEach((item) => {
        const match = cat === 'all' || item.dataset.galleryCat === cat;
        item.classList.toggle('hidden', !match);
        if (match && !reduced) {
          animate(item, { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.3 });
        }
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('photo-lightbox');
  const lbImg = document.getElementById('lightbox-img') as HTMLImageElement | null;
  const lbCaption = document.getElementById('lightbox-caption');
  const lbNote = document.getElementById('lightbox-note');
  const lbClose = document.getElementById('lightbox-close');

  items.forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lbImg || !lbCaption || !lbNote) return;
      lbImg.src = card.dataset.src || '';
      lbImg.alt = card.dataset.caption || 'Urban Monk Manali';
      lbCaption.textContent = card.dataset.caption || '';
      lbNote.textContent = card.dataset.note || '';
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
    });
  });

  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
  }

  lbClose?.addEventListener('click', closeLb);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });
}

function initReviewsCarousel(reduced: boolean) {
  const slides = document.querySelectorAll<HTMLElement>('[data-review-slide]');
  const dots = document.querySelectorAll<HTMLButtonElement>('[data-review-dot]');
  const prevBtn = document.getElementById('review-prev');
  const nextBtn = document.getElementById('review-next');
  const wrap = document.getElementById('reviews-carousel');
  if (slides.length === 0) return;

  let current = 0;
  let timer: number | undefined;

  function show(idx: number) {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => {
      if (i === current) {
        s.classList.remove('hidden');
        if (!reduced) {
          animate(s, { opacity: [0, 1], y: [10, 0] }, { duration: 0.36, ease: 'easeOut' });
        }
      } else {
        s.classList.add('hidden');
      }
    });
    dots.forEach((d, i) => {
      d.classList.toggle('bg-[#C84B2F]', i === current);
      d.classList.toggle('w-7', i === current);
      d.classList.toggle('bg-[#2A241E]/25', i !== current);
      d.classList.toggle('w-2.5', i !== current);
    });
  }

  prevBtn?.addEventListener('click', () => show(current - 1));
  nextBtn?.addEventListener('click', () => show(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => show(i)));

  if (!reduced) {
    timer = window.setInterval(() => show(current + 1), 5800);
    wrap?.addEventListener('mouseenter', () => timer && clearInterval(timer));
    wrap?.addEventListener('mouseleave', () => {
      timer = window.setInterval(() => show(current + 1), 5800);
    });
  }
}

function initFaqAccordion(reduced: boolean) {
  document.querySelectorAll<HTMLButtonElement>('[data-faq-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      if (!panelId) return;
      const panel = document.getElementById(panelId);
      const plus = btn.querySelector<HTMLElement>('[data-faq-plus]');
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        if (expanded) {
          panel.classList.add('hidden');
        } else {
          panel.classList.remove('hidden');
          if (!reduced) {
            animate(panel, { opacity: [0, 1], y: [-6, 0] }, { duration: 0.25 });
          }
        }
      }
      if (plus) {
        plus.style.transform = expanded ? 'rotate(0deg)' : 'rotate(45deg)';
      }
    });
  });
}

function initBookingModal(lenis: Lenis | undefined, reduced: boolean) {
  const modal = document.getElementById('booking-modal');
  const card = document.getElementById('booking-modal-card');
  const closeBtn = document.getElementById('close-booking-modal');
  const form = document.getElementById('booking-enquiry-form') as HTMLFormElement | null;
  const footerForm = document.getElementById('footer-quick-form') as HTMLFormElement | null;

  function openModal(presetType?: string) {
    if (!modal || !card) return;
    if (presetType) {
      const radio = modal.querySelector<HTMLInputElement>(`input[name="bookingType"][value="${presetType}"]`);
      if (radio) radio.checked = true;
    }
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    lenis?.stop();
    if (!reduced) {
      animate(card, { opacity: [0, 1], scale: [0.95, 1], y: [14, 0] }, { duration: 0.28, ease: 'easeOut' });
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    lenis?.start();
  }

  document.querySelectorAll<HTMLElement>('[data-open-booking]').forEach((el) => {
    el.addEventListener('click', () => openModal(el.dataset.bookingPreset));
  });

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const type = String(data.get('bookingType') || 'Glass Cabin Stay');
    const name = String(data.get('guestName') || 'Guest');
    const dates = String(data.get('dates') || 'Flexible dates');
    const notes = String(data.get('notes') || 'None');
    const text = `Namaste Urban Monk Manali!\n\nName: ${name}\nInterest: ${type}\nDates & Guests: ${dates}\nNotes: ${notes}`;
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    closeModal();
  });

  footerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(footerForm);
    const note = String(data.get('note') || 'Looking to visit Urban Monk Manali');
    const text = `Namaste Urban Monk Manali! Quick enquiry: ${note}`;
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });
}
